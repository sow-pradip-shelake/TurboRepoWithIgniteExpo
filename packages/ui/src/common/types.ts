// Common types shared between web and native implementations

export interface AlertOptions {
  title?: string;
  message: string;
  buttons?: AlertButton[];
}

export interface AlertButton {
  text: string;
  onPress?: () => void;
  style?: 'default' | 'cancel' | 'destructive';
}

export interface AlertService {
  show: (options: AlertOptions) => void;
  success: (message: string, title?: string) => void;
  error: (message: string, title?: string) => void;
  info: (message: string, title?: string) => void;
}
