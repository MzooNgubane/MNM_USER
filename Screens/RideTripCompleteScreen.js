import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const RideTripCompleteScreen = ({ route, navigation }) => {
  const { destination, fare, driverInfo } = route.params || {
    destination: 'Bree Street Taxi Rank',
    fare: 25,
    driverInfo: { name: 'John D.' },
  };

  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = () => {
    // In real app, submit rating and feedback
    navigation.navigate('HomeTab', { screen: 'HomeScreen' });
  };

  const handleSkip = () => {
    navigation.navigate('HomeTab', { screen: 'HomeScreen' });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Success Header */}
        <View style={styles.successCard}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark-circle" size={80} color={COLORS.success} />
          </View>
          <Text style={styles.successTitle}>Trip Completed!</Text>
          <Text style={styles.successSubtitle}>Thank you for using MNM</Text>
        </View>

        {/* Trip Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.cardTitle}>Trip Summary</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Ionicons name="flag" size={20} color={COLORS.textLight} />
              <View style={styles.summaryContent}>
                <Text style={styles.summaryLabel}>Destination</Text>
                <Text style={styles.summaryValue}>{destination}</Text>
              </View>
            </View>
            <View style={styles.summaryItem}>
              <Ionicons name="cash" size={20} color={COLORS.textLight} />
              <View style={styles.summaryContent}>
                <Text style={styles.summaryLabel}>Fare</Text>
                <Text style={styles.summaryValue}>R{fare}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Rating Section */}
        <View style={styles.ratingCard}>
          <Text style={styles.cardTitle}>Rate Your Experience</Text>
          <View style={styles.starsContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => setRating(star)}
                style={styles.starButton}
              >
                <Ionicons
                  name={star <= rating ? 'star' : 'star-outline'}
                  size={40}
                  color={star <= rating ? COLORS.warning : COLORS.textLight}
                />
              </TouchableOpacity>
            ))}
          </View>
          {rating > 0 && (
            <Text style={styles.ratingText}>
              {rating === 5 ? 'Excellent!' : rating === 4 ? 'Great!' : rating === 3 ? 'Good!' : 'Could be better'}
            </Text>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.submitButton}
            onPress={handleSubmit}
          >
            <Text style={styles.submitButtonText}>Submit Rating</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <Text style={styles.skipButtonText}>Skip</Text>
          </TouchableOpacity>
        </View>

        {/* Receipt Button */}
        <TouchableOpacity 
          style={styles.receiptButton}
          onPress={() => navigation.navigate('HistoryTab', { 
            screen: 'HistoryTripReceiptScreen',
            params: { tripId: 'current' }
          })}
        >
          <Ionicons name="receipt" size={20} color={COLORS.secondary} />
          <Text style={styles.receiptButtonText}>View Receipt</Text>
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
  successCard: {
    backgroundColor: COLORS.card,
    alignItems: 'center',
    padding: SIZES.paddingLarge * 2,
    margin: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.medium,
  },
  successIcon: {
    marginBottom: SIZES.padding,
  },
  successTitle: {
    fontSize: SIZES.fontSize.xxlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.paddingSmall,
  },
  successSubtitle: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
  },
  summaryCard: {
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
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  summaryContent: {
    marginLeft: SIZES.paddingSmall,
  },
  summaryLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  summaryValue: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
  },
  ratingCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  starsContainer: {
    flexDirection: 'row',
    marginBottom: SIZES.padding,
  },
  starButton: {
    marginHorizontal: SIZES.paddingSmall,
  },
  ratingText: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
  },
  actionsContainer: {
    padding: SIZES.padding,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    alignItems: 'center',
    marginBottom: SIZES.padding,
    ...SHADOWS.medium,
  },
  submitButtonDisabled: {
    backgroundColor: COLORS.textLight,
    opacity: 0.5,
  },
  submitButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
  },
  skipButton: {
    alignItems: 'center',
    padding: SIZES.padding,
  },
  skipButtonText: {
    color: COLORS.textLight,
    fontSize: SIZES.fontSize.medium,
  },
  receiptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    ...SHADOWS.small,
  },
  receiptButtonText: {
    color: COLORS.secondary,
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    marginLeft: SIZES.paddingSmall,
  },
});

export default RideTripCompleteScreen;

