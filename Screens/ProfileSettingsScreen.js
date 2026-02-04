import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const ProfileSettingsScreen = ({ navigation }) => {
  const [settings, setSettings] = useState({
    darkMode: false,
    soundEnabled: true,
    vibrationEnabled: true,
    autoLocation: true,
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const settingsItems = [
    {
      id: '1',
      title: 'Language',
      subtitle: 'English',
      icon: 'language',
      color: COLORS.secondary,
      action: 'navigate',
      screen: null,
    },
    {
      id: '2',
      title: 'Privacy & Security',
      subtitle: 'Manage your privacy settings',
      icon: 'lock-closed',
      color: COLORS.error,
      action: 'navigate',
      screen: null,
    },
    {
      id: '3',
      title: 'About',
      subtitle: 'App version 1.0.0',
      icon: 'information-circle',
      color: COLORS.text,
      action: 'navigate',
      screen: null,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Toggle Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.settingCard}>
            <View style={styles.settingRow}>
              <Ionicons name="moon" size={24} color={COLORS.text} />
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Dark Mode</Text>
                <Text style={styles.settingSubtitle}>Switch to dark theme</Text>
              </View>
              <Switch
                value={settings.darkMode}
                onValueChange={() => toggleSetting('darkMode')}
                trackColor={{ false: COLORS.border, true: COLORS.primary }}
                thumbColor={COLORS.card}
              />
            </View>
          </View>

          <View style={styles.settingCard}>
            <View style={styles.settingRow}>
              <Ionicons name="volume-high" size={24} color={COLORS.text} />
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Sound</Text>
                <Text style={styles.settingSubtitle}>Enable sound notifications</Text>
              </View>
              <Switch
                value={settings.soundEnabled}
                onValueChange={() => toggleSetting('soundEnabled')}
                trackColor={{ false: COLORS.border, true: COLORS.primary }}
                thumbColor={COLORS.card}
              />
            </View>
          </View>

          <View style={styles.settingCard}>
            <View style={styles.settingRow}>
              <Ionicons name="phone-portrait" size={24} color={COLORS.text} />
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Vibration</Text>
                <Text style={styles.settingSubtitle}>Enable vibration alerts</Text>
              </View>
              <Switch
                value={settings.vibrationEnabled}
                onValueChange={() => toggleSetting('vibrationEnabled')}
                trackColor={{ false: COLORS.border, true: COLORS.primary }}
                thumbColor={COLORS.card}
              />
            </View>
          </View>

          <View style={styles.settingCard}>
            <View style={styles.settingRow}>
              <Ionicons name="location" size={24} color={COLORS.text} />
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Auto Location</Text>
                <Text style={styles.settingSubtitle}>Automatically detect location</Text>
              </View>
              <Switch
                value={settings.autoLocation}
                onValueChange={() => toggleSetting('autoLocation')}
                trackColor={{ false: COLORS.border, true: COLORS.primary }}
                thumbColor={COLORS.card}
              />
            </View>
          </View>
        </View>

        {/* Other Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Other</Text>
          {settingsItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.settingCard}>
              <View style={[styles.settingIcon, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon} size={24} color={item.color} />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>{item.title}</Text>
                <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
            </TouchableOpacity>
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
  section: {
    padding: SIZES.padding,
  },
  sectionTitle: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.padding,
  },
  settingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.padding,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
});

export default ProfileSettingsScreen;

