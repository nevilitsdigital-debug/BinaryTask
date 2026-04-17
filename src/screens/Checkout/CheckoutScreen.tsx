import { ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useMemo, useState, useCallback } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import {
  CommonActions,
  useNavigation,
} from '@react-navigation/native';
import StatusbarContainer from '../../component/statusbar/StatusbarContainer';
import Header from '../../component/Header/Header';
import CheckoutOrderSummary from '../../component/Checkout/CheckoutOrderSummary';
import CheckoutShippingAddressForm from '../../component/Checkout/CheckoutShippingAddressForm';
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

  const { addCartToProduct, productQuantities } = useSelector(
    (state: any) => state.deal,
  );

  const resetToHome = useCallback(() => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'HomeScreen' as never }],
      }),
    );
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
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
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
            resetToHome();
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
              keyboardDismissMode="on-drag"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
            >
              <CheckoutOrderSummary
                cartLength={addCartToProduct?.length ?? 0}
                itemCount={itemCount}
                totalPrice={totalPrice}
                lineItems={lineItems}
              />
              <CheckoutShippingAddressForm
                values={values}
                errors={errors}
                touched={touched}
                handleChange={handleChange}
                handleBlur={handleBlur}
                handleSubmit={handleSubmit}
              />
            </ScrollView>
          )}
        </Formik>
      </KeyboardAvoidingView>
    </StatusbarContainer>
  );
};

export default CheckoutScreen;
