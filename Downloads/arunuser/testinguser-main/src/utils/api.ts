import AsyncStorage from '@react-native-async-storage/async-storage';
import { getCurrentAPIConfig, JWT_CONFIG } from '../constants/Config';
import { verifyJWTContent, extractUserInfoFromJWT } from './jwtDecoder';
import { ensureUserMetadata } from './userMetadata';

// API Configuration
export const API_CONFIG = {
  ...getCurrentAPIConfig(),
  ENDPOINTS: {
    CREATE_USER: '/users/createUsers',
    GET_USER_BY_CLERK_ID: '/users/getUserByClerkUserId',
    RIDE_REQUEST: '/rides/rideRequest',
  },
};

// Custom JWT Token with userType as customer
export const generateCustomJWT = async (getToken: (options?: any) => Promise<string | null>): Promise<string> => {
  try {
    console.log('Generating FRESH JWT with userType as customer...');
    
    // ALWAYS generate a fresh JWT (like Postman does)
    console.log('Generating FRESH JWT with template: my_app_token');
    const token = await getToken({
      template: 'my_app_token',
      skipCache: true, // ALWAYS skip cache to get fresh token
    });

    if (!token) {
      throw new Error('Failed to generate JWT token');
    }

    console.log('✅ FRESH JWT Token generated successfully');
    console.log('JWT Token preview:', token.substring(0, 50) + '...');
    
    // Verify JWT content
    const hasUserType = verifyJWTContent(token);
    if (!hasUserType) {
      console.warn('⚠️ JWT does not contain userType as customer - this may cause API issues');
      console.warn('Please ensure user metadata has type: "customer" set');
    }
    
    // Extract and log user info
    const userInfo = extractUserInfoFromJWT(token);
    console.log('JWT User Info:', userInfo);
    
    // DON'T store the token - always generate fresh (like Postman)
    // This ensures we get a new token for each request
    
    return token;
  } catch (error) {
    console.error('Error generating custom JWT:', error);
    throw error;
  }
};

// Get stored JWT token
export const getStoredJWT = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem('custom_jwt_token');
  } catch (error) {
    console.error('Error getting stored JWT:', error);
    return null;
  }
};

// Clear stored JWT token
export const clearStoredJWT = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem('custom_jwt_token');
  } catch (error) {
    console.error('Error clearing stored JWT:', error);
  }
};

// API Response Types
export interface CreateUserRequest {
  token: string;
}

export interface CreateUserResponse {
  status: number;
  message: string;
  data: {
    id: number;
    clerkUserId: string;
    email: string | null;
    phoneNumber: string;
    firstName: string;
    lastName: string;
    profileImage: string | null;
    userType: string;
    dateOfBirth: string | null;
    createdAt: string;
    updatedAt: string;
  };
}

export interface GetUserProfileResponse {
  status: number;
  message: string;
  data: {
    id: number;
    clerkUserId: string;
    email: string | null;
    phoneNumber: string;
    firstName: string;
    lastName: string;
    profileImage: string | null;
    userType: string;
    dateOfBirth: string | null;
    gender: string | null;
    userEmergencyContactName: string | null;
    userEmergencyContactNumber: string | null;
    referralCode: string | null;
    referredBy: string | null;
    createdAt: string;
    updatedAt: string;
  };
}

export interface RideRequestRequest {
  clerkUserId: string;
  pickupLatitude: number;
  pickupLongitude: number;
  dropLatitude: number;
  dropLongitude: number;
  vehicleType: string;
  notes?: string;
  fare?: number; // Optional fare field in case backend expects it
}

export interface RideRequestResponse {
  id: number;
  user: {
    id: number;
    clerkUserId: string;
    email: string | null;
    phoneNumber: string;
    firstName: string;
    lastName: string;
    profileImage: string | null;
    userType: string;
  };
  clerkDriverId: string | null;
  pickupLatitude: number;
  pickupLongitude: number;
  dropLatitude: number;
  dropLongitude: number;
  status: string;
  vehicleType: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  fare: number;
  paymentStatus: string;
  paymentMode: string | null;
}

// API Error Types
export interface APIError {
  status: number;
  message: string;
  error?: string;
}

// Generic API request function
export const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const url = `${API_CONFIG.BASE_URL}${endpoint}`;
  
  const defaultHeaders: Record<string, string> = {
    'Accept': 'application/json',
  };

  // Only add Content-Type if not already provided and not using FormData
  if (!options.headers || !('Content-Type' in options.headers)) {
    if (!(options.body instanceof FormData)) {
      defaultHeaders['Content-Type'] = 'application/json';
    }
  }

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
      'X-Request-ID': `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    },
  };

  try {
    console.log(`🚀 API Request: ${options.method || 'GET'} ${url}`);
    console.log(`🔍 API Request Headers:`, JSON.stringify(config.headers, null, 2));
    console.log(`📦 API Request Body:`, config.body);
    console.log(`⏰ API Request Timestamp:`, new Date().toISOString());
    
    const response = await fetch(url, config);
    const responseText = await response.text();
    
    console.log(`📡 API Response Status: ${response.status}`);
    console.log(`📡 API Response Headers:`, Object.fromEntries(response.headers.entries()));
    console.log(`📡 API Response Body: ${responseText}`);
    
    if (!response.ok) {
      // Special handling for 403 errors - check if we got valid data despite the status
      if (response.status === 403) {
        console.warn('⚠️ Received 403 error, but checking if we got valid data...');
        
        // Check if the response contains valid JSON data despite 403 status
        if (responseText && responseText.trim()) {
          try {
            const parsedData = JSON.parse(responseText);
            // Check if the parsed data looks like a valid ride response
            if (parsedData && typeof parsedData === 'object' && parsedData.id) {
              console.log('✅ Got valid ride data despite 403 status, using it:', parsedData);
              return parsedData as T;
            }
            // Also check for other valid response structures
            if (parsedData && typeof parsedData === 'object' && (parsedData.status || parsedData.message)) {
              console.log('✅ Got valid response data despite 403 status, using it:', parsedData);
              return parsedData as T;
            }
          } catch (parseError) {
            console.log('❌ Response is not valid JSON, will retry...');
          }
        }
        
        console.warn('⚠️ No valid data in 403 response, retrying after delay...');
        // Wait 1 second and retry (reduced from 2s since backend seems to have intermittent issues)
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        console.log('🔄 Retrying API request...');
        const retryResponse = await fetch(url, config);
        const retryResponseText = await retryResponse.text();
        
        console.log(`🔄 Retry API Response Status: ${retryResponse.status}`);
        console.log(`🔄 Retry API Response: ${retryResponseText}`);
        
        if (retryResponse.ok) {
          try {
            const retryData = JSON.parse(retryResponseText);
            console.log('✅ Retry successful:', retryData);
            return retryData as T;
          } catch (parseError) {
            console.error('❌ Failed to parse retry response:', parseError);
            throw new Error(`HTTP ${retryResponse.status}: ${retryResponseText}`);
          }
        } else {
          console.error('❌ Retry also failed with status:', retryResponse.status);
          throw new Error(`HTTP ${retryResponse.status}: ${retryResponseText}`);
        }
      }
      
      // For other error statuses, throw immediately
      throw new Error(`HTTP ${response.status}: ${responseText}`);
    }
    
    // Success case
    if (responseText && responseText.trim()) {
      try {
        const data = JSON.parse(responseText);
        console.log('✅ API request successful:', data);
        return data as T;
      } catch (parseError) {
        console.error('❌ Failed to parse response:', parseError);
        throw new Error(`Invalid JSON response: ${responseText}`);
      }
    } else {
      console.log('✅ API request successful (empty response)');
      return {} as T;
    }
    
  } catch (error) {
    console.error('❌ API request failed:', error);
    throw error;
  }
};

// User Registration API Service
export const userAPI = {

  // Test authentication endpoint
  testAuth: async (getToken: (options?: any) => Promise<string | null>): Promise<any> => {
    try {
      console.log('🔐 API: Testing authentication...');
      
      // Use the same token generation approach that worked
      let token = null;
      
      // Try multiple approaches to get a valid token
      try {
        token = await getToken({
          template: 'my_app_token',
          skipCache: true,
        });
        console.log('🔐 API: Token generated with skipCache: true');
      } catch (error) {
        console.warn('🔐 API: Failed to generate token with skipCache: true, trying without...');
        try {
          token = await getToken({
            template: 'my_app_token',
            skipCache: false,
          });
          console.log('🔐 API: Token generated with skipCache: false');
        } catch (error2) {
          console.warn('🔐 API: Failed to generate token with skipCache: false, trying default...');
          token = await getToken();
          console.log('🔐 API: Token generated with default settings');
        }
      }
      
      if (!token) {
        throw new Error('Failed to generate JWT token');
      }
      
      console.log('🔐 API: Using token:', token.substring(0, 20) + '...');
      
      // Test the auth endpoint
      const response = await apiRequest<any>(
        '/rides/test-auth',
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json',
            'User-Agent': 'RoqetApp/1.0',
          },
        }
      );
      
      console.log('🔐 API: Auth test successful:', response);
      return response;
      
    } catch (error) {
      console.error('🔐 API: Auth test failed:', error);
      throw error;
    }
  },

  // Create user
  createUser: async (getToken: (options?: any) => Promise<string | null>, user?: any): Promise<CreateUserResponse> => {
    try {
      // During registration, user object might not be available, so we skip metadata setting
      // The JWT will be generated from the session which should have the correct userType
      if (user) {
        console.log('API: Ensuring user metadata is set...');
        const metadataSet = await ensureUserMetadata(user);
        if (!metadataSet) {
          throw new Error('Failed to set user metadata');
        }
        console.log('API: User metadata set successfully');
        
        // Wait for metadata to propagate
        await new Promise(resolve => setTimeout(resolve, 500));
      } else {
        console.log('API: No user object available, proceeding with session JWT...');
      }
      
      // Generate FRESH JWT token (like Postman does)
      const token = await getToken({
        template: 'my_app_token',
        skipCache: true, // ALWAYS skip cache for fresh token
      });
      
      if (!token) {
        throw new Error('Failed to generate fresh JWT token');
      }
      
      console.log('Creating user with FRESH token:', token.substring(0, 20) + '...');
      
      // Use BOTH Authorization header AND FormData with token in body
      const formData = new FormData();
      formData.append('token', token);
      
      const response = await apiRequest<CreateUserResponse>(
        API_CONFIG.ENDPOINTS.CREATE_USER,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json',
            // Don't set Content-Type - let fetch set it for FormData
          },
          body: formData,
        }
      );
      
      console.log('User created successfully:', response);
      return response;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  // Get user profile by Clerk User ID
  getUserProfile: async (getToken: (options?: any) => Promise<string | null>, clerkUserId: string): Promise<GetUserProfileResponse> => {
    try {
      // Generate FRESH JWT token (like Postman does)
      const token = await getToken({
        template: 'my_app_token',
        skipCache: true, // ALWAYS skip cache for fresh token
      });
      
      if (!token) {
        throw new Error('Failed to generate fresh JWT token');
      }
      
      console.log('Getting user profile for clerkUserId:', clerkUserId);
      console.log('Using FRESH token:', token.substring(0, 20) + '...');
      
      // Use Authorization header for GET request
      const response = await apiRequest<GetUserProfileResponse>(
        `${API_CONFIG.ENDPOINTS.GET_USER_BY_CLERK_ID}/${clerkUserId}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json',
          },
        }
      );
      
      console.log('User profile retrieved successfully:', response);
      return response;
    } catch (error) {
      console.error('Error getting user profile:', error);
      throw error;
    }
  },

  // Request a ride
  requestRide: async (getToken: (options?: any) => Promise<string | null>, rideData: RideRequestRequest): Promise<RideRequestResponse> => {
    try {
      console.log('🚗 API: Starting ride request with FRESH JWT...');
      console.log('🚗 API: Ride data:', rideData);
      
      // Try multiple approaches to get a valid token
      let token = null;
      
      // Approach 1: Try with skipCache: true
      try {
        token = await getToken({
          template: 'my_app_token',
          skipCache: true,
        });
        console.log('🚗 API: Token generated with skipCache: true');
      } catch (error) {
        console.warn('🚗 API: Failed to generate token with skipCache: true, trying without...');
      }
      
      // Approach 2: Try without skipCache if first approach failed
      if (!token) {
        try {
          token = await getToken({
            template: 'my_app_token',
            skipCache: false,
          });
          console.log('🚗 API: Token generated with skipCache: false');
        } catch (error) {
          console.warn('🚗 API: Failed to generate token with skipCache: false, trying default...');
        }
      }
      
      // Approach 3: Try default token generation
      if (!token) {
        try {
          token = await getToken();
          console.log('🚗 API: Token generated with default settings');
        } catch (error) {
          console.warn('🚗 API: Failed to generate token with default settings');
        }
      }
      
      if (!token) {
        throw new Error('Failed to generate JWT token after multiple attempts');
      }
      
      console.log('🚗 API: Using token:', token.substring(0, 20) + '...');
      console.log('🚗 API: Token length:', token.length);
      
      // Verify JWT content before making request
      const jwtContent = extractUserInfoFromJWT(token);
      console.log('🚗 API: JWT verification for ride request:', jwtContent);
      
      if (!jwtContent || jwtContent.userType !== 'customer') {
        throw new Error('JWT does not contain valid userType: customer');
      }
      
      // Make the API request with fresh token (like Postman)
      console.log('🚗 API: Making ride request with JWT...');
      
      const requestBody = {
        clerkUserId: rideData.clerkUserId,
        pickupLatitude: rideData.pickupLatitude,
        pickupLongitude: rideData.pickupLongitude,
        dropLatitude: rideData.dropLatitude,
        dropLongitude: rideData.dropLongitude,
        vehicleType: rideData.vehicleType,
        notes: rideData.notes || '',
        fare: rideData.fare, // Include the fare field
      };
      
      console.log('🚗 API: Request body:', JSON.stringify(requestBody, null, 2));
      
      const response = await apiRequest<RideRequestResponse>(
        API_CONFIG.ENDPOINTS.RIDE_REQUEST,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'User-Agent': 'RoqetApp/1.0', // Add user agent for debugging
          },
          body: JSON.stringify(requestBody),
        }
      );
      
      console.log('🚗 API: Ride request successful:', response);
      return response;
      
    } catch (error) {
      console.error('🚗 API: Ride request failed:', error);
      
      // Log additional debugging information
      if (error instanceof Error) {
        console.error('🚗 API: Error message:', error.message);
        console.error('🚗 API: Error stack:', error.stack);
      }
      
      throw error;
    }
  },
};

// Development vs Production configuration
export const isDevelopment = __DEV__;

// Log API configuration
console.log('API Configuration:', {
  BASE_URL: API_CONFIG.BASE_URL,
  ENDPOINTS: API_CONFIG.ENDPOINTS,
  IS_DEVELOPMENT: isDevelopment,
}); 