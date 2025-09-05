import { buildApiUrl, getAuthHeaders } from './config';

// Types for products
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  category?: string;
  stock?: number;
  commission?: number;
  // Additional properties for UI display
  rating?: number;
  reviews?: number;
  currentPrice?: number;
  originalPrice?: number;
  discount?: string;
  image?: string;
  inStock?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
}

export interface ApiResponse<T = any> {
  message: string;
  data?: T;
  success?: boolean;
  error?: string;
}

// Product API Service
export class ProductService {
  // Get all products
  static async getProducts(token?: string): Promise<ApiResponse<Product[]>> {
    try {
      const response = await fetch(buildApiUrl('/api/items'), {
        method: 'GET',
        headers: getAuthHeaders(token),
      });

      const result = await response.json();
      
      if (response.ok) {
        return {
          message: result.message || 'Products retrieved successfully',
          success: true,
          data: result.data || result,
        };
      } else {
        return {
          message: result.message || 'Failed to get products',
          success: false,
          error: result.error || 'Unknown error',
        };
      }
    } catch (error) {
      console.error('Get products error:', error);
      return {
        message: 'Network error occurred',
        success: false,
        error: 'Network error',
      };
    }
  }

  // Get product by ID
  static async getProductById(productId: string, token?: string): Promise<ApiResponse<Product>> {
    try {
      const response = await fetch(buildApiUrl(`/api/items/${productId}`), {
        method: 'GET',
        headers: getAuthHeaders(token),
      });

      const result = await response.json();
      
      if (response.ok) {
        return {
          message: result.message || 'Product retrieved successfully',
          success: true,
          data: result.data || result,
        };
      } else {
        return {
          message: result.message || 'Failed to get product',
          success: false,
          error: result.error || 'Product not found',
        };
      }
    } catch (error) {
      console.error('Get product error:', error);
      return {
        message: 'Network error occurred',
        success: false,
        error: 'Network error',
      };
    }
  }
}
