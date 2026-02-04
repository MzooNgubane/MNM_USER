import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const FetchToRankScreen = ({ navigation, route }) => {
  const { rankId, rankName } = route.params || { rankId: null, rankName: null };
  
  const [pickupLocation, setPickupLocation] = useState('');
  const [selectedRank, setSelectedRank] = useState(rankName || '');
  const [finalDestination, setFinalDestination] = useState(''); // User's final destination after rank
  const [estimatedFare, setEstimatedFare] = useState(25);
  const [estimatedTime, setEstimatedTime] = useState(8);
  const [showDestinationInput, setShowDestinationInput] = useState(false);

  const handleRequestRide = () => {
    if (!pickupLocation.trim()) {
      Alert.alert('Missing Information', 'Please enter your pickup location');
      return;
    }
    if (!selectedRank) {
      Alert.alert('Missing Information', 'Please select a destination rank');
      return;
    }

    // If user has a final destination, try to match with taxis going that way
    if (finalDestination.trim()) {
      navigation.navigate('RideMatchScreen', {
        pickupLocation,
        destination: finalDestination,
        rankDestination: selectedRank,
        rideType: 'fetch_with_destination',
      });
    } else {
      Alert.alert(
        'Request Ride',
        `Request a shuttle to ${selectedRank}?\n\nEstimated fare: R${estimatedFare}\nEstimated time: ${estimatedTime} minutes`,
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Confirm', 
            onPress: () => {
              navigation.navigate('RideDriverComingScreen', {
                pickupLocation,
                destination: selectedRank,
                estimatedFare,
              });
            }
          },
        ]
      );
    }
  };

  const handleSelectRank = () => {
    navigation.navigate('RankListScreen', { 
      selectMode: true,
      onSelect: (rank) => {
        setSelectedRank(rank.name);
        navigation.goBack();
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Request Fetch to Rank</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Info Card */}
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color={COLORS.secondary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Fetch to Rank</Text>
            <Text style={styles.infoText}>
              Request a shuttle to take you to the taxi rank if you're nearby. Perfect for when you're close but need a ride.
            </Text>
          </View>
        </View>

        {/* Pickup Location */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pickup Location</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="location" size={20} color={COLORS.primary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter your current location"
              value={pickupLocation}
              onChangeText={setPickupLocation}
              placeholderTextColor={COLORS.textLight}
            />
            <TouchableOpacity style={styles.locationButton}>
              <Ionicons name="locate" size={20} color={COLORS.secondary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Destination Rank */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Destination Rank</Text>
          <TouchableOpacity 
            style={styles.rankSelector}
            onPress={handleSelectRank}
          >
            <Ionicons name="location" size={24} color={COLORS.secondary} />
            <View style={styles.rankSelectorContent}>
              {selectedRank ? (
                <Text style={styles.rankSelectorText}>{selectedRank}</Text>
              ) : (
                <Text style={styles.rankSelectorPlaceholder}>Select destination rank</Text>
              )}
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
          </TouchableOpacity>

          {/* Optional: Final Destination */}
          <TouchableOpacity 
            style={styles.destinationToggle}
            onPress={() => setShowDestinationInput(!showDestinationInput)}
          >
            <Ionicons name={showDestinationInput ? "chevron-down" : "chevron-forward"} size={16} color={COLORS.textLight} />
            <Text style={styles.destinationToggleText}>
              {showDestinationInput ? 'Hide' : 'Add'} final destination (optional)
            </Text>
            <Ionicons name="information-circle-outline" size={16} color={COLORS.secondary} />
          </TouchableOpacity>

          {showDestinationInput && (
            <View style={styles.inputContainer}>
              <Ionicons name="flag" size={20} color={COLORS.error} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Your final destination after rank"
                value={finalDestination}
                onChangeText={setFinalDestination}
                placeholderTextColor={COLORS.textLight}
              />
            </View>
          )}

          {finalDestination && (
            <View style={styles.infoCard}>
              <Ionicons name="bulb-outline" size={16} color={COLORS.warning} />
              <Text style={styles.infoCardText}>
                Taxis going to "{finalDestination}" can pick you up along their route!
              </Text>
            </View>
          )}
        </View>

        {/* Estimate Card */}
        <View style={styles.estimateCard}>
          <View style={styles.estimateHeader}>
            <Ionicons name="calculator" size={24} color={COLORS.primary} />
            <Text style={styles.estimateTitle}>Estimated Details</Text>
          </View>
          
          <View style={styles.estimateRow}>
            <View style={styles.estimateItem}>
              <Ionicons name="cash-outline" size={20} color={COLORS.textLight} />
              <View style={styles.estimateInfo}>
                <Text style={styles.estimateLabel}>Estimated Fare</Text>
                <Text style={styles.estimateValue}>R{estimatedFare}</Text>
              </View>
            </View>
            
            <View style={styles.estimateItem}>
              <Ionicons name="time-outline" size={20} color={COLORS.textLight} />
              <View style={styles.estimateInfo}>
                <Text style={styles.estimateLabel}>Estimated Time</Text>
                <Text style={styles.estimateValue}>{estimatedTime} min</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Features */}
        <View style={styles.featuresCard}>
          <Text style={styles.featuresTitle}>What's Included</Text>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
            <Text style={styles.featureText}>Direct pickup from your location</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
            <Text style={styles.featureText}>Drop-off at selected rank</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
            <Text style={styles.featureText}>Real-time driver tracking</Text>
          </View>
        </View>

        {/* Request Button */}
        <TouchableOpacity 
          style={styles.requestButton}
          onPress={handleRequestRide}
        >
          <Ionicons name="car" size={24} color={COLORS.card} />
          <Text style={styles.requestButtonText}>Request Ride</Text>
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
  infoCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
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
    paddingHorizontal: SIZES.padding,
    marginBottom: SIZES.paddingLarge,
  },
  sectionTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.padding,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    paddingHorizontal: SIZES.padding,
    ...SHADOWS.small,
  },
  inputIcon: {
    marginRight: SIZES.paddingSmall,
  },
  input: {
    flex: 1,
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    paddingVertical: SIZES.padding,
  },
  locationButton: {
    padding: SIZES.paddingSmall,
  },
  rankSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  rankSelectorContent: {
    flex: 1,
    marginLeft: SIZES.padding,
  },
  rankSelectorText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    fontWeight: '500',
  },
  rankSelectorPlaceholder: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
  },
  estimateCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  estimateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
    paddingBottom: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  estimateTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: SIZES.paddingSmall,
  },
  estimateRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  estimateItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  estimateInfo: {
    marginLeft: SIZES.paddingSmall,
  },
  estimateLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
  estimateValue: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 2,
  },
  featuresCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  featuresTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.padding,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.paddingSmall,
  },
  featureText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.text,
    marginLeft: SIZES.paddingSmall,
  },
  requestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    margin: SIZES.padding,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.medium,
  },
  requestButtonDisabled: {
    backgroundColor: COLORS.textLight,
    opacity: 0.5,
  },
  requestButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    marginLeft: SIZES.paddingSmall,
  },
});

export default FetchToRankScreen;

