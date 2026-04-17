import React from 'react';
import { TextInput, TouchableOpacity, Image, View } from 'react-native';
import { styles } from '../../screens/HomeScreen/HomeScreen.Styles';

interface HomeSearchBarProps {
  searchText: string;
  onSearchTextChange: (text: string) => void;
  onFilterPress: () => void;
}

const HomeSearchBar: React.FC<HomeSearchBarProps> = ({
  searchText,
  onSearchTextChange,
  onFilterPress,
}) => {
  return (
    <View style={styles.searchContainer}>
      <TextInput
        placeholder="Search products..."
        value={searchText}
        onChangeText={onSearchTextChange}
        style={styles.searchInput}
      />

      <TouchableOpacity activeOpacity={0.8} onPress={onFilterPress}>
        <Image
          source={require('../../assets/Filter.jpg')}
          style={styles.searchIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  );
};

export default HomeSearchBar;
