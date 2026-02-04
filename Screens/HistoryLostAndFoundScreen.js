import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const HistoryLostAndFoundScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Lost & Found</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.emptyState}>
          <Ionicons name="search-outline" size={64} color={COLORS.textLight} />
          <Text style={styles.emptyText}>No Lost Items</Text>
          <Text style={styles.emptySubtext}>
            If you've lost something during a trip, contact support to report it.
          </Text>
          <TouchableOpacity 
            style={styles.supportButton}
            onPress={() => navigation.navigate('ProfileTab', { screen: 'SupportHomeScreen' })}
          >
            <Ionicons name="help-circle-outline" size={20} color={COLORS.card} />
            <Text style={styles.supportButtonText}>Contact Support</Text>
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
  emptyState: {
    alignItems: 'center',
    padding: SIZES.paddingLarge * 2,
    marginTop: SIZES.paddingLarge * 2,
  },
  emptyText: {
    fontSize: SIZES.fontSize.large,
    color: COLORS.text,
    marginTop: SIZES.padding,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    marginTop: SIZES.padding,
    textAlign: 'center',
    lineHeight: 22,
  },
  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    marginTop: SIZES.paddingLarge,
    ...SHADOWS.medium,
  },
  supportButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.medium,
    fontWeight: 'bold',
    marginLeft: SIZES.paddingSmall,
  },
});

export default HistoryLostAndFoundScreen;

