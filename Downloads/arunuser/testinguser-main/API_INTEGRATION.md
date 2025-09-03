# API Integration Documentation

## Overview
This document describes the backend API integration for the Roqet customer app. The integration uses Clerk for authentication and communicates with the backend at `https://roqet-production.up.railway.app`.

## Configuration

### Base URL
- **Development & Production**: `https://roqet-production.up.railway.app`

### Endpoints
- **User Registration**: `POST /users/createUsers`

## Implementation Details

### 1. API Configuration (`src/utils/api.ts`)
- Centralized API configuration with environment-specific settings
- JWT token generation with `userType: 'customer'`
- Token caching prevention to avoid stale tokens
- Form-encoded request body matching Postman example

### 2. Custom Hook (`src/hooks/useAPI.ts`)
- React hook for API operations
- Integrated with Clerk authentication
- Error handling and loading states
- Automatic token generation

### 3. Environment Configuration (`src/constants/Config.ts`)
- Environment-specific API settings
- JWT configuration constants
- Development vs Production detection

## Usage

### User Registration Flow
1. User completes Clerk authentication (phone verification)
2. User provides first name and last name
3. User metadata updated with `type: 'customer'`
4. App generates custom JWT using `my_app_token` template
5. JWT contains `userType: 'customer'` from metadata
6. Backend API call to create user
7. Success/error handling

### Code Example
```typescript
import { useAPI } from '../hooks/useAPI';

const { createUser, isLoading, error } = useAPI();

const handleRegistration = async () => {
  const response = await createUser();
  if (response) {
    console.log('User created:', response);
  }
};
```

## JWT Token Configuration

### Token Template
- **Template**: `my_app_token` (custom Clerk template)
- **Skip Cache**: `true` (prevents cached tokens)
- **User Type**: `customer` (from `user.unsafe_metadata.type`)
- **Template Claims**:
  ```json
  {
    "lastName": "{{user.last_name}}",
    "userType": "{{user.unsafe_metadata.type}}",
    "firstName": "{{user.first_name}}",
    "phoneNumber": "{{user.primary_phone_number}}"
  }
  ```

### Token Storage
- Tokens are stored in AsyncStorage to prevent caching issues
- Old tokens are cleared before generating new ones
- Each API call generates a fresh token

## Request Format

### User Creation Request
```http
POST /users/createUsers
Content-Type: application/x-www-form-urlencoded

token=eyJhbGciOiJSUzI1NilsImNhdCI6ImNsX0I3ZDR...
```

### Response Format
```json
{
  "status": 201,
  "message": "User created successfully",
  "data": {
    "id": 10,
    "clerkUserId": "user_2ztyMblLMi5aDdfX9MQUS0TFG0h",
    "email": null,
    "phoneNumber": "{{user.phone_number}}",
    "firstName": "Kumar",
    "lastName": "Arun",
    "profileImage": null,
    "userType": "customer",
    "dateOfBirth": null,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Testing

### API Test Screen
- Located at: `src/screens/debug/ApiTestScreen.tsx`
- Tests token generation and user creation
- Shows API configuration and results
- Useful for debugging API issues

### Manual Testing
1. Navigate to the API Test screen
2. Ensure user is signed in with Clerk
3. Click "Test API Connection"
4. Review results and token preview

## Error Handling

### Common Errors
- **Authentication not available**: Clerk not initialized
- **User not signed in**: User needs to complete Clerk flow
- **Token generation failed**: Clerk configuration issue
- **HTTP errors**: Backend server issues

### Error Recovery
- Clear stored tokens and retry
- Check network connectivity
- Verify Clerk configuration
- Review backend server status

## Development vs Production

### Environment Detection
- Uses `__DEV__` flag to detect environment
- Same API URL for both environments
- Different logging levels

### Build Configuration
- Works in development mode
- Works in production APK builds
- No environment-specific code changes needed

## Security Considerations

### Token Management
- Tokens are generated fresh for each request
- No token caching to prevent reuse
- Tokens include `userType: 'customer'` claim
- Tokens are stored securely in AsyncStorage

### Request Security
- HTTPS only
- Form-encoded requests (matching backend expectation)
- Proper error handling without exposing sensitive data

## Troubleshooting

### Token Issues
1. Check Clerk configuration in `app.json`
2. Verify JWT template exists in Clerk dashboard
3. Clear stored tokens and retry
4. Check network connectivity

### API Issues
1. Verify backend server is running
2. Check API endpoint URL
3. Review request format matches Postman
4. Check server logs for errors

### Integration Issues
1. Ensure user completes Clerk authentication
2. Verify user has `userType: 'customer'` in metadata
3. Check all required fields are provided
4. Review console logs for detailed errors

## Next Steps

After successful user registration integration:
1. Test with real user data
2. Add additional endpoints as needed
3. Implement error recovery mechanisms
4. Add retry logic for failed requests
5. Consider implementing request queuing 