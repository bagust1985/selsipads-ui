# Admin API v0 - Manual Testing Guide

Quick guide for testing admin endpoints manually.

## Prerequisites

1. **Server Running:** `npm run dev` in backend
2. **Database:** PostgreSQL with migrations applied
3. **Auth Session:** Login first to get session cookie

## Quick Test Commands

### 1. Login First (Get Session Cookie)

```bash
# Login with wallet signature
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"walletAddress":"YOUR_WALLET","signature":"YOUR_SIGNATURE"}' \
  -c cookies.txt
```

### 2. Dashboard Overview

```bash
curl -X GET http://localhost:3001/api/admin/overview \
  -b cookies.txt | jq '.'
```

**Expected Response:**
```json
{
  "presales": { "draft": 0, "submitted": 0, "active": 0 },
  "users": { "total": 1, "buyers": 0 },
  "rewards": { "pending": 0 }
}
```

### 3. List KYC Submissions

```bash
curl -X GET "http://localhost:3001/api/admin/kyc?status=under_review" \
  -b cookies.txt | jq '.'
```

### 4. KYC Detail

```bash
# Replace KYC_ID with actual ID
curl -X GET http://localhost:3001/api/admin/kyc/KYC_ID \
  -b cookies.txt | jq '.'
```

### 5. Approve KYC

```bash
curl -X POST http://localhost:3001/api/admin/kyc/KYC_ID/review \
  -b cookies.txt \
  -H "Content-Type: application/json" \
  -d '{"action":"approve","note":"Approved via admin panel"}' | jq '.'
```

**Expected Response:**
```json
{ "success": true }
```

### 6. List Presales

```bash
curl -X GET "http://localhost:3001/api/admin/presales?status=submitted" \
  -b cookies.txt | jq '.'
```

### 7. Presale Detail

```bash
curl -X GET http://localhost:3001/api/admin/presales/PRESALE_ID \
  -b cookies.txt | jq '.'
```

**Expected Response:**
```json
{
  "presale": { ... },
  "creator": { "id": "...", "username": "...", "walletAddress": "..." },
  "kyc": { "status": "approved" },
  "documents": [...]
}
```

### 8. Approve Presale

```bash
curl -X POST http://localhost:3001/api/admin/presales/PRESALE_ID/review \
  -b cookies.txt \
  -H "Content-Type: application/json" \
  -d '{"action":"approve","note":"All requirements met"}' | jq '.'
```

### 9. List Documents

```bash
curl -X GET http://localhost:3001/api/admin/presales/PRESALE_ID/documents \
  -b cookies.txt | jq '.'
```

### 10. Approve Document

```bash
curl -X POST http://localhost:3001/api/admin/documents/DOC_ID/review \
  -b cookies.txt \
  -H "Content-Type: application/json" \
  -d '{"action":"approve","note":"Document verified"}' | jq '.'
```

### 11. Inspect User

```bash
curl -X GET http://localhost:3001/api/admin/users/USER_ID \
  -b cookies.txt | jq '.'
```

**Expected Response:**
```json
{
  "user": { "id": "...", "username": "...", "walletAddress": "..." },
  "kyc": { "status": "approved" },
  "presales": { "created": 2, "joined": 5 },
  "referrals": 3,
  "xp": 1250
}
```

### 12. List Alpha Posts

```bash
curl -X GET "http://localhost:3001/api/admin/alpha/posts?limit=10" \
  -b cookies.txt | jq '.'
```

### 13. Hide Post (Soft)

```bash
curl -X POST http://localhost:3001/api/admin/alpha/POST_ID/hide \
  -b cookies.txt | jq '.'
```

### 14. Emergency Lock

```bash
# Enable
curl -X POST http://localhost:3001/api/admin/emergency/lock \
  -b cookies.txt \
  -H "Content-Type: application/json" \
  -d '{"enabled":true}' | jq '.'

# Check status
curl -X GET http://localhost:3001/api/admin/emergency/lock \
  -b cookies.txt | jq '.'

# Disable
curl -X POST http://localhost:3001/api/admin/emergency/lock \
  -b cookies.txt \
  -H "Content-Type: application/json" \
  -d '{"enabled":false}' | jq '.'
```

## Audit Log Verification

All admin actions are logged to console with `[ADMIN_AUDIT]` prefix.

**Check logs:**
```bash
# In server terminal, you should see:
[ADMIN_AUDIT] {"adminId":"user-123","action":"kyc_approve","targetType":"kyc","targetId":"kyc-456","metadata":{"note":"...","newStatus":"approved"},"timestamp":"2025-12-27T14:30:00.000Z"}
```

## Validation Tests

### Test 1: KYC Review Validation

```bash
# Try to review already-reviewed KYC (should fail)
curl -X POST http://localhost:3001/api/admin/kyc/APPROVED_KYC_ID/review \
  -b cookies.txt \
  -H "Content-Type: application/json" \
  -d '{"action":"approve"}' | jq '.'

# Expected: { "error": "Can only review KYC in under_review status" }
```

### Test 2: Presale Approval Without KYC

```bash
# Try to approve presale without approved KYC (should fail)
curl -X POST http://localhost:3001/api/admin/presales/PRESALE_ID/review \
  -b cookies.txt \
  -H "Content-Type: application/json" \
  -d '{"action":"approve"}' | jq '.'

# Expected: { "error": "KYC must be approved" }
```

### Test 3: Invalid Action

```bash
# Try invalid action
curl -X POST http://localhost:3001/api/admin/kyc/KYC_ID/review \
  -b cookies.txt \
  -H "Content-Type: application/json" \
  -d '{"action":"invalid"}' | jq '.'

# Expected: { "error": "Invalid action" }
```

## Test Flows

### Complete KYC → Presale Approval Flow

1. **Create KYC submission** (via user endpoint)
2. **List pending KYCs:** `GET /api/admin/kyc?status=under_review`
3. **View KYC detail:** `GET /api/admin/kyc/:kycId`
4. **Approve KYC:** `POST /api/admin/kyc/:kycId/review` with `action: approve`
5. **Create presale** (via user endpoint)
6. **Upload documents** (via user endpoint)
7. **Submit presale** (via user endpoint)
8. **List documents:** `GET /api/admin/presales/:id/documents`
9. **Approve each document:** `POST /api/admin/documents/:docId/review`
10. **Approve presale:** `POST /api/admin/presales/:id/review` with `action: approve`
11. **Verify status:** Presale should be `ready_to_launch`

## Error Responses

All errors return minimal responses:

```json
{ "error": "Not found" }
{ "error": "Forbidden" }
{ "error": "Invalid action" }
{ "error": "KYC must be approved" }
{ "error": "All documents must be approved" }
```

## Notes

- All endpoints require authentication (`requireSession`)
- All endpoints require admin role (`requireAdmin`)
- Currently, all authenticated users are treated as admin (placeholder)
- Add `role` field to User model for proper RBAC
- Audit logs are console-only (move to DB/external service in production)
