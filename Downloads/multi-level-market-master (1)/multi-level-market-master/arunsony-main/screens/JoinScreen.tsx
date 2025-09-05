import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { UserService, RegisterRequest } from '../src/api/userService';

interface JoinScreenProps {
  navigation: any;
}

export default function JoinScreen({ navigation }: JoinScreenProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    referralCode: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleJoin = async () => {
    if (isLoading) return; // Prevent multiple submissions
    
    console.log('🚀 Join button clicked! Starting registration process...');
    console.log('📝 Form data:', formData);
    console.log('🧭 Current navigation state:', navigation.getState());
    console.log('📍 Current route:', navigation.getState()?.routes?.[navigation.getState()?.index || 0]?.name);
    
    // Validate form data
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.password.trim()) {
      console.log('❌ Validation failed: Missing required fields');
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      console.log('❌ Validation failed: Passwords do not match');
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      console.log('❌ Validation failed: Password too short');
      Alert.alert('Error', 'Password must be at least 6 characters long');
      return;
    }

    console.log('✅ Form validation passed!');
    
    setIsLoading(true); // Start loading

    try {
      const registerData: RegisterRequest = {
        email: formData.email.trim(),
        name: formData.fullName.trim(),
        password: formData.password,
        phoneNumber: formData.phone.trim(),
        referredByCode: formData.referralCode.trim() || undefined,
      };

      console.log('📤 Preparing to send registration data:');
      console.log('   📧 Email:', registerData.email);
      console.log('   👤 Name:', registerData.name);
      console.log('   📱 Phone:', registerData.phoneNumber);
      console.log('   🔑 Password:', registerData.password ? '***' : 'NOT SET');
      console.log('   🎯 Referral Code:', registerData.referredByCode || 'None');
      console.log('   🌐 API Endpoint: https://mlm-production.up.railway.app/api/users/register');
      console.log('   📋 Request Method: POST');
      console.log('   📊 Content-Type: application/json');

      console.log('🔄 Calling UserService.register()...');
      const response = await UserService.register(registerData);
      
      console.log('📥 Registration response received:');
      console.log('   ✅ Success:', response.success);
      console.log('   📨 Message:', response.message);
      console.log('   📊 Data:', response.data);
      console.log('   ❌ Error:', response.error);
      
      if (response.success) {
        console.log('🎉 Registration successful! Navigating to OTP verification...');
        console.log('🎯 About to show success alert...');
        
        // Force immediate navigation without alert for testing
        console.log('🚀 Attempting immediate navigation...');
        try {
          navigation.navigate('OtpVerification', { email: formData.email.trim() });
          console.log('✅ Immediate navigation successful!');
        } catch (navError) {
          console.error('❌ Immediate navigation failed:', navError);
          
          // Fallback to alert method
          console.log('🔄 Falling back to alert method...');
          Alert.alert(
            'Success',
            response.message || 'Registration successful! Please check your email for OTP verification.',
            [
              {
                text: 'OK',
                onPress: () => {
                  console.log('🔄 Alert OK pressed, attempting navigation...');
                  console.log('   📍 Target screen: OtpVerification');
                  console.log('   📧 Email param:', formData.email.trim());
                  console.log('   🧭 Navigation object:', navigation);
                  console.log('   🔍 Available routes:', navigation.getState()?.routes?.map(r => r.name));
                  
                  try {
                    navigation.navigate('OtpVerification', { email: formData.email.trim() });
                    console.log('✅ Navigation command executed successfully');
                  } catch (navError2) {
                    console.error('❌ Navigation error:', navError2);
                    Alert.alert('Navigation Error', 'Failed to navigate to OTP verification screen');
                  }
                },
              },
            ]
          );
        }
      } else {
        console.log('❌ Registration failed:', response.message);
        Alert.alert('Error', response.message || 'Registration failed');
      }
    } catch (error) {
      console.error('💥 Registration error caught:', error);
      Alert.alert('Error', 'An error occurred during registration');
    } finally {
      setIsLoading(false); // Stop loading regardless of outcome
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity 
                style={styles.backButton}
                onPress={() => navigation.goBack()}
              >
                <Text style={styles.backButtonText}>←</Text>
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Join MLM Elite</Text>
              <View style={styles.placeholder} />
            </View>

            {/* Logo */}
            <View style={styles.logoContainer}>
              <Text style={styles.logoIcon}>👑</Text>
              <Text style={styles.logoText}>MLM Elite Club</Text>
              <Text style={styles.logoSubtext}>Start Your Financial Journey</Text>
            </View>

            {/* Membership Info */}
            <View style={styles.membershipInfo}>
              <Text style={styles.membershipTitle}>Membership Fee: ₹1,000</Text>
              <Text style={styles.membershipDescription}>
                Get access to our premium MLM network and start earning from day one
              </Text>
            </View>

            {/* Registration Form */}
            <View style={styles.formContainer}>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Full Name *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your full name"
                  placeholderTextColor="#666666"
                  value={formData.fullName}
                  onChangeText={(value) => updateFormData('fullName', value)}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Email Address *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor="#666666"
                  value={formData.email}
                  onChangeText={(value) => updateFormData('email', value)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Phone Number *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your phone number"
                  placeholderTextColor="#666666"
                  value={formData.phone}
                  onChangeText={(value) => updateFormData('phone', value)}
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Password *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Create a password"
                  placeholderTextColor="#666666"
                  value={formData.password}
                  onChangeText={(value) => updateFormData('password', value)}
                  secureTextEntry
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Confirm Password *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Confirm your password"
                  placeholderTextColor="#666666"
                  value={formData.confirmPassword}
                  onChangeText={(value) => updateFormData('confirmPassword', value)}
                  secureTextEntry
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Referral Code (Optional)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter referral code if you have one"
                  placeholderTextColor="#666666"
                  value={formData.referralCode}
                  onChangeText={(value) => updateFormData('referralCode', value)}
                  autoCapitalize="none"
                />
              </View>

              <TouchableOpacity 
                style={[styles.joinButton, isLoading && styles.joinButtonDisabled]}
                onPress={handleJoin}
                disabled={isLoading}
              >
                {isLoading ? (
                  <View style={styles.loadingContainer}>
                    <Text style={styles.loadingText}>Processing... (May take 2-3 minutes)</Text>
                  </View>
                ) : (
                  <Text style={styles.joinButtonText}>Join Now - ₹1,000</Text>
                )}
              </TouchableOpacity>

              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

                                           <TouchableOpacity 
                style={styles.loginButton}
                onPress={() => navigation.navigate('Login')}
              >
                <Text style={styles.loginButtonText}>Already have an account? Login</Text>
              </TouchableOpacity>
              
              {/* Test Backend Button */}
              <TouchableOpacity 
                style={styles.testButton}
                onPress={async () => {
                  console.log('🧪 Testing backend connectivity...');
                  const result = await UserService.testBackend();
                  console.log('🧪 Backend test result:', result);
                  Alert.alert(
                    'Backend Test',
                    result.message,
                    [{ text: 'OK' }]
                  );
                }}
              >
                <Text style={styles.testButtonText}>Test Backend Connection</Text>
              </TouchableOpacity>
            </View>

            {/* Benefits */}
            <View style={styles.benefitsContainer}>
              <Text style={styles.benefitsTitle}>What You Get:</Text>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>✅</Text>
                <Text style={styles.benefitText}>Access to MLM network</Text>
              </View>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>✅</Text>
                <Text style={styles.benefitText}>Premium products package</Text>
              </View>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>✅</Text>
                <Text style={styles.benefitText}>Training and support</Text>
              </View>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>✅</Text>
                <Text style={styles.benefitText}>Earning potential from day 1</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 24,
    color: '#FFD700',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logoIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 5,
  },
  logoSubtext: {
    fontSize: 16,
    color: '#CCCCCC',
  },
  membershipInfo: {
    backgroundColor: '#1A1A1A',
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
    alignItems: 'center',
  },
  membershipTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 10,
  },
  membershipDescription: {
    fontSize: 14,
    color: '#CCCCCC',
    textAlign: 'center',
    lineHeight: 20,
  },
  formContainer: {
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: '#FFFFFF',
  },
  joinButton: {
    backgroundColor: '#FFD700',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  joinButtonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  joinButtonDisabled: {
    backgroundColor: '#666666',
    opacity: 0.7,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#333333',
  },
  dividerText: {
    color: '#666666',
    marginHorizontal: 15,
    fontSize: 14,
  },
  loginButton: {
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#FFD700',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
  testButton: {
    backgroundColor: '#333333',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  testButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  benefitsContainer: {
    backgroundColor: '#1A1A1A',
    padding: 20,
    borderRadius: 12,
  },
  benefitsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 15,
    textAlign: 'center',
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  benefitIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  benefitText: {
    fontSize: 14,
    color: '#CCCCCC',
  },
});
