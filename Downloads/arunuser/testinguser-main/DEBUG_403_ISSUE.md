# Debugging 403 Issue with /rides/rideRequest Endpoint

## Problem Summary
- Frontend (APK preview build) gets 403 Forbidden from `/rides/rideRequest`
- Postman and API testing tools work fine (200 OK)
- Database shows ride data is created despite 403
- Socket.IO works simultaneously

## Root Cause Analysis

The issue appears to be related to JWT authentication differences between:
1. **Frontend (APK)**: Uses Clerk's `getToken()` with `skipCache: true`
2. **Postman**: Uses manually generated JWT tokens

## Debugging Steps

### 1. Test Authentication Endpoint
First, test the new authentication endpoint to verify JWT verification:

```bash
# Test with Postman
GET https://roqet-production.up.railway.app/rides/test-auth
Authorization: Bearer <your-jwt-token>
```

### 2. Check Backend Logs
Look for these log messages in Railway logs:

```
🔍 Auth Filter - Path: /rides/rideRequest
🔍 Auth Filter - User-Agent: RoqetApp/1.0
🔍 Auth Filter - Authorization header present: true
🔍 Auth Filter - Token length: <length>
🔍 Auth Filter - Token prefix: <prefix>...
⏳ JWT Utils - Verifying JWT token...
✅ JWT Utils - Token verified successfully
✅ Auth Filter - JWT verified successfully
✅ Auth Filter - Clerk User ID: <user-id>
✅ Auth Filter - User Type: customer
```

### 3. Frontend Debugging
Use the new "Test Authentication" button in the API Test Screen to verify:
- JWT token generation
- Authentication with backend
- Token content validation

### 4. Environment Variables
Check if the Clerk JWKS URL is correct:

```bash
# Current hardcoded URL
https://useful-flamingo-41.clerk.accounts.dev/.well-known/jwks.json

# Set environment variable if different
CLERK_JWKS_URL=https://your-clerk-instance.clerk.accounts.dev/.well-known/jwks.json
```

## Potential Solutions

### Solution 1: Fix JWT Template
Ensure your Clerk JWT template includes all required claims:

```json
{
  "sub": "{{user.id}}",
  "userType": "{{user.unsafe_metadata.type}}",
  "firstName": "{{user.first_name}}",
  "lastName": "{{user.last_name}}",
  "phoneNumber": "{{user.phone_numbers.[0].phone_number}}",
  "email": "{{user.email_addresses.[0].email_address}}",
  "iss": "https://useful-flamingo-41.clerk.accounts.dev",
  "iat": "{{iat}}",
  "exp": "{{exp}}"
}
```

### Solution 2: Update JWKS URL
If your Clerk instance is different, update the environment variable:

```bash
# In Railway environment variables
CLERK_JWKS_URL=https://your-actual-clerk-instance.clerk.accounts.dev/.well-known/jwks.json
```

### Solution 3: Frontend Token Handling
Try different token generation approaches:

```javascript
// Option 1: Without skipCache
const token = await getToken({
  template: 'my_app_token',
  skipCache: false,
});

// Option 2: With different template
const token = await getToken({
  template: 'default',
});

// Option 3: Direct token
const token = await getToken();
```

## Testing Commands

### Test with curl
```bash
# Get a fresh JWT from your app
# Then test with curl
curl -X GET "https://roqet-production.up.railway.app/rides/test-auth" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "User-Agent: RoqetApp/1.0"
```

### Test ride request
```bash
curl -X POST "https://roqet-production.up.railway.app/rides/rideRequest" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -H "User-Agent: RoqetApp/1.0" \
  -d '{
    "clerkUserId": "user_30XWz17afLiudEwGsheHTJLwxsh",
    "pickupLatitude": 17.385044,
    "pickupLongitude": 78.486671,
    "dropLatitude": 17.425448,
    "dropLongitude": 78.429417,
    "vehicleType": "BIKE",
    "notes": "Test ride request"
  }'
```

## Expected Behavior After Fix

1. **Frontend**: Should receive 200 OK instead of 403
2. **Backend Logs**: Should show successful JWT verification
3. **Database**: Ride data should be created
4. **Socket.IO**: Should emit events normally

## Next Steps

1. Deploy the backend changes to Railway
2. Test the authentication endpoint first
3. Check Railway logs for detailed JWT verification messages
4. Test the ride request endpoint
5. If still failing, check the specific error messages in logs

## Monitoring

Watch these Railway log patterns:
- `🔍 Auth Filter -` messages for request details
- `⏳ JWT Utils -` messages for token verification
- `✅` messages for successful operations
- `❌` messages for failures 