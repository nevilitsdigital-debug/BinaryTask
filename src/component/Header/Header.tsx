import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from './Header.styles';

interface HeaderProps {
  title: string;
  showBackButton?: boolean;
  showCartIcon?: boolean;  
  handleCartPress?: () => void;
  showUserIcon?: boolean;
  handleUserPress?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  title,
  showBackButton = false,
  showCartIcon = false,
  showUserIcon = false,
  handleUserPress,
  handleCartPress: handleCartPressProp,
}) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const handleBackPress = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const handleCartPress = () => {
    if (handleCartPressProp) {
      handleCartPressProp();
      return;
    }
    navigation.navigate('CartScreen' as never);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        {showBackButton && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBackPress}
            activeOpacity={0.7}
          >
            <Image
              source={require('../../assets/BackButton.png')}
              style={styles.backButtonImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
        <Text style={styles.title}>{title}</Text>
        {
          showCartIcon && (
            <TouchableOpacity style={styles.cartButton}
              onPress={handleCartPress}
              activeOpacity={0.7}>
                <Image 
                  source={require('../../assets/cart.png')}
                  style={styles.backButtonImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>
          )
        }
        {showUserIcon && (
          <TouchableOpacity
            style={styles.userButton}
            onPress={() => handleUserPress?.()}
            activeOpacity={0.7}
          >
            <Image
              source={require('../../assets/UserIcon.png')}
              style={styles.backButtonImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Header;
