import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const AuthOTPScreen = ({ route, navigation }) => {
  const { phone } = route.params || { phone: '' };
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleOtpChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Auto-focus next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key, index) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    // Skip validation - proceed directly to profile setup
    if (isNavigating) return; // Prevent multiple navigations
    setIsNavigating(true);
    navigation.navigate('AuthProfileSetupScreen', { phone });
  };

  const handleResend = () => {
    setTimer(60);
    setCanResend(false);
    setOtp(['', '', '', '', '', '']);
    // In real app, resend OTP
    Alert.alert('Code Sent', 'A new verification code has been sent to your phone');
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
            <Ionicons name="lock-closed" size={64} color={COLORS.primary} />
          </View>
          
          <Text style={styles.title}>Enter Verification Code</Text>
          <Text style={styles.subtitle}>
            We sent a 6-digit code to{'\n'}
            <Text style={styles.phoneText}>{phone}</Text>
          </Text>

          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputRefs.current[index] = ref)}
                style={[styles.otpInput, digit && styles.otpInputFilled]}
                value={digit}
                onChangeText={(text) => handleOtpChange(text.replace(/[^0-9]/g, ''), index)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                keyboardType="number-pad"
                maxLength={1}
                selectTextOnFocus
              />
            ))}
          </View>

          <TouchableOpacity 
            style={styles.button}
            onPress={handleVerify}
          >
            <Text style={styles.buttonText}>Verify</Text>
            <Ionicons name="checkmark-circle" size={20} color={COLORS.card} />
          </TouchableOpacity>

          <View style={styles.resendContainer}>
            {!canResend ? (
              <Text style={styles.timerText}>
                Resend code in {timer}s
              </Text>
            ) : (
              <TouchableOpacity onPress={handleResend}>
                <Text style={styles.resendText}>Resend Code</Text>
              </TouchableOpacity>
            )}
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
  phoneText: {
    fontWeight: '600',
    color: COLORS.text,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.paddingLarge,
    paddingHorizontal: SIZES.padding,
  },
  otpInput: {
    width: 50,
    height: 60,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadiusSmall,
    textAlign: 'center',
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    ...SHADOWS.small,
  },
  otpInputFilled: {
    borderWidth: 2,
    borderColor: COLORS.primary,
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
  resendContainer: {
    alignItems: 'center',
    marginTop: SIZES.padding,
  },
  timerText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
  },
  resendText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.secondary,
    fontWeight: '600',
  },
});

export default AuthOTPScreen;
