import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const RankDetailsScreen = ({ route, navigation }) => {
  const { rankId, rankName } = route.params || { rankId: '1', rankName: 'Bree Street Taxi Rank' };
  
  // Mock data - in real app, fetch from API
  const rankData = {
    name: rankName,
    address: '123 Bree Street, Johannesburg',
    distance: '0.5 km',
    status: 'active',
    queue: 12,
    loading: 2,
    full: 1,
    available: 8,
    destination: 'Soweto: Freedom Park',
    rating: 4.5,
    totalRides: 1250,
    estimatedWait: 15,
    operatingHours: '05:00 - 22:00',
    popularRoutes: [
      { destination: 'Soweto', frequency: 'Every 10 min', price: 'R25' },
      { destination: 'Alexandra', frequency: 'Every 15 min', price: 'R30' },
      { destination: 'Sandton', frequency: 'Every 20 min', price: 'R35' },
    ],
  };

  const handleViewQueueStatus = (destination) => {
    navigation.navigate('RankQueueStatusScreen', { 
      rankId, 
      rankName: rankData.name,
      destination: destination || rankData.destination,
    });
  };

  const handleJoinQueue = (destination) => {
    navigation.navigate('RankQueueStatusScreen', { 
      rankId, 
      rankName: rankData.name,
      destination: destination || rankData.destination,
    });
  };

  const handleRequestFetch = () => {
    navigation.navigate('FetchToRankScreen', { 
      rankId, 
      rankName: rankData.name 
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Rank Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Rank Header Card */}
        <View style={styles.headerCard}>
          <View style={styles.rankHeader}>
            <Ionicons name="location" size={32} color={COLORS.primary} />
            <View style={styles.rankHeaderText}>
              <Text style={styles.rankName}>{rankData.name}</Text>
              <View style={styles.rankMeta}>
                <Ionicons name="star" size={16} color={COLORS.warning} />
                <Text style={styles.rating}>{rankData.rating}</Text>
                <Text style={styles.distance}>• {rankData.distance} away</Text>
              </View>
            </View>
          </View>
          <Text style={styles.address}>
            <Ionicons name="location-outline" size={16} color={COLORS.textLight} />
            {' '}{rankData.address}
          </Text>
        </View>

        {/* Status Dashboard */}
        <View style={styles.statusCard}>
          <Text style={styles.cardTitle}>Real-Time Status</Text>
          <View style={styles.statusGrid}>
            <View style={styles.statusItem}>
              <View style={[styles.statusIndicator, { backgroundColor: COLORS.success }]} />
              <Text style={styles.statusNumber}>{rankData.loading}</Text>
              <Text style={styles.statusLabel}>Loading</Text>
            </View>
            <View style={styles.statusItem}>
              <View style={[styles.statusIndicator, { backgroundColor: COLORS.warning }]} />
              <Text style={styles.statusNumber}>{rankData.full}</Text>
              <Text style={styles.statusLabel}>Full</Text>
            </View>
            <View style={styles.statusItem}>
              <View style={[styles.statusIndicator, { backgroundColor: COLORS.secondary }]} />
              <Text style={styles.statusNumber}>{rankData.queue}</Text>
              <Text style={styles.statusLabel}>In Queue</Text>
            </View>
            <View style={styles.statusItem}>
              <View style={[styles.statusIndicator, { backgroundColor: COLORS.primary }]} />
              <Text style={styles.statusNumber}>{rankData.available}</Text>
              <Text style={styles.statusLabel}>Available</Text>
            </View>
          </View>
        </View>

        {/* Quick Info */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={20} color={COLORS.textLight} />
            <Text style={styles.infoText}>Estimated wait: {rankData.estimatedWait} minutes</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="time" size={20} color={COLORS.textLight} />
            <Text style={styles.infoText}>Operating hours: {rankData.operatingHours}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="car-outline" size={20} color={COLORS.textLight} />
            <Text style={styles.infoText}>Total rides: {rankData.totalRides.toLocaleString()}</Text>
          </View>
        </View>

        {/* Popular Routes */}
        <View style={styles.routesCard}>
          <Text style={styles.cardTitle}>Select Destination</Text>
          <Text style={styles.routesSubtitle}>Choose your destination to view queue status</Text>
          {rankData.popularRoutes.map((route, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.routeItem}
              onPress={() => handleViewQueueStatus(route.destination)}
            >
              <View style={styles.routeInfo}>
                <Ionicons name="flag" size={20} color={COLORS.secondary} />
                <View style={styles.routeDetails}>
                  <Text style={styles.routeDestination}>{route.destination}</Text>
                  <Text style={styles.routeFrequency}>{route.frequency}</Text>
                </View>
              </View>
              <View style={styles.routeActions}>
                <Text style={styles.routePrice}>{route.price}</Text>
                <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Map Placeholder */}
        <View style={styles.mapCard}>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map-outline" size={48} color={COLORS.textLight} />
            <Text style={styles.mapText}>Map will be integrated here</Text>
          </View>
        </View>

        {/* Quick Action */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => handleViewQueueStatus()}
          >
            <Ionicons name="eye" size={20} color={COLORS.text} />
            <Text style={styles.primaryButtonText}>View Queue Status</Text>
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
  headerCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.medium,
  },
  rankHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SIZES.padding,
  },
  rankHeaderText: {
    marginLeft: SIZES.padding,
    flex: 1,
  },
  rankName: {
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  rankMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    marginLeft: 4,
    fontWeight: '600',
  },
  distance: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    marginLeft: 4,
  },
  address: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    lineHeight: 22,
  },
  statusCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  cardTitle: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.padding,
  },
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statusItem: {
    width: '48%',
    alignItems: 'center',
    padding: SIZES.padding,
    backgroundColor: COLORS.background,
    borderRadius: SIZES.borderRadiusSmall,
    marginBottom: SIZES.padding,
  },
  statusIndicator: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginBottom: SIZES.paddingSmall,
  },
  statusNumber: {
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  statusLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
  infoCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  infoText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    marginLeft: SIZES.padding,
  },
  routesCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  routesSubtitle: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginBottom: SIZES.padding,
  },
  routeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  routeActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  routeDetails: {
    marginLeft: SIZES.padding,
  },
  routeDestination: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  routeFrequency: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
  routePrice: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  mapCard: {
    margin: SIZES.padding,
    marginTop: 0,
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
    marginTop: SIZES.padding,
  },
  actionsContainer: {
    flexDirection: 'row',
    padding: SIZES.padding,
    paddingTop: 0,
    gap: SIZES.padding,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.card,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    borderWidth: 2,
    borderColor: COLORS.secondary,
    ...SHADOWS.small,
  },
  secondaryButtonText: {
    color: COLORS.secondary,
    fontSize: SIZES.fontSize.medium,
    fontWeight: 'bold',
    marginLeft: SIZES.paddingSmall,
  },
  primaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.medium,
  },
  primaryButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.medium,
    fontWeight: 'bold',
    marginLeft: SIZES.paddingSmall,
  },
});

export default RankDetailsScreen;
