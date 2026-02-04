import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const RideDriverComingScreen = ({ route, navigation }) => {
  const { pickupLocation, destination, estimatedFare } = route.params || {
    pickupLocation: 'Your Location',
    destination: 'Bree Street Taxi Rank',
    estimatedFare: 25,
  };

  const [driverInfo] = useState({
    name: 'John D.',
    rating: 4.8,
    vehicle: 'Toyota Quantum',
    plateNumber: 'ABC 123 GP',
    phone: '+27 12 345 6789',
  });

  const [estimatedArrival, setEstimatedArrival] = useState(5);
  const [distance, setDistance] = useState(1.2);

  useEffect(() => {
    const interval = setInterval(() => {
      if (estimatedArrival > 0) {
        setEstimatedArrival(prev => prev - 1);
        setDistance(prev => Math.max(0, prev - 0.1));
      } else {
        // Driver arrived
        navigation.replace('RideInTripScreen', {
          destination,
          driverInfo,
        });
      }
    }, 60000); // Update every minute (mock)

    return () => clearInterval(interval);
  }, [estimatedArrival]);

  const handleCallDriver = () => {
    // In real app, initiate phone call
    console.log('Calling driver:', driverInfo.phone);
  };

  const handleCancelRide = () => {
    // In real app, cancel ride request
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleCancelRide} style={styles.backButton}>
          <Ionicons name="close" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Driver Coming</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Map Placeholder */}
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map" size={64} color={COLORS.textLight} />
            <Text style={styles.mapText}>Map will be integrated here</Text>
            <Text style={styles.mapSubtext}>Real-time driver tracking</Text>
          </View>
        </View>

        {/* Driver Info Card */}
        <View style={styles.driverCard}>
          <View style={styles.driverHeader}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Ionicons name="person" size={32} color={COLORS.primary} />
              </View>
            </View>
            <View style={styles.driverInfo}>
              <Text style={styles.driverName}>{driverInfo.name}</Text>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={16} color={COLORS.warning} />
                <Text style={styles.rating}>{driverInfo.rating}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.callButton} onPress={handleCallDriver}>
              <Ionicons name="call" size={24} color={COLORS.secondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.vehicleInfo}>
            <Ionicons name="car" size={20} color={COLORS.textLight} />
            <Text style={styles.vehicleText}>{driverInfo.vehicle}</Text>
            <Text style={styles.plateText}>{driverInfo.plateNumber}</Text>
          </View>
        </View>

        {/* Trip Details */}
        <View style={styles.tripCard}>
          <View style={styles.tripRoute}>
            <View style={styles.routeItem}>
              <View style={[styles.routeDot, { backgroundColor: COLORS.success }]} />
              <View style={styles.routeContent}>
                <Text style={styles.routeLabel}>Pickup</Text>
                <Text style={styles.routeText}>{pickupLocation}</Text>
              </View>
            </View>
            <View style={styles.routeLine} />
            <View style={styles.routeItem}>
              <View style={[styles.routeDot, { backgroundColor: COLORS.error }]} />
              <View style={styles.routeContent}>
                <Text style={styles.routeLabel}>Destination</Text>
                <Text style={styles.routeText}>{destination}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* ETA Card */}
        <View style={styles.etaCard}>
          <View style={styles.etaItem}>
            <Ionicons name="time" size={24} color={COLORS.warning} />
            <View style={styles.etaContent}>
              <Text style={styles.etaLabel}>Estimated Arrival</Text>
              <Text style={styles.etaValue}>{estimatedArrival} min</Text>
            </View>
          </View>
          <View style={styles.etaItem}>
            <Ionicons name="navigate" size={24} color={COLORS.secondary} />
            <View style={styles.etaContent}>
              <Text style={styles.etaLabel}>Distance</Text>
              <Text style={styles.etaValue}>{distance.toFixed(1)} km</Text>
            </View>
          </View>
        </View>

        {/* Fare Info */}
        <View style={styles.fareCard}>
          <Text style={styles.fareLabel}>Estimated Fare</Text>
          <Text style={styles.fareAmount}>R{estimatedFare}</Text>
        </View>

        {/* Instructions */}
        <View style={styles.instructionsCard}>
          <Ionicons name="information-circle" size={20} color={COLORS.secondary} />
          <Text style={styles.instructionsText}>
            Please be ready at your pickup location. The driver will arrive shortly.
          </Text>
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
  mapContainer: {
    padding: SIZES.padding,
  },
  mapPlaceholder: {
    height: 300,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  mapText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    marginTop: SIZES.padding,
  },
  mapSubtext: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  driverCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.medium,
  },
  driverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  avatarContainer: {
    marginRight: SIZES.padding,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    marginLeft: 4,
    fontWeight: '600',
  },
  callButton: {
    padding: SIZES.paddingSmall,
  },
  vehicleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  vehicleText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    marginLeft: SIZES.paddingSmall,
    flex: 1,
  },
  plateText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  tripCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  tripRoute: {
    marginBottom: SIZES.paddingSmall,
  },
  routeItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SIZES.padding,
  },
  routeDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: SIZES.padding,
    marginTop: 2,
  },
  routeContent: {
    flex: 1,
  },
  routeLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  routeText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    fontWeight: '500',
  },
  routeLine: {
    width: 2,
    height: 30,
    backgroundColor: COLORS.border,
    marginLeft: 7,
    marginBottom: SIZES.padding,
  },
  etaCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  etaItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  etaContent: {
    marginLeft: SIZES.padding,
  },
  etaLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  etaValue: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  fareCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  fareLabel: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
  },
  fareAmount: {
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  instructionsCard: {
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
  instructionsText: {
    flex: 1,
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginLeft: SIZES.paddingSmall,
    lineHeight: 20,
  },
});

export default RideDriverComingScreen;

