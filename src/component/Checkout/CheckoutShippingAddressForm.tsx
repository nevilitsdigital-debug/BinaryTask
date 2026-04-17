import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import type { FormikHandlers } from 'formik';
import styles from '../../screens/Checkout/CheckoutScreen.styles';

interface CheckoutShippingAddressFormProps {
  values: Record<string, string>;
  errors: Record<string, string | undefined>;
  touched: Record<string, boolean | undefined>;
  handleChange: FormikHandlers['handleChange'];
  handleBlur: FormikHandlers['handleBlur'];
  handleSubmit: FormikHandlers['handleSubmit'];
}

const CheckoutShippingAddressForm: React.FC<
  CheckoutShippingAddressFormProps
> = ({
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
  handleSubmit,
}) => {
  return (
    <>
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
              touched.country && errors.country && styles.inputError,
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
    </>
  );
};

export default CheckoutShippingAddressForm;
