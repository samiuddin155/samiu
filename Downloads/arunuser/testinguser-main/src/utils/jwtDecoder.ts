// JWT Decoder utility functions
export const decodeJWT = (token: string) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Error decoding JWT:', error);
    return null;
  }
};

export const verifyJWTContent = (token: string) => {
  try {
    const decoded = decodeJWT(token);
    if (!decoded) {
      console.error('Failed to decode JWT token');
      return false;
    }

    console.log('JWT Decoded Content:', {
      sub: decoded.sub,
      iss: decoded.iss,
      exp: decoded.exp,
      iat: decoded.iat,
      userType: decoded.userType,
      firstName: decoded.firstName,
      lastName: decoded.lastName,
      phoneNumber: decoded.phoneNumber,
    });

    // Check if userType is present (from your template: userType: "{{user.unsafe_metadata.type}}")
    const hasUserType = decoded.userType === 'customer';
    console.log('JWT has userType as customer:', hasUserType);

    return hasUserType;
  } catch (error) {
    console.error('Error verifying JWT content:', error);
    return false;
  }
};

export const extractUserInfoFromJWT = (token: string) => {
  try {
    const decoded = decodeJWT(token);
    if (!decoded) {
      return null;
    }

    return {
      userId: decoded.sub,
      userType: decoded.userType,
      firstName: decoded.firstName,
      lastName: decoded.lastName,
      phoneNumber: decoded.phoneNumber,
      issuedAt: decoded.iat,
      expiresAt: decoded.exp,
    };
  } catch (error) {
    console.error('Error extracting user info from JWT:', error);
    return null;
  }
};

// Utility to get user ID for socket connection
export const getUserIdFromJWT = async (getToken: any) => {
  try {
    const token = await getToken({ template: 'my_app_token' });
    if (!token) return 'user123';
    const decoded = decodeJWT(token);
    if (!decoded) return 'user123';
    return decoded.sub || decoded.user_id || decoded.userId || 'user123';
  } catch (error) {
    console.error('Error getting user ID from JWT:', error);
    return 'user123';
  }
};

// Utility to get user type from JWT
export const getUserTypeFromJWT = async (getToken: any) => {
  try {
    const token = await getToken({ template: 'my_app_token' });
    if (!token) return 'customer';
    const decoded = decodeJWT(token);
    if (!decoded) return 'customer';
    return decoded.user_type || decoded.type || 'customer';
  } catch (error) {
    console.error('Error getting user type from JWT:', error);
    return 'customer';
  }
}; 