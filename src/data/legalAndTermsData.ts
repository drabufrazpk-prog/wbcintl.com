export interface TermsClause {
  number: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
  subsections?: {
    heading: string;
    paragraphs?: string[];
    list?: string[];
  }[];
  closingParagraphs?: string[];
}

export const LEGAL_STATUS_REGISTRATIONS = [
  'Securities & Exchange Commission of Pakistan (SECP)',
  'FBR | Federal Board of Revenue - Government of Pakistan',
  'Chamber of Commerce & Industry Pakistan',
];

export const LEGAL_STATUS_PARAGRAPHS = [
  'WBC International is operated and managed at its Operational Headquarters in Islamabad by a legally registered organization certified by the Government of Pakistan.',
  'The main Global Head Office of WBC International is based in Europe, serving as the central international headquarters for its global operations, business collaboration, and worldwide network (under construction).',
  'WBC International expands globally through Official Country Joint Venture Partners.',
  'In every country where WBC International operates, activities are conducted through an Official Country Joint Venture Partner under a signed Memorandum of Understanding (MoU), Joint Venture Agreement, or other legally recognized partnership agreement, in accordance with the applicable laws and regulations of that country.',
  'Each Country Joint Venture Partner is responsible for obtaining and maintaining any local registrations, licenses, permits, or legal approvals required to operate in their respective jurisdiction.',
  'WBC International and its Country Joint Venture Partners work together to promote international business collaboration, trade, investment, entrepreneurship, and professional networking while complying with all applicable local laws.',
  'The legal structure, registration requirements, and operational responsibilities may vary from country to country in accordance with local regulations.',
  'Global operations are conducted either directly through the WBC International Operational Headquarters or through officially appointed Country Joint Venture Partners.',
  'In the United States and Europe, WBC International operations are managed directly by the WBC International Head Office through its authorized management, regional offices, representatives, and official business partners.',
];

export const STUDENT_INNOVATION_FORUM = {
  title: 'WBC Student Innovation & Investor Forum',
  subtitle: 'Empowering Future Innovators • Connecting Startups with Global Investors',
  description:
    'A global platform for students, young entrepreneurs, innovators, and startup founders to showcase creative ideas and innovative projects. Connect with international investors, business leaders, and industry experts.',
  motto: 'Your Idea • Our Global Network | Innovate • Compete • Grow Globally',
};

export const DISCOUNT_EXPANSION_NOTICE = {
  heading: 'International Expansion – Under Process',
  paragraphs: [
    'WBC International is developing its international discount card network to expand membership benefits and business partnerships across additional countries.',
    'International discount card operations, participating business networks, merchant partnerships and regional coordination are currently under process.',
    'Additional countries will be officially announced after the completion of their respective operational, administrative and legal requirements.',
  ],
  importantHeading: 'Important Notice',
  importantBody:
    'Until an official announcement is published by WBC International, Pakistan is the only country displayed as currently operational for the WBC International Discount Program on this website.',
};

export const MEMBERSHIP_TERMS_24: TermsClause[] = [
  {
    number: '1',
    title: 'PARTIES',
    paragraphs: [
      'These Business Membership Terms & Conditions ("Agreement") are entered into between WBC International (Pvt.) Ltd. ("WBC" or "Company") and the individual, entrepreneur, professional, startup, organization or company applying for WBC Business Membership ("Member").',
    ],
  },
  {
    number: '2',
    title: 'NATURE OF WBC MEMBERSHIP',
    paragraphs: [
      'WBC Membership is a commercial business service and membership program offered by WBC International (Pvt.) Ltd.',
      'Membership provides access to selected business networking, promotional, digital, B2B and other business support services offered by WBC from time to time.',
      'WBC Membership does not:',
    ],
    list: [
      'Constitute ownership or shareholding in WBC International (Pvt.) Ltd.',
      'Make the Member a shareholder or director of WBC.',
      'Create a partnership, employment relationship or agency between the Member and WBC.',
      'Guarantee investment, employment, sales, contracts, visas, immigration, loans or business profits.',
      'Authorize the Member to represent WBC unless separately authorized in writing.',
    ],
  },
  {
    number: '3',
    title: 'MEMBERSHIP CATEGORIES AND FEES',
    paragraphs: [
      'WBC International offers five specialized membership programs to connect students, women entrepreneurs, business owners, corporate leaders, international executives, and presidential VIP members.',
      'The five membership categories are:',
    ],
    subsections: [
      {
        heading: '3.1 Global Youth & Student Card',
        paragraphs: [
          'For university and college students, graduates, youth leaders, and emerging professionals (PKR 10,000 / US$50 per year).',
        ],
      },
      {
        heading: '3.2 Global Women Empowerment Card',
        paragraphs: [
          'For women entrepreneurs, professionals, startup founders, and women in business (PKR 15,000 / US$100 per year).',
        ],
      },
      {
        heading: '3.3 Global Business Development Card',
        paragraphs: [
          'For corporate companies, SMEs, business professionals, entrepreneurs, company directors, and executives (PKR 25,000 / US$150 per year).',
        ],
      },
      {
        heading: '3.4 CEO & Executive Membership',
        paragraphs: [
          'Exclusively for industry leaders, corporate directors, CEOs, senior executives, chairmen, and large industrial enterprises (PKR 45,000 / US$250 per year).',
        ],
      },
      {
        heading: '3.5 Presidential VIP Membership',
        paragraphs: [
          'Highest tier of global privileges for presidential & VIP members, global leaders, distinguished executives, and visionary entrepreneurs (PKR 85,000 / US$495 per year).',
        ],
      },
    ],
    closingParagraphs: [
      'Membership fees, categories and benefits may be revised by WBC according to its approved commercial policies.',
      'The applicable membership fee shall be communicated through the official WBC fee schedule, application form or invoice.',
      "For Gulf countries, including Qatar, Kuwait, Bahrain and Oman, applicable fees may be charged in the respective local currencies (QAR, KWD, BHD and OMR), according to WBC's approved exchange-rate and payment policies.",
    ],
  },
  {
    number: '4',
    title: 'MEMBERSHIP BENEFITS AND SERVICES',
    paragraphs: [
      'Subject to the selected membership category, applicable fees, approval and availability, WBC may provide the following services:',
    ],
    subsections: [
      {
        heading: '4.1 Global Youth & Student Card',
        list: [
          'Global Youth & Student Card with QR verification.',
          'Education & skills discounts (5% to 20%) at partner institutions.',
          'Internships, job placement, and career development opportunities.',
          'Mentorship, student innovation, and global youth forums.',
          'Daily student savings and access to selected WBC events.',
        ],
      },
      {
        heading: '4.2 Global Women Empowerment Card',
        list: [
          'Global Women Empowerment Card with QR verification.',
          "Women's entrepreneurship, brand development, and B2B buyer support.",
          'Subsidized trade exhibition stalls and Women Expos participation.',
          'International women business delegations and executive training.',
          'Fashion, wellness, family discounts, and consultancy support.',
        ],
      },
      {
        heading: '4.3 Global Business Development Card',
        list: [
          'Global Business Development Card with QR verification.',
          'Verified listing in the WBC Global Business Directory, subject to approval.',
          'B2B networking, matchmaking, and importer/exporter introductions.',
          'International trade delegations, global expos, and conferences.',
          'Joint venture matchmaking, corporate travel/hotel discounts, and IT support.',
        ],
      },
      {
        heading: '4.4 CEO & Executive Membership',
        list: [
          'CEO & Executive Membership Card and Certificate.',
          'High-level delegations and chambers of commerce access.',
          'Strategic partnerships and direct investor matchmaking.',
          'Panelist/speaker opportunities at global summits and expos.',
          'Priority executive discounts at partner hotels, airlines, and clinics.',
        ],
      },
      {
        heading: '4.5 Presidential VIP Membership',
        list: [
          'Presidential VIP Membership Card and Certificate.',
          'Leadership roles in flagship international trade delegations and VIP forums.',
          'Global investment, Joint Venture, and country master franchise partnerships.',
          'Keynote speaker and VIP pavilion access at global expos.',
          'Elite corporate & family discounts at 5-star hotels, airlines, and executive health centers.',
        ],
      },
    ],
    closingParagraphs: [
      'WBC does not guarantee that any introduction, meeting, referral or networking activity will result in a transaction or financial benefit.',
    ],
  },
  {
    number: '5',
    title: 'MEMBERSHIP APPLICATION AND APPROVAL',
    paragraphs: ['Membership shall become effective after:'],
    list: [
      'Submission of the completed membership application.',
      'Verification and/or approval by WBC.',
      'Payment of the applicable membership fee.',
      'Issuance or activation of the membership.',
    ],
    closingParagraphs: [
      'WBC reserves the right to reject an application where the applicant does not meet the applicable requirements or where legal, verification or compliance concerns arise.',
    ],
  },
  {
    number: '6',
    title: 'WBC INTERNATIONAL SHOPPING DISCOUNT POLICY – SELECTED COUNTRY ONLY',
    paragraphs: [
      'The WBC International Shopping Discount Card facility shall initially be available in Pakistan through participating corporate partners, businesses, retailers, service providers and officially approved discount arrangements.',
    ],
    subsections: [
      {
        heading: '6.1 Selected Country',
        paragraphs: ['The Shopping Discount Policy shall initially apply to participating businesses in:'],
        list: [
          'Pakistan (additional countries may be included in the future after completion of their respective operational arrangements and official announcements by WBC International).',
        ],
      },
      {
        heading: '6.2 Discount Availability',
        list: [
          'Discounts shall be available only at officially registered and approved WBC corporate partner locations.',
          'Discount percentages may vary according to business, service category and individual partner agreements.',
          'Discounts may include 5%, 10%, 15%, 20% or other special offers as agreed with participating partners.',
          'Membership does not guarantee discounts at every shop, company, hotel, hospital or service provider.',
          'Each participating partner may establish its own discount conditions and eligible products or services.',
          'Members must present a valid WBC Membership Card or approved digital QR code to access applicable discounts.',
          'Discount offers cannot be exchanged for cash unless expressly permitted by the participating partner.',
        ],
      },
      {
        heading: '6.3 Country-Specific Discount Arrangements',
        paragraphs: [
          'WBC may establish discount arrangements within Pakistan through local corporate partners, shopping centres, retailers, hotels, restaurants, educational institutions, hospitals, laboratories and other service providers.',
          'Discount availability at one participating business does not automatically guarantee discounts at another business.',
        ],
      },
      {
        heading: '6.4 International Expansion and Changes',
        paragraphs: [
          'WBC International reserves the right to introduce, expand, modify, suspend or discontinue discount facilities according to the availability of corporate partners and applicable agreements.',
          'Additional countries will be officially announced after completion of the relevant operational, administrative and legal requirements.',
        ],
      },
      {
        heading: '6.5 Important Notice',
        paragraphs: [
          'The WBC Shopping Discount Card is a membership-related benefit, not a universal discount guarantee.',
          'Discount privileges are currently intended for Pakistan only and are valid exclusively at participating businesses officially approved by WBC International.',
        ],
      },
    ],
  },
  {
    number: '7',
    title: 'MEMBERSHIP CARD AND CERTIFICATE',
    paragraphs: [
      'Where applicable, WBC may issue a physical or digital membership card or certificate.',
      'The membership card or certificate:',
    ],
    list: [
      'Remains subject to membership validity.',
      'Is non-transferable unless expressly permitted by WBC.',
      'Must not be altered, copied or misused.',
      'May be suspended or cancelled in cases of misuse or violation of WBC policies.',
    ],
  },
  {
    number: '8',
    title: 'MEMBERSHIP FEES',
    paragraphs: [
      'The membership fee is a commercial service and membership fee. It is not an investment in WBC.',
      'Payment of the membership fee does not purchase shares, create ownership rights, provide dividend entitlements or constitute a loan to WBC.',
      'Applicable taxes and payment processing charges may be payable separately.',
    ],
  },
  {
    number: '9',
    title: 'MEMBERSHIP VALIDITY AND RENEWAL',
    paragraphs: [
      'Membership shall generally remain valid for one year from its activation date unless a different period is specified in the applicable membership program.',
      'Members may renew their membership by paying the applicable renewal fee.',
      'WBC may revise renewal fees, membership benefits and service arrangements for future membership periods.',
    ],
  },
  {
    number: '10',
    title: 'CANCELLATION, SUSPENSION AND TERMINATION',
    paragraphs: ['WBC may suspend or terminate membership if a Member:'],
    list: [
      'Provides false, misleading or incomplete information.',
      'Misuses the WBC name, logo, card or documents.',
      'Engages in fraudulent, illegal or unethical activities.',
      "Damages or attempts to damage WBC's reputation.",
      'Violates these Terms & Conditions.',
      'Makes unauthorized commitments or representations on behalf of WBC.',
    ],
  },
  {
    number: '11',
    title: 'NO GUARANTEE OF BUSINESS RESULTS',
    paragraphs: ['WBC provides networking and business-support services but does not guarantee:'],
    list: [
      'Sales or profits.',
      'Investment or financing.',
      'Customers or business contracts.',
      'Employment or career placement.',
      'Immigration or visa approval.',
      'Export or import orders.',
      'Joint Venture agreements.',
      'Any specific financial return.',
    ],
    closingParagraphs: [
      'All commercial activities and decisions remain the responsibility of the parties involved.',
    ],
  },
  {
    number: '12',
    title: 'INDEPENDENT TRANSACTIONS',
    paragraphs: [
      'Members are responsible for conducting their own due diligence before entering into transactions with other Members, businesses or third parties.',
      'WBC may facilitate introductions and networking but does not automatically become a party to transactions between Members or other parties.',
    ],
  },
  {
    number: '13',
    title: 'USE OF WBC NAME AND LOGO',
    paragraphs: ['Membership does not automatically authorize a Member to:'],
    list: [
      'Issue documents on behalf of WBC.',
      'Collect money in the name of WBC.',
      'Appoint representatives or agents for WBC.',
      'Make commitments on behalf of WBC.',
      "Use WBC's name or logo for unauthorized commercial purposes.",
    ],
    closingParagraphs: ['Separate written authorization is required where applicable.'],
  },
  {
    number: '14',
    title: 'MEMBER INFORMATION AND PRIVACY',
    paragraphs: [
      'WBC may collect and use information supplied by Members for membership administration, verification, directory listing and service provision, subject to its applicable privacy policy and legal requirements.',
      'Sensitive personal information shall not be publicly displayed without the appropriate consent or lawful basis.',
    ],
  },
  {
    number: '15',
    title: 'INTELLECTUAL PROPERTY',
    paragraphs: [
      "WBC's name, trademarks, logos, website, databases, designs, publications and other intellectual property remain the property of WBC or their respective rights holders.",
      'Membership does not transfer intellectual property ownership to the Member.',
    ],
  },
  {
    number: '16',
    title: 'EVENTS AND INTERNATIONAL ACTIVITIES',
    paragraphs: [
      'WBC may organize conferences, exhibitions, trade missions, business meetings, networking events and international activities.',
      'Separate registration fees, travel expenses, accommodation costs, visa charges and other participation expenses may apply.',
      'Participation is subject to event-specific terms and availability.',
    ],
  },
  {
    number: '17',
    title: 'JOINT VENTURES AND INVESTMENT OPPORTUNITIES',
    paragraphs: [
      'WBC may facilitate potential Joint Venture, investment and strategic partnership opportunities.',
      'Such opportunities are subject to separate agreements, verification and independent due diligence.',
      'Membership alone does not provide an automatic right to participate in any investment or Joint Venture arrangement.',
    ],
  },
  {
    number: '18',
    title: 'MEMBER RESPONSIBILITIES',
    paragraphs: ['Members agree to:'],
    list: [
      'Provide accurate and truthful information.',
      'Comply with applicable laws and regulations.',
      'Maintain professional and ethical conduct.',
      'Respect other Members and business partners.',
      'Avoid fraudulent, misleading or unauthorized representations.',
      'Pay applicable fees on time.',
      'Follow WBC policies and membership requirements.',
    ],
  },
  {
    number: '19',
    title: 'NON-REFUNDABLE AND NON-TRANSFERABLE FEES',
    paragraphs: [
      'Membership fees, application fees, registration fees and processing fees are non-refundable and non-transferable, subject to applicable mandatory laws.',
      'Non-use of membership benefits or non-participation in events does not by itself create a right to a refund.',
      'Nothing in this clause excludes any refund or remedy that cannot lawfully be excluded under applicable law.',
    ],
  },
  {
    number: '20',
    title: 'COMPLAINTS AND DISPUTES',
    paragraphs: [
      "Members may submit complaints through WBC's official communication channels.",
      'WBC will make reasonable efforts to resolve complaints amicably.',
      'Any dispute that cannot be resolved amicably shall be handled in accordance with the applicable laws and jurisdiction specified in this Agreement or a separate written agreement.',
    ],
  },
  {
    number: '21',
    title: 'AMENDMENTS AND POLICY UPDATES',
    paragraphs: [
      'WBC may update membership benefits, operational procedures, pricing structures, discount arrangements and commercial policies from time to time.',
      'Updated terms or policies shall be communicated through appropriate official channels.',
    ],
  },
  {
    number: '22',
    title: 'GOVERNING LAW',
    paragraphs: [
      'This Agreement shall be interpreted subject to the applicable laws of the Islamic Republic of Pakistan, unless a separate written agreement expressly provides otherwise and such arrangement is legally valid.',
    ],
  },
  {
    number: '23',
    title: 'ENTIRE AGREEMENT',
    paragraphs: [
      'These Terms & Conditions, together with the membership application, applicable fee schedule, invoice, card terms and relevant WBC policies, constitute the understanding between WBC and the Member concerning the membership.',
    ],
  },
  {
    number: '24',
    title: 'MEMBER DECLARATION',
    paragraphs: ['I/We confirm that:'],
    list: [
      'The information provided in the membership application is true and accurate.',
      'I/We have read and understood these Terms & Conditions.',
      'I/We understand that WBC Membership is a commercial service and does not provide shareholding or ownership in WBC.',
      'I/We understand that WBC does not guarantee business profits, investments, employment, contracts or financial returns.',
      'I/We agree to comply with applicable laws and WBC policies.',
      'I/We understand that Shopping Discount Card benefits are available only through participating businesses officially approved by WBC in Pakistan, subject to availability and applicable partner conditions.',
    ],
  },
];
