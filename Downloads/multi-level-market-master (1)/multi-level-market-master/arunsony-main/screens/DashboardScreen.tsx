import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AntDesign from '@expo/vector-icons/AntDesign';

interface DashboardScreenProps {
  navigation: any;
}

export default function DashboardScreen({ navigation }: DashboardScreenProps) {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          
          {/* Header */}
          <View style={styles.header}>
          
          <View style={styles.headerMain}>
            <Text style={styles.dashboardTitle}>Dashboard</Text>
            <View style={styles.headerIcons}>
              <TouchableOpacity 
                style={styles.iconButton}
                onPress={() => navigation.navigate('Profile')}
              >
                <AntDesign name="user" size={30} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
          
          <Text style={styles.welcomeText}>Welcome back, Member!</Text>
        </View>

        {/* Gold Member Status Card */}
        <View style={styles.goldMemberCard}>
          <View style={styles.goldMemberLeft}>
            <AntDesign name="star" size={32} color="#000000" style={styles.crownIcon} />
            <View style={styles.goldMemberInfo}>
              <Text style={styles.goldMemberTitle}>Gold Member</Text>
              <Text style={styles.commissionRate}>30% Commission Rate</Text>
            </View>
          </View>
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>Level 3</Text>
          </View>
          <View style={styles.progressSection}>
            <Text style={styles.progressLabel}>Progress to Diamond</Text>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
            <Text style={styles.progressText}>80%</Text>
          </View>
        </View>

        {/* Statistics Section */}
        <View style={styles.statsSection}>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <View style={styles.statHeader}>
                <AntDesign name="wallet" size={20} color="#FFD700" />
                <Text style={styles.statChange}>+23%</Text>
              </View>
              <Text style={styles.statAmount}>₹12,450</Text>
              <Text style={styles.statLabel}>Total Earnings</Text>
            </View>

            <View style={styles.statCard}>
              <View style={styles.statHeader}>
                <AntDesign name="team" size={20} color="#FFD700" />
                <Text style={styles.statChange}>+5</Text>
              </View>
              <Text style={styles.statAmount}>18</Text>
              <Text style={styles.statLabel}>Active Referrals</Text>
            </View>

            <View style={styles.statCard}>
              <View style={styles.statHeader}>
                <AntDesign name="linechart" size={20} color="#FFD700" />
                <Text style={styles.statChange}>+12%</Text>
              </View>
              <Text style={styles.statAmount}>₹2,850</Text>
              <Text style={styles.statLabel}>This Month</Text>
            </View>

            <View style={styles.statCard}>
              <View style={styles.statHeader}>
                <AntDesign name="star" size={20} color="#FFD700" />
                <Text style={styles.statChange}>80%</Text>
              </View>
              <Text style={styles.statAmount}>Gold</Text>
              <Text style={styles.statLabel}>Level Progress</Text>
            </View>
          </View>
        </View>

                            {/* Quick Actions */}
          <View style={styles.quickActionsSection}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.quickActionsGrid}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('ShareReferral')}
              >
                <AntDesign name="team" size={24} color="#FFD700" style={styles.actionIcon} />
                <Text style={styles.actionText}>Share Referral</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('Earnings')}
              >
                <AntDesign name="linechart" size={24} color="#FFD700" style={styles.actionIcon} />
                <Text style={styles.actionText}>View Earnings</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('Products')}
              >
                <AntDesign name="gift" size={24} color="#FFD700" style={styles.actionIcon} />
                <Text style={styles.actionText}>Order Products</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('Withdraw')}
              >
                <AntDesign name="wallet" size={24} color="#FFD700" style={styles.actionIcon} />
                <Text style={styles.actionText}>Withdraw</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Additional Actions */}
          <View style={styles.additionalActionsSection}>
            <Text style={styles.sectionTitle}>More Actions</Text>
            <View style={styles.additionalActionsGrid}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('PaymentHistory')}
              >
                <AntDesign name="creditcard" size={24} color="#FFD700" style={styles.actionIcon} />
                <Text style={styles.actionText}>Payment History</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('Training')}
              >
                <AntDesign name="book" size={24} color="#FFD700" style={styles.actionIcon} />
                <Text style={styles.actionText}>Training</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('Support')}
              >
                <AntDesign name="customerservice" size={24} color="#FFD700" style={styles.actionIcon} />
                <Text style={styles.actionText}>Support</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('Notifications')}
              >
                <AntDesign name="bells" size={24} color="#FFD700" style={styles.actionIcon} />
                <Text style={styles.actionText}>Notifications</Text>
              </TouchableOpacity>
            </View>
          </View>

        {/* Recent Activity */}
        <View style={styles.recentActivitySection}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          
          <View style={styles.activityItem}>
            <AntDesign name="team" size={20} color="#FFD700" style={styles.activityIcon} />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>New referral: John Doe joined</Text>
              <Text style={styles.activityTime}>2 hours ago</Text>
            </View>
          </View>

          <View style={styles.activityItem}>
            <AntDesign name="wallet" size={20} color="#FFD700" style={styles.activityIcon} />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>Earned ₹250 from Level 1</Text>
              <Text style={styles.activityTime}>4 hours ago</Text>
            </View>
          </View>

          <View style={styles.activityItem}>
            <AntDesign name="star" size={20} color="#FFD700" style={styles.activityIcon} />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>Congratulations! Reached Gold level</Text>
              <Text style={styles.activityTime}>1 day ago</Text>
            </View>
          </View>

          <View style={styles.activityItem}>
            <AntDesign name="linechart" size={20} color="#FFD700" style={styles.activityIcon} />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>Withdrawal of ₹1,000 processed</Text>
              <Text style={styles.activityTime}>2 days ago</Text>
            </View>
          </View>
        </View>

        </ScrollView>
    </SafeAreaView>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },

  headerMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  dashboardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: 15,
  },

  welcomeText: {
    color: '#CCCCCC',
    fontSize: 16,
  },
  goldMemberCard: {
    backgroundColor: '#FFD700',
    margin: 20,
    padding: 20,
    borderRadius: 12,
  },
  goldMemberLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  crownIcon: {
    marginRight: 15,
  },
  goldMemberInfo: {
    flex: 1,
  },
  goldMemberTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 5,
  },
  commissionRate: {
    fontSize: 14,
    color: '#333333',
  },
  levelBadge: {
    backgroundColor: '#000000',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
  levelText: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: 'bold',
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressLabel: {
    color: '#000000',
    fontSize: 14,
    flex: 1,
  },
  progressBar: {
    flex: 2,
    height: 8,
    backgroundColor: '#999999',
    borderRadius: 4,
    marginHorizontal: 10,
  },
  progressFill: {
    width: '80%',
    height: '100%',
    backgroundColor: '#000000',
    borderRadius: 4,
  },
  progressText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: 'bold',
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
    marginBottom: 10,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  statChange: {
    color: '#4CAF50',
    fontSize: 12,
    fontWeight: 'bold',
  },
  statAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#CCCCCC',
  },
  quickActionsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    backgroundColor: '#1A1A1A',
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  additionalActionsSection: {
    marginBottom: 20,
  },
  additionalActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionIcon: {
    marginBottom: 10,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  recentActivitySection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  activityIcon: {
    marginRight: 15,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    color: '#FFFFFF',
    fontSize: 14,
    marginBottom: 5,
  },
  activityTime: {
    color: '#CCCCCC',
    fontSize: 12,
  },

});
