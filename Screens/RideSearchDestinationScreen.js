import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const RideSearchDestinationScreen = ({ navigation }) => {
  const [pickupLocation, setPickupLocation] = useState('');
  const [destination, setDestination] = useState('');

  const recentDestinations = [
    'Bree Street Taxi Rank',
    'Soweto: Freedom Park',
    'Work Address',
    'Home',
  ];

  const handleContinue = () => {
    if (pickupLocation.trim() && destination.trim()) {
      navigation.navigate('RideOptionsScreen', {
        pickupLocation,
        destination,
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Where to?</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Pickup Location */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pickup Location</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="location" size={20} color={COLORS.success} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter pickup location"
              value={pickupLocation}
              onChangeText={setPickupLocation}
              placeholderTextColor={COLORS.textLight}
            />
            <TouchableOpacity style={styles.locationButton}>
              <Ionicons name="locate" size={20} color={COLORS.secondary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Destination */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Destination</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="flag" size={20} color={COLORS.error} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Where are you going?"
              value={destination}
              onChangeText={setDestination}
              placeholderTextColor={COLORS.textLight}
            />
          </View>
        </View>

        {/* Quick Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Options</Text>
          <TouchableOpacity 
            style={styles.optionCard}
            onPress={() => navigation.navigate('RankListScreen')}
          >
            <Ionicons name="location" size={24} color={COLORS.primary} />
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>Find Taxi Rank</Text>
              <Text style={styles.optionSubtitle}>Browse nearby ranks</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.optionCard}
            onPress={() => navigation.navigate('FetchToRankScreen')}
          >
            <Ionicons name="car" size={24} color={COLORS.secondary} />
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>Fetch to Rank</Text>
              <Text style={styles.optionSubtitle}>Request pickup to rank</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
          </TouchableOpacity>
        </View>

        {/* Recent Destinations */}
        {recentDestinations.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Destinations</Text>
            {recentDestinations.map((dest, index) => (
              <TouchableOpacity
                key={index}
                style={styles.recentItem}
                onPress={() => setDestination(dest)}
              >
                <Ionicons name="time-outline" size={20} color={COLORS.textLight} />
                <Text style={styles.recentText}>{dest}</Text>
                <Ionicons name="arrow-up" size={20} color={COLORS.textLight} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Continue Button */}
        <TouchableOpacity 
          style={styles.continueButton}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
          <Ionicons name="arrow-forward" size={20} color={COLORS.card} />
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
    paddingBottom: 0,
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
    marginBottom: SIZES.padding,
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
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  optionContent: {
    flex: 1,
    marginLeft: SIZES.padding,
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
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  recentText: {
    flex: 1,
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    marginLeft: SIZES.padding,
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    margin: SIZES.padding,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.medium,
  },
  continueButtonDisabled: {
    backgroundColor: COLORS.textLight,
    opacity: 0.5,
  },
  continueButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    marginRight: SIZES.paddingSmall,
  },
});

export default RideSearchDestinationScreen;

