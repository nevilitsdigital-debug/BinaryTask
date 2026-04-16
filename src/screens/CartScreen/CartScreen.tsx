import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useMemo } from 'react'
import { useNavigation } from '@react-navigation/native'
import StatusbarContainer from '../../component/statusbar/StatusbarContainer'
import styles from './CartScreen.styles'
import Header from '../../component/Header/Header'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart, updateProductQuantity } from '../../slice/dealSlice'

const CartScreen = () => {

  const navigation = useNavigation();
  const {addCartToProduct, productQuantities} = useSelector((state: any) => state.deal);
  console.log("Add Cart Product", addCartToProduct);
  const dispatch = useDispatch();

  const removeCart = useCallback((item: any) => {
    dispatch(removeFromCart(item?.item?.id));
  }, [dispatch]);

  const increaseQuantity = useCallback((type: string, productId: string | number) => {
    dispatch(updateProductQuantity({ type, productId }));
  }, [dispatch]);

  const getQuantity = useCallback((productId: string | number) => {
    return productQuantities?.[String(productId)] || 1;
  }, [productQuantities]);

  const totalPrice = useMemo(() => {
    return addCartToProduct.reduce((total: number, product: any) => {
      const quantity = productQuantities?.[String(product?.id)] || product?.quantity || 1;
      const productPrice = Number(product?.price) || 0;
      return total + (quantity * productPrice);
    }, 0);
  }, [addCartToProduct, productQuantities]);

  const renderProductItem = useCallback((item: any) => {
    const product = item?.item?.images?.[0];
          return (
              <View style={styles.productItemContainer}>
                <Image source={{ uri: product }} style={styles.productImage} resizeMode="cover" />
                  <View style={styles.productDetails}>
                      <Text style={styles.productTitle}>{item?.item?.title}</Text>
                      <View style={styles.productBrand}>
                          <Text style={styles.productBrandText}>{item?.item?.brand || "-"}</Text>
                      </View>
                  </View>
                  <Text style={styles.productDescription}>{item?.item?.description}</Text>
                  <View style={styles.productDetails}>
                      <Text style={styles.productPrice}>$ {item?.item?.price}</Text>
                      <Text style={styles.productStock}>Stock: {item?.item?.stock}</Text>
                  </View>

                  <View style={styles.productManageView}>
                    <View style={styles.quantityView}>
                        <TouchableOpacity activeOpacity={1} style={styles.plusButton} onPress={() => increaseQuantity("plus", item?.item?.id)}>
                            <Text style={styles.iconStyle}>+</Text>
                        </TouchableOpacity>

                        <Text style={styles.quantityText}>{getQuantity(item?.item?.id)}</Text>

                        <TouchableOpacity activeOpacity={1} style={styles.minusButton} onPress={() => increaseQuantity("minus", item?.item?.id)}>
                            <Text style={styles.iconStyle}>-</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.addCartButtonView}>
                        <TouchableOpacity style={styles.addCartButton} activeOpacity={0.8} onPress={() => removeCart(item)}>
                            <Text style={styles.addCartButtonText}>Remove from Cart</Text>
                        </TouchableOpacity>
                    </View>
                  </View>
              </View>
          )
  }, [getQuantity, increaseQuantity, removeCart]);

  const goToCheckout = useCallback(() => {
    navigation.navigate('CheckoutScreen' as never);
  }, [navigation]);
  
  return (
    <StatusbarContainer>
        <View style={styles.container}>
          <Header title='cart' showBackButton={true} />

          <View style={styles.listContainer}>
                    <FlatList 
                        data={addCartToProduct}
                        renderItem={renderProductItem}
                        keyExtractor={(item) => item?.id}
                        contentContainerStyle={styles.listContentContainer}
                        ListEmptyComponent={() => (
                            <View style={styles.noDataContainer}>
                                <Text style={styles.noDataText}>No items found</Text>
                            </View>
                        )}
                    />
            </View>

            <View style={styles.footerSection}>
              <View style={styles.priceView}>
                <Text style={styles.totalPriceLabel}>Total Price</Text>
                <Text style={styles.totalPriceValue}>$ {totalPrice.toFixed(2)}</Text>
              </View>
              <TouchableOpacity
                style={[
                  styles.checkoutButton,
                  !addCartToProduct?.length && styles.checkoutButtonDisabled,
                ]}
                activeOpacity={0.85}
                disabled={!addCartToProduct?.length}
                onPress={goToCheckout}
              >
                <Text style={styles.checkoutButtonText}>Checkout</Text>
              </TouchableOpacity>
            </View>
        </View>
    </StatusbarContainer>
  )
}

export default CartScreen