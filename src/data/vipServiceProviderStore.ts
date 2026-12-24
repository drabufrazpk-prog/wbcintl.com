import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { signInWithPopup, type User } from 'firebase/auth';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { BOOTSTRAPPED_ADMIN_EMAILS } from './chatTypes';
import {
  DEFAULT_UNCONFIGURED_SETTINGS,
  type CommissionCategory,
  type CommissionStatus,
  type MembershipSettings,
  type OfficialProviderRecord,
  type PaymentPurpose,
  type PaymentVerificationStatus,
  type ProviderApplicationStatus,
  type ServiceProviderAppRecord,
  type VipAuditLogRecord,
  type VipCommissionRecord,
  type VipMembershipRecord,
  type VipMembershipStatus,
  type VipNotificationRecord,
  type VipPaymentRecord,
  type VipVerificationRecord,
} from './vipServiceProviderData';

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
}

function makeRef(prefix: string): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 6);
  return `${prefix}-${stamp}-${rand}`;
}

function makeDocId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
      : Math.random().toString(36).slice(2, 12);
  return sanitizeId(`${prefix}_${Date.now().toString(36)}_${rand}`);
}

function cleanUrl(val: string, maxLen = 500): string {
  const trimmed = val.trim();
  if (!trimmed) return '';
  if (!/^https?:\/\//i.test(trimmed)) return '';
  return trimmed.slice(0, maxLen);
}

function addMonthsIso(months: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() + Math.max(1, months));
  return d.toISOString().slice(0, 10);
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function signInWithGoogleForVip(): Promise<User> {
  const res = await signInWithPopup(auth, googleProvider);
  return res.user;
}

export async function checkIsVipAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email && BOOTSTRAPPED_ADMIN_EMAILS.includes(user.email.toLowerCase())) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

// --- Settings (Admin-Configurable Fees & Commission Rates) ---

export async function fetchMembershipSettings(): Promise<MembershipSettings> {
  try {
    const snap = await getDoc(doc(db, 'membershipSettings', 'default'));
    if (!snap.exists()) return DEFAULT_UNCONFIGURED_SETTINGS;
    return snap.data() as MembershipSettings;
  } catch {
    return DEFAULT_UNCONFIGURED_SETTINGS;
  }
}

export async function saveMembershipSettings(
  admin: User,
  settings: Omit<MembershipSettings, 'updatedByUid' | 'updatedAt'>
): Promise<void> {
  try {
    const payload = {
      currency: settings.currency.trim().toUpperCase().slice(0, 8) || 'USD',
      vipFeeAmount: Math.max(0, Number(settings.vipFeeAmount) || 0),
      vipRenewalAmount: Math.max(0, Number(settings.vipRenewalAmount) || 0),
      providerFeeAmount: Math.max(0, Number(settings.providerFeeAmount) || 0),
      renewalMonths: Math.min(120, Math.max(1, Math.round(Number(settings.renewalMonths) || 12))),
      referralCommissionPct: Math.min(100, Math.max(0, Number(settings.referralCommissionPct) || 0)),
      projectCommissionPct: Math.min(100, Math.max(0, Number(settings.projectCommissionPct) || 0)),
      jvFacilitationPct: Math.min(100, Math.max(0, Number(settings.jvFacilitationPct) || 0)),
      paymentInstructions: settings.paymentInstructions.trim().slice(0, 2000),
      paymentMethods: settings.paymentMethods
        .map((m) => m.trim().slice(0, 80))
        .filter(Boolean)
        .slice(0, 10),
      feesConfigured: Boolean(settings.feesConfigured),
      updatedByUid: admin.uid,
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'membershipSettings', 'default'), payload);
    await writeVipAuditLog(admin, 'update_settings', 'membershipSettings', 'default', `Updated fee config (${payload.currency}, configured=${payload.feesConfigured})`);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'membershipSettings/default');
  }
}

// --- Audit & Notification Helpers ---

export async function writeVipAuditLog(
  admin: User,
  action: string,
  targetCollection: string,
  targetId: string,
  summary: string
): Promise<void> {
  try {
    const id = makeDocId('log');
    await setDoc(doc(db, 'vipAuditLogs', id), {
      actorUid: admin.uid,
      actorEmail: (admin.email || '').slice(0, 140),
      action: action.slice(0, 100),
      targetCollection: targetCollection.slice(0, 64),
      targetId: targetId.slice(0, 128),
      summary: summary.slice(0, 500),
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking secondary audit write handled cleanly
  }
}

export async function createVipNotification(
  recipientUid: string,
  title: string,
  body: string,
  category: VipNotificationRecord['category']
): Promise<void> {
  try {
    const id = makeDocId('ntf');
    await setDoc(doc(db, 'vipNotifications', id), {
      recipientUid: sanitizeId(recipientUid),
      title: title.slice(0, 140),
      body: body.slice(0, 500),
      category,
      isRead: false,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Keep primary operation resilient if secondary notification write fails
  }
}

export async function fetchMyVipNotifications(uid: string): Promise<VipNotificationRecord[]> {
  try {
    const q = query(
      collection(db, 'vipNotifications'),
      where('recipientUid', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VipNotificationRecord, 'id'>) }));
  } catch {
    return [];
  }
}

export async function markVipNotificationRead(id: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'vipNotifications', id), { isRead: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `vipNotifications/${id}`);
  }
}

// --- VIP Membership ---

export async function fetchMyVipMembership(uid: string): Promise<VipMembershipRecord | null> {
  try {
    const snap = await getDoc(doc(db, 'vipMemberships', uid));
    if (!snap.exists()) return null;
    return snap.data() as VipMembershipRecord;
  } catch {
    return null;
  }
}

export async function submitVipMembershipApplication(
  user: User,
  input: {
    fullName: string;
    phone: string;
    whatsapp: string;
    country: string;
    city: string;
    companyName: string;
    designation: string;
    businessRegNo: string;
    supportingDocUrl: string;
    notes: string;
  },
  existing: VipMembershipRecord | null
): Promise<VipMembershipRecord> {
  const ref = doc(db, 'vipMemberships', user.uid);
  try {
    if (!existing) {
      const appRef = makeRef('WBC-VIP');
      const payload = {
        uid: user.uid,
        applicationRef: appRef,
        membershipId: '',
        fullName: input.fullName.trim().slice(0, 120),
        email: (user.email || '').trim().slice(0, 140),
        phone: input.phone.trim().slice(0, 40),
        whatsapp: input.whatsapp.trim().slice(0, 40),
        country: input.country.trim().slice(0, 80),
        city: input.city.trim().slice(0, 80),
        companyName: input.companyName.trim().slice(0, 140),
        designation: input.designation.trim().slice(0, 120),
        businessRegNo: input.businessRegNo.trim().slice(0, 80),
        supportingDocUrl: cleanUrl(input.supportingDocUrl, 500),
        notes: input.notes.trim().slice(0, 1000),
        status: 'payment_pending' as VipMembershipStatus,
        paymentVerified: false,
        issueDate: '',
        expiryDate: '',
        verificationCode: '',
        adminNote: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(ref, payload);
      await createVipNotification(
        user.uid,
        'Presidential VIP Application Received',
        `Your application ${appRef} has been submitted. Please submit your payment reference for admin verification.`,
        'vip'
      );
      return { ...payload, createdAt: null, updatedAt: null };
    }

    await updateDoc(ref, {
      fullName: input.fullName.trim().slice(0, 120),
      phone: input.phone.trim().slice(0, 40),
      whatsapp: input.whatsapp.trim().slice(0, 40),
      country: input.country.trim().slice(0, 80),
      city: input.city.trim().slice(0, 80),
      companyName: input.companyName.trim().slice(0, 140),
      designation: input.designation.trim().slice(0, 120),
      businessRegNo: input.businessRegNo.trim().slice(0, 80),
      supportingDocUrl: cleanUrl(input.supportingDocUrl, 500),
      notes: input.notes.trim().slice(0, 1000),
      status: existing.status === 'rejected' || existing.status === 'expired' || existing.status === 'renewal_due'
        ? 'submitted'
        : existing.status,
      updatedAt: serverTimestamp(),
    });
    const fresh = await fetchMyVipMembership(user.uid);
    if (!fresh) throw new Error('Could not reload membership record.');
    return fresh;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `vipMemberships/${user.uid}`);
  }
}

export async function submitPaymentReference(
  user: User,
  input: {
    applicantName: string;
    purpose: PaymentPurpose;
    amount: number;
    currency: string;
    method: string;
    transactionId: string;
    paymentDate: string;
    receiptUrl: string;
  }
): Promise<VipPaymentRecord> {
  const id = makeDocId('pay');
  const paymentRef = makeRef('WBC-PAY');
  try {
    const payload = {
      applicantUid: user.uid,
      applicantName: input.applicantName.trim().slice(0, 120),
      purpose: input.purpose,
      paymentRef,
      amount: Math.max(0, Number(input.amount) || 0),
      currency: input.currency.trim().toUpperCase().slice(0, 8) || 'USD',
      method: input.method.trim().slice(0, 64),
      transactionId: input.transactionId.trim().slice(0, 100),
      paymentDate: input.paymentDate.trim().slice(0, 40),
      receiptUrl: cleanUrl(input.receiptUrl, 500),
      verificationStatus: 'under_review' as PaymentVerificationStatus,
      adminNote: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'vipPayments', id), payload);

    // Move VIP membership to payment_under_review if owner submitted for VIP
    if (input.purpose === 'vip_membership' || input.purpose === 'vip_renewal') {
      const vipSnap = await getDoc(doc(db, 'vipMemberships', user.uid));
      if (vipSnap.exists()) {
        const cur = vipSnap.data() as VipMembershipRecord;
        if (['draft', 'submitted', 'payment_pending', 'renewal_due', 'expired', 'rejected'].includes(cur.status)) {
          await updateDoc(doc(db, 'vipMemberships', user.uid), {
            status: 'payment_under_review',
            updatedAt: serverTimestamp(),
          });
        }
      }
    }

    await createVipNotification(
      user.uid,
      'Payment Reference Submitted',
      `Payment ${paymentRef} (${payload.currency} ${payload.amount}) is now Under Review. Uploading a receipt never auto-approves payment.`,
      'payment'
    );
    return { id, ...payload, createdAt: null, updatedAt: null };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `vipPayments/${id}`);
  }
}

export async function fetchMyPayments(uid: string): Promise<VipPaymentRecord[]> {
  try {
    const q = query(
      collection(db, 'vipPayments'),
      where('applicantUid', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VipPaymentRecord, 'id'>) }));
  } catch {
    return [];
  }
}

// --- Service Provider Applications ---

export async function fetchMyProviderApps(uid: string): Promise<ServiceProviderAppRecord[]> {
  try {
    const q = query(
      collection(db, 'serviceProviderApps'),
      where('applicantUid', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(15)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ServiceProviderAppRecord, 'id'>) }));
  } catch {
    return [];
  }
}

export async function submitServiceProviderApp(
  user: User,
  vipMembershipId: string,
  input: Omit<
    ServiceProviderAppRecord,
    'id' | 'applicationRef' | 'applicantUid' | 'vipMembershipId' | 'status' | 'adminNote' | 'createdAt' | 'updatedAt'
  >
): Promise<ServiceProviderAppRecord> {
  const id = makeDocId('spa');
  const applicationRef = makeRef('WBC-SP');
  try {
    const payload = {
      applicationRef,
      applicantUid: user.uid,
      vipMembershipId: vipMembershipId.trim().slice(0, 64),
      fullName: input.fullName.trim().slice(0, 120),
      designation: input.designation.trim().slice(0, 120),
      country: input.country.trim().slice(0, 80),
      city: input.city.trim().slice(0, 80),
      phone: input.phone.trim().slice(0, 40),
      whatsapp: input.whatsapp.trim().slice(0, 40),
      email: input.email.trim().slice(0, 140),
      companyName: input.companyName.trim().slice(0, 140),
      businessRegNo: input.businessRegNo.trim().slice(0, 80),
      establishedYear: input.establishedYear.trim().slice(0, 10),
      website: cleanUrl(input.website, 300),
      businessAddress: input.businessAddress.trim().slice(0, 300),
      countryOfReg: input.countryOfReg.trim().slice(0, 80),
      companyProfile: input.companyProfile.trim().slice(0, 2000),
      logoUrl: cleanUrl(input.logoUrl, 500),
      primaryCategory: input.primaryCategory.trim().slice(0, 100),
      additionalCategories: input.additionalCategories
        .map((c) => c.trim().slice(0, 100))
        .filter((c) => c && c !== input.primaryCategory)
        .slice(0, 15),
      serviceDescription: input.serviceDescription.trim().slice(0, 2000),
      experienceYears: input.experienceYears.trim().slice(0, 40),
      countriesServed: input.countriesServed.trim().slice(0, 300),
      targetMarkets: input.targetMarkets.trim().slice(0, 300),
      languagesSupported: input.languagesSupported.trim().slice(0, 200),
      docRegCertUrl: cleanUrl(input.docRegCertUrl, 500),
      docLicenseUrl: cleanUrl(input.docLicenseUrl, 500),
      docTaxUrl: cleanUrl(input.docTaxUrl, 500),
      docProfilePdfUrl: cleanUrl(input.docProfilePdfUrl, 500),
      docRepIdUrl: cleanUrl(input.docRepIdUrl, 500),
      docSupportUrl: cleanUrl(input.docSupportUrl, 500),
      declarationAccepted: true,
      status: 'submitted' as ProviderApplicationStatus,
      adminNote: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'serviceProviderApps', id), payload);
    await createVipNotification(
      user.uid,
      'Service Provider Application Submitted',
      `Application ${applicationRef} for ${payload.companyName} has been received for independent WBC credential verification.`,
      'provider'
    );
    return { id, ...payload, createdAt: null, updatedAt: null };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `serviceProviderApps/${id}`);
  }
}

export async function resubmitProviderDocs(
  appId: string,
  updates: {
    companyProfile: string;
    serviceDescription: string;
    website: string;
    logoUrl: string;
    docRegCertUrl: string;
    docLicenseUrl: string;
    docTaxUrl: string;
    docProfilePdfUrl: string;
    docRepIdUrl: string;
    docSupportUrl: string;
  }
): Promise<void> {
  try {
    await updateDoc(doc(db, 'serviceProviderApps', appId), {
      companyProfile: updates.companyProfile.trim().slice(0, 2000),
      serviceDescription: updates.serviceDescription.trim().slice(0, 2000),
      website: cleanUrl(updates.website, 300),
      logoUrl: cleanUrl(updates.logoUrl, 500),
      docRegCertUrl: cleanUrl(updates.docRegCertUrl, 500),
      docLicenseUrl: cleanUrl(updates.docLicenseUrl, 500),
      docTaxUrl: cleanUrl(updates.docTaxUrl, 500),
      docProfilePdfUrl: cleanUrl(updates.docProfilePdfUrl, 500),
      docRepIdUrl: cleanUrl(updates.docRepIdUrl, 500),
      docSupportUrl: cleanUrl(updates.docSupportUrl, 500),
      status: 'under_review',
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `serviceProviderApps/${appId}`);
  }
}

// --- Public Global Service Provider Directory ---

export async function fetchActiveOfficialProviders(): Promise<OfficialProviderRecord[]> {
  try {
    const q = query(
      collection(db, 'officialProviders'),
      where('status', '==', 'active'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<OfficialProviderRecord, 'id'>) }));
  } catch {
    return [];
  }
}

export async function fetchMyOfficialProviderProfile(uid: string): Promise<OfficialProviderRecord | null> {
  try {
    const q = query(
      collection(db, 'officialProviders'),
      where('ownerUid', '==', uid),
      where('status', '==', 'active'),
      limit(1)
    );
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const d = snap.docs[0];
    return { id: d.id, ...(d.data() as Omit<OfficialProviderRecord, 'id'>) };
  } catch {
    return null;
  }
}

export async function updateMyPublicProviderProfile(
  providerId: string,
  updates: {
    logoUrl: string;
    introduction: string;
    servicesOffered: string;
    website: string;
    businessContact: string;
    whatsapp: string;
    languagesSupported: string;
    targetMarkets: string;
  }
): Promise<void> {
  try {
    await updateDoc(doc(db, 'officialProviders', providerId), {
      logoUrl: cleanUrl(updates.logoUrl, 500),
      introduction: updates.introduction.trim().slice(0, 2000),
      servicesOffered: updates.servicesOffered.trim().slice(0, 2000),
      website: cleanUrl(updates.website, 300),
      businessContact: updates.businessContact.trim().slice(0, 140),
      whatsapp: updates.whatsapp.trim().slice(0, 40),
      languagesSupported: updates.languagesSupported.trim().slice(0, 200),
      targetMarkets: updates.targetMarkets.trim().slice(0, 300),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `officialProviders/${providerId}`);
  }
}

export async function fetchVerificationRecord(code: string): Promise<VipVerificationRecord | null> {
  const safeCode = sanitizeId(code.trim());
  if (!safeCode) return null;
  try {
    const snap = await getDoc(doc(db, 'vipVerifications', safeCode));
    if (!snap.exists()) return null;
    return snap.data() as VipVerificationRecord;
  } catch {
    return null;
  }
}

// --- Commissions / Invoices (Member View) ---

export async function fetchMyCommissions(uid: string): Promise<VipCommissionRecord[]> {
  try {
    const q = query(
      collection(db, 'vipCommissions'),
      where('providerUid', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VipCommissionRecord, 'id'>) }));
  } catch {
    return [];
  }
}

// --- Super Admin Operations ---

export async function adminFetchAllVipData(): Promise<{
  memberships: VipMembershipRecord[];
  payments: VipPaymentRecord[];
  providerApps: ServiceProviderAppRecord[];
  providers: OfficialProviderRecord[];
  commissions: VipCommissionRecord[];
  auditLogs: VipAuditLogRecord[];
}> {
  const [mSnap, pSnap, aSnap, prSnap, cSnap, lSnap] = await Promise.all([
    getDocs(query(collection(db, 'vipMemberships'), limit(100))),
    getDocs(query(collection(db, 'vipPayments'), limit(100))),
    getDocs(query(collection(db, 'serviceProviderApps'), limit(100))),
    getDocs(query(collection(db, 'officialProviders'), limit(100))),
    getDocs(query(collection(db, 'vipCommissions'), limit(100))),
    getDocs(query(collection(db, 'vipAuditLogs'), orderBy('createdAt', 'desc'), limit(60))),
  ]);

  return {
    memberships: mSnap.docs.map((d) => d.data() as VipMembershipRecord),
    payments: pSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VipPaymentRecord, 'id'>) })),
    providerApps: aSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ServiceProviderAppRecord, 'id'>) })),
    providers: prSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<OfficialProviderRecord, 'id'>) })),
    commissions: cSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VipCommissionRecord, 'id'>) })),
    auditLogs: lSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VipAuditLogRecord, 'id'>) })),
  };
}

export async function adminUpdateVipMembership(
  admin: User,
  member: VipMembershipRecord,
  updates: {
    status: VipMembershipStatus;
    paymentVerified: boolean;
    membershipId?: string;
    adminNote: string;
    renewalMonths?: number;
  }
): Promise<void> {
  const isActivating = updates.status === 'active' || updates.status === 'approved';
  const assignedId = (updates.membershipId?.trim() || member.membershipId || (isActivating ? makeRef('VIP') : '')).slice(0, 64);
  const verificationCode = sanitizeId(member.verificationCode || (assignedId ? `V-${assignedId}` : ''));
  const issueDate = member.issueDate || (isActivating ? todayIso() : '');
  const expiryDate = isActivating ? addMonthsIso(updates.renewalMonths || 12) : member.expiryDate;

  try {
    await updateDoc(doc(db, 'vipMemberships', member.uid), {
      status: updates.status,
      paymentVerified: updates.paymentVerified,
      membershipId: assignedId,
      verificationCode,
      issueDate,
      expiryDate,
      adminNote: updates.adminNote.trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    });

    if (verificationCode) {
      await setDoc(doc(db, 'vipVerifications', verificationCode), {
        code: verificationCode,
        kind: 'vip',
        holderName: member.fullName.slice(0, 140),
        companyName: member.companyName.slice(0, 140),
        country: member.country.slice(0, 80),
        status: updates.status === 'active' || updates.status === 'approved'
          ? 'active'
          : updates.status === 'expired'
          ? 'expired'
          : updates.status === 'suspended'
          ? 'suspended'
          : 'revoked',
        issueDate,
        expiryDate,
        updatedAt: serverTimestamp(),
      });
    }

    await createVipNotification(
      member.uid,
      `Presidential VIP Status: ${updates.status.replace(/_/g, ' ').toUpperCase()}`,
      updates.status === 'active'
        ? `Congratulations! Your Presidential VIP Membership (${assignedId}) is now ACTIVE. You are eligible to apply as an Official WBC Service Provider.`
        : updates.adminNote || `Your Presidential VIP Membership status has been updated to ${updates.status}.`,
      updates.status === 'active' ? 'vip' : 'system'
    );
    await writeVipAuditLog(
      admin,
      `vip_status_${updates.status}`,
      'vipMemberships',
      member.uid,
      `Set VIP ${assignedId || member.applicationRef} to ${updates.status} (paid=${updates.paymentVerified})`
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `vipMemberships/${member.uid}`);
  }
}

export async function adminVerifyPayment(
  admin: User,
  payment: VipPaymentRecord,
  status: PaymentVerificationStatus,
  adminNote: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'vipPayments', payment.id), {
      verificationStatus: status,
      adminNote: adminNote.trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    });
    await createVipNotification(
      payment.applicantUid,
      `Payment ${status === 'verified' ? 'Verified' : status === 'rejected' ? 'Rejected' : 'Updated'}`,
      `Payment reference ${payment.paymentRef} is now marked ${status.toUpperCase()}. ${adminNote}`,
      'payment'
    );
    await writeVipAuditLog(
      admin,
      `payment_${status}`,
      'vipPayments',
      payment.id,
      `Marked payment ${payment.paymentRef} (${payment.currency} ${payment.amount}) as ${status}`
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `vipPayments/${payment.id}`);
  }
}

export async function adminReviewProviderApp(
  admin: User,
  app: ServiceProviderAppRecord,
  status: ProviderApplicationStatus,
  adminNote: string,
  renewalMonths = 12
): Promise<void> {
  try {
    await updateDoc(doc(db, 'serviceProviderApps', app.id), {
      status,
      adminNote: adminNote.trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    });

    if (status === 'approved' || status === 'active') {
      const providerId = sanitizeId(`sp_${app.applicantUid}`);
      const certificateCode = sanitizeId(`SP-${app.applicationRef}`);
      const issueDate = todayIso();
      const expiryDate = addMonthsIso(renewalMonths);
      const allCats = [app.primaryCategory, ...app.additionalCategories].slice(0, 16);

      await setDoc(doc(db, 'officialProviders', providerId), {
        ownerUid: app.applicantUid,
        vipMembershipId: app.vipMembershipId,
        certificateCode,
        companyName: app.companyName.slice(0, 140),
        logoUrl: app.logoUrl.slice(0, 500),
        country: app.country.slice(0, 80),
        city: app.city.slice(0, 80),
        primaryCategory: app.primaryCategory.slice(0, 100),
        approvedCategories: allCats,
        industry: app.primaryCategory.slice(0, 120),
        introduction: app.companyProfile.slice(0, 2000),
        servicesOffered: app.serviceDescription.slice(0, 2000),
        website: app.website.slice(0, 300),
        businessContact: app.email.slice(0, 140),
        whatsapp: app.whatsapp.slice(0, 40),
        languagesSupported: app.languagesSupported.slice(0, 200),
        targetMarkets: app.targetMarkets.slice(0, 300),
        status: 'active',
        issueDate,
        expiryDate,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      await setDoc(doc(db, 'vipVerifications', certificateCode), {
        code: certificateCode,
        kind: 'provider',
        holderName: app.fullName.slice(0, 140),
        companyName: app.companyName.slice(0, 140),
        country: app.country.slice(0, 80),
        status: 'active',
        issueDate,
        expiryDate,
        updatedAt: serverTimestamp(),
      });
    }

    await createVipNotification(
      app.applicantUid,
      `Service Provider Application: ${status.replace(/_/g, ' ').toUpperCase()}`,
      status === 'active' || status === 'approved'
        ? `${app.companyName} is now approved and listed in the Global Official Service Provider Directory.`
        : adminNote || `Your application ${app.applicationRef} status is now ${status}.`,
      'provider'
    );

    await writeVipAuditLog(
      admin,
      `provider_app_${status}`,
      'serviceProviderApps',
      app.id,
      `Reviewed ${app.companyName} (${app.applicationRef}) -> ${status}`
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `serviceProviderApps/${app.id}`);
  }
}

export async function adminToggleProviderDirectoryStatus(
  admin: User,
  provider: OfficialProviderRecord,
  newStatus: 'active' | 'suspended'
): Promise<void> {
  try {
    await updateDoc(doc(db, 'officialProviders', provider.id), {
      status: newStatus,
      updatedAt: serverTimestamp(),
    });
    await setDoc(
      doc(db, 'vipVerifications', sanitizeId(provider.certificateCode)),
      {
        code: sanitizeId(provider.certificateCode),
        kind: 'provider',
        holderName: provider.companyName.slice(0, 140),
        companyName: provider.companyName.slice(0, 140),
        country: provider.country.slice(0, 80),
        status: newStatus,
        issueDate: provider.issueDate,
        expiryDate: provider.expiryDate,
        updatedAt: serverTimestamp(),
      }
    );
    await writeVipAuditLog(
      admin,
      `provider_directory_${newStatus}`,
      'officialProviders',
      provider.id,
      `Set directory listing for ${provider.companyName} to ${newStatus}`
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `officialProviders/${provider.id}`);
  }
}

export async function adminCreateCommissionRecord(
  admin: User,
  input: {
    providerUid: string;
    providerName: string;
    category: CommissionCategory;
    amount: number;
    currency: string;
    percentage: number;
    agreementRef: string;
    status: CommissionStatus;
    notes: string;
  }
): Promise<void> {
  const id = makeDocId('com');
  const invoiceRef = makeRef('WBC-INV');
  try {
    await setDoc(doc(db, 'vipCommissions', id), {
      providerUid: sanitizeId(input.providerUid),
      providerName: input.providerName.trim().slice(0, 140),
      invoiceRef,
      category: input.category,
      amount: Math.max(0, Number(input.amount) || 0),
      currency: input.currency.trim().toUpperCase().slice(0, 8) || 'USD',
      percentage: Math.min(100, Math.max(0, Number(input.percentage) || 0)),
      agreementRef: input.agreementRef.trim().slice(0, 80),
      status: input.status,
      notes: input.notes.trim().slice(0, 500),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await writeVipAuditLog(
      admin,
      'create_commission',
      'vipCommissions',
      id,
      `Created ${invoiceRef} (${input.category}) for ${input.providerName}: ${input.currency} ${input.amount}`
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `vipCommissions/${id}`);
  }
}
