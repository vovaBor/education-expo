import { useEffect, useCallback } from 'react';
import { notificationService } from '@/services/notificationService';

export const useNotifications = () => {
  /**
   * Initialize notification service
   */
  const initializeNotifications = useCallback(async () => {
    await notificationService.initialize();
  }, []);

  /**
   * Initialize notifications on component mount
   */
  useEffect(() => {
    initializeNotifications();
  }, [initializeNotifications]);

  return {
    initializeNotifications,
  };
}; 
