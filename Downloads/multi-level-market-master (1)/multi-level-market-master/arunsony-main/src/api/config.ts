                // API Configuration for MLM Backend
export const API_CONFIG = {
  BASE_URL: 'https://mlm-production.up.railway.app',
  ENDPOINTS: {
    // User Management
    REGISTER: '/api/users/register',
    LOGIN: '/api/users/login',
    VERIFY_OTP: '/api/users/verify-otp',
    PROFILE: '/api/users/profile',
    
    // Referrals
    REFERRALS: '/api/referrals',
    REFERRAL_TIERS: '/api/referral-tiers',
    
    // Products
    PRODUCTS: '/api/items',
    
    // Wallet & Transactions
    WALLET: '/api/wallet',
    TRANSACTIONS: '/api/wallet-transactions',
    
    // Earnings
    EARNINGS: '/api/earnings',
    COMMISSIONS: '/api/commissions',
  },
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
};

// Helper function to build full API URLs
export const buildApiUrl = (endpoint: string): string => {
  const fullUrl = `${API_CONFIG.BASE_URL}${endpoint}`;
  console.log('🔗 buildApiUrl() called:');
  console.log('   🌐 Base URL:', API_CONFIG.BASE_URL);
  console.log('   📍 Endpoint:', endpoint);
  console.log('   🔗 Full URL:', fullUrl);
  return fullUrl;
};

// Helper function to get auth headers
export const getAuthHeaders = (token?: string) => {
  const headers: Record<string, string> = { ...API_CONFIG.HEADERS };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  console.log('🔧 getAuthHeaders() called:');
  console.log('   📊 Base headers:', API_CONFIG.HEADERS);
  console.log('   🔑 Token provided:', token ? 'Yes' : 'No');
  console.log('   📋 Final headers:', headers);
  
  return headers;
};
