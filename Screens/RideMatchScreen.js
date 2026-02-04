import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const RideMatchScreen = ({ route, navigation }) => {
  const { pickupLocation, destination } = route.params || {};
  
  const [availableTaxis, setAvailableTaxis] = useState([
    {
      id: '1',
      driverName: 'John D.',
      rating: 4.8,
      vehicle: 'Toyota Quantum',
      plateNumber: 'ABC 123 GP',
      route: 'Tembisa → Kempton Park',
      currentLocation: '2.5 km away',
      currentPassengers: 5,
      capacity: 15,
      seatsAvailable: 10,
      estimatedArrival: 8,
      estimatedFare: 30,
      matchType: 'exact', // exact, partial, along_route
    },
    {
      id: '2',
      driverName: 'Sarah M.',
      rating: 4.6,
      vehicle: 'Toyota Quantum',
      plateNumber: 'XYZ 456 GP',
      route: 'Bree Rank → Soweto',
      currentLocation: '1.8 km away',
      currentPassengers: 8,
      capacity: 15,
      seatsAvailable: 7,
      estimatedArrival: 6,
      estimatedFare: 25,
      matchType: 'partial',
    },
    {
      id: '3',
      driverName: 'Mike T.',
      rating: 4.9,
      vehicle: 'Toyota Quantum',
      plateNumber: 'DEF 789 GP',
      route: 'Alexandra → Sandton',
      currentLocation: '3.2 km away',
      currentPassengers: 3,
      capacity: 15,
      seatsAvailable: 12,
      estimatedArrival: 10,
      estimatedFare: 35,
      matchType: 'along_route',
    },
  ]);

  const [selectedTaxi, setSelectedTaxi] = useState(null);

  const getMatchBadge = (matchType) => {
    switch (matchType) {
      case 'exact':
        return { text: 'Exact Match', color: COLORS.success };
      case 'partial':
        return { text: 'Partial Match', color: COLORS.warning };
      case 'along_route':
        return { text: 'Along Route', color: COLORS.secondary };
      default:
        return { text: 'Available', color: COLORS.textLight };
    }
  };

  const handleSelectTaxi = (taxi) => {
    setSelectedTaxi(taxi);
    // Request ride from this driver
    navigation.navigate('RideDriverComingScreen', {
      pickupLocation,
      destination,
      estimatedFare: taxi.estimatedFare,
      rideType: 'route_match',
      driverInfo: {
        name: taxi.driverName,
        vehicle: taxi.vehicle,
        plateNumber: taxi.plateNumber,
        rating: taxi.rating,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Available Taxis</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Route Info */}
        <View style={styles.routeCard}>
          <View style={styles.routeHeader}>
            <Ionicons name="location" size={20} color={COLORS.success} />
            <Text style={styles.routeText}>{pickupLocation}</Text>
          </View>
          <View style={styles.routeDivider} />
          <View style={styles.routeHeader}>
            <Ionicons name="flag" size={20} color={COLORS.error} />
            <Text style={styles.routeText}>{destination}</Text>
          </View>
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={20} color={COLORS.secondary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Route Matching</Text>
            <Text style={styles.infoText}>
              We've found taxis going your way. They can pick you up along their route and drop you at your destination.
            </Text>
          </View>
        </View>

        {/* Available Taxis */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {availableTaxis.length} Taxi{availableTaxis.length !== 1 ? 's' : ''} Available
          </Text>
          
          {availableTaxis.map((taxi) => {
            const matchBadge = getMatchBadge(taxi.matchType);
            return (
              <TouchableOpacity
                key={taxi.id}
                style={styles.taxiCard}
                onPress={() => handleSelectTaxi(taxi)}
              >
                <View style={styles.taxiHeader}>
                  <View style={styles.taxiDriverInfo}>
                    <View style={styles.avatar}>
                      <Ionicons name="person" size={24} color={COLORS.primary} />
                    </View>
                    <View style={styles.driverDetails}>
                      <Text style={styles.driverName}>{taxi.driverName}</Text>
                      <View style={styles.ratingRow}>
                        <Ionicons name="star" size={14} color={COLORS.warning} />
                        <Text style={styles.rating}>{taxi.rating}</Text>
                      </View>
                    </View>
                  </View>
                  <View style={[styles.matchBadge, { backgroundColor: matchBadge.color + '20' }]}>
                    <Text style={[styles.matchBadgeText, { color: matchBadge.color }]}>
                      {matchBadge.text}
                    </Text>
                  </View>
                </View>

                <View style={styles.taxiRoute}>
                  <Ionicons name="map-outline" size={16} color={COLORS.textLight} />
                  <Text style={styles.taxiRouteText}>{taxi.route}</Text>
                </View>

                <View style={styles.taxiStats}>
                  <View style={styles.statItem}>
                    <Ionicons name="people" size={16} color={COLORS.textLight} />
                    <Text style={styles.statText}>
                      {taxi.seatsAvailable} seats available
                    </Text>
                  </View>
                  <View style={styles.statItem}>
                    <Ionicons name="navigate" size={16} color={COLORS.textLight} />
                    <Text style={styles.statText}>{taxi.currentLocation}</Text>
                  </View>
                </View>

                <View style={styles.taxiFooter}>
                  <View style={styles.fareContainer}>
                    <Text style={styles.fareLabel}>Estimated Fare</Text>
                    <Text style={styles.fareAmount}>R{taxi.estimatedFare}</Text>
                  </View>
                  <View style={styles.etaContainer}>
                    <Text style={styles.etaLabel}>ETA</Text>
                    <Text style={styles.etaValue}>{taxi.estimatedArrival} min</Text>
                  </View>
                  <TouchableOpacity style={styles.selectButton}>
                    <Text style={styles.selectButtonText}>Select</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Alternative Options */}
        <View style={styles.alternativesCard}>
          <Text style={styles.alternativesTitle}>No match? Try these:</Text>
          <TouchableOpacity 
            style={styles.alternativeButton}
            onPress={() => navigation.navigate('RankListScreen')}
          >
            <Ionicons name="location" size={20} color={COLORS.primary} />
            <Text style={styles.alternativeText}>Find Taxi Rank</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.alternativeButton}
            onPress={() => navigation.navigate('FetchToRankScreen')}
          >
            <Ionicons name="car" size={20} color={COLORS.secondary} />
            <Text style={styles.alternativeText}>Request Fetch to Rank</Text>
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
  routeCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  routeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  routeText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    marginLeft: SIZES.padding,
    flex: 1,
  },
  routeDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SIZES.paddingSmall,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.secondary,
  },
  infoContent: {
    flex: 1,
    marginLeft: SIZES.padding,
  },
  infoTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  infoText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    lineHeight: 20,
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
  taxiCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.medium,
  },
  taxiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SIZES.padding,
  },
  taxiDriverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.padding,
  },
  driverDetails: {
    flex: 1,
  },
  driverName: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.text,
    marginLeft: 4,
    fontWeight: '600',
  },
  matchBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  matchBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  taxiRoute: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SIZES.paddingSmall,
    borderRadius: SIZES.borderRadiusSmall,
    marginBottom: SIZES.padding,
  },
  taxiRouteText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.text,
    marginLeft: SIZES.paddingSmall,
    flex: 1,
  },
  taxiStats: {
    flexDirection: 'row',
    marginBottom: SIZES.padding,
    paddingBottom: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SIZES.padding,
  },
  statText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.text,
    marginLeft: 4,
  },
  taxiFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  fareContainer: {
    flex: 1,
  },
  fareLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  fareAmount: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  etaContainer: {
    alignItems: 'center',
    marginHorizontal: SIZES.padding,
  },
  etaLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  etaValue: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  selectButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.paddingLarge,
    paddingVertical: SIZES.padding,
    borderRadius: SIZES.borderRadiusSmall,
  },
  selectButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.medium,
    fontWeight: 'bold',
  },
  alternativesCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  alternativesTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.padding,
  },
  alternativeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadiusSmall,
    marginBottom: SIZES.paddingSmall,
  },
  alternativeText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    marginLeft: SIZES.padding,
    fontWeight: '500',
  },
});

export default RideMatchScreen;

