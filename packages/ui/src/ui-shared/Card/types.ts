import { ImageSourcePropType, ViewStyle } from 'react-native';

export interface CardProps {
  title: string;
  description?: string;
  image?: string | ImageSourcePropType;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
  children?: React.ReactNode;
  style?: ViewStyle;
}
