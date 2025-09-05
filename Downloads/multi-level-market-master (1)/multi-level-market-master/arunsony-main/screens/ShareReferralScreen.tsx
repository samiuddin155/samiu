import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AntDesign from '@expo/vector-icons/AntDesign';

interface ShareReferralScreenProps {
  navigation: any;
}

export default function ShareReferralScreen({ navigation }: ShareReferralScreenProps) {
  const [copied, setCopied] = useState(false);
  
  const referralCode = 'MLM12345';
  const referralUrl = `https://mlmelite.com/register?ref=${referralCode}`;
  const shareMessage = `Join MLM Elite Club and start earning! Use my referral code: ${referralCode}\n\n${referralUrl}`;

  const sharePlatforms = [
    { name: 'WhatsApp', icon: 'message1', color: '#25D366' },
    { name: 'Telegram', icon: 'message1', color: '#0088cc' },
    { name: 'Facebook', icon: 'facebook-square', color: '#1877f2' },
    { name: 'Instagram', icon: 'instagram', color: '#e4405f' },
    { name: 'Twitter', icon: 'twitter', color: '#1da1f2' },
    { name: 'Email', icon: 'mail', color: '#ea4335' },
    { name: 'SMS', icon: 'message1', color: '#34c759' },
    { name: 'Copy Link', icon: 'copy1', color: '#ff9500' },
  ];

  const copyToClipboard = () => {
    // In a real app, you would use Clipboard API
    setCopied(true);
    Alert.alert('Copied!', 'Referral code copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const shareViaPlatform = (platform: string) => {
    Alert.alert('Share', `Sharing via ${platform}...\n\n${shareMessage}`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.mainContainer}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <AntDesign name="arrowleft" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Share Referral</Text>
            <View style={styles.placeholder} />
          </View>

          {/* Referral Code Card */}
          <View style={styles.referralCard}>
            <Text style={styles.cardTitle}>Your Referral Code</Text>
            <Text style={styles.referralCode}>{referralCode}</Text>
            <Text style={styles.referralUrl}>{referralUrl}</Text>
            
            <TouchableOpacity 
              style={[styles.copyButton, copied && styles.copiedButton]}
              onPress={copyToClipboard}
            >
              <AntDesign name="copy1" size={20} color="#FFFFFF" />
              <Text style={styles.copyButtonText}>
                {copied ? 'Copied!' : 'Copy Code'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Share Options */}
          <View style={styles.shareSection}>
            <Text style={styles.sectionTitle}>Share via</Text>
            
            <View style={styles.shareGrid}>
              {sharePlatforms.map((platform, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.shareOption}
                  onPress={() => shareViaPlatform(platform.name)}
                >
                  <View style={[styles.platformIcon, { backgroundColor: platform.color }]}>
                    <AntDesign name={platform.icon as any} size={24} color="#FFFFFF" />
                  </View>
                  <Text style={styles.platformName}>{platform.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Share Message Preview */}
          <View style={styles.messageSection}>
            <Text style={styles.sectionTitle}>Share Message</Text>
            <View style={styles.messageCard}>
              <Text style={styles.messageText}>{shareMessage}</Text>
            </View>
          </View>

          {/* Referral Stats */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Your Referral Stats</Text>
            
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>24</Text>
                <Text style={styles.statLabel}>Total Referrals</Text>
              </View>
              
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>₹12,450</Text>
                <Text style={styles.statLabel}>Total Earned</Text>
              </View>
              
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>18</Text>
                <Text style={styles.statLabel}>Active Members</Text>
              </View>
              
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>5</Text>
                <Text style={styles.statLabel}>This Month</Text>
              </View>
            </View>
          </View>

          {/* Tips Section */}
          <View style={styles.tipsSection}>
            <Text style={styles.sectionTitle}>Sharing Tips</Text>
            
            <View style={styles.tipItem}>
              <AntDesign name="bulb1" size={20} color="#FFD700" />
              <Text style={styles.tipText}>Share on social media platforms for maximum reach</Text>
            </View>
            
            <View style={styles.tipItem}>
              <AntDesign name="bulb1" size={20} color="#FFD700" />
              <Text style={styles.tipText}>Personalize your message to increase conversion</Text>
            </View>
            
            <View style={styles.tipItem}>
              <AntDesign name="bulb1" size={20} color="#FFD700" />
              <Text style={styles.tipText}>Follow up with potential referrals</Text>
            </View>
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
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 40,
  },
  referralCard: {
    backgroundColor: '#FFD700',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 10,
  },
  referralCode: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 5,
  },
  referralUrl: {
    fontSize: 12,
    color: '#333333',
    marginBottom: 20,
    textAlign: 'center',
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000000',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  copiedButton: {
    backgroundColor: '#4CAF50',
  },
  copyButtonText: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  shareSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  shareGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  shareOption: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 20,
  },
  platformIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  platformName: {
    color: '#FFFFFF',
    fontSize: 12,
    textAlign: 'center',
  },
  messageSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  messageCard: {
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 8,
  },
  messageText: {
    color: '#CCCCCC',
    fontSize: 14,
    lineHeight: 20,
  },
  statsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#CCCCCC',
    textAlign: 'center',
  },
  tipsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  tipText: {
    color: '#FFFFFF',
    fontSize: 14,
    marginLeft: 10,
    flex: 1,
  },
});

