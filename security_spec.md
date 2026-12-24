# Security Specification — WBC International Admin Media Portal

## 1. Data Invariants
1. Default-deny catch-all closes all unlisted paths.
2. Only verified administrators (`request.auth.token.email_verified == true` AND either bootstrapped email `wbcisd@gmail.com` or matching document in `/admins/{uid}`) may create, update, or delete `/mediaItems/{itemId}`.
3. Public unauthenticated visitors may `get` or `list` `/mediaItems` ONLY when `resource.data.isActive == true`. Draft/hidden media items (`isActive == false`) are readable exclusively by admins.
4. No user can self-assign admin privileges in `/admins/{adminUid}`. Only the bootstrapped admin (`wbcisd@gmail.com`, verified email) may grant or revoke other admin UIDs.
5. `mediaUrl` must strictly match `^https?://.+` and be <= 1000 chars (no `javascript:` URLs, no base64 blobs stored inside Firestore documents).
6. `uploadedByUid` and `createdAt` are immutable on update; `createdAt` and `updatedAt` must match `request.time`.
7. Document IDs match `^[a-zA-Z0-9_\-]+$` and are <= 128 characters.

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Fail with PERMISSION_DENIED)
1. **Unauthenticated media create**: Anonymous client attempts `create /mediaItems/test1` -> DENIED.
2. **Non-admin verified user create**: Signed-in non-admin attempts `create /mediaItems/test2` -> DENIED.
3. **Spoofed unverified admin email**: Token has `email: "wbcisd@gmail.com"` and `email_verified: false` -> DENIED.
4. **Shadow field injection on create**: Admin sends extra `"isFeatured": true` ghost field -> DENIED (`hasOnly`).
5. **Shadow field injection on update**: Admin updates `title` + ghost field `"views": 9999` -> DENIED (`affectedKeys().hasOnly`).
6. **Malicious JavaScript URL**: Admin submits `mediaUrl: "javascript:alert(1)"` -> DENIED (`matches('^https?://.+')`).
7. **Base64 blob stuffing**: Admin submits 200KB `data:image/png;base64,...` in `mediaUrl` -> DENIED (`size() <= 1000` + `^https?://`).
8. **Slot enum poisoning**: Admin submits `slotId: "invalid-slot"` -> DENIED.
9. **UID spoofing on create**: Admin submits `uploadedByUid: "another-uid"` -> DENIED.
10. **Immutable field tampering**: Admin updates `createdAt` or `uploadedByUid` -> DENIED.
11. **Non-admin reading hidden draft**: Visitor runs `list /mediaItems` without `where('isActive', '==', true)` or reads draft doc -> DENIED.
12. **Self-promotion in `/admins`**: Non-admin calls `set /admins/{ownUid}` with `role: "admin"` -> DENIED.
