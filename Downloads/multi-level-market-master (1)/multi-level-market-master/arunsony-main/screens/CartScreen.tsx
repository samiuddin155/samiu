import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AntDesign from '@expo/vector-icons/AntDesign';

interface CartScreenProps {
  navigation: any;
  route: any;
}

interface Product {
  id: number;
  name: string;
  description: string;
  rating: number;
  reviews: number;
  currentPrice: number;
  originalPrice: number;
  discount: string;
  image: string;
  category: string;
  inStock: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
}

interface CartItem {
  product: Product;
  quantity: number;
}

export default function CartScreen({ navigation, route }: CartScreenProps) {
  const { cartItems, setCartItems } = route.params;

  const removeFromCart = (productId: number) => {
    setCartItems((prevItems: CartItem[]) => prevItems.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prevItems: CartItem[]) =>
      prevItems.map(item =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const getCartTotal = () => {
    return cartItems.reduce((total: number, item: CartItem) => total + (item.product.currentPrice * item.quantity), 0);
  };

  const clearCart = () => {
    Alert.alert(
      'Clear Cart',
      'Are you sure you want to remove all items from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: () => setCartItems([]) }
      ]
    );
  };

  const proceedToCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert('Empty Cart', 'Please add some products to your cart first.');
      return;
    }
    
    Alert.alert('Checkout', 'Proceeding to checkout...', [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total: number, item: CartItem) => total + item.quantity, 0);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.mainContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <AntDesign name="arrowleft" size={24} color="#000000" />
          </TouchableOpacity>
          <Text style={styles.title}>Shopping Cart</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={clearCart} style={styles.clearAllButton}>
              <Text style={styles.clearAllText}>Clear All</Text>
            </TouchableOpacity>
          </View>
        </View>

        {cartItems.length === 0 ? (
          <View style={styles.emptyCartContainer}>
            <View style={styles.emptyCartIcon}>
              <AntDesign name="shoppingcart" size={80} color="#CCCCCC" />
            </View>
            <Text style={styles.emptyCartTitle}>Your cart is empty</Text>
            <Text style={styles.emptyCartSubtitle}>Add some products to get started!</Text>
            <TouchableOpacity 
              style={styles.continueShoppingButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.continueShoppingText}>Continue Shopping</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* Proceed to Buy Button */}
            <View style={styles.proceedToBuySection}>
              <TouchableOpacity style={styles.proceedToBuyButton} onPress={proceedToCheckout}>
                <Text style={styles.proceedToBuyText}>Proceed to Buy ({getTotalItems()} items)</Text>
              </TouchableOpacity>
            </View>

            {/* Cart Items */}
            <ScrollView style={styles.cartItemsList} showsVerticalScrollIndicator={false}>
              {cartItems.map((item: CartItem) => (
                <View key={item.product.id} style={styles.cartItem}>
                  {/* Product Image */}
                  <View style={styles.cartItemImage}>
                    <Text style={styles.cartItemImageText}>{item.product.image}</Text>
                  </View>
                  
                  {/* Product Info */}
                  <View style={styles.cartItemInfo}>
                    <Text style={styles.cartItemName} numberOfLines={2}>
                      {item.product.name}
                    </Text>
                    
                    {item.product.bestSeller && (
                      <View style={styles.bestSellerBadge}>
                        <Text style={styles.bestSellerText}>#1 Best Seller</Text>
                      </View>
                    )}
                    
                    <Text style={styles.boughtText}>50+ bought in past month</Text>
                    
                    <View style={styles.priceRow}>
                      <Text style={styles.cartItemPrice}>₹{item.product.currentPrice}</Text>
                      <Text style={styles.cartItemOriginalPrice}>₹{item.product.originalPrice}</Text>
                      <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>{item.product.discount}</Text>
                      </View>
                    </View>
                    
                    <View style={styles.deliveryInfo}>
                      <AntDesign name="check" size={16} color="#00A650" />
                      <Text style={styles.deliveryText}>FREE delivery Tomorrow 7 am - 9 pm</Text>
                    </View>
                    
                    <Text style={styles.stockStatus}>In stock</Text>
                    
                    <Text style={styles.replacementPolicy}>10 days Replacement by Brand</Text>
                  </View>
                  
                  {/* Quantity Controls */}
                  <View style={styles.quantitySection}>
                    <View style={styles.quantityContainer}>
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => updateQuantity(item.product.id, item.quantity - 1)}
                      >
                        <AntDesign name="minus" size={16} color="#000000" />
                      </TouchableOpacity>
                      
                      <Text style={styles.quantityText}>{item.quantity}</Text>
                      
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => updateQuantity(item.product.id, item.quantity + 1)}
                      >
                        <AntDesign name="plus" size={16} color="#000000" />
                      </TouchableOpacity>
                    </View>
                    
                    <TouchableOpacity 
                      style={styles.deleteButton}
                      onPress={() => removeFromCart(item.product.id)}
                    >
                      <AntDesign name="delete" size={20} color="#666666" />
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </ScrollView>

            {/* Cart Summary */}
            <View style={styles.cartSummary}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal ({getTotalItems()} items):</Text>
                <Text style={styles.summaryValue}>₹{getCartTotal()}</Text>
              </View>
              
              <View style={styles.emiInfo}>
                <Text style={styles.emiText}>EMI Available</Text>
                <TouchableOpacity>
                  <Text style={styles.emiDetailsText}>Details</Text>
                </TouchableOpacity>
              </View>
              
              <TouchableOpacity style={styles.deselectButton}>
                <Text style={styles.deselectText}>Deselect all items</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A2A',
    backgroundColor: '#000000',
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  clearAllButton: {
    padding: 8,
  },
  clearAllText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyCartContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyCartIcon: {
    marginBottom: 30,
  },
  emptyCartTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptyCartSubtitle: {
    fontSize: 16,
    color: '#CCCCCC',
    marginBottom: 40,
    textAlign: 'center',
  },
  continueShoppingButton: {
    backgroundColor: '#FFD700',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  continueShoppingText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  proceedToBuySection: {
    padding: 16,
    backgroundColor: '#000000',
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A2A',
  },
  proceedToBuyButton: {
    backgroundColor: '#FFD700',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  proceedToBuyText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cartItemsList: {
    flex: 1,
    backgroundColor: '#000000',
  },
  cartItem: {
    backgroundColor: '#1A1A1A',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  cartItemImage: {
    width: 80,
    height: 80,
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#3A3A3A',
  },
  cartItemImageText: {
    fontSize: 32,
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    lineHeight: 20,
  },
  bestSellerBadge: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  bestSellerText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  boughtText: {
    fontSize: 12,
    color: '#CCCCCC',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cartItemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
    marginRight: 8,
  },
  cartItemOriginalPrice: {
    fontSize: 14,
    color: '#666666',
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  discountBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  deliveryText: {
    fontSize: 12,
    color: '#00A650',
    marginLeft: 4,
  },
  stockStatus: {
    fontSize: 12,
    color: '#00A650',
    marginBottom: 4,
  },
  replacementPolicy: {
    fontSize: 12,
    color: '#0066CC',
  },
  quantitySection: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 16,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 8,
  },
  quantityButton: {
    padding: 8,
  },
  quantityText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginHorizontal: 15,
    minWidth: 20,
    textAlign: 'center',
  },
  deleteButton: {
    padding: 8,
  },
  cartSummary: {
    backgroundColor: '#1A1A1A',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#2A2A2A',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#CCCCCC',
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  emiInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  emiText: {
    fontSize: 14,
    color: '#CCCCCC',
  },
  emiDetailsText: {
    fontSize: 14,
    color: '#FFD700',
    marginLeft: 8,
  },
  deselectButton: {
    alignSelf: 'flex-start',
  },
  deselectText: {
    fontSize: 14,
    color: '#FFD700',
  },
});

