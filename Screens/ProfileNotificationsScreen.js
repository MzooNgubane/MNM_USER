import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const ProfileNotificationsScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState({
    queueUpdates: true,
    rideStatus: true,
    promotions: false,
    reminders: true,
    safety: true,
    news: false,
  });

  const toggleNotification = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const notificationItems = [
    {
      key: 'queueUpdates',
      title: 'Queue Updates',
      description: 'Get notified about your position in the queue',
      icon: 'people',
      color: COLORS.warning,
    },
    {
      key: 'rideStatus',
      title: 'Ride Status',
      description: 'Updates about your active rides',
      icon: 'car',
      color: COLORS.secondary,
    },
    {
      key: 'promotions',
      title: 'Promotions & Offers',
      description: 'Special deals and discounts',
      icon: 'gift',
      color: COLORS.primary,
    },
    {
      key: 'reminders',
      title: 'Reminders',
      description: 'Scheduled ride reminders',
      icon: 'time',
      color: COLORS.success,
    },
    {
      key: 'safety',
      title: 'Safety Alerts',
      description: 'Important safety notifications',
      icon: 'shield-checkmark',
      color: COLORS.error,
    },
    {
      key: 'news',
      title: 'News & Updates',
      description: 'App updates and news',
      icon: 'newspaper',
      color: COLORS.text,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={20} color={COLORS.secondary} />
          <Text style={styles.infoText}>
            Manage your notification preferences. You can enable or disable different types of notifications.
          </Text>
        </View>

        <View style={styles.section}>
          {notificationItems.map((item) => (
            <View key={item.key} style={styles.notificationItem}>
              <View style={[styles.notificationIcon, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon} size={24} color={item.color} />
              </View>
              <View style={styles.notificationContent}>
                <Text style={styles.notificationTitle}>{item.title}</Text>
                <Text style={styles.notificationDescription}>{item.description}</Text>
              </View>
              <Switch
                value={notifications[item.key]}
                onValueChange={() => toggleNotification(item.key)}
                trackColor={{ false: COLORS.border, true: item.color }}
                thumbColor={COLORS.card}
              />
            </View>
          ))}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SIZES.padding,
    backgroundColor: COLORS.card,
    ...SHADOWS.small,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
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
  section: {
    padding: SIZES.padding,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  notificationIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.padding,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  notificationDescription: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
});

export default ProfileNotificationsScreen;

