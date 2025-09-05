import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, TextInput, Alert, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useAuth } from '../components/AuthContext';

interface ProfileScreenProps {
  navigation: any;
}

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const { logout, user } = useAuth();
  
  // Use user data from auth context if available, otherwise use default data
  const [profileData, setProfileData] = useState({
    fullName: user?.fullName || 'Amit Kumar',
    email: user?.email || 'amit.kumar@email.com',
    phone: '+91 98765 43210',
    memberId: user?.memberId || 'MLM12345',
    joinDate: '15 March 2024',
    level: user?.level || 'Gold',
    status: user?.status || 'Active',
    totalEarnings: '₹24,500',
    totalReferrals: '24',
    rank: 'Top 10%'
  });

  const [editData, setEditData] = useState(profileData);

  // Update profile data when user changes
  useEffect(() => {
    if (user) {
      const updatedProfileData = {
        ...profileData,
        fullName: user.fullName || profileData.fullName,
        email: user.email || profileData.email,
        memberId: user.memberId || profileData.memberId,
        level: user.level || profileData.level,
        status: user.status || profileData.status,
      };
      setProfileData(updatedProfileData);
      setEditData(updatedProfileData);
    }
  }, [user]);

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleCancel = () => {
    setEditData(profileData);
    setIsEditing(false);
  };

  const updateEditData = (field: string, value: string) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  const profileSections = [
    {
      title: 'Personal Information',
      icon: 'user',
      items: [
        { label: 'Full Name', value: isEditing ? editData.fullName : profileData.fullName, key: 'fullName', editable: true },
        { label: 'Email', value: isEditing ? editData.email : profileData.email, key: 'email', editable: true },
        { label: 'Phone', value: isEditing ? editData.phone : profileData.phone, key: 'phone', editable: true },
      ]
    },
    {
      title: 'Membership Details',
      icon: 'star',
      items: [
        { label: 'Member ID', value: profileData.memberId, key: 'memberId', editable: false },
        { label: 'Join Date', value: profileData.joinDate, key: 'joinDate', editable: false },
        { label: 'Level', value: profileData.level, key: 'level', editable: false },
        { label: 'Status', value: profileData.status, key: 'status', editable: false },
      ]
    },
    {
      title: 'Performance Stats',
      icon: 'linechart',
      items: [
        { label: 'Total Earnings', value: profileData.totalEarnings, key: 'totalEarnings', editable: false },
        { label: 'Total Referrals', value: profileData.totalReferrals, key: 'totalReferrals', editable: false },
        { label: 'Rank', value: profileData.rank, key: 'rank', editable: false },
      ]
    }
  ];

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
              // Show success message before navigation
              Alert.alert(
                'Logged Out',
                'You have been successfully logged out.',
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      // The navigation will be handled automatically by the auth context
                    },
                  },
                ]
              );
            } catch (error) {
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.mainContainer}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Profile</Text>
            <TouchableOpacity 
              style={styles.editButton}
              onPress={() => setIsEditing(!isEditing)}
            >
              <Text style={styles.editButtonText}>
                {isEditing ? 'Cancel' : 'Edit'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Profile Picture Section */}
          <View style={styles.profilePictureSection}>
            <View style={styles.profilePicture}>
              <Text style={styles.profileInitials}>AK</Text>
            </View>
            <Text style={styles.profileName}>{profileData.fullName}</Text>
            <Text style={styles.profileLevel}>{profileData.level} Member</Text>
          </View>

          {/* Profile Sections */}
          {profileSections.map((section, sectionIndex) => (
            <View key={sectionIndex} style={styles.section}>
              <View style={styles.sectionHeader}>
                <AntDesign name={section.icon as any} size={20} color="#FFD700" />
                <Text style={styles.sectionTitle}>{section.title}</Text>
              </View>
              
              {section.items.map((item, itemIndex) => (
                <View key={itemIndex} style={styles.profileItem}>
                  <Text style={styles.itemLabel}>{item.label}</Text>
                  {isEditing && item.editable ? (
                    <TextInput
                      style={styles.editInput}
                      value={item.value}
                      onChangeText={(value) => updateEditData(item.key, value)}
                      placeholderTextColor="#666666"
                    />
                  ) : (
                    <Text style={styles.itemValue}>{item.value}</Text>
                  )}
                </View>
              ))}
            </View>
          ))}

          {/* Settings Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <AntDesign name="setting" size={20} color="#FFD700" />
              <Text style={styles.sectionTitle}>Settings</Text>
            </View>
            
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>Push Notifications</Text>
                <Text style={styles.settingDescription}>Receive app notifications</Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#333333', true: '#FFD700' }}
                thumbColor={notificationsEnabled ? '#000000' : '#FFFFFF'}
              />
            </View>
            
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>Email Notifications</Text>
                <Text style={styles.settingDescription}>Receive email updates</Text>
              </View>
              <Switch
                value={emailNotifications}
                onValueChange={setEmailNotifications}
                trackColor={{ false: '#333333', true: '#FFD700' }}
                thumbColor={emailNotifications ? '#000000' : '#FFFFFF'}
              />
            </View>
            
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>SMS Notifications</Text>
                <Text style={styles.settingDescription}>Receive SMS updates</Text>
              </View>
              <Switch
                value={smsNotifications}
                onValueChange={setSmsNotifications}
                trackColor={{ false: '#333333', true: '#FFD700' }}
                thumbColor={smsNotifications ? '#000000' : '#FFFFFF'}
              />
            </View>
          </View>

          {/* Action Buttons */}
          {isEditing && (
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={handleCancel}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.saveButton}
                onPress={handleSave}
              >
                <Text style={styles.saveButtonText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Quick Actions */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <AntDesign name="appstore1" size={20} color="#FFD700" />
              <Text style={styles.sectionTitle}>Quick Actions</Text>
            </View>
            
            <TouchableOpacity 
              style={styles.actionItem}
              onPress={() => navigation.navigate('Support')}
            >
              <AntDesign name="customerservice" size={20} color="#FFD700" />
              <Text style={styles.actionText}>Contact Support</Text>
              <AntDesign name="right" size={16} color="#666666" />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionItem}
              onPress={() => navigation.navigate('Help')}
            >
              <AntDesign name="questioncircleo" size={20} color="#FFD700" />
              <Text style={styles.actionText}>Help & FAQ</Text>
              <AntDesign name="right" size={16} color="#666666" />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionItem}
              onPress={() => navigation.navigate('Terms')}
            >
              <AntDesign name="filetext1" size={20} color="#FFD700" />
              <Text style={styles.actionText}>Terms & Privacy</Text>
              <AntDesign name="right" size={16} color="#666666" />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.actionItem}
              onPress={handleLogout}
            >
              <AntDesign name="logout" size={20} color="#FF6B6B" />
              <Text style={[styles.actionText, { color: '#FF6B6B' }]}>Logout</Text>
              <AntDesign name="right" size={16} color="#666666" />
            </TouchableOpacity>
          </View>

        </ScrollView>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  mainContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  editButton: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },
  editButtonText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: 'bold',
  },
  profilePictureSection: {
    alignItems: 'center',
    padding: 20,
    marginBottom: 10,
  },
  profilePicture: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFD700',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  profileInitials: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  profileLevel: {
    fontSize: 14,
    color: '#FFD700',
  },
  section: {
    backgroundColor: '#1A1A1A',
    margin: 15,
    borderRadius: 12,
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 10,
  },
  profileItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  itemLabel: {
    fontSize: 14,
    color: '#CCCCCC',
    flex: 1,
  },
  itemValue: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  editInput: {
    backgroundColor: '#2A2A2A',
    borderWidth: 1,
    borderColor: '#FFD700',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    color: '#FFFFFF',
    minWidth: 120,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    color: '#CCCCCC',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#333333',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 10,
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#FFD700',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginLeft: 10,
  },
  saveButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  actionText: {
    fontSize: 14,
    color: '#FFFFFF',
    marginLeft: 10,
    flex: 1,
  },
});

