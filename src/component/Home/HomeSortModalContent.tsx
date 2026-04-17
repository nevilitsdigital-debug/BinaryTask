import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../../screens/HomeScreen/HomeScreen.Styles';

interface HomeSortModalContentProps {
  onClose: () => void;
  onSortPress: (type: string) => void;
}

const HomeSortModalContent: React.FC<HomeSortModalContentProps> = ({
  onClose,
  onSortPress,
}) => {
  return (
    <View style={styles.sortView}>
      <View style={styles.sortHeader}>
        <Text style={styles.sortTitle}>Sort by Price</Text>
        <TouchableOpacity
          style={styles.closeButton}
          activeOpacity={0.7}
          onPress={onClose}
        >
          <Text style={styles.closeIcon}>X</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.sortOptionsContainer}>
        <TouchableOpacity
          style={styles.sortOption}
          activeOpacity={0.8}
          onPress={() => onSortPress('LowToHigh')}
        >
          <Text style={styles.sortOptionText}>Low to High</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.sortOption}
          activeOpacity={0.8}
          onPress={() => onSortPress('HighToLow')}
        >
          <Text style={styles.sortOptionText}>High to Low</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HomeSortModalContent;
