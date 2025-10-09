import { ImageSourcePropType, ViewStyle } from 'react-native';

export interface AvatarProps {
  /** Image source for the avatar */
  source?: string | ImageSourcePropType;
  /** Size of the avatar */
  size?: 'small' | 'medium' | 'large' | number;
  /** Fallback text when no image is provided */
  fallbackText?: string;
  /** Custom style */
  style?: ViewStyle;
  /** Press handler */
  onPress?: () => void;
}
