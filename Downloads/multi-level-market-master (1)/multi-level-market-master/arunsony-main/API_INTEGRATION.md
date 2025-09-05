# Frontend-Backend Integration Guide

This document explains how the React Native frontend (`arunsony-main`) is integrated with the Spring Boot backend (`multi-level-market-master`).

## Backend URL
- **Base URL**: `https://mlm-production.up.railway.app`
- **Status**: ✅ Deployed and running on Railway

## API Endpoints

### User Management
- **POST** `/api/users/register` - User registration
- **POST** `/api/users/login` - User login
- **POST** `/api/users/verify-otp` - OTP verification
- **GET** `/api/users/profile` - Get user profile

### Products
- **GET** `/api/items` - Get all products
- **GET** `/api/items/{id}` - Get product by ID

### Referrals
- **GET** `/api/referrals` - Get user referrals
- **GET** `/api/referral-tiers` - Get referral tiers

### Wallet & Transactions
- **GET** `/api/wallet` - Get wallet information
- **GET** `/api/wallet-transactions` - Get transaction history

### Earnings
- **GET** `/api/earnings` - Get earnings information
- **GET** `/api/commissions` - Get commission details

## Frontend Integration

### 1. API Configuration (`src/api/config.ts`)
- Centralized configuration for all API endpoints
- Helper functions for building URLs and headers
- Authentication token handling

### 2. User Service (`src/api/userService.ts`)
- User registration with backend API
- Login integration
- OTP verification
- Profile management

### 3. Product Service (`src/api/productService.ts`)
- Fetch products from backend
- Product details
- Error handling and fallbacks

### 4. Authentication Context (`components/AuthContext.tsx`)
- Updated to handle real authentication tokens
- Token storage in AsyncStorage
- Session management

### 5. Updated Screens
- **JoinScreen**: Integrated with registration API
- **LoginScreen**: Integrated with login API
- **OtpVerificationScreen**: New screen for OTP verification
- **ProductsScreen**: Integrated with products API

## Data Flow

### Registration Flow
1. User fills registration form in `JoinScreen`
2. Data sent to `/api/users/register`
3. Backend sends OTP to user's email
4. User navigated to `OtpVerificationScreen`
5. User enters OTP and verifies account
6. Account activated, user can login

### Login Flow
1. User enters credentials in `LoginScreen`
2. Data sent to `/api/users/login`
3. Backend validates credentials
4. Returns JWT token and user data
5. Token stored in AsyncStorage
6. User authenticated and redirected to main app

### Products Flow
1. `ProductsScreen` loads and calls `/api/items`
2. Backend returns product list
3. Products displayed in UI
4. Fallback to mock data if API fails

## Error Handling

- Network error handling
- API response validation
- User-friendly error messages
- Retry mechanisms for failed requests
- Fallback to mock data when needed

## Security Features

- JWT token authentication
- Secure token storage
- Automatic token inclusion in API requests
- Session timeout management

## Testing

The integration has been tested with Postman:
- ✅ Registration endpoint working
- ✅ OTP sent successfully
- ✅ Backend responding correctly

## Next Steps

1. **Complete API Integration**: Add remaining endpoints (referrals, wallet, earnings)
2. **Real-time Updates**: Implement WebSocket for live data
3. **Offline Support**: Add offline caching and sync
4. **Push Notifications**: Integrate with backend notification system
5. **Payment Integration**: Connect with payment gateways

## Troubleshooting

### Common Issues
1. **Network Errors**: Check backend URL and internet connection
2. **Authentication Errors**: Verify token storage and expiration
3. **API Response Errors**: Check backend logs and response format

### Debug Mode
Enable console logging to see API requests and responses:
```typescript
console.log('API Response:', response);
```

## Dependencies

- `@react-native-async-storage/async-storage` - Token storage
- Built-in `fetch` API - HTTP requests
- React Navigation - Screen navigation
- React Context - State management
