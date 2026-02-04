import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const RideOptionsScreen = ({ route, navigation }) => {
  const { pickupLocation, destination } = route.params || {};
  const [selectedOption, setSelectedOption] = useState('fetch');

  const rideOptions = [
    {
      id: 'route_match',
      title: 'Match with Taxi Going Your Way',
      description: 'Find taxis already going to your destination - pick you up along the route',
      icon: 'compass',
      color: COLORS.success,
      estimatedFare: 30,
      estimatedTime: 8,
      badge: 'Best Match',
    },
    {
      id: 'fetch',
      title: 'Fetch to Rank',
      description: 'Request a shuttle to take you to the taxi rank',
      icon: 'car',
      color: COLORS.secondary,
      estimatedFare: 25,
      estimatedTime: 8,
    },
    {
      id: 'direct',
      title: 'Direct Ride',
      description: 'Book a dedicated ride to your destination',
      icon: 'navigate',
      color: COLORS.primary,
      estimatedFare: 50,
      estimatedTime: 15,
    },
  ];

  const handleConfirm = () => {
    const option = rideOptions.find(opt => opt.id === selectedOption);
    
    if (selectedOption === 'route_match') {
      // Navigate to matching screen to find taxis going that way
      navigation.navigate('RideMatchScreen', {
        pickupLocation,
        destination,
      });
    } else {
      navigation.navigate('RideDriverComingScreen', {
        pickupLocation,
        destination,
        estimatedFare: option.estimatedFare,
        rideType: selectedOption,
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Choose Ride Type</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Trip Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.routeItem}>
            <View style={[styles.routeDot, { backgroundColor: COLORS.success }]} />
            <Text style={styles.routeText}>{pickupLocation}</Text>
          </View>
          <View style={styles.routeLine} />
          <View style={styles.routeItem}>
            <View style={[styles.routeDot, { backgroundColor: COLORS.error }]} />
            <Text style={styles.routeText}>{destination}</Text>
          </View>
        </View>

        {/* Ride Options */}
        <View style={styles.optionsContainer}>
          {rideOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.optionCard,
                selectedOption === option.id && styles.optionCardSelected
              ]}
              onPress={() => setSelectedOption(option.id)}
            >
              <View style={[styles.optionIcon, { backgroundColor: option.color + '20' }]}>
                <Ionicons name={option.icon} size={32} color={option.color} />
              </View>
              <View style={styles.optionContent}>
                <View style={styles.optionTitleRow}>
                  <Text style={styles.optionTitle}>{option.title}</Text>
                  {option.badge && (
                    <View style={[styles.badge, { backgroundColor: option.color + '20' }]}>
                      <Text style={[styles.badgeText, { color: option.color }]}>{option.badge}</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.optionDescription}>{option.description}</Text>
                <View style={styles.optionDetails}>
                  <View style={styles.detailItem}>
                    <Ionicons name="cash-outline" size={16} color={COLORS.textLight} />
                    <Text style={styles.detailText}>R{option.estimatedFare}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Ionicons name="time-outline" size={16} color={COLORS.textLight} />
                    <Text style={styles.detailText}>{option.estimatedTime} min</Text>
                  </View>
                </View>
              </View>
              {selectedOption === option.id && (
                <Ionicons name="checkmark-circle" size={24} color={option.color} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Confirm Button */}
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmButtonText}>Confirm & Request Ride</Text>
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
  summaryCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  routeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  routeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: SIZES.padding,
  },
  routeText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    flex: 1,
  },
  routeLine: {
    width: 2,
    height: 20,
    backgroundColor: COLORS.border,
    marginLeft: 5,
    marginBottom: SIZES.padding,
  },
  optionsContainer: {
    padding: SIZES.padding,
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
  optionCardSelected: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  optionIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.padding,
  },
  optionContent: {
    flex: 1,
  },
  optionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  optionTitle: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: SIZES.paddingSmall,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  optionDescription: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginBottom: SIZES.paddingSmall,
  },
  optionDetails: {
    flexDirection: 'row',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SIZES.padding,
  },
  detailText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.text,
    marginLeft: 4,
    fontWeight: '600',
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
    marginRight: SIZES.paddingSmall,
  },
});

export default RideOptionsScreen;

