import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const HistoryTripReceiptScreen = ({ route, navigation }) => {
  const { tripId } = route.params || { tripId: '1' };

  // Mock trip data - in real app, fetch from backend
  const tripData = {
    id: tripId,
    date: '2024-01-15',
    time: '17:30',
    origin: 'Work Address',
    destination: 'Bree Street Taxi Rank',
    type: 'fetch',
    fare: 25,
    distance: '2.5 km',
    duration: '15 min',
    driver: 'John D.',
    vehicle: 'Toyota Quantum',
    plateNumber: 'ABC 123 GP',
    paymentMethod: 'Cash',
    status: 'completed',
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Trip Receipt</Text>
        <TouchableOpacity onPress={() => {}}>
          <Ionicons name="share-outline" size={24} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Receipt Header */}
        <View style={styles.receiptHeader}>
          <View style={styles.receiptIcon}>
            <Ionicons name="receipt" size={48} color={COLORS.primary} />
          </View>
          <Text style={styles.receiptTitle}>Trip Receipt</Text>
          <Text style={styles.receiptNumber}>#{tripData.id}</Text>
        </View>

        {/* Trip Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trip Details</Text>
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Ionicons name="calendar-outline" size={20} color={COLORS.textLight} />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Date</Text>
                <Text style={styles.detailValue}>
                  {new Date(tripData.date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </Text>
              </View>
          </View>
            <View style={styles.detailRow}>
              <Ionicons name="time-outline" size={20} color={COLORS.textLight} />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Time</Text>
                <Text style={styles.detailValue}>{tripData.time}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Route */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Route</Text>
          <View style={styles.routeCard}>
            <View style={styles.routeItem}>
              <View style={[styles.routeDot, { backgroundColor: COLORS.success }]} />
              <Text style={styles.routeText}>{tripData.origin}</Text>
            </View>
            <View style={styles.routeLine} />
            <View style={styles.routeItem}>
              <View style={[styles.routeDot, { backgroundColor: COLORS.error }]} />
              <Text style={styles.routeText}>{tripData.destination}</Text>
            </View>
          </View>
        </View>

        {/* Driver Info */}
        {tripData.driver && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Driver Information</Text>
            <View style={styles.driverCard}>
              <View style={styles.driverHeader}>
                <View style={styles.avatar}>
                  <Ionicons name="person" size={32} color={COLORS.primary} />
                </View>
                <View style={styles.driverInfo}>
                  <Text style={styles.driverName}>{tripData.driver}</Text>
                  <Text style={styles.vehicleInfo}>{tripData.vehicle} • {tripData.plateNumber}</Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Trip Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trip Information</Text>
          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Ionicons name="navigate" size={20} color={COLORS.textLight} />
              <View style={styles.statContent}>
                <Text style={styles.statLabel}>Distance</Text>
                <Text style={styles.statValue}>{tripData.distance}</Text>
              </View>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="time" size={20} color={COLORS.textLight} />
              <View style={styles.statContent}>
                <Text style={styles.statLabel}>Duration</Text>
                <Text style={styles.statValue}>{tripData.duration}</Text>
              </View>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="card" size={20} color={COLORS.textLight} />
              <View style={styles.statContent}>
                <Text style={styles.statLabel}>Payment</Text>
                <Text style={styles.statValue}>{tripData.paymentMethod}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Fare Summary */}
        <View style={styles.section}>
          <View style={styles.fareCard}>
            <View style={styles.fareRow}>
              <Text style={styles.fareLabel}>Base Fare</Text>
              <Text style={styles.fareAmount}>R{tripData.fare}</Text>
            </View>
            <View style={styles.fareDivider} />
            <View style={styles.fareRow}>
              <Text style={styles.fareTotalLabel}>Total</Text>
              <Text style={styles.fareTotalAmount}>R{tripData.fare}</Text>
            </View>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="download-outline" size={20} color={COLORS.secondary} />
            <Text style={styles.actionButtonText}>Download Receipt</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="share-outline" size={20} color={COLORS.secondary} />
            <Text style={styles.actionButtonText}>Share Receipt</Text>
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
  receiptHeader: {
    backgroundColor: COLORS.card,
    alignItems: 'center',
    padding: SIZES.paddingLarge * 2,
    margin: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.medium,
  },
  receiptIcon: {
    marginBottom: SIZES.padding,
  },
  receiptTitle: {
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.paddingSmall,
  },
  receiptNumber: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
  },
  section: {
    paddingHorizontal: SIZES.padding,
    marginBottom: SIZES.paddingLarge,
  },
  sectionTitle: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.padding,
  },
  detailsCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
    paddingBottom: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  detailContent: {
    flex: 1,
    marginLeft: SIZES.padding,
  },
  detailLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    fontWeight: '500',
  },
  routeCard: {
    backgroundColor: COLORS.card,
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
  driverCard: {
    backgroundColor: COLORS.card,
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
  vehicleInfo: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
  statsCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
    paddingBottom: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  statContent: {
    flex: 1,
    marginLeft: SIZES.padding,
  },
  statLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  statValue: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    fontWeight: '500',
  },
  fareCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  fareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  fareLabel: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
  },
  fareAmount: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    fontWeight: '600',
  },
  fareDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: SIZES.padding,
  },
  fareTotalLabel: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  fareTotalAmount: {
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  actionsContainer: {
    flexDirection: 'row',
    padding: SIZES.padding,
    gap: SIZES.padding,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.card,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    borderWidth: 1,
    borderColor: COLORS.secondary,
    ...SHADOWS.small,
  },
  actionButtonText: {
    color: COLORS.secondary,
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    marginLeft: SIZES.paddingSmall,
  },
});

export default HistoryTripReceiptScreen;

