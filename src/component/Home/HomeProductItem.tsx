import React from 'react';
import { Text, View, Image, TouchableOpacity } from 'react-native';
import { styles } from '../../screens/HomeScreen/HomeScreen.Styles';

interface HomeProductItemProps {
  item: any;
  quantity: number;
  onIncrease: (productId: string | number) => void;
  onDecrease: (productId: string | number) => void;
  onAddCart: (item: any) => void;
}

const HomeProductItem: React.FC<HomeProductItemProps> = ({
  item,
  quantity,
  onIncrease,
  onDecrease,
  onAddCart,
}) => {
  const productImage = item?.images?.[0];

  return (
    <View style={styles.productItemContainer}>
      <Image
        source={{ uri: productImage }}
        style={styles.productImage}
        resizeMode="cover"
      />
      <View style={styles.productDetails}>
        <Text style={styles.productTitle}>{item?.title}</Text>
        <View style={styles.productBrand}>
          <Text style={styles.productBrandText}>{item?.brand || '-'}</Text>
        </View>
      </View>
      <Text style={styles.productDescription}>{item?.description}</Text>
      <View style={styles.productDetails}>
        <Text style={styles.productPrice}>$ {item?.price}</Text>
        <Text style={styles.productStock}>{item?.discountPercentage} %</Text>
      </View>
      <View style={styles.productManageView}>
        <View style={styles.quantityView}>
          <TouchableOpacity
            activeOpacity={1}
            style={styles.plusButton}
            onPress={() => onIncrease(item?.id)}
          >
            <Text style={styles.iconStyle}>+</Text>
          </TouchableOpacity>

          <Text style={styles.quantityText}>{quantity}</Text>

          <TouchableOpacity
            activeOpacity={1}
            style={styles.minusButton}
            onPress={() => onDecrease(item?.id)}
          >
            <Text style={styles.iconStyle}>-</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.addCartButtonView}>
          <TouchableOpacity activeOpacity={0.8} onPress={() => onAddCart(item)}>
            <Text style={styles.addCartButtonText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default HomeProductItem;
