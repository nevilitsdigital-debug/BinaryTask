import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from '../../screens/Checkout/CheckoutScreen.styles';

export interface CheckoutCartLineItemData {
  product: any;
  quantity: number;
  lineTotal: number;
  imageUri?: string;
}

interface CheckoutCartLineItemProps {
  item: CheckoutCartLineItemData;
}

const CheckoutCartLineItem: React.FC<CheckoutCartLineItemProps> = ({
  item: { product, quantity, lineTotal, imageUri },
}) => {
  return (
    <View style={styles.cartItemRow}>
      {imageUri ? (
        <Image
          source={{ uri: imageUri }}
          style={styles.cartThumb}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.cartThumb} />
      )}
      <View style={styles.cartItemBody}>
        <Text style={styles.cartItemTitle} numberOfLines={2}>
          {product?.title}
        </Text>
        <Text style={styles.cartItemMeta}>
          Qty {quantity} × ${(Number(product?.price) || 0).toFixed(2)}
        </Text>
      </View>
      <Text style={styles.cartItemLineTotal}>${lineTotal.toFixed(2)}</Text>
    </View>
  );
};

export default CheckoutCartLineItem;
