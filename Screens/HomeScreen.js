import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const HomeScreen = ({ navigation }) => {
  const [userName] = useState('Thabo'); // Mock user data
  const [hasActiveQueue] = useState(false);
  const [hasActiveRide] = useState(false);
  const [queuePosition] = useState(5);
  const [nearbyRanks] = useState(3);
  const [userLocation] = useState('Home'); // Mock: 'Home', 'Work', or 'En Route'
  const [detectedLocation] = useState('123 Main Street, Johannesburg'); // GPS detected location

  // Mock rank status data - matches driver app structure
  const rankStatus = {
    loading: 2,      // Taxis currently loading
    full: 1,         // Taxis that are full
    waiting: 15,     // People in queue
    available: 8,    // Available taxis
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning, {userName}</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location" size={16} color={COLORS.success} />
              <Text style={styles.locationText}>{detectedLocation}</Text>
            </View>
            <Text style={styles.subtitle}>Where would you like to go?</Text>
          </View>
          <TouchableOpacity 
            style={styles.notificationButton}
            onPress={() => navigation.navigate('ProfileTab', { screen: 'ProfileNotificationsScreen' })}
          >
            <Ionicons name="notifications-outline" size={24} color={COLORS.text} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Active Status Cards */}
        {hasActiveQueue && (
          <View style={[styles.statusCard, styles.activeCard]}>
            <View style={styles.statusHeader}>
              <Ionicons name="time-outline" size={24} color={COLORS.warning} />
              <Text style={styles.statusTitle}>In Queue</Text>
            </View>
            <Text style={styles.statusText}>Position #{queuePosition} in line</Text>
            <Text style={styles.statusSubtext}>Estimated wait: ~15 minutes</Text>
            <TouchableOpacity 
              style={styles.viewButton}
              onPress={() => navigation.navigate('RankQueueScreen')}
            >
              <Text style={styles.viewButtonText}>View Queue Status</Text>
            </TouchableOpacity>
          </View>
        )}

        {hasActiveRide && (
          <View style={[styles.statusCard, styles.activeCard]}>
            <View style={styles.statusHeader}>
              <Ionicons name="car-outline" size={24} color={COLORS.success} />
              <Text style={styles.statusTitle}>Ride Active</Text>
            </View>
            <Text style={styles.statusText}>Your driver is on the way</Text>
            <TouchableOpacity 
              style={styles.viewButton}
              onPress={() => navigation.navigate('RideDriverComingScreen')}
            >
              <Text style={styles.viewButtonText}>Track Ride</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionGrid}>
            <TouchableOpacity 
              style={styles.actionCard}
              onPress={() => navigation.navigate('RankListScreen')}
            >
              <View style={[styles.actionIcon, { backgroundColor: COLORS.primary + '20' }]}>
                <Ionicons name="location" size={32} color={COLORS.primary} />
              </View>
              <Text style={styles.actionTitle}>Find Rank</Text>
              <Text style={styles.actionSubtitle}>View nearby ranks</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionCard}
              onPress={() => navigation.navigate('RideSearchDestinationScreen')}
            >
              <View style={[styles.actionIcon, { backgroundColor: COLORS.secondary + '20' }]}>
                <Ionicons name="car" size={32} color={COLORS.secondary} />
              </View>
              <Text style={styles.actionTitle}>Request Ride</Text>
              <Text style={styles.actionSubtitle}>Fetch to rank</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionCard}
              onPress={() => navigation.navigate('ScheduledRidesScreen')}
            >
              <View style={[styles.actionIcon, { backgroundColor: COLORS.success + '20' }]}>
                <Ionicons name="calendar" size={32} color={COLORS.success} />
              </View>
              <Text style={styles.actionTitle}>Schedule</Text>
              <Text style={styles.actionSubtitle}>Plan your trip</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionCard}
              onPress={() => navigation.navigate('HistoryTab', { screen: 'HistoryTripListScreen' })}
            >
              <View style={[styles.actionIcon, { backgroundColor: COLORS.warning + '20' }]}>
                <Ionicons name="time" size={32} color={COLORS.warning} />
              </View>
              <Text style={styles.actionTitle}>History</Text>
              <Text style={styles.actionSubtitle}>Past trips</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Rank Status Dashboard */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Rank Status</Text>
            <TouchableOpacity onPress={() => navigation.navigate('RankListScreen')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.rankStatusCard}>
            <View style={styles.statusRow}>
              <View style={styles.statusItem}>
                <View style={[styles.statusIndicator, { backgroundColor: COLORS.success }]} />
                <View>
                  <Text style={styles.statusNumber}>{rankStatus.loading}</Text>
                  <Text style={styles.statusLabel}>Loading</Text>
                </View>
              </View>
              <View style={styles.statusItem}>
                <View style={[styles.statusIndicator, { backgroundColor: COLORS.warning }]} />
                <View>
                  <Text style={styles.statusNumber}>{rankStatus.full}</Text>
                  <Text style={styles.statusLabel}>Full</Text>
                </View>
              </View>
              <View style={styles.statusItem}>
                <View style={[styles.statusIndicator, { backgroundColor: COLORS.secondary }]} />
                <View>
                  <Text style={styles.statusNumber}>{rankStatus.waiting}</Text>
                  <Text style={styles.statusLabel}>Waiting</Text>
                </View>
              </View>
              <View style={styles.statusItem}>
                <View style={[styles.statusIndicator, { backgroundColor: COLORS.primary }]} />
                <View>
                  <Text style={styles.statusNumber}>{rankStatus.available}</Text>
                  <Text style={styles.statusLabel}>Available</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Nearby Ranks - GPS Detected */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Nearest Taxi Ranks</Text>
            <TouchableOpacity onPress={() => navigation.navigate('RankListScreen')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            style={styles.rankCard}
            onPress={() => navigation.navigate('RankDetailsScreen', { rankId: '1' })}
          >
            <View style={styles.rankCardHeader}>
              <Ionicons name="location" size={20} color={COLORS.primary} />
              <View style={styles.rankHeaderContent}>
                <Text style={styles.rankName}>Bree Street Taxi Rank</Text>
                <View style={styles.rankDistanceBadge}>
                  <Ionicons name="navigate" size={12} color={COLORS.secondary} />
                  <Text style={styles.rankDistanceText}>0.5 km</Text>
                </View>
              </View>
            </View>
            <View style={styles.rankInfo}>
              <View style={styles.rankInfoItem}>
                <Ionicons name="people" size={16} color={COLORS.textLight} />
                <Text style={styles.rankInfoText}>12 in queue</Text>
              </View>
              <View style={styles.rankInfoItem}>
                <Ionicons name="car" size={16} color={COLORS.textLight} />
                <Text style={styles.rankInfoText}>2 loading</Text>
              </View>
              <View style={styles.rankInfoItem}>
                <Ionicons name="time" size={16} color={COLORS.textLight} />
                <Text style={styles.rankInfoText}>~15 min wait</Text>
              </View>
            </View>
            <View style={styles.rankStatusBadge}>
              <View style={[styles.statusDot, { backgroundColor: COLORS.success }]} />
              <Text style={styles.rankStatusText}>Active</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.rankCard}
            onPress={() => navigation.navigate('RankDetailsScreen', { rankId: '2' })}
          >
            <View style={styles.rankCardHeader}>
              <Ionicons name="location" size={20} color={COLORS.primary} />
              <View style={styles.rankHeaderContent}>
                <Text style={styles.rankName}>Central Taxi Rank</Text>
                <View style={styles.rankDistanceBadge}>
                  <Ionicons name="navigate" size={12} color={COLORS.secondary} />
                  <Text style={styles.rankDistanceText}>1.2 km</Text>
                </View>
              </View>
            </View>
            <View style={styles.rankInfo}>
              <View style={styles.rankInfoItem}>
                <Ionicons name="people" size={16} color={COLORS.textLight} />
                <Text style={styles.rankInfoText}>8 in queue</Text>
              </View>
              <View style={styles.rankInfoItem}>
                <Ionicons name="car" size={16} color={COLORS.textLight} />
                <Text style={styles.rankInfoText}>1 loading</Text>
              </View>
              <View style={styles.rankInfoItem}>
                <Ionicons name="time" size={16} color={COLORS.textLight} />
                <Text style={styles.rankInfoText}>~10 min wait</Text>
              </View>
            </View>
            <View style={styles.rankStatusBadge}>
              <View style={[styles.statusDot, { backgroundColor: COLORS.success }]} />
              <Text style={styles.rankStatusText}>Active</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Map Placeholder */}
        <View style={styles.mapSection}>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map-outline" size={48} color={COLORS.textLight} />
            <Text style={styles.mapText}>Map will be integrated here</Text>
            <Text style={styles.mapSubtext}>GPS & Navigation</Text>
          </View>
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
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: SIZES.padding,
    paddingTop: SIZES.paddingLarge,
  },
  greeting: {
    fontSize: SIZES.fontSize.xxlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  locationText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.success,
    marginLeft: 4,
    fontWeight: '500',
  },
  subtitle: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: COLORS.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: COLORS.card,
    fontSize: 10,
    fontWeight: 'bold',
  },
  section: {
    paddingHorizontal: SIZES.padding,
    marginBottom: SIZES.paddingLarge,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  sectionTitle: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  seeAllText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.secondary,
    fontWeight: '600',
  },
  statusCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginHorizontal: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.medium,
  },
  activeCard: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.paddingSmall,
  },
  statusTitle: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
    marginLeft: SIZES.paddingSmall,
  },
  statusText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    marginBottom: 4,
  },
  statusSubtext: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginBottom: SIZES.padding,
  },
  viewButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: SIZES.padding,
    borderRadius: SIZES.borderRadiusSmall,
    alignItems: 'center',
  },
  viewButtonText: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontSize: SIZES.fontSize.medium,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  actionIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.paddingSmall,
  },
  actionTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    textAlign: 'center',
  },
  rankStatusCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  statusNumber: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statusLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
  rankCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  rankCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.paddingSmall,
  },
  rankHeaderContent: {
    flex: 1,
    marginLeft: SIZES.paddingSmall,
  },
  rankName: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  rankDistanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: COLORS.secondary + '20',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 2,
  },
  rankDistanceText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.secondary,
    fontWeight: '600',
    marginLeft: 2,
  },
  rankInfo: {
    flexDirection: 'row',
    marginBottom: SIZES.paddingSmall,
  },
  rankInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SIZES.padding,
  },
  rankInfoText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginLeft: 4,
  },
  rankStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: COLORS.background,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  rankStatusText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.text,
    fontWeight: '600',
  },
  mapSection: {
    paddingHorizontal: SIZES.padding,
    marginBottom: SIZES.paddingLarge,
  },
  mapPlaceholder: {
    height: 200,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  mapText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    marginTop: SIZES.paddingSmall,
  },
  mapSubtext: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
});

export default HomeScreen;
