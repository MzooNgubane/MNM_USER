import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

const AuthSplashScreen = ({ navigation }) => {
  React.useEffect(() => {
    setTimeout(() => navigation.replace('AuthPhoneScreen'), 2000);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <View style={styles.iconCircle}>
          <Ionicons name="car" size={64} color={COLORS.primary} />
        </View>
        <Text style={styles.logo}>MNM</Text>
        <Text style={styles.tagline}>Taxi Rank Automation</Text>
      </View>
      <ActivityIndicator size="large" color={COLORS.primary} />
    </View>
  );
};

export default AuthSplashScreen;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.text, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: SIZES.paddingLarge * 2,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.paddingLarge,
  },
  logo: { 
    fontSize: SIZES.fontSize.xxlarge * 1.5, 
    fontWeight: 'bold', 
    color: COLORS.primary, 
    marginBottom: SIZES.paddingSmall 
  },
  tagline: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    fontWeight: '500',
  },
});
