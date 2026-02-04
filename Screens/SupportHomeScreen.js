import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const SupportHomeScreen = ({ navigation }) => {
  const supportOptions = [
    {
      id: '1',
      title: 'FAQ',
      subtitle: 'Frequently asked questions',
      icon: 'help-circle',
      color: COLORS.secondary,
      screen: 'SupportFAQScreen',
    },
    {
      id: '2',
      title: 'Report a Problem',
      subtitle: 'Report issues or complaints',
      icon: 'alert-circle',
      color: COLORS.error,
      screen: 'SupportReportProblemScreen',
    },
    {
      id: '3',
      title: 'Live Chat',
      subtitle: 'Chat with support team',
      icon: 'chatbubbles',
      color: COLORS.success,
      screen: 'SupportLiveChatScreen',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Support</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <Ionicons name="headset" size={64} color={COLORS.primary} />
          <Text style={styles.heroTitle}>How can we help you?</Text>
          <Text style={styles.heroSubtitle}>
            We're here to assist you with any questions or issues you may have.
          </Text>
        </View>

        <View style={styles.section}>
          {supportOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.optionCard}
              onPress={() => navigation.navigate(option.screen)}
            >
              <View style={[styles.optionIcon, { backgroundColor: option.color + '20' }]}>
                <Ionicons name={option.icon} size={32} color={option.color} />
              </View>
              <View style={styles.optionContent}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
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
  heroSection: {
    alignItems: 'center',
    padding: SIZES.paddingLarge * 2,
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.medium,
  },
  heroTitle: {
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SIZES.padding,
    marginBottom: SIZES.paddingSmall,
  },
  heroSubtitle: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 22,
  },
  section: {
    padding: SIZES.padding,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  optionIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.padding,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  optionSubtitle: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
});

export default SupportHomeScreen;

