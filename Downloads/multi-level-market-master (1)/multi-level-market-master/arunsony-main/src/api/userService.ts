import { buildApiUrl, getAuthHeaders } from './config';

// Types for API requests and responses
export interface RegisterRequest {
  email: string;
  name: string;
  password: string;
  phoneNumber: string;
  referredByCode?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface ApiResponse<T = any> {
  message: string;
  data?: T;
  success?: boolean;
  error?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phoneNumber: string;
  status: string;
  memberId?: string;
  level?: string;
  referredByCode?: string;
}

// User API Service
export class UserService {
  // Register a new user
  static async register(userData: RegisterRequest): Promise<ApiResponse> {
    const url = buildApiUrl('/api/users/register');
    const headers = getAuthHeaders();
    const body = JSON.stringify(userData);
    
    console.log('🌐 UserService.register() - HTTP Request Details:');
    console.log('   🔗 URL:', url);
    console.log('   📋 Method: POST');
    console.log('   📊 Headers:', JSON.stringify(headers, null, 2));
    console.log('   📦 Request Body:', body);
    console.log('   ⏰ Timestamp:', new Date().toISOString());
    
          try {
        console.log('🔄 Sending fetch request with 3 minute timeout...');
        
        // Create AbortController for timeout (compatible with older React Native)
        const controller = new AbortController();
        const timeoutId = setTimeout(() => {
          console.log('⏰ Request timeout after 3 minutes, aborting...');
          controller.abort();
        }, 180000); // 3 minute timeout (180 seconds)
        
        const response = await fetch(url, {
          method: 'POST',
          headers: headers,
          body: body,
          signal: controller.signal,
        });
        
        // Clear timeout since request completed
        clearTimeout(timeoutId);

      console.log('📥 HTTP Response received:');
      console.log('   📊 Status:', response.status);
      console.log('   📊 Status Text:', response.statusText);
      console.log('   📊 OK:', response.ok);
      console.log('   📊 Response Headers:', JSON.stringify(Object.fromEntries(response.headers.entries()), null, 2));

      const result = await response.json();
      console.log('📄 Response Body:', JSON.stringify(result, null, 2));
      
      if (response.ok) {
        console.log('✅ HTTP 200 OK - Registration successful');
        return {
          message: result.message || 'Registration successful',
          success: true,
          data: result.data,
        };
      } else {
        console.log(`❌ HTTP ${response.status} - Registration failed`);
        return {
          message: result.message || 'Registration failed',
          success: false,
          error: result.error || 'Unknown error',
        };
      }
            } catch (error: any) {
          if (typeof timeoutId !== 'undefined') {
            clearTimeout(timeoutId);
          }
          
          if (error.name === 'AbortError') {
            console.error('⏰ Request timed out after 3 minutes');
            return {
              message: 'Request timed out. Please check your internet connection and try again.',
              success: false,
              error: 'Timeout',
            };
          }
          
          console.error('💥 Network/Fetch error:', error);
          return {
            message: `Network error: ${error.message || 'Unknown error'}`,
            success: false,
            error: error.message || 'Network error',
          };
        }
  }

  // Login user
  static async login(credentials: LoginRequest): Promise<ApiResponse<{ token: string; user: User }>> {
    try {
      const response = await fetch(buildApiUrl('/api/users/login'), {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(credentials),
      });

      const result = await response.json();
      
      if (response.ok) {
        return {
          message: result.message || 'Login successful',
          success: true,
          data: result.data,
        };
      } else {
        return {
          message: result.message || 'Login failed',
          success: false,
          error: result.error || 'Invalid credentials',
        };
      }
    } catch (error) {
      console.error('Login error:', error);
      return {
        message: 'Network error occurred',
        success: false,
        error: 'Network error',
      };
    }
  }

  // Verify OTP
  static async verifyOtp(otpData: VerifyOtpRequest): Promise<ApiResponse> {
    try {
      const response = await fetch(buildApiUrl('/api/users/verify-otp'), {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(otpData),
      });

      const result = await response.json();
      
      if (response.ok) {
        return {
          message: result.message || 'OTP verified successfully',
          success: true,
          data: result.data,
        };
      } else {
        return {
          message: result.message || 'OTP verification failed',
          success: false,
          error: result.error || 'Invalid OTP',
        };
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      return {
        message: 'Network error occurred',
        success: false,
        error: 'Network error',
      };
    }
  }

  // Get user profile
  static async getProfile(token: string): Promise<ApiResponse<User>> {
    try {
      const response = await fetch(buildApiUrl('/api/users/profile'), {
        method: 'GET',
        headers: getAuthHeaders(token),
      });

      const result = await response.json();
      
      if (response.ok) {
        return {
          message: result.message || 'Profile retrieved successfully',
          success: true,
          data: result.data,
        };
      } else {
        return {
          message: result.message || 'Failed to get profile',
          success: false,
          error: result.error || 'Unauthorized',
        };
      }
    } catch (error) {
      console.error('Get profile error:', error);
      return {
        message: 'Network error occurred',
        success: false,
        error: 'Network error',
      };
    }
  }
  
  // Test backend connectivity
  static async testBackend(): Promise<ApiResponse> {
    try {
      console.log('🧪 Testing backend connectivity...');
      const baseUrl = 'https://mlm-production.up.railway.app';
      
      // Create AbortController for timeout (compatible with older React Native)
      const controller = new AbortController();
      const timeoutId = setTimeout(() => {
        console.log('⏰ Backend test timeout after 10 seconds, aborting...');
        controller.abort();
      }, 10000); // 10 second timeout
      
      const response = await fetch(baseUrl, {
        method: 'GET',
        signal: controller.signal,
      });
      
      // Clear timeout since request completed
      clearTimeout(timeoutId);
      
      console.log('✅ Backend test response:', response.status, response.statusText);
      
      return {
        message: `Backend is reachable (Status: ${response.status})`,
        success: true,
        data: { status: response.status, statusText: response.statusText },
      };
            } catch (error: any) {
          if (typeof timeoutId !== 'undefined') {
            clearTimeout(timeoutId);
          }
          
          if (error.name === 'AbortError') {
            console.error('⏰ Backend test timed out after 10 seconds');
            return {
              message: 'Backend test timed out. Backend might be slow or unreachable.',
              success: false,
              error: 'Timeout',
            };
          }
          
          console.error('❌ Backend test failed:', error);
          return {
            message: `Backend test failed: ${error.message}`,
            success: false,
            error: error.message,
          };
        }
  }
}
