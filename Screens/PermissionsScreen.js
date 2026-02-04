import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const PermissionsScreen = ({ navigation }) => {
  const [permissions, setPermissions] = useState({
    location: false,
    notifications: false,
    camera: false,
  });
  const [isNavigating, setIsNavigating] = useState(false);

  const handleAllowAll = () => {
    if (isNavigating) return; // Prevent multiple navigations
    setIsNavigating(true);
    // In real app, request permissions
    setPermissions({
      location: true,
      notifications: true,
      camera: true,
    });
    setTimeout(() => {
      navigation.replace('MainTabs');
    }, 500);
  };

  const handleSkip = () => {
    if (isNavigating) return; // Prevent multiple navigations
    setIsNavigating(true);
    navigation.replace('MainTabs');
  };

  const permissionItems = [
    {
      id: 'location',
      title: 'Location Access',
      description: 'We need your location to find nearby taxi ranks and provide accurate ride estimates.',
      icon: 'location',
      color: COLORS.secondary,
      required: true,
    },
    {
      id: 'notifications',
      title: 'Notifications',
      description: 'Get real-time updates about your queue position, ride status, and important alerts.',
      icon: 'notifications',
      color: COLORS.warning,
      required: true,
    },
    {
      id: 'camera',
      title: 'Camera Access',
      description: 'Optional: Take photos for your profile or report issues.',
      icon: 'camera',
      color: COLORS.primary,
      required: false,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons name="shield-checkmark" size={64} color={COLORS.primary} />
          </View>
          
          <Text style={styles.title}>Permissions Required</Text>
          <Text style={styles.subtitle}>
            To provide the best experience, we need access to certain features on your device.
          </Text>

          {permissionItems.map((item) => (
            <View key={item.id} style={styles.permissionCard}>
              <View style={[styles.permissionIcon, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon} size={32} color={item.color} />
              </View>
              <View style={styles.permissionContent}>
                <View style={styles.permissionHeader}>
                  <Text style={styles.permissionTitle}>{item.title}</Text>
                  {item.required && (
                    <View style={styles.requiredBadge}>
                      <Text style={styles.requiredText}>Required</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.permissionDescription}>{item.description}</Text>
              </View>
            </View>
          ))}

          <View style={styles.infoCard}>
            <Ionicons name="information-circle" size={20} color={COLORS.secondary} />
            <Text style={styles.infoText}>
              You can change these permissions anytime in your device settings.
            </Text>
          </View>

          <TouchableOpacity 
            style={styles.allowButton}
            onPress={handleAllowAll}
          >
            <Ionicons name="checkmark-circle" size={24} color={COLORS.card} />
            <Text style={styles.allowButtonText}>Allow All Permissions</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.skipButton}
            onPress={handleSkip}
          >
            <Text style={styles.skipButtonText}>Skip for Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SIZES.paddingLarge,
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
  permissionCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  permissionIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.padding,
  },
  permissionContent: {
    flex: 1,
  },
  permissionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.paddingSmall,
  },
  permissionTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    flex: 1,
  },
  requiredBadge: {
    backgroundColor: COLORS.error + '20',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  requiredText: {
    fontSize: 10,
    color: COLORS.error,
    fontWeight: 'bold',
  },
  permissionDescription: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    lineHeight: 20,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.paddingLarge,
    ...SHADOWS.small,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.secondary,
  },
  infoText: {
    flex: 1,
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginLeft: SIZES.paddingSmall,
    lineHeight: 20,
  },
  allowButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.medium,
    marginBottom: SIZES.padding,
  },
  allowButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    marginLeft: SIZES.paddingSmall,
  },
  skipButton: {
    alignItems: 'center',
    padding: SIZES.padding,
  },
  skipButtonText: {
    color: COLORS.textLight,
    fontSize: SIZES.fontSize.medium,
  },
});

export default PermissionsScreen;
