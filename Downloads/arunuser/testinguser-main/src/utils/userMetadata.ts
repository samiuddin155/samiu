import { useUser } from '@clerk/clerk-expo';

// Utility to ensure user metadata is properly set
export const ensureUserMetadata = async (user: any) => {
  try {
    console.log('Checking user metadata...');
    console.log('Current metadata:', user.unsafeMetadata);
    
    const currentType = user.unsafeMetadata?.type;
    console.log('Current type:', currentType);
    
    if (currentType !== 'customer') {
      console.log('Setting user type to customer...');
      await user.update({
        unsafeMetadata: {
          ...user.unsafeMetadata,
          type: 'customer'
        }
      });
      
      // Reload user to get updated metadata
      await user.reload();
      console.log('Updated metadata:', user.unsafeMetadata);
      
      // Verify the update worked
      const updatedType = user.unsafeMetadata?.type;
      console.log('Updated type:', updatedType);
      console.log('Full updated metadata:', user.unsafeMetadata);
      
      if (updatedType !== 'customer') {
        console.error('Failed to set user type - still showing:', updatedType);
        console.error('Full metadata object:', user.unsafeMetadata);
        return false;
      }
      
                   // Small delay to ensure metadata is fully propagated
             await new Promise(resolve => setTimeout(resolve, 1000));
      
      return true;
    } else {
      console.log('User type already set to customer');
      return true;
    }
  } catch (error) {
    console.error('Error ensuring user metadata:', error);
    return false;
  }
};

// Hook to manage user metadata
export const useUserMetadata = () => {
  const { user } = useUser();
  
  const setUserType = async (userType: string = 'customer') => {
    if (!user) {
      console.error('No user available');
      return false;
    }
    
    try {
      await user.update({
        unsafeMetadata: {
          ...user.unsafeMetadata,
          type: userType
        }
      });
      
      await user.reload();
      console.log('User metadata updated:', user.unsafeMetadata);
      return true;
    } catch (error) {
      console.error('Error setting user type:', error);
      return false;
    }
  };
  
  const getUserType = () => {
    return user?.unsafeMetadata?.type;
  };
  
  const isCustomer = () => {
    return getUserType() === 'customer';
  };
  
  return {
    user,
    setUserType,
    getUserType,
    isCustomer,
    ensureUserMetadata: () => user ? ensureUserMetadata(user) : Promise.resolve(false)
  };
}; 