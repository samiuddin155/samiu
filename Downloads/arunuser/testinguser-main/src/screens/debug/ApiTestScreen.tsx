import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth, useUser } from '@clerk/clerk-expo';
import { Colors } from '../../constants/Colors';
import { Layout } from '../../constants/Layout';
import Button from '../../components/common/Button';
import { useAPI } from '../../hooks/useAPI';
import { API_CONFIG, generateCustomJWT } from '../../utils/api';
import { verifyJWTContent, extractUserInfoFromJWT } from '../../utils/jwtDecoder';
import { ensureUserMetadata } from '../../utils/userMetadata';

export default function ApiTestScreen({ navigation }: { navigation: any }) {
  const { isSignedIn, getToken } = useAuth();
  const { user } = useUser();
  const { createUser, getUserProfile, requestRide, testAuth, isLoading, error, clearError } = useAPI();
  const [testResult, setTestResult] = useState('');
  const [tokenPreview, setTokenPreview] = useState<string>('');
  const [jwtInfo, setJwtInfo] = useState<any>(null);

  const clearTestResult = () => {
    setTestResult('');
    clearError();
  };

  const testAuthentication = async () => {
    setTestResult('');
    clearError();
    
    try {
      console.log('Testing authentication...');
      console.log('API Base URL:', API_CONFIG.BASE_URL);
      console.log('Is Signed In:', isSignedIn);
      
      if (!isSignedIn) {
        setTestResult('❌ User not signed in');
        return;
      }

      setTestResult(`🔄 Testing authentication for user: ${user?.id}...\n`);
      
      const response = await testAuth();

      if (response) {
        setTestResult(prev => prev + `✅ Authentication test successful!\n\nResponse:\n${JSON.stringify(response, null, 2)}`);
        Alert.alert('Success', 'Authentication test successful!');
      } else {
        setTestResult(prev => prev + `❌ Authentication test failed: ${error}`);
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setTestResult(`❌ Error: ${errorMessage}`);
      console.error('Auth Test Error:', err);
    }
  };

  const testCreateUser = async () => {
    setTestResult('');
    clearError();
    
    try {
      console.log('Testing API connection...');
      console.log('API Base URL:', API_CONFIG.BASE_URL);
      console.log('Is Signed In:', isSignedIn);
      
      if (!isSignedIn) {
        setTestResult('❌ User not signed in');
        return;
      }

      if (!user?.id) {
        setTestResult('❌ User ID not available');
        return;
      }

      // Ensure user metadata is set
      if (user) {
        setTestResult('🔄 Ensuring user metadata is set...\n');
        await ensureUserMetadata(user);
        setTestResult(prev => prev + '✅ User metadata set\n');
      }

      // Test token generation
      const token = await getToken({
        template: 'my_app_token',
        skipCache: true,
      });

      if (token) {
        setTokenPreview(token.substring(0, 20) + '...');
        setTestResult('✅ Token generated successfully\n');
        
        // Verify JWT content
        const hasUserType = verifyJWTContent(token);
        const userInfo = extractUserInfoFromJWT(token);
        setJwtInfo(userInfo);
        
        setTestResult(prev => prev + `JWT has userType as customer: ${hasUserType ? '✅' : '❌'}\n`);
        if (userInfo) {
          setTestResult(prev => prev + 
            `User ID: ${userInfo.userId}\n` +
            `User Type: ${userInfo.userType}\n` +
            `First Name: ${userInfo.firstName}\n` +
            `Last Name: ${userInfo.lastName}\n` +
            `Phone: ${userInfo.phoneNumber}\n`
          );
        }
      } else {
        setTestResult('❌ Failed to generate token');
        return;
      }

      // Test user creation
      setTestResult(prev => prev + '🔄 Creating user in backend...\n');
      const response = await createUser();

      if (response) {
        setTestResult(prev => prev + `✅ User created successfully!\n\nResponse:\n${JSON.stringify(response, null, 2)}`);
        Alert.alert('Success', 'User created successfully in backend!');
      } else {
        setTestResult(prev => prev + `❌ Failed to create user: ${error}`);
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setTestResult(`❌ Error: ${errorMessage}`);
      console.error('API Test Error:', err);
    }
  };

  const testGetUserProfile = async () => {
    setTestResult('');
    clearError();
    
    try {
      console.log('Testing getUserProfile...');
      console.log('API Base URL:', API_CONFIG.BASE_URL);
      console.log('Is Signed In:', isSignedIn);
      
      if (!isSignedIn) {
        setTestResult('❌ User not signed in');
        return;
      }

      if (!user?.id) {
        setTestResult('❌ User ID not available');
        return;
      }

      setTestResult(`🔄 Getting user profile for clerkUserId: ${user.id}...\n`);
      
      // Test getting user profile
      const response = await getUserProfile(user.id);

      if (response) {
        setTestResult(prev => prev + `✅ User profile retrieved successfully!\n\nResponse:\n${JSON.stringify(response, null, 2)}`);
        Alert.alert('Success', 'User profile retrieved successfully!');
      } else {
        setTestResult(prev => prev + `❌ Failed to get user profile: ${error}`);
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setTestResult(`❌ Error: ${errorMessage}`);
      console.error('GetUserProfile Test Error:', err);
    }
  };

  const testRideRequest = async () => {
    setTestResult('');
    clearError();
    
    try {
      console.log('Testing ride request...');
      console.log('API Base URL:', API_CONFIG.BASE_URL);
      console.log('Is Signed In:', isSignedIn);
      
      if (!isSignedIn) {
        setTestResult('❌ User not signed in');
        return;
      }

      if (!user?.id) {
        setTestResult('❌ User ID not available');
        return;
      }

      setTestResult(`🔄 Requesting ride for user: ${user.id}...\n`);
      
      // Test ride request with sample data
      const rideData = {
        clerkUserId: user.id,
        pickupLatitude: 17.385044,
        pickupLongitude: 78.486671,
        dropLatitude: 17.425448,
        dropLongitude: 78.429417,
        vehicleType: 'BIKE',
        notes: 'Please hurry, I am late for work.',
        fare: 85.45, // Include sample fare for testing
      };
      
      const response = await requestRide(rideData);

      if (response) {
        setTestResult(prev => prev + `✅ Ride requested successfully!\n\nResponse:\n${JSON.stringify(response, null, 2)}`);
        Alert.alert('Success', 'Ride requested successfully!');
      } else {
        setTestResult(prev => prev + `❌ Failed to request ride: ${error}`);
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setTestResult(`❌ Error: ${errorMessage}`);
      console.error('RideRequest Test Error:', err);
    }
  };

  const testJWTComparison = async () => {
    setTestResult('');
    clearError();
    
    try {
      console.log('Testing JWT comparison...');
      
      if (!isSignedIn) {
        setTestResult('❌ User not signed in');
        return;
      }

      setTestResult(`🔄 Testing FRESH JWT generation (like Postman)...\n`);
      
      // Test 1: Generate FRESH JWT (like Postman does)
      const freshJWT = await getToken({
        template: 'my_app_token',
        skipCache: true,
      });
      const freshJWTInfo = freshJWT ? extractUserInfoFromJWT(freshJWT) : null;
      
      setTestResult(prev => prev + `\n🔑 FRESH JWT (${freshJWT?.length || 0} chars):\n${freshJWT?.substring(0, 100) || 'null'}...\n`);
      setTestResult(prev => prev + `\n📋 FRESH JWT Info:\n${JSON.stringify(freshJWTInfo, null, 2)}\n`);
      
      // Test 2: Generate another FRESH JWT to compare
      const freshJWT2 = await getToken({
        template: 'my_app_token',
        skipCache: true,
      });
      const freshJWT2Info = freshJWT2 ? extractUserInfoFromJWT(freshJWT2) : null;
      
      setTestResult(prev => prev + `\n🔑 FRESH JWT #2 (${freshJWT2?.length || 0} chars):\n${freshJWT2?.substring(0, 100) || 'null'}...\n`);
      setTestResult(prev => prev + `\n📋 FRESH JWT #2 Info:\n${JSON.stringify(freshJWT2Info, null, 2)}\n`);
      
      // Test 3: Compare tokens (should be different since they're fresh)
      const tokensMatch = freshJWT === freshJWT2;
      setTestResult(prev => prev + `\n🔍 Tokens Match: ${tokensMatch ? '✅ YES (same token)' : '❌ NO (different tokens - GOOD!)'}\n`);
      
      // Test 4: Test API call with fresh JWT
      setTestResult(prev => prev + `\n🧪 Testing API call with FRESH JWT...\n`);
      
      try {
        const testResponse = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.GET_USER_BY_CLERK_ID}/${user?.id}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${freshJWT}`,
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
        });
        
        const responseText = await testResponse.text();
        setTestResult(prev => prev + `\n📡 API Test Response:\nStatus: ${testResponse.status}\nBody: ${responseText.substring(0, 200)}...\n`);
        
        if (testResponse.status === 200) {
          setTestResult(prev => prev + `\n✅ SUCCESS: API call with FRESH JWT works! (like Postman)\n`);
        } else {
          setTestResult(prev => prev + `\n❌ FAILED: API call returned ${testResponse.status}\n`);
        }
        
      } catch (apiError) {
        setTestResult(prev => prev + `\n❌ API Test Error: ${apiError}\n`);
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setTestResult(`❌ Error: ${errorMessage}`);
      console.error('JWT Comparison Test Error:', err);
    }
  };

  const clearResults = () => {
    setTestResult('');
    setTokenPreview('');
    setJwtInfo(null);
    clearError();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>API Test</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>API Configuration</Text>
          <View style={styles.configItem}>
            <Text style={styles.configLabel}>Base URL:</Text>
            <Text style={styles.configValue}>{API_CONFIG.BASE_URL}</Text>
          </View>
          <View style={styles.configItem}>
            <Text style={styles.configLabel}>Endpoint:</Text>
            <Text style={styles.configValue}>{API_CONFIG.ENDPOINTS.CREATE_USER}</Text>
          </View>
          <View style={styles.configItem}>
            <Text style={styles.configLabel}>Auth Status:</Text>
            <Text style={[styles.configValue, { color: isSignedIn ? Colors.success : Colors.error }]}>
              {isSignedIn ? '✅ Signed In' : '❌ Not Signed In'}
            </Text>
          </View>

        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Test Controls</Text>
          <Button
            title="Test API Connection"
            onPress={testCreateUser}
            loading={isLoading}
            fullWidth
            style={{ marginBottom: 12 }}
          />
          <Button
            title="Test Get User Profile"
            onPress={testGetUserProfile}
            loading={isLoading}
            fullWidth
            style={{ marginBottom: 12 }}
          />
          <Button
            title="Test Ride Request"
            onPress={testRideRequest}
            loading={isLoading}
            fullWidth
            style={{ marginBottom: 12 }}
          />
          <Button
            title="Test JWT Comparison"
            onPress={testJWTComparison}
            loading={isLoading}
            fullWidth
            style={{ marginBottom: 12 }}
          />
          <Button
            title="Test Authentication"
            onPress={testAuthentication}
            loading={isLoading}
            fullWidth
            style={{ marginBottom: 12 }}
          />
          <Button
            title="Clear Results"
            onPress={clearResults}
            variant="secondary"
            fullWidth
          />
        </View>

        {tokenPreview && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Generated Token</Text>
            <Text style={styles.tokenText}>{tokenPreview}</Text>
          </View>
        )}

        {jwtInfo && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>JWT Information</Text>
            <Text style={styles.resultText}>
              {JSON.stringify(jwtInfo, null, 2)}
            </Text>
          </View>
        )}

        {error && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Error</Text>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {testResult && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Test Results</Text>
            <Text style={styles.resultText}>{testResult}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.spacing.lg,
    paddingVertical: Layout.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    marginRight: Layout.spacing.md,
  },
  title: {
    fontSize: Layout.fontSize.xl,
    fontWeight: 'bold',
    color: Colors.text,
  },
  content: {
    flex: 1,
    padding: Layout.spacing.lg,
  },
  section: {
    marginBottom: Layout.spacing.xl,
  },
  sectionTitle: {
    fontSize: Layout.fontSize.lg,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Layout.spacing.md,
  },
  configItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Layout.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  configLabel: {
    fontSize: Layout.fontSize.md,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  configValue: {
    fontSize: Layout.fontSize.md,
    color: Colors.text,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  tokenText: {
    fontSize: Layout.fontSize.sm,
    color: Colors.textSecondary,
    fontFamily: 'monospace',
    backgroundColor: Colors.gray50,
    padding: Layout.spacing.sm,
    borderRadius: 8,
  },
  errorText: {
    fontSize: Layout.fontSize.md,
    color: Colors.error,
    backgroundColor: Colors.gray50,
    padding: Layout.spacing.md,
    borderRadius: 8,
  },
  resultText: {
    fontSize: Layout.fontSize.sm,
    color: Colors.text,
    fontFamily: 'monospace',
    backgroundColor: Colors.gray50,
    padding: Layout.spacing.md,
    borderRadius: 8,
    lineHeight: 20,
  },
}); 