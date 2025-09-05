import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import MainLayout from '../components/MainLayout';
import { ProductService, Product } from '../src/api/productService';
import { useAuth } from '../components/AuthContext';

interface ProductsScreenProps {
  navigation: any;
}

interface LocalProduct {
  id: string;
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
  product: LocalProduct;
  quantity: number;
}

export default function ProductsScreen({ navigation }: ProductsScreenProps) {
  const { token } = useAuth();
  const [activeCategory, setActiveCategory] = useState('T-Shirts');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const categories = [
    { name: 'T-Shirts', icon: 'skin' },
    { name: 'Mugs', icon: 'gift' },
    { name: 'Chocolates', icon: 'gift' },
  ];

  const allProducts: Product[] = [
    // T-Shirts
    {
      id: '1',
      name: 'Custom Photo T-Shirt',
      description: 'High-quality cotton t-shirt with your custom photo print. Perfect for personalization and gifting.',
      price: 299,
      rating: 4.5,
      reviews: 124,
      currentPrice: 299,
      originalPrice: 399,
      discount: '25% OFF',
      image: '👕',
      category: 'T-Shirts',
      inStock: true,
      bestSeller: true,
    },
    {
      id: '2',
      name: 'Premium Polo Shirt',
      description: 'Premium polo shirt with custom logo printing. Made from breathable fabric for comfort.',
      price: 449,
      rating: 4.7,
      reviews: 89,
      currentPrice: 449,
      originalPrice: 599,
      discount: '25% OFF',
      image: '🎽',
      category: 'T-Shirts',
      inStock: true,
    },
    {
      id: '3',
      name: 'Vintage Style T-Shirt',
      description: 'Retro-inspired t-shirt with unique designs. Soft cotton blend for everyday wear.',
      price: 199,
      rating: 4.3,
      reviews: 67,
      currentPrice: 199,
      originalPrice: 299,
      discount: '33% OFF',
      image: '🕶️',
      category: 'T-Shirts',
      inStock: true,
      newArrival: true,
    },
    {
      id: '4',
      name: 'Sports Performance T-Shirt',
      description: 'Moisture-wicking sports t-shirt with custom team logos. Ideal for athletes and sports enthusiasts.',
      price: 349,
      rating: 4.6,
      reviews: 156,
      currentPrice: 349,
      originalPrice: 499,
      discount: '30% OFF',
      image: '🏃',
      category: 'T-Shirts',
      inStock: true,
    },

    // Mugs
    {
      id: '5',
      name: 'Personalized Photo Mug',
      description: 'Ceramic mug with your favorite photo. Microwave and dishwasher safe. Perfect for coffee lovers.',
      price: 199,
      rating: 4.8,
      reviews: 203,
      currentPrice: 199,
      originalPrice: 299,
      discount: '33% OFF',
      image: '☕',
      category: 'Mugs',
      inStock: true,
      bestSeller: true,
    },
    {
      id: '6',
      name: 'Magic Color Changing Mug',
      description: 'Mug that reveals hidden designs when filled with hot liquid. Fun and interactive gift option.',
      price: 249,
      rating: 4.4,
      reviews: 89,
      currentPrice: 249,
      originalPrice: 349,
      discount: '29% OFF',
      image: '✨',
      category: 'Mugs',
      inStock: true,
      newArrival: true,
    },
    {
      id: '7',
      name: 'Insulated Travel Mug',
      description: 'Stainless steel travel mug with custom engraving. Keeps drinks hot/cold for hours.',
      price: 399,
      rating: 4.7,
      reviews: 134,
      currentPrice: 399,
      originalPrice: 599,
      discount: '33% OFF',
      image: '🚗',
      category: 'Mugs',
      inStock: true,
    },
    {
      id: '8',
      name: 'Ceramic Coffee Mug Set',
      description: 'Set of 4 beautiful ceramic mugs with custom designs. Perfect for family or office use.',
      price: 299,
      rating: 4.5,
      reviews: 78,
      currentPrice: 299,
      originalPrice: 449,
      discount: '33% OFF',
      image: '🍵',
      category: 'Mugs',
      inStock: true,
    },
    {
      id: '9',
      name: 'Novelty Character Mug',
      description: 'Fun character-shaped mugs with personality. Great conversation starters and unique gifts.',
      price: 179,
      rating: 4.2,
      reviews: 56,
      currentPrice: 179,
      originalPrice: 249,
      discount: '28% OFF',
      image: '🎭',
      category: 'Mugs',
      inStock: false,
    },

    // Chocolates
    {
      id: '10',
      name: 'Premium Dark Chocolate Box',
      description: 'Luxury dark chocolate assortment with 12 pieces. Rich, smooth, and perfect for chocolate connoisseurs.',
      price: 399,
      rating: 4.9,
      reviews: 312,
      currentPrice: 399,
      originalPrice: 599,
      discount: '33% OFF',
      image: '🍫',
      category: 'Chocolates',
      inStock: true,
      bestSeller: true,
    },
    {
      id: '11',
      name: 'Personalized Chocolate Bars',
      description: 'Custom chocolate bars with your name or message. Made from finest Belgian chocolate.',
      price: 149,
      rating: 4.6,
      reviews: 167,
      currentPrice: 149,
      originalPrice: 199,
      discount: '25% OFF',
      image: '🍫',
      category: 'Chocolates',
      inStock: true,
    },
    {
      id: '12',
      name: 'Gourmet Chocolate Truffles',
      description: 'Handcrafted chocolate truffles in assorted flavors. Elegant packaging for special occasions.',
      price: 299,
      rating: 4.8,
      reviews: 234,
      currentPrice: 299,
      originalPrice: 449,
      discount: '33% OFF',
      image: '🍬',
      category: 'Chocolates',
      inStock: true,
    },
    {
      id: '13',
      name: 'Chocolate Gift Basket',
      description: 'Luxury chocolate gift basket with variety of chocolates, nuts, and dried fruits.',
      price: 599,
      rating: 4.7,
      reviews: 89,
      currentPrice: 599,
      originalPrice: 899,
      discount: '33% OFF',
      image: '🎁',
      category: 'Chocolates',
      inStock: true,
    },
    {
      id: '14',
      name: 'Sugar-Free Chocolate Collection',
      description: 'Diabetic-friendly chocolate assortment. Sweetened with natural alternatives, guilt-free indulgence.',
      price: 349,
      rating: 4.4,
      reviews: 78,
      currentPrice: 349,
      originalPrice: 499,
      discount: '30% OFF',
      image: '🩺',
      category: 'Chocolates',
      inStock: true,
      newArrival: true,
    },
    {
      id: '15',
      name: 'Hot Chocolate Mix',
      description: 'Premium hot chocolate powder with marshmallows. Perfect for cold weather comfort.',
      price: 199,
      rating: 4.3,
      reviews: 45,
      currentPrice: 199,
      originalPrice: 299,
      discount: '33% OFF',
      image: '☕',
      category: 'Chocolates',
      inStock: true,
    },
  ];

  // Use mock data as fallback when API fails
  const mockProducts: Product[] = allProducts;

  // Fetch products from API
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await ProductService.getProducts(token || undefined);
      
      if (response.success && response.data) {
        setProducts(response.data);
      } else {
        setError(response.message || 'Failed to fetch products');
        // Fallback to mock data if API fails
        setProducts(mockProducts);
      }
    } catch (error) {
      setError('Network error occurred');
      setProducts(mockProducts);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredProducts = allProducts.filter(product => product.category === activeCategory);

  const getCategoryIcon = (categoryName: string) => {
    const category = categories.find(cat => cat.name === categoryName);
    if (category?.name === 'Mugs') return 'gift';
    if (category?.name === 'Chocolates') return 'gift';
    return 'skin'; // Default for T-Shirts
  };

  // Cart functions
  const addToCart = (product: Product) => {
    if (!product.inStock) {
      Alert.alert('Out of Stock', 'This product is currently unavailable.');
      return;
    }

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.product.id === product.id);
      
      if (existingItem) {
        // If product already exists, increase quantity
        return prevItems.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Convert Product to LocalProduct for cart
        const localProduct: LocalProduct = {
          id: product.id,
          name: product.name,
          description: product.description,
          rating: product.rating || 0,
          reviews: product.reviews || 0,
          currentPrice: product.currentPrice || product.price,
          originalPrice: product.originalPrice || product.price,
          discount: product.discount || '0% OFF',
          image: product.image || product.imageUrl || '📦',
          category: product.category || 'General',
          inStock: product.inStock || (product.stock ? product.stock > 0 : false),
          bestSeller: product.bestSeller,
          newArrival: product.newArrival,
        };
        return [...prevItems, { product: localProduct, quantity: 1 }];
      }
    });

    Alert.alert('Success', `${product.name} added to cart!`);
  };

  const getCartItemCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  // Show loading state
  if (isLoading) {
    return (
      <MainLayout navigation={navigation} currentScreen="Products">
        <View style={styles.container}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#FFD700" />
            <Text style={styles.loadingText}>Loading products...</Text>
          </View>
        </View>
      </MainLayout>
    );
  }

  // Show error state
  if (error) {
    return (
      <MainLayout navigation={navigation} currentScreen="Products">
        <View style={styles.container}>
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={fetchProducts}>
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        </View>
      </MainLayout>
    );
  }

  return (
    <MainLayout navigation={navigation} currentScreen="Products">
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Products</Text>
            <View style={styles.headerIcons}>
              <TouchableOpacity 
                style={styles.cartIconButton} 
                onPress={() => navigation.navigate('Cart', { cartItems, setCartItems })}
              >
                <AntDesign name="shoppingcart" size={28} color="#FFFFFF" />
                {getCartItemCount() > 0 && (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>{getCartItemCount()}</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Member Benefits Banner */}
          <View style={styles.memberBenefitsBanner}>
            <AntDesign name="gift" size={24} color="#000000" style={styles.giftIcon} />
            <View style={styles.bannerContent}>
              <Text style={styles.bannerTitle}>Member Benefits</Text>
              <Text style={styles.bannerSubtitle}>Get these products included with your membership!</Text>
            </View>
          </View>

          {/* Category Tabs */}
          <View style={styles.categoryTabs}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.name}
                style={[
                  styles.categoryTab,
                  activeCategory === category.name && styles.activeCategoryTab
                ]}
                onPress={() => setActiveCategory(category.name)}
              >
                <AntDesign 
                  name={getCategoryIcon(category.name) as any} 
                  size={20} 
                  color={activeCategory === category.name ? '#000000' : '#FFFFFF'} 
                />
                <Text style={[
                  styles.categoryText,
                  activeCategory === category.name && styles.activeCategoryText
                ]}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Products List */}
          <View style={styles.productsSection}>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
              <TouchableOpacity 
                key={product.id} 
                style={styles.productCard}
                onPress={() => navigation.navigate('ProductDetails', { product })}
              >
                <View style={styles.productImageContainer}>
                  <Text style={styles.productImage}>{product.image}</Text>
                    {product.bestSeller && (
                      <View style={styles.bestSellerBadge}>
                        <Text style={styles.bestSellerText}>Best Seller</Text>
                      </View>
                    )}
                    {product.newArrival && (
                      <View style={styles.newArrivalBadge}>
                        <Text style={styles.newArrivalText}>New</Text>
                      </View>
                    )}
                </View>
                
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productDescription}>{product.description}</Text>
                  
                  <View style={styles.ratingContainer}>
                    <AntDesign name="star" size={16} color="#FFD700" />
                    <Text style={styles.ratingText}>
                      {product.rating} ({product.reviews})
                    </Text>
                  </View>
                  
                  <View style={styles.priceContainer}>
                    <Text style={styles.currentPrice}>₹{product.currentPrice}</Text>
                    <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
                    <View style={styles.discountBadge}>
                      <Text style={styles.discountText}>{product.discount}</Text>
                    </View>
                  </View>
                  
                  <View style={styles.actionButtons}>
                    <TouchableOpacity 
                        style={[
                          styles.cartButton,
                          !product.inStock && styles.disabledButton
                        ]}
                      onPress={(e) => {
                        e.stopPropagation();
                          addToCart(product);
                      }}
                        disabled={!product.inStock}
                    >
                        <Text style={styles.cartButtonText}>
                          {product.inStock ? 'Cart' : 'Out of Stock'}
                        </Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                        style={[
                          styles.orderButton,
                          !product.inStock && styles.disabledButton
                        ]}
                      onPress={(e) => {
                        e.stopPropagation();
                          if (product.inStock) {
                        navigation.navigate('ProductDetails', { product });
                          } else {
                            Alert.alert('Out of Stock', 'This product is currently unavailable.');
                          }
                      }}
                        disabled={!product.inStock}
                    >
                        <Text style={styles.orderButtonText}>
                          {product.inStock ? 'Order Now' : 'Unavailable'}
                        </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
              ))
            ) : (
              <View style={styles.noProductsContainer}>
                <Text style={styles.noProductsText}>No products found in this category</Text>
              </View>
            )}
          </View>

        </ScrollView>
    </MainLayout>
  );
}

const styles = StyleSheet.create({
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
  headerIcons: {
    flexDirection: 'row',
  },
  cartIconButton: {
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#FF6B35',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  memberBenefitsBanner: {
    backgroundColor: '#FFD700',
    margin: 20,
    padding: 22,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#FFD700',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  giftIcon: {
    marginRight: 15,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 5,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: '#333333',
  },
  categoryTabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  categoryTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginHorizontal: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  activeCategoryTab: {
    backgroundColor: '#FFD700',
    shadowColor: '#FFD700',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  activeCategoryText: {
    color: '#000000',
    fontWeight: 'bold',
  },
  productsSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  productCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  productImageContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#3A3A3A',
  },
  productImage: {
    fontSize: 36,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  bestSellerBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#FF6B35',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  bestSellerText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: 'bold',
  },
  newArrivalBadge: {
    position: 'absolute',
    top: -5,
    left: -5,
    backgroundColor: '#4CAF50',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  newArrivalText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: 'bold',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  productDescription: {
    fontSize: 12,
    color: '#CCCCCC',
    marginBottom: 8,
    lineHeight: 16,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 12,
    marginLeft: 5,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  currentPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginRight: 8,
  },
  originalPrice: {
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
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cartButton: {
    backgroundColor: '#333333',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cartButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  orderButton: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
    flex: 2,
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FFD700',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 3.84,
    elevation: 5,
  },
  orderButtonText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  disabledButton: {
    backgroundColor: '#666666',
    opacity: 0.6,
  },
  noProductsContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noProductsText: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginTop: 20,
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  retryButton: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
