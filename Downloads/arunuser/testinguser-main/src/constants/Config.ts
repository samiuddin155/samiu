// Environment Configuration
export const ENV = {
  DEVELOPMENT: 'development',
  PRODUCTION: 'production',
} as const;

// Get current environment
export const getEnvironment = (): string => {
  return __DEV__ ? ENV.DEVELOPMENT : ENV.PRODUCTION;
};

// API Configuration based on environment
export const API_CONFIG = {
  [ENV.DEVELOPMENT]: {
    BASE_URL: 'https://roqet-production.up.railway.app',
    TIMEOUT: 30000,
  },
  [ENV.PRODUCTION]: {
    BASE_URL: 'https://roqet-production.up.railway.app',
    TIMEOUT: 30000,
  },
} as const;

// Get current API configuration
export const getCurrentAPIConfig = () => {
  const env = getEnvironment();
  return API_CONFIG[env as keyof typeof API_CONFIG];
};

// JWT Configuration
export const JWT_CONFIG = {
  TEMPLATE: 'my_app_token', // Your custom template name
  SKIP_CACHE: true,
  USER_TYPE: 'customer',
  METADATA_KEY: 'type', // Maps to userType in JWT template
} as const;

// Log configuration on app start
console.log('App Configuration:', {
  environment: getEnvironment(),
  apiConfig: getCurrentAPIConfig(),
  isDevelopment: __DEV__,
}); 