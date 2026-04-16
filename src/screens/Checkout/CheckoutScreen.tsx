import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, { useMemo, useState, useCallback } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import StatusbarContainer from '../../component/statusbar/StatusbarContainer';
import Header from '../../component/Header/Header';
import ModalContainer from '../../component/Modal/ModalContainer';
import styles from './CheckoutScreen.styles';
import { showError } from '../../messageHelper/Helper';
import { placeOrder } from '../../slice/dealSlice';

const validationSchema = Yup.object().shape({
  fullName: Yup.string()
    .trim()
    .required('Full name is required')
    .min(2, 'Full name is too short'),
  phone: Yup.string()
    .trim()
    .required('Phone number is required')
    .matches(/^[0-9+\-\s()]{10,}$/, 'Enter a valid phone number'),
  addressLine1: Yup.string().trim().required('Street address is required'),
  addressLine2: Yup.string().trim(),
  city: Yup.string().trim().required('City is required'),
  state: Yup.string().trim().required('State / region is required'),
  postalCode: Yup.string()
    .trim()
    .required('Postal code is required')
    .matches(/^[A-Za-z0-9\s-]{3,12}$/, 'Invalid postal code'),
  country: Yup.string().trim().required('Country is required'),
});

const initialValues = {
  fullName: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  postalCode: '',
  country: '',
};

const toDateKey = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const CheckoutScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [successModalVisible, setSuccessModalVisible] = useState(false);

  const { addCartToProduct, productQuantities } = useSelector(
    (state: any) => state.deal,
  );

  const onOrderPlacedOkay = useCallback(() => {
    setSuccessModalVisible(false);
    navigation.navigate('OrderSummery' as never);
  }, [navigation]);

  const { lineItems, itemCount, totalPrice } = useMemo(() => {
    const items = (addCartToProduct || []).map((product: any) => {
      const quantity =
        productQuantities?.[String(product?.id)] ||
        product?.quantity ||
        1;
      const unitPrice = Number(product?.price) || 0;
      const lineTotal = quantity * unitPrice;
      const imageUri =
        (Array.isArray(product?.images) && product.images[0]) ||
        product?.thumbnail;

      return {
        product,
        quantity,
        unitPrice,
        lineTotal,
        imageUri,
      };
    });

    const count = items.reduce(
      (sum: number, row: { quantity: number }) => sum + row.quantity,
      0,
    );
    const total = items.reduce(
      (sum: number, row: { lineTotal: number }) => sum + row.lineTotal,
      0,
    );

    return { lineItems: items, itemCount: count, totalPrice: total };
  }, [addCartToProduct, productQuantities]);

  return (
    <StatusbarContainer>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
      >
        <Header showBackButton title="Checkout" />
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            if (!addCartToProduct?.length) {
              showError('Your cart is empty.');
              return;
            }

            const placedAt = new Date().toISOString();
            const dateKey = toDateKey();
            const orderItems = lineItems.map(
              ({ product, quantity, unitPrice, lineTotal, imageUri }: any) => ({
                productId: product?.id,
                title: product?.title,
                brand: product?.brand,
                price: unitPrice,
                quantity,
                lineTotal,
                imageUri: imageUri || null,
              }),
            );

            dispatch(
              placeOrder({
                id: `order-${Date.now()}`,
                placedAt,
                dateKey,
                address: { ...values },
                items: orderItems,
                totalPrice,
                itemCount,
              }),
            );
            setSuccessModalVisible(true);
          }}
        >
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
          }) => (
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
            >
              <Text style={styles.sectionTitle}>Order summary</Text>
              <Text style={styles.sectionSubtitle}>
                {addCartToProduct?.length
                  ? `${itemCount} item(s) in your cart`
                  : 'No items in cart'}
              </Text>

              {!addCartToProduct?.length ? (
                <View style={styles.emptyCart}>
                  <Text style={styles.emptyCartText}>
                    Add products from Home to see them here.
                  </Text>
                </View>
              ) : (
                lineItems.map(
                  ({ product, quantity, lineTotal, imageUri }: any) => (
                    <View key={String(product?.id)} style={styles.cartItemRow}>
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
                          Qty {quantity} × $
                          {(Number(product?.price) || 0).toFixed(2)}
                        </Text>
                      </View>
                      <Text style={styles.cartItemLineTotal}>
                        ${lineTotal.toFixed(2)}
                      </Text>
                    </View>
                  ),
                )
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

              <Text style={styles.sectionTitle}>Shipping address</Text>

              <Text style={styles.label}>Full name</Text>
              <TextInput
                style={[
                  styles.input,
                  touched.fullName && errors.fullName && styles.inputError,
                ]}
                placeholder="John Doe"
                placeholderTextColor="#999"
                value={values.fullName}
                onChangeText={handleChange('fullName')}
                onBlur={handleBlur('fullName')}
              />
              {touched.fullName && errors.fullName ? (
                <Text style={styles.errorText}>{errors.fullName}</Text>
              ) : null}

              <Text style={styles.label}>Phone</Text>
              <TextInput
                style={[
                  styles.input,
                  touched.phone && errors.phone && styles.inputError,
                ]}
                placeholder="+1 555 000 0000"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
                value={values.phone}
                onChangeText={handleChange('phone')}
                onBlur={handleBlur('phone')}
              />
              {touched.phone && errors.phone ? (
                <Text style={styles.errorText}>{errors.phone}</Text>
              ) : null}

              <Text style={styles.label}>Address line 1</Text>
              <TextInput
                style={[
                  styles.input,
                  touched.addressLine1 &&
                    errors.addressLine1 &&
                    styles.inputError,
                ]}
                placeholder="Street, building, apartment"
                placeholderTextColor="#999"
                value={values.addressLine1}
                onChangeText={handleChange('addressLine1')}
                onBlur={handleBlur('addressLine1')}
              />
              {touched.addressLine1 && errors.addressLine1 ? (
                <Text style={styles.errorText}>{errors.addressLine1}</Text>
              ) : null}

              <Text style={styles.label}>Address line 2 (optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="Unit, floor, landmark"
                placeholderTextColor="#999"
                value={values.addressLine2}
                onChangeText={handleChange('addressLine2')}
                onBlur={handleBlur('addressLine2')}
              />

              <View style={styles.rowTwo}>
                <View style={[styles.rowTwoItem, styles.rowTwoItemSpacer]}>
                  <Text style={styles.label}>City</Text>
                  <TextInput
                    style={[
                      styles.input,
                      touched.city && errors.city && styles.inputError,
                    ]}
                    placeholder="City"
                    placeholderTextColor="#999"
                    value={values.city}
                    onChangeText={handleChange('city')}
                    onBlur={handleBlur('city')}
                  />
                  {touched.city && errors.city ? (
                    <Text style={styles.errorText}>{errors.city}</Text>
                  ) : null}
                </View>
                <View style={styles.rowTwoItem}>
                  <Text style={styles.label}>State</Text>
                  <TextInput
                    style={[
                      styles.input,
                      touched.state && errors.state && styles.inputError,
                    ]}
                    placeholder="State"
                    placeholderTextColor="#999"
                    value={values.state}
                    onChangeText={handleChange('state')}
                    onBlur={handleBlur('state')}
                  />
                  {touched.state && errors.state ? (
                    <Text style={styles.errorText}>{errors.state}</Text>
                  ) : null}
                </View>
              </View>

              <View style={styles.rowTwo}>
                <View style={[styles.rowTwoItem, styles.rowTwoItemSpacer]}>
                  <Text style={styles.label}>Postal code</Text>
                  <TextInput
                    style={[
                      styles.input,
                      touched.postalCode &&
                        errors.postalCode &&
                        styles.inputError,
                    ]}
                    placeholder="ZIP / PIN"
                    placeholderTextColor="#999"
                    autoCapitalize="characters"
                    value={values.postalCode}
                    onChangeText={handleChange('postalCode')}
                    onBlur={handleBlur('postalCode')}
                  />
                  {touched.postalCode && errors.postalCode ? (
                    <Text style={styles.errorText}>{errors.postalCode}</Text>
                  ) : null}
                </View>
                <View style={styles.rowTwoItem}>
                  <Text style={styles.label}>Country</Text>
                  <TextInput
                    style={[
                      styles.input,
                      touched.country &&
                        errors.country &&
                        styles.inputError,
                    ]}
                    placeholder="Country"
                    placeholderTextColor="#999"
                    value={values.country}
                    onChangeText={handleChange('country')}
                    onBlur={handleBlur('country')}
                  />
                  {touched.country && errors.country ? (
                    <Text style={styles.errorText}>{errors.country}</Text>
                  ) : null}
                </View>
              </View>

              <TouchableOpacity
                style={styles.submitButton}
                activeOpacity={0.85}
                onPress={() => handleSubmit()}
              >
                <Text style={styles.submitButtonText}>Continue</Text>
              </TouchableOpacity>
            </ScrollView>
          )}
        </Formik>

        <ModalContainer
          modalVisible={successModalVisible}
          onRequestClose={() => setSuccessModalVisible(false)}
        >
          <View style={styles.successModalInner}>
            <Text style={styles.successModalTitle}>Order placed</Text>
            <Text style={styles.successModalMessage}>
              Your order was placed successfully. You can review it in Order
              Summary.
            </Text>
            <TouchableOpacity
              style={styles.successModalButton}
              activeOpacity={0.85}
              onPress={onOrderPlacedOkay}
            >
              <Text style={styles.successModalButtonText}>Okay</Text>
            </TouchableOpacity>
          </View>
        </ModalContainer>
      </KeyboardAvoidingView>
    </StatusbarContainer>
  );
};

export default CheckoutScreen;
