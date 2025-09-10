import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export class NotificationService {
  private static instance: NotificationService;
  private isInitialized = false;

  public static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  /**
   * Initialize notification service
   */
  public async initialize(): Promise<boolean> {
    if (this.isInitialized) {
      return true;
    }

    try {

      // Request permissions
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return false;
      }

      // Setup Android channel
      if (Platform.OS === 'android') {
        await this.setupAndroidChannel();
      }

      this.isInitialized = true;
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Request notification permissions
   */
  private async requestPermissions(): Promise<boolean> {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    return finalStatus === 'granted';
  }

  /**
   * Setup Android notification channel
   */
  private async setupAndroidChannel(): Promise<void> {
    await Notifications.setNotificationChannelAsync('favorites', {
      name: 'Favorite Movies',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
      description: 'Notifications when movies are added to favorites',
    });
  }

  /**
   * Send notification when movie is added to favorites
   */
  public async sendFavoriteAddedNotification(movieTitle: string): Promise<void> {
    if (!this.isInitialized) {
      const initialized = await this.initialize();
      if (!initialized) {
        return;
      }
    }

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: '⭐ Added to Favorites',
          body: `${movieTitle}`,
          data: {
            type: 'favorite_added',
            movieTitle,
            timestamp: new Date().toISOString(),
          },
          ...(Platform.OS === 'android' && {
            channelId: 'favorites',
          }),
        },
        trigger: null, // Show immediately
      });
    } catch (error) {
      console.error('❌ Failed to send notification:', error);
    }
  }
}

// Export singleton instance
export const notificationService = NotificationService.getInstance(); 
