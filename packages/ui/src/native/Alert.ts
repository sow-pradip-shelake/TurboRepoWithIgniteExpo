import { Alert as RNAlert } from 'react-native';
import type { AlertOptions, AlertService } from '../common/types';

class AlertServiceNative implements AlertService {
  show(options: AlertOptions): void {
    const { title, message, buttons } = options;
    
    if (buttons && buttons.length > 0) {
      RNAlert.alert(
        title || 'Alert',
        message,
        buttons.map(btn => ({
          text: btn.text,
          onPress: btn.onPress,
          style: btn.style,
        }))
      );
    } else {
      RNAlert.alert(title || 'Alert', message);
    }
  }

  success(message: string, title?: string): void {
    this.show({
      title: title || '✅ Success',
      message,
      buttons: [{ text: 'OK', style: 'default' }],
    });
  }

  error(message: string, title?: string): void {
    this.show({
      title: title || '❌ Error',
      message,
      buttons: [{ text: 'OK', style: 'cancel' }],
    });
  }

  info(message: string, title?: string): void {
    this.show({
      title: title || 'ℹ️ Info',
      message,
      buttons: [{ text: 'OK', style: 'default' }],
    });
  }
}

export const Alert = new AlertServiceNative();
