import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AntDesign from '@expo/vector-icons/AntDesign';

interface OrderProductsScreenProps {
  navigation: any;
}

export default function OrderProductsScreen({ navigation }: OrderProductsScreenProps) {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Custom Photo T-Shirt',
      price: 299,
      quantity: 2,
      size: 'M',
      color: 'Blue',
      image: '🩳'
    },
    {
      id: 2,
      name: 'Premium Polo Shirt',
      price: 449,
      quantity: 1,
      size: 'L',
      color: 'Red',
      image: '👕'
    }
  ]);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCartItems(cartItems.filter(item => item.id !== id));
    } else {
      setCartItems(cartItems.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const checkout = () => {
    Alert.alert('Order Confirmation', `Order placed successfully! Total: ₹${getTotalPrice()}`);
    setCartItems([]);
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
            <Text style={styles.headerTitle}>Order Products</Text>
            <TouchableOpacity style={styles.cartIcon}>
              <AntDesign name="shoppingcart" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Cart Items */}
          <View style={styles.cartSection}>
            <Text style={styles.sectionTitle}>Your Cart ({cartItems.length} items)</Text>
            
            {cartItems.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <View style={styles.itemImage}>
                  <Text style={styles.itemEmoji}>{item.image}</Text>
                </View>
                
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemDetails}>Size: {item.size} | Color: {item.color}</Text>
                  <Text style={styles.itemPrice}>₹{item.price}</Text>
                </View>
                
                <View style={styles.quantityControls}>
                  <TouchableOpacity 
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <AntDesign name="minus" size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                  
                  <Text style={styles.quantityText}>{item.quantity}</Text>
                  
                  <TouchableOpacity 
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <AntDesign name="plus" size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>

          {/* Order Summary */}
          <View style={styles.summarySection}>
            <Text style={styles.sectionTitle}>Order Summary</Text>
            
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>₹{getTotalPrice()}</Text>
            </View>
            
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Shipping</Text>
              <Text style={styles.summaryValue}>₹50</Text>
            </View>
            
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Tax</Text>
              <Text style={styles.summaryValue}>₹{(getTotalPrice() * 0.18).toFixed(0)}</Text>
            </View>
            
            <View style={styles.totalItem}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>₹{(getTotalPrice() + 50 + (getTotalPrice() * 0.18)).toFixed(0)}</Text>
            </View>
          </View>

          {/* Shipping Address */}
          <View style={styles.addressSection}>
            <Text style={styles.sectionTitle}>Shipping Address</Text>
            
            <View style={styles.addressCard}>
              <View style={styles.addressHeader}>
                <AntDesign name="enviromento" size={20} color="#FFD700" />
                <Text style={styles.addressTitle}>Home Address</Text>
              </View>
              <Text style={styles.addressText}>
                123 Main Street, Apartment 4B{'\n'}
                Mumbai, Maharashtra 400001{'\n'}
                India
              </Text>
              <TouchableOpacity style={styles.changeAddressButton}>
                <Text style={styles.changeAddressText}>Change Address</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Payment Method */}
          <View style={styles.paymentSection}>
            <Text style={styles.sectionTitle}>Payment Method</Text>
            
            <View style={styles.paymentCard}>
              <View style={styles.paymentHeader}>
                <AntDesign name="creditcard" size={20} color="#FFD700" />
                <Text style={styles.paymentTitle}>UPI Payment</Text>
              </View>
              <Text style={styles.paymentText}>user@upi</Text>
              <TouchableOpacity style={styles.changePaymentButton}>
                <Text style={styles.changePaymentText}>Change Payment</Text>
              </TouchableOpacity>
            </View>
          </View>

        </ScrollView>

        {/* Checkout Button */}
        <View style={styles.checkoutSection}>
          <TouchableOpacity 
            style={styles.checkoutButton}
            onPress={checkout}
          >
            <Text style={styles.checkoutButtonText}>
              Place Order - ₹{(getTotalPrice() + 50 + (getTotalPrice() * 0.18)).toFixed(0)}
            </Text>
          </TouchableOpacity>
        </View>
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
  cartIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  itemImage: {
    width: 60,
    height: 60,
    backgroundColor: '#333333',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  itemEmoji: {
    fontSize: 30,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  itemDetails: {
    fontSize: 12,
    color: '#CCCCCC',
    marginBottom: 5,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 30,
    height: 30,
    backgroundColor: '#333333',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 15,
  },
  summarySection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  summaryLabel: {
    color: '#CCCCCC',
    fontSize: 14,
  },
  summaryValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  totalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#333333',
    marginTop: 8,
  },
  totalLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  totalValue: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
  },
  addressSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  addressCard: {
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 8,
  },
  addressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  addressTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  addressText: {
    color: '#CCCCCC',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  changeAddressButton: {
    alignSelf: 'flex-start',
  },
  changeAddressText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
  },
  paymentSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  paymentCard: {
    backgroundColor: '#1A1A1A',
    padding: 15,
    borderRadius: 8,
  },
  paymentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  paymentTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  paymentText: {
    color: '#CCCCCC',
    fontSize: 14,
    marginBottom: 10,
  },
  changePaymentButton: {
    alignSelf: 'flex-start',
  },
  changePaymentText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
  },
  checkoutSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#000000',
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },
  checkoutButton: {
    backgroundColor: '#FFD700',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

