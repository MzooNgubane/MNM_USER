import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const RideInTripScreen = ({ route, navigation }) => {
  const { destination, driverInfo } = route.params || {
    destination: 'Bree Street Taxi Rank',
    driverInfo: { name: 'John D.', phone: '+27 12 345 6789' },
  };

  const [timeElapsed, setTimeElapsed] = useState(0);
  const [distanceRemaining, setDistanceRemaining] = useState(5.2);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
      setDistanceRemaining(prev => Math.max(0, prev - 0.1));
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCallDriver = () => {
    // In real app, initiate phone call
    console.log('Calling driver:', driverInfo.phone);
  };

  const handleEmergency = () => {
    // In real app, trigger emergency contact
    console.log('Emergency contact');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Trip in Progress</Text>
        <TouchableOpacity onPress={handleEmergency} style={styles.emergencyButton}>
          <Ionicons name="warning" size={24} color={COLORS.error} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Map Placeholder */}
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map" size={64} color={COLORS.textLight} />
            <Text style={styles.mapText}>Live trip tracking</Text>
          </View>
        </View>

        {/* Trip Stats */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Ionicons name="time" size={24} color={COLORS.warning} />
            <View style={styles.statContent}>
              <Text style={styles.statLabel}>Time</Text>
              <Text style={styles.statValue}>{formatTime(timeElapsed)}</Text>
            </View>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="navigate" size={24} color={COLORS.secondary} />
            <View style={styles.statContent}>
              <Text style={styles.statLabel}>Distance</Text>
              <Text style={styles.statValue}>{distanceRemaining.toFixed(1)} km</Text>
            </View>
          </View>
        </View>

        {/* Destination Card */}
        <View style={styles.destinationCard}>
          <View style={styles.destinationHeader}>
            <Ionicons name="flag" size={24} color={COLORS.error} />
            <Text style={styles.destinationTitle}>Destination</Text>
          </View>
          <Text style={styles.destinationText}>{destination}</Text>
        </View>

        {/* Driver Info */}
        <View style={styles.driverCard}>
          <View style={styles.driverHeader}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={32} color={COLORS.primary} />
            </View>
            <View style={styles.driverInfo}>
              <Text style={styles.driverName}>{driverInfo.name}</Text>
              <Text style={styles.driverStatus}>Driving safely</Text>
            </View>
            <TouchableOpacity style={styles.callButton} onPress={handleCallDriver}>
              <Ionicons name="call" size={24} color={COLORS.secondary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Safety Tips */}
        <View style={styles.tipsCard}>
          <Ionicons name="shield-checkmark" size={20} color={COLORS.success} />
          <Text style={styles.tipsText}>
            Stay safe! Keep your seatbelt fastened and follow all safety guidelines.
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SIZES.padding,
    backgroundColor: COLORS.card,
    ...SHADOWS.small,
  },
  headerTitle: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  emergencyButton: {
    padding: 4,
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
  statsCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  statItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statContent: {
    marginLeft: SIZES.padding,
  },
  statLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  statValue: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  destinationCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  destinationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.paddingSmall,
  },
  destinationTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: SIZES.paddingSmall,
  },
  destinationText: {
    fontSize: SIZES.fontSize.large,
    color: COLORS.text,
    fontWeight: '500',
  },
  driverCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  driverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.padding,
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
  driverStatus: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.success,
  },
  callButton: {
    padding: SIZES.paddingSmall,
  },
  tipsCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.success,
  },
  tipsText: {
    flex: 1,
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginLeft: SIZES.paddingSmall,
    lineHeight: 20,
  },
});

export default RideInTripScreen;

