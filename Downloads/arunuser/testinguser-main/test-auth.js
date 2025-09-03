#!/usr/bin/env node

/**
 * Simple script to test the authentication endpoint
 * Usage: node test-auth.js <jwt-token>
 */

const https = require('https');

const JWT_TOKEN = process.argv[2];
const BASE_URL = 'https://roqet-production.up.railway.app';

if (!JWT_TOKEN) {
  console.error('❌ Please provide a JWT token as argument');
  console.error('Usage: node test-auth.js <jwt-token>');
  process.exit(1);
}

function makeRequest(path, method = 'GET', data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'roqet-production.up.railway.app',
      port: 443,
      path: path,
      method: method,
      headers: {
        'Authorization': `Bearer ${JWT_TOKEN}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'User-Agent': 'RoqetApp/1.0',
      }
    };

    if (data) {
      const postData = JSON.stringify(data);
      options.headers['Content-Length'] = Buffer.byteLength(postData);
    }

    const req = https.request(options, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      
      res.on('end', () => {
        console.log(`📡 ${method} ${path}`);
        console.log(`📊 Status: ${res.statusCode}`);
        console.log(`📋 Headers:`, res.headers);
        console.log(`📄 Response:`, responseData);
        
        if (res.statusCode >= 200 && res.statusCode < 300) {
          console.log('✅ Request successful');
        } else {
          console.log('❌ Request failed');
        }
        
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          data: responseData
        });
      });
    });

    req.on('error', (error) => {
      console.error('❌ Request error:', error);
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Testing Authentication Endpoints');
  console.log('====================================');
  console.log(`🔑 Using JWT token: ${JWT_TOKEN.substring(0, 20)}...`);
  console.log('');

  try {
    // Test 1: Authentication endpoint
    console.log('1️⃣ Testing /rides/test-auth...');
    await makeRequest('/rides/test-auth');
    console.log('');

    // Test 2: Ride request endpoint
    console.log('2️⃣ Testing /rides/rideRequest...');
    const rideData = {
      clerkUserId: "user_30XWz17afLiudEwGsheHTJLwxsh",
      pickupLatitude: 17.385044,
      pickupLongitude: 78.486671,
      dropLatitude: 17.425448,
      dropLongitude: 78.429417,
      vehicleType: "BIKE",
      notes: "Test ride request from script"
    };
    
    await makeRequest('/rides/rideRequest', 'POST', rideData);
    console.log('');

    // Test 3: User profile endpoint
    console.log('3️⃣ Testing /users/getUserByClerkUserId...');
    await makeRequest('/users/getUserByClerkUserId/user_30XWz17afLiudEwGsheHTJLwxsh');
    console.log('');

  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

runTests(); 