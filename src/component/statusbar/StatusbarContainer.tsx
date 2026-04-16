import React from 'react';
import { StatusBar, StatusBarStyle } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

interface StatusbarContainerProps {
  children: React.ReactNode;
  barStyle?: StatusBarStyle;
}

const StatusbarContainer: React.FC<StatusbarContainerProps> = ({
  children,
  barStyle = 'light-content',
}) => {
  return (
    <SafeAreaProvider>
      <StatusBar translucent barStyle={barStyle} backgroundColor="transparent" />
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        {children}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default StatusbarContainer;