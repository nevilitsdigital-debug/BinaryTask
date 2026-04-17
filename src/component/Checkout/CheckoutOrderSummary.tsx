import React from 'react';
import { View, Text } from 'react-native';
import styles from '../../screens/Checkout/CheckoutScreen.styles';
import CheckoutCartLineItem, {
  CheckoutCartLineItemData,
} from './CheckoutCartLineItem';

interface CheckoutOrderSummaryProps {
  cartLength: number;
  itemCount: number;
  totalPrice: number;
  lineItems: CheckoutCartLineItemData[];
}

const CheckoutOrderSummary: React.FC<CheckoutOrderSummaryProps> = ({
  cartLength,
  itemCount,
  totalPrice,
  lineItems,
}) => {
  return (
    <>
      <Text style={styles.sectionTitle}>Order summary</Text>
      <Text style={styles.sectionSubtitle}>
        {cartLength ? `${itemCount} item(s) in your cart` : 'No items in cart'}
      </Text>

      {!cartLength ? (
        <View style={styles.emptyCart}>
          <Text style={styles.emptyCartText}>
            Add products from Home to see them here.
          </Text>
        </View>
      ) : (
        lineItems.map((row) => (
          <CheckoutCartLineItem
            key={String(row.product?.id)}
            item={row}
          />
        ))
      )}

      <View style={styles.summaryBox}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Items (qty)</Text>
          <Text style={styles.summaryValue}>{itemCount}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryTotalLabel}>Total</Text>
          <Text style={styles.summaryTotalValue}>
            ${totalPrice.toFixed(2)}
          </Text>
        </View>
      </View>
    </>
  );
};

export default CheckoutOrderSummary;
