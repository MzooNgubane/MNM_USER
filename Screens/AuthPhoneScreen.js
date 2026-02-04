import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const AuthPhoneScreen = ({ navigation }) => {
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+27');

  const handleContinue = () => {
    if (!phone.trim() || phone.length < 9) {
      return;
    }
    navigation.navigate('AuthOTPScreen', { phone: `${countryCode}${phone}` });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons name="phone-portrait" size={64} color={COLORS.primary} />
          </View>
          
          <Text style={styles.title}>Enter Your Phone Number</Text>
          <Text style={styles.subtitle}>
            We'll send you a verification code to confirm your number
          </Text>

          <View style={styles.phoneContainer}>
            <View style={styles.countryCodeContainer}>
              <Text style={styles.countryCode}>{countryCode}</Text>
            </View>
            <TextInput
              style={styles.phoneInput}
              placeholder="123 456 7890"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              placeholderTextColor={COLORS.textLight}
              maxLength={10}
            />
          </View>

          <TouchableOpacity 
            style={styles.button}
            onPress={handleContinue}
          >
            <Text style={styles.buttonText}>Continue</Text>
            <Ionicons name="arrow-forward" size={20} color={COLORS.card} />
          </TouchableOpacity>

          <View style={styles.termsContainer}>
            <Text style={styles.termsText}>
              By continuing, you agree to our Terms of Service and Privacy Policy
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    padding: SIZES.padding,
  },
  backButton: {
    padding: 4,
    alignSelf: 'flex-start',
  },
  content: {
    flex: 1,
    padding: SIZES.paddingLarge,
    justifyContent: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: SIZES.paddingLarge,
  },
  title: {
    fontSize: SIZES.fontSize.xxlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SIZES.paddingSmall,
  },
  subtitle: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: SIZES.paddingLarge,
    lineHeight: 22,
  },
  phoneContainer: {
    flexDirection: 'row',
    marginBottom: SIZES.paddingLarge,
    ...SHADOWS.small,
  },
  countryCodeContainer: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: SIZES.borderRadius,
    borderBottomLeftRadius: SIZES.borderRadius,
    paddingHorizontal: SIZES.padding,
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
  },
  countryCode: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    fontWeight: '600',
  },
  phoneInput: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderTopRightRadius: SIZES.borderRadius,
    borderBottomRightRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.medium,
    marginBottom: SIZES.padding,
  },
  buttonDisabled: {
    backgroundColor: COLORS.textLight,
    opacity: 0.5,
  },
  buttonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    marginRight: SIZES.paddingSmall,
  },
  termsContainer: {
    paddingHorizontal: SIZES.padding,
  },
  termsText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default AuthPhoneScreen;
