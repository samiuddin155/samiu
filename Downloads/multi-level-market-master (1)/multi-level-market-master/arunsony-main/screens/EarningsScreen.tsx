import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AntDesign from '@expo/vector-icons/AntDesign';

interface EarningsScreenProps {
  navigation: any;
}

export default function EarningsScreen({ navigation }: EarningsScreenProps) {
  const [activeTab, setActiveTab] = useState('Overview');

  const monthlyEarnings = [
    { month: 'Jan 2024', referrals: 3, amount: 1200, change: '+12%' },
    { month: 'Feb 2024', referrals: 5, amount: 1800, change: '+12%' },
    { month: 'Mar 2024', referrals: 7, amount: 2400, change: '+12%' },
    { month: 'Apr 2024', referrals: 4, amount: 1950, change: '+12%' },
    { month: 'May 2024', referrals: 8, amount: 2850, change: '+12%' },
    { month: 'Jun 2024', referrals: 6, amount: 2250, change: '+12%' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Earnings</Text>
            <TouchableOpacity style={styles.downloadButton}>
              <AntDesign name="download" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Earnings Overview Cards */}
          <View style={styles.earningsCards}>
            <View style={styles.cardRow}>
              <View style={styles.earningsCard}>
                <AntDesign name="wallet" size={20} color="#4CAF50" />
                <Text style={styles.cardAmount}>₹12450</Text>
                <Text style={styles.cardLabel}>Total Earned</Text>
              </View>
              
              <View style={styles.earningsCard}>
                <AntDesign name="linechart" size={20} color="#2196F3" />
                <Text style={styles.cardAmount}>₹2850</Text>
                <Text style={styles.cardLabel}>This Month</Text>
              </View>
            </View>
            
            <View style={styles.cardRow}>
              <View style={styles.earningsCard}>
                <AntDesign name="clockcircle" size={20} color="#FFC107" />
                <Text style={styles.cardAmount}>₹500</Text>
                <Text style={styles.cardLabel}>Pending</Text>
              </View>
              
              <View style={styles.earningsCard}>
                <AntDesign name="arrowdown" size={20} color="#9C27B0" />
                <Text style={styles.cardAmount}>₹9100</Text>
                <Text style={styles.cardLabel}>Withdrawn</Text>
              </View>
            </View>
          </View>

          {/* Navigation Tabs */}
          <View style={styles.tabContainer}>
            <TouchableOpacity 
              style={[styles.tab, activeTab === 'Overview' && styles.activeTab]}
              onPress={() => setActiveTab('Overview')}
            >
              <Text style={[styles.tabText, activeTab === 'Overview' && styles.activeTabText]}>
                Overview
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.tab, activeTab === 'Breakdown' && styles.activeTab]}
              onPress={() => setActiveTab('Breakdown')}
            >
              <Text style={[styles.tabText, activeTab === 'Breakdown' && styles.activeTabText]}>
                Breakdown
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.tab, activeTab === 'History' && styles.activeTab]}
              onPress={() => setActiveTab('History')}
            >
              <Text style={[styles.tabText, activeTab === 'History' && styles.activeTabText]}>
                History
              </Text>
            </TouchableOpacity>
          </View>

          {/* Monthly Earnings Section */}
          <View style={styles.monthlySection}>
            <Text style={styles.sectionTitle}>Monthly Earnings</Text>
            
            {monthlyEarnings.map((item, index) => (
              <View key={index} style={styles.monthlyItem}>
                <View style={styles.monthlyLeft}>
                  <AntDesign name="calendar" size={20} color="#FFC107" style={styles.monthlyIcon} />
                  <View style={styles.monthlyInfo}>
                    <Text style={styles.monthText}>{item.month}</Text>
                    <Text style={styles.referralText}>{item.referrals} new referrals</Text>
                  </View>
                </View>
                
                <View style={styles.monthlyRight}>
                  <Text style={styles.monthlyAmount}>₹{item.amount}</Text>
                  <Text style={styles.monthlyChange}>↑{item.change}</Text>
                </View>
              </View>
            ))}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  downloadButton: {
    padding: 8,
  },
  earningsCards: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  earningsCard: {
    width: '48%',
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  cardAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
    marginBottom: 4,
  },
  cardLabel: {
    fontSize: 12,
    color: '#CCCCCC',
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
    marginHorizontal: 2,
  },
  activeTab: {
    backgroundColor: '#1A1A1A',
  },
  tabText: {
    color: '#CCCCCC',
    fontSize: 14,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  monthlySection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  monthlyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  monthlyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  monthlyIcon: {
    marginRight: 12,
  },
  monthlyInfo: {
    flex: 1,
  },
  monthText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  referralText: {
    fontSize: 12,
    color: '#CCCCCC',
  },
  monthlyRight: {
    alignItems: 'flex-end',
  },
  monthlyAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 4,
  },
  monthlyChange: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
});
