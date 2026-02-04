import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const RankBoardingScreen = ({ route, navigation }) => {
  const { rankId, rankName, taxiNumber } = route.params || { 
    rankId: '1', 
    rankName: 'Bree Street Taxi Rank',
    taxiNumber: 'ABC 123 GP'
  };
  
  const [boardingStatus, setBoardingStatus] = useState('ready'); // ready, boarding, complete
  const [passengersOnboard, setPassengersOnboard] = useState(8);
  const [capacity, setCapacity] = useState(15);
  const [destination, setDestination] = useState('Soweto: Freedom Park');
  const [estimatedDeparture, setEstimatedDeparture] = useState(5);

  useEffect(() => {
    if (boardingStatus === 'ready') {
      const timer = setTimeout(() => {
        setBoardingStatus('boarding');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [boardingStatus]);

  const handleConfirmBoarding = () => {
    Alert.alert(
      'Confirm Boarding',
      'Are you ready to board this taxi?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Confirm', 
          onPress: () => {
            setBoardingStatus('complete');
            setTimeout(() => {
              navigation.navigate('RideInTripScreen', {
                destination,
                taxiNumber,
              });
            }, 2000);
          }
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Boarding</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusIconContainer}>
            <Ionicons 
              name={boardingStatus === 'complete' ? 'checkmark-circle' : 'car'} 
              size={64} 
              color={boardingStatus === 'complete' ? COLORS.success : COLORS.primary} 
            />
          </View>
          <Text style={styles.statusTitle}>
            {boardingStatus === 'ready' && 'Your Turn to Board!'}
            {boardingStatus === 'boarding' && 'Boarding Now'}
            {boardingStatus === 'complete' && 'Boarded Successfully'}
          </Text>
          <Text style={styles.statusSubtitle}>
            {boardingStatus === 'ready' && 'Please proceed to the taxi'}
            {boardingStatus === 'boarding' && 'Find your seat and get comfortable'}
            {boardingStatus === 'complete' && 'Enjoy your ride!'}
          </Text>
        </View>

        {/* Taxi Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Ionicons name="car" size={24} color={COLORS.primary} />
            <Text style={styles.infoTitle}>Taxi Information</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Taxi Number:</Text>
            <Text style={styles.infoValue}>{taxiNumber}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Destination:</Text>
            <Text style={styles.infoValue}>{destination}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Rank:</Text>
            <Text style={styles.infoValue}>{rankName}</Text>
          </View>
        </View>

        {/* Capacity Card */}
        <View style={styles.capacityCard}>
          <View style={styles.capacityHeader}>
            <Ionicons name="people" size={24} color={COLORS.secondary} />
            <Text style={styles.capacityTitle}>Current Capacity</Text>
          </View>
          
          <View style={styles.capacityVisual}>
            <View style={styles.capacityBar}>
              <View 
                style={[
                  styles.capacityFill, 
                  { width: `${(passengersOnboard / capacity) * 100}%` }
                ]} 
              />
            </View>
            <Text style={styles.capacityText}>
              {passengersOnboard} / {capacity} passengers
            </Text>
          </View>
          
          <View style={styles.seatsInfo}>
            <View style={styles.seatItem}>
              <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
              <Text style={styles.seatText}>{passengersOnboard} Onboard</Text>
            </View>
            <View style={styles.seatItem}>
              <Ionicons name="ellipse-outline" size={20} color={COLORS.textLight} />
              <Text style={styles.seatText}>{capacity - passengersOnboard} Available</Text>
            </View>
          </View>
        </View>

        {/* Departure Info */}
        <View style={styles.departureCard}>
          <View style={styles.departureHeader}>
            <Ionicons name="time" size={24} color={COLORS.warning} />
            <Text style={styles.departureTitle}>Estimated Departure</Text>
          </View>
          <Text style={styles.departureTime}>{estimatedDeparture} minutes</Text>
          <Text style={styles.departureNote}>
            The taxi will depart once full or at scheduled time
          </Text>
        </View>

        {/* Action Button */}
        {boardingStatus !== 'complete' && (
          <TouchableOpacity 
            style={styles.confirmButton}
            onPress={handleConfirmBoarding}
          >
            <Ionicons name="checkmark-circle" size={24} color={COLORS.card} />
            <Text style={styles.confirmButtonText}>
              {boardingStatus === 'ready' ? 'I\'m Ready to Board' : 'Confirm Boarding'}
            </Text>
          </TouchableOpacity>
        )}

        {/* Instructions */}
        <View style={styles.instructionsCard}>
          <Text style={styles.instructionsTitle}>📋 Instructions</Text>
          <View style={styles.instructionItem}>
            <Text style={styles.instructionText}>• Show your queue confirmation to the driver</Text>
            <Text style={styles.instructionText}>• Find an available seat</Text>
            <Text style={styles.instructionText}>• Keep your belongings secure</Text>
            <Text style={styles.instructionText}>• Be ready for departure</Text>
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
  statusCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.paddingLarge,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  statusIconContainer: {
    marginBottom: SIZES.padding,
  },
  statusTitle: {
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SIZES.paddingSmall,
  },
  statusSubtitle: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
    paddingBottom: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: SIZES.paddingSmall,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.paddingSmall,
  },
  infoLabel: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
  },
  infoValue: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
  },
  capacityCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  capacityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  capacityTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: SIZES.paddingSmall,
  },
  capacityVisual: {
    marginBottom: SIZES.padding,
  },
  capacityBar: {
    height: 12,
    backgroundColor: COLORS.background,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: SIZES.paddingSmall,
  },
  capacityFill: {
    height: '100%',
    backgroundColor: COLORS.secondary,
    borderRadius: 6,
  },
  capacityText: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
  },
  seatsInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  seatItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seatText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.text,
    marginLeft: SIZES.paddingSmall,
  },
  departureCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
  },
  departureHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.paddingSmall,
  },
  departureTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: SIZES.paddingSmall,
  },
  departureTime: {
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.warning,
    marginBottom: SIZES.paddingSmall,
  },
  departureNote: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    margin: SIZES.padding,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.medium,
  },
  confirmButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    marginLeft: SIZES.paddingSmall,
  },
  instructionsCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  instructionsTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.paddingSmall,
  },
  instructionItem: {
    marginLeft: SIZES.paddingSmall,
  },
  instructionText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    lineHeight: 22,
    marginBottom: 4,
  },
});

export default RankBoardingScreen;

