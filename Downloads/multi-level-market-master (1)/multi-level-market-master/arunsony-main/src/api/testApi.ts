// Test API Integration
// This file can be used to test the API endpoints during development

import { UserService } from './userService';
import { ProductService } from './productService';
import { buildApiUrl } from './config';

export const testApiIntegration = async () => {
  console.log('🧪 Testing API Integration...');
  
  try {
    // Test 1: Check if backend is reachable
    console.log('📍 Testing backend connectivity...');
    const response = await fetch(buildApiUrl(''));
    if (response.ok) {
      console.log('✅ Backend is reachable');
    } else {
      console.log('❌ Backend responded with status:', response.status);
    }

    // Test 2: Test registration endpoint
    console.log('📝 Testing registration endpoint...');
    const testUser = {
      email: 'test@example.com',
      name: 'Test User',
      password: 'Test123',
      phoneNumber: '1234567890',
      referredByCode: 'TEST123'
    };

    const registerResponse = await UserService.register(testUser);
    console.log('📝 Registration response:', registerResponse);

    // Test 3: Test products endpoint
    console.log('🛍️ Testing products endpoint...');
    const productsResponse = await ProductService.getProducts();
    console.log('🛍️ Products response:', productsResponse);

    console.log('🎉 API Integration test completed!');
    
  } catch (error) {
    console.error('❌ API Integration test failed:', error);
  }
};

// Test specific endpoints
export const testSpecificEndpoint = async (endpoint: string) => {
  try {
    console.log(`🧪 Testing endpoint: ${endpoint}`);
    const response = await fetch(buildApiUrl(endpoint));
    const data = await response.json();
    
    console.log(`📊 Status: ${response.status}`);
    console.log(`📄 Response:`, data);
    
    return { status: response.status, data };
  } catch (error) {
    console.error(`❌ Error testing ${endpoint}:`, error);
    return { status: 'error', data: error };
  }
};

// Available test endpoints
export const testEndpoints = [
  '/api/users/register',
  '/api/users/login',
  '/api/items',
  '/api/referrals',
  '/api/wallet'
];

// Run all tests
export const runAllTests = async () => {
  console.log('🚀 Starting comprehensive API tests...');
  
  for (const endpoint of testEndpoints) {
    await testSpecificEndpoint(endpoint);
    console.log('---');
  }
  
  console.log('🏁 All tests completed!');
};
