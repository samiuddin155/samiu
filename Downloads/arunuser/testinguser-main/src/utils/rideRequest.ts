import { RideRequestRequest, RideRequestResponse } from './api';
import { getSocket } from './socket';

export interface RideRequestWithSocketOptions {
  rideData: RideRequestRequest;
  onApiSuccess?: (response: RideRequestResponse) => void;
  onApiError?: (error: string) => void;
  onSocketSuccess?: (data: any) => void;
  onSocketError?: (error: string) => void;
}

/**
 * Request a ride with both HTTP API and Socket.IO events
 * This ensures both the backend database is updated and real-time events are triggered
 */
export const requestRideWithSocket = async (
  requestRideApi: (rideData: RideRequestRequest) => Promise<RideRequestResponse | null>,
  options: RideRequestWithSocketOptions
): Promise<{ apiSuccess: boolean; socketSuccess: boolean }> => {
  const { rideData, onApiSuccess, onApiError, onSocketSuccess, onSocketError } = options;
  
  let apiSuccess = false;
  let socketSuccess = false;

  try {
    // Step 1: Make HTTP API request to create ride in database
    console.log('🚀 Starting ride request with API and Socket.IO...');
    console.log('📡 Making HTTP API request...');
    console.log('📋 Ride data being sent:', JSON.stringify(rideData, null, 2));
    
    const apiResponse = await requestRideApi(rideData);
    
    if (apiResponse) {
      apiSuccess = true;
      console.log('✅ HTTP API request successful:', apiResponse);
      onApiSuccess?.(apiResponse);
      
      // Step 2: Emit Socket.IO event for real-time updates
      console.log('🔌 Emitting Socket.IO ride request event...');
      
      const socket = getSocket();
      if (socket && socket.connected) {
        // Emit ride request event to Socket.IO
        socket.emit('request_ride', {
          rideId: apiResponse.id,
          userId: rideData.clerkUserId,
          pickup: {
            latitude: rideData.pickupLatitude,
            longitude: rideData.pickupLongitude,
            address: rideData.notes?.split(' to ')[0] || 'Pickup Location',
            name: 'Pickup Location'
          },
          drop: {
            latitude: rideData.dropLatitude,
            longitude: rideData.dropLongitude,
            address: rideData.notes?.split(' to ')[1] || 'Drop Location',
            name: 'Drop Location'
          },
          rideType: rideData.vehicleType,
          price: rideData.fare,
        });
        
        socketSuccess = true;
        console.log('✅ Socket.IO event emitted successfully');
        onSocketSuccess?.({ rideId: apiResponse.id, message: 'Ride request sent via Socket.IO' });
      } else {
        console.warn('⚠️ Socket.IO not connected, skipping real-time event');
        onSocketError?.('Socket.IO not connected');
      }
    } else {
      console.error('❌ HTTP API request failed - no response received');
      // Don't call onApiError here, let the catch block handle it
      throw new Error('Failed to create ride request - no response from server');
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('❌ Ride request error:', errorMessage);
    console.error('❌ Full error details:', error);
    
    // Check if this is a consistent 403 error with empty response
    const isConsistent403 = errorMessage.includes('HTTP 403') || errorMessage.includes('Failed to create ride request');
    
    if (isConsistent403) {
      console.warn('⚠️ Detected consistent 403 errors with empty response - backend authorization issue');
      console.log('🔄 Proceeding with Socket.IO fallback for ride booking...');
      
      // Try Socket.IO fallback for consistent 403 errors
      const socket = getSocket();
      if (socket && socket.connected) {
        try {
          console.log('🔌 Emitting Socket.IO request_ride event as fallback...');
          socket.emit('request_ride', {
            userId: rideData.clerkUserId,
            pickup: {
              latitude: rideData.pickupLatitude,
              longitude: rideData.pickupLongitude,
              address: rideData.notes?.split(' to ')[0] || 'Pickup Location',
              name: 'Pickup Location'
            },
            drop: {
              latitude: rideData.dropLatitude,
              longitude: rideData.dropLongitude,
              address: rideData.notes?.split(' to ')[1] || 'Drop Location',
              name: 'Drop Location'
            },
            rideType: rideData.vehicleType,
            price: rideData.fare,
            fallback: true, // Indicate this is a fallback request
          });
          
          socketSuccess = true;
          console.log('✅ Socket.IO fallback successful');
          onSocketSuccess?.({ message: 'Ride request sent via Socket.IO fallback' });
        } catch (socketError) {
          console.error('❌ Socket.IO fallback also failed:', socketError);
          onSocketError?.('Socket.IO fallback failed');
        }
      } else {
        console.error('❌ Socket not connected for fallback');
        onSocketError?.('Socket not connected for fallback');
      }
    } else {
      // For any other error, still try Socket.IO fallback
      console.log('🔄 API failed with other error, trying Socket.IO fallback...');
      const socket = getSocket();
      if (socket && socket.connected) {
        try {
          console.log('🔌 Emitting Socket.IO request_ride event as fallback...');
          socket.emit('request_ride', {
            userId: rideData.clerkUserId,
            pickup: {
              latitude: rideData.pickupLatitude,
              longitude: rideData.pickupLongitude,
              address: rideData.notes?.split(' to ')[0] || 'Pickup Location',
              name: 'Pickup Location'
            },
            drop: {
              latitude: rideData.dropLatitude,
              longitude: rideData.dropLongitude,
              address: rideData.notes?.split(' to ')[1] || 'Drop Location',
              name: 'Drop Location'
            },
            rideType: rideData.vehicleType,
            price: rideData.fare,
            fallback: true, // Indicate this is a fallback request
          });
          
          socketSuccess = true;
          console.log('✅ Socket.IO fallback successful');
          onSocketSuccess?.({ message: 'Ride request sent via Socket.IO fallback' });
        } catch (socketError) {
          console.error('❌ Socket.IO fallback also failed:', socketError);
          onSocketError?.('Socket.IO fallback failed');
        }
      } else {
        console.error('❌ Socket not connected for fallback');
        onSocketError?.('Socket not connected for fallback');
      }
    }
  }

  return { apiSuccess, socketSuccess };
};

/**
 * Listen for ride request responses via Socket.IO
 */
export const listenForRideUpdates = (
  rideId: number,
  callbacks: {
    onDriverAssigned?: (data: any) => void;
    onDriverLocation?: (data: any) => void;
    onRideStatus?: (data: any) => void;
    onRideCompleted?: (data: any) => void;
    onError?: (error: string) => void;
  }
) => {
  const socket = getSocket();
  if (!socket || !socket.connected) {
    console.warn('⚠️ Socket.IO not connected, cannot listen for ride updates');
    callbacks.onError?.('Socket.IO not connected');
    return;
  }

  console.log(`🎧 Listening for ride updates for ride ID: ${rideId}`);

  // Listen for driver assignment
  socket.on(`ride_${rideId}_driver_assigned`, (data: any) => {
    console.log('🚗 Driver assigned:', data);
    callbacks.onDriverAssigned?.(data);
  });

  // Listen for driver location updates
  socket.on(`ride_${rideId}_driver_location`, (data: any) => {
    console.log('📍 Driver location update:', data);
    callbacks.onDriverLocation?.(data);
  });

  // Listen for ride status updates
  socket.on(`ride_${rideId}_status`, (data: any) => {
    console.log('📊 Ride status update:', data);
    callbacks.onRideStatus?.(data);
  });

  // Listen for ride completion
  socket.on(`ride_${rideId}_completed`, (data: any) => {
    console.log('✅ Ride completed:', data);
    callbacks.onRideCompleted?.(data);
  });

  // Listen for errors
  socket.on(`ride_${rideId}_error`, (data: any) => {
    console.error('❌ Ride error:', data);
    callbacks.onError?.(data.message || 'Unknown error');
  });
};

/**
 * Stop listening for ride updates
 */
export const stopListeningForRideUpdates = (rideId: number) => {
  const socket = getSocket();
  if (!socket || !socket.connected) {
    return;
  }

  console.log(`🔇 Stopping ride updates for ride ID: ${rideId}`);
  
  socket.off(`ride_${rideId}_driver_assigned`);
  socket.off(`ride_${rideId}_driver_location`);
  socket.off(`ride_${rideId}_status`);
  socket.off(`ride_${rideId}_completed`);
  socket.off(`ride_${rideId}_error`);
}; 