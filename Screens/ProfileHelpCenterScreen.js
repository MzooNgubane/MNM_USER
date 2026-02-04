import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const ProfileHelpCenterScreen = ({ navigation }) => {
  const helpItems = [
    {
      id: '1',
      title: 'How to Join a Queue',
      icon: 'people',
      color: COLORS.primary,
    },
    {
      id: '2',
      title: 'How to Request a Ride',
      icon: 'car',
      color: COLORS.secondary,
    },
    {
      id: '3',
      title: 'Payment Methods',
      icon: 'card',
      color: COLORS.success,
    },
    {
      id: '4',
      title: 'Safety & Security',
      icon: 'shield-checkmark',
      color: COLORS.error,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help Center</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          {helpItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.helpCard}>
              <View style={[styles.helpIcon, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon} size={24} color={item.color} />
              </View>
              <Text style={styles.helpTitle}>{item.title}</Text>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity 
          style={styles.supportButton}
          onPress={() => navigation.navigate('SupportHomeScreen')}
        >
          <Ionicons name="chatbubbles" size={24} color={COLORS.card} />
          <Text style={styles.supportButtonText}>Contact Support</Text>
        </TouchableOpacity>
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
  helpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  helpIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.padding,
  },
  helpTitle: {
    flex: 1,
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
  },
  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    margin: SIZES.padding,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.medium,
  },
  supportButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    marginLeft: SIZES.paddingSmall,
  },
});

export default ProfileHelpCenterScreen;

