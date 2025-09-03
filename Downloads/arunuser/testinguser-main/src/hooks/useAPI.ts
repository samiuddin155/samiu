import { useAuth, useUser } from '@clerk/clerk-expo';
import { useState } from 'react';
import { userAPI, CreateUserResponse, GetUserProfileResponse, RideRequestRequest, RideRequestResponse, APIError } from '../utils/api';

export const useAPI = () => {
  const { getToken } = useAuth();
  const { user } = useUser();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const testAuth = async (): Promise<any> => {
    setIsLoading(true);
    setError(null);
    
    try {
      if (!getToken) {
        throw new Error('Authentication not available');
      }

      const response = await userAPI.testAuth(getToken);
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('API Error:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const createUser = async (): Promise<CreateUserResponse | null> => {
    setIsLoading(true);
    setError(null);
    
    try {
      if (!getToken) {
        throw new Error('Authentication not available');
      }

      const response = await userAPI.createUser(getToken, user);
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('API Error:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const getUserProfile = async (clerkUserId: string): Promise<GetUserProfileResponse | null> => {
    setIsLoading(true);
    setError(null);
    
    try {
      if (!getToken) {
        throw new Error('Authentication not available');
      }

      if (!clerkUserId) {
        throw new Error('Clerk User ID is required');
      }

      const response = await userAPI.getUserProfile(getToken, clerkUserId);
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('API Error:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const requestRide = async (rideData: RideRequestRequest): Promise<RideRequestResponse | null> => {
    setIsLoading(true);
    setError(null);
    
    try {
      if (!getToken) {
        throw new Error('Authentication not available');
      }

      if (!user?.id) {
        throw new Error('User ID not available');
      }

      console.log('useAPI: Original ride data:', rideData);
      console.log('useAPI: Current user ID:', user.id);

      // Use the provided clerkUserId or fall back to current user ID
      const rideRequestData = {
        ...rideData,
        clerkUserId: rideData.clerkUserId || user.id,
      };

      console.log('useAPI: Final ride request data:', rideRequestData);

      const response = await userAPI.requestRide(getToken, rideRequestData);
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error('API Error:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => {
    setError(null);
  };

  return {
    testAuth,
    createUser,
    getUserProfile,
    requestRide,
    isLoading,
    error,
    clearError,
  };
}; 