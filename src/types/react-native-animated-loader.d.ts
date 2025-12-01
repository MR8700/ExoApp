declare module 'react-native-animated-loader' {
  import React from 'react';
  import { ViewStyle, StyleProp } from 'react-native';

  interface AnimatedLoaderProps {
    visible: boolean;
    overlayColor?: string;
    source?: any;
    animationStyle?: StyleProp<ViewStyle>;
    speed?: number;
  }

  export default class AnimatedLoader extends React.Component<AnimatedLoaderProps> {}
}
