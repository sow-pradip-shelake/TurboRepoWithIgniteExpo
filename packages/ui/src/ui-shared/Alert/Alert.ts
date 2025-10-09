import type { AlertOptions, AlertService } from '../../common/types';

class AlertServiceWeb implements AlertService {
  show(options: AlertOptions): void {
    const { title, message, buttons } = options;
    
    if (buttons && buttons.length > 0) {
      // For multiple buttons, use confirm dialog
      const fullMessage = title ? `${title}\n\n${message}` : message;
      
      if (buttons.length === 2) {
        const confirmed = window.confirm(fullMessage);
        if (confirmed && buttons[0].onPress) {
          buttons[0].onPress();
        } else if (!confirmed && buttons[1].onPress) {
          buttons[1].onPress();
        }
      } else {
        // Single button or more than 2 - use alert
        window.alert(fullMessage);
        if (buttons[0].onPress) {
          buttons[0].onPress();
        }
      }
    } else {
      const fullMessage = title ? `${title}\n\n${message}` : message;
      window.alert(fullMessage);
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

export const Alert = new AlertServiceWeb();
