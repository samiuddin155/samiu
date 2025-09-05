import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AntDesign from '@expo/vector-icons/AntDesign';

interface PaymentHistoryScreenProps {
  navigation: any;
}

export default function PaymentHistoryScreen({ navigation }: PaymentHistoryScreenProps) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedPeriod, setSelectedPeriod] = useState('All Time');

  const filters = ['All', 'Earnings', 'Withdrawals', 'Referrals', 'Products'];
  const periods = ['All Time', 'This Month', 'Last Month', 'Last 3 Months', 'Last 6 Months'];

  const transactions = [
    {
      id: '1',
      type: 'Earnings',
      title: 'Level 1 Commission',
      description: 'Commission from Amit Kumar',
      amount: '+₹250',
      date: 'Today, 2:30 PM',
      status: 'Completed',
      icon: 'linechart',
      color: '#4CAF50'
    },
    {
      id: '2',
      type: 'Withdrawal',
      title: 'Bank Transfer',
      description: 'To HDFC Bank - 1234',
      amount: '-₹1,000',
      date: 'Yesterday, 4:15 PM',
      status: 'Processing',
      icon: 'bank',
      color: '#FF9800'
    },
    {
      id: '3',
      type: 'Referrals',
      title: 'New Referral Bonus',
      description: 'Priya Sharma joined',
      amount: '+₹100',
      date: '2 days ago',
      status: 'Completed',
      icon: 'team',
      color: '#2196F3'
    },
    {
      id: '4',
      type: 'Products',
      title: 'Product Purchase',
      description: 'MLM Elite T-Shirt',
      amount: '-₹500',
      date: '3 days ago',
      status: 'Completed',
      icon: 'gift',
      color: '#9C27B0'
    },
    {
      id: '5',
      type: 'Earnings',
      title: 'Level 2 Commission',
      description: 'Commission from Rahul Gupta',
      amount: '+₹50',
      date: '1 week ago',
      status: 'Completed',
      icon: 'linechart',
      color: '#4CAF50'
    },
    {
      id: '6',
      type: 'Withdrawal',
      title: 'UPI Transfer',
      description: 'To amit@upi',
      amount: '-₹500',
      date: '1 week ago',
      status: 'Completed',
      icon: 'bank',
      color: '#FF9800'
    }
  ];

  const filteredTransactions = transactions.filter(transaction => {
    if (activeFilter === 'All') return true;
    return transaction.type === activeFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return '#4CAF50';
      case 'Processing': return '#FF9800';
      case 'Failed': return '#F44336';
      case 'Pending': return '#FFC107';
      default: return '#666666';
    }
  };

  const getTotalAmount = () => {
    return filteredTransactions.reduce((total, transaction) => {
      const amount = parseFloat(transaction.amount.replace(/[₹,]/g, ''));
      return total + amount;
    }, 0);
  };

  const viewTransactionDetails = (transaction: any) => {
    Alert.alert(
      'Transaction Details',
      `Type: ${transaction.type}\nTitle: ${transaction.title}\nDescription: ${transaction.description}\nAmount: ${transaction.amount}\nDate: ${transaction.date}\nStatus: ${transaction.status}`,
      [{ text: 'OK' }]
    );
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
            <Text style={styles.headerTitle}>Payment History</Text>
            <TouchableOpacity 
              style={styles.exportButton}
              onPress={() => Alert.alert('Export', 'Exporting payment history...')}
            >
              <AntDesign name="download" size={20} color="#FFD700" />
            </TouchableOpacity>
          </View>

          {/* Summary Cards */}
          <View style={styles.summarySection}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Total Earnings</Text>
              <Text style={styles.summaryAmount}>₹24,500</Text>
              <Text style={styles.summaryPeriod}>This month</Text>
            </View>
            
            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Total Withdrawals</Text>
              <Text style={styles.summaryAmount}>₹8,500</Text>
              <Text style={styles.summaryPeriod}>This month</Text>
            </View>
            
            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Available Balance</Text>
              <Text style={styles.summaryAmount}>₹16,000</Text>
              <Text style={styles.summaryPeriod}>Ready to withdraw</Text>
            </View>
          </View>

          {/* Filter Section */}
          <View style={styles.filterSection}>
            <Text style={styles.filterTitle}>Filter by Type</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
              {filters.map((filter) => (
                <TouchableOpacity
                  key={filter}
                  style={[styles.filterChip, activeFilter === filter && styles.activeFilterChip]}
                  onPress={() => setActiveFilter(filter)}
                >
                  <Text style={[styles.filterText, activeFilter === filter && styles.activeFilterText]}>
                    {filter}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Period Filter */}
          <View style={styles.periodSection}>
            <Text style={styles.filterTitle}>Time Period</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
              {periods.map((period) => (
                <TouchableOpacity
                  key={period}
                  style={[styles.filterChip, selectedPeriod === period && styles.activeFilterChip]}
                  onPress={() => setSelectedPeriod(period)}
                >
                  <Text style={[styles.filterText, selectedPeriod === period && styles.activeFilterText]}>
                    {period}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Filtered Results Summary */}
          <View style={styles.resultsSummary}>
            <Text style={styles.resultsText}>
              {filteredTransactions.length} transactions found
            </Text>
            <Text style={styles.resultsAmount}>
              Net: ₹{getTotalAmount().toLocaleString()}
            </Text>
          </View>

          {/* Transactions List */}
          <View style={styles.transactionsSection}>
            {filteredTransactions.map((transaction) => (
              <TouchableOpacity
                key={transaction.id}
                style={styles.transactionCard}
                onPress={() => viewTransactionDetails(transaction)}
              >
                <View style={styles.transactionHeader}>
                  <View style={styles.transactionIcon}>
                    <AntDesign name={transaction.icon as any} size={20} color={transaction.color} />
                  </View>
                  <View style={styles.transactionInfo}>
                    <Text style={styles.transactionTitle}>{transaction.title}</Text>
                    <Text style={styles.transactionDescription}>{transaction.description}</Text>
                  </View>
                  <View style={styles.transactionAmount}>
                    <Text style={[
                      styles.amountText,
                      { color: transaction.amount.startsWith('+') ? '#4CAF50' : '#F44336' }
                    ]}>
                      {transaction.amount}
                    </Text>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(transaction.status) }]}>
                      <Text style={styles.statusText}>{transaction.status}</Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.transactionFooter}>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                  <TouchableOpacity 
                    style={styles.detailsButton}
                    onPress={() => viewTransactionDetails(transaction)}
                  >
                    <Text style={styles.detailsButtonText}>View Details</Text>
                    <AntDesign name="right" size={12} color="#FFD700" />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Empty State */}
          {filteredTransactions.length === 0 && (
            <View style={styles.emptyState}>
              <AntDesign name="inbox" size={48} color="#666666" />
              <Text style={styles.emptyTitle}>No transactions found</Text>
              <Text style={styles.emptyDescription}>
                No transactions match your current filters
              </Text>
            </View>
          )}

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
  exportButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summarySection: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 8,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#CCCCCC',
    marginBottom: 5,
  },
  summaryAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 2,
  },
  summaryPeriod: {
    fontSize: 10,
    color: '#666666',
  },
  filterSection: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  periodSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  filterScroll: {
    flexDirection: 'row',
  },
  filterChip: {
    backgroundColor: '#2A2A2A',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
  },
  activeFilterChip: {
    backgroundColor: '#FFD700',
  },
  filterText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  activeFilterText: {
    color: '#000000',
    fontWeight: 'bold',
  },
  resultsSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  resultsText: {
    fontSize: 14,
    color: '#CCCCCC',
  },
  resultsAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  transactionsSection: {
    paddingHorizontal: 20,
  },
  transactionCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
  },
  transactionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2A2A2A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  transactionDescription: {
    fontSize: 12,
    color: '#CCCCCC',
  },
  transactionAmount: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  transactionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },
  transactionDate: {
    fontSize: 12,
    color: '#666666',
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailsButtonText: {
    fontSize: 12,
    color: '#FFD700',
    marginRight: 5,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 15,
    marginBottom: 5,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#CCCCCC',
    textAlign: 'center',
  },
});

