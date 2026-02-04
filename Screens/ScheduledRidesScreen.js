import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const ScheduledRidesScreen = ({ navigation }) => {
  const [scheduledRides] = useState([
    {
      id: '1',
      date: '2024-01-15',
      time: '17:30',
      origin: 'Work Address',
      destination: 'Home',
      status: 'upcoming',
      passengers: 3,
    },
    {
      id: '2',
      date: '2024-01-16',
      time: '08:00',
      origin: 'Home',
      destination: 'Work Address',
      status: 'upcoming',
      passengers: 2,
    },
    {
      id: '3',
      date: '2024-01-12',
      time: '17:30',
      origin: 'Work Address',
      destination: 'Home',
      status: 'completed',
      passengers: 4,
    },
  ]);

  const renderRideItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.rideCard}
      onPress={() => navigation.navigate('ScheduledRideDetailsScreen', { rideId: item.id })}
    >
      <View style={styles.rideHeader}>
        <View style={styles.rideDate}>
          <Text style={styles.rideDateText}>{new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</Text>
          <Text style={styles.rideTimeText}>{item.time}</Text>
        </View>
        <View style={[styles.statusBadge, item.status === 'completed' && styles.statusBadgeCompleted]}>
          <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
        </View>
      </View>
      
      <View style={styles.rideRoute}>
        <View style={styles.routeItem}>
          <View style={[styles.routeDot, { backgroundColor: COLORS.success }]} />
          <Text style={styles.routeText}>{item.origin}</Text>
        </View>
        <View style={styles.routeLine} />
        <View style={styles.routeItem}>
          <View style={[styles.routeDot, { backgroundColor: COLORS.error }]} />
          <Text style={styles.routeText}>{item.destination}</Text>
        </View>
      </View>
      
      <View style={styles.rideFooter}>
        <View style={styles.rideInfo}>
          <Ionicons name="people" size={16} color={COLORS.textLight} />
          <Text style={styles.rideInfoText}>{item.passengers} passengers</Text>
        </View>
        {item.status === 'upcoming' && (
          <TouchableOpacity style={styles.joinButton}>
            <Text style={styles.joinButtonText}>Join Ride</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Scheduled Rides</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation.navigate('CreateScheduledRideScreen')}
        >
          <Ionicons name="add" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Info Card */}
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color={COLORS.secondary} />
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Scheduled Rides</Text>
            <Text style={styles.infoText}>
              Join planned rides with other commuters. Share the fare and travel together!
            </Text>
          </View>
        </View>

        {/* Upcoming Rides */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming Rides</Text>
          {scheduledRides.filter(r => r.status === 'upcoming').length > 0 ? (
            <FlatList
              data={scheduledRides.filter(r => r.status === 'upcoming')}
              renderItem={renderRideItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={48} color={COLORS.textLight} />
              <Text style={styles.emptyText}>No upcoming rides</Text>
              <Text style={styles.emptySubtext}>Schedule a ride to get started</Text>
            </View>
          )}
        </View>

        {/* Past Rides */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Past Rides</Text>
          {scheduledRides.filter(r => r.status === 'completed').length > 0 ? (
            <FlatList
              data={scheduledRides.filter(r => r.status === 'completed')}
              renderItem={renderRideItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="time-outline" size={48} color={COLORS.textLight} />
              <Text style={styles.emptyText}>No past rides</Text>
            </View>
          )}
        </View>

        {/* Create New Ride Button */}
        <TouchableOpacity 
          style={styles.createButton}
          onPress={() => navigation.navigate('CreateScheduledRideScreen')}
        >
          <Ionicons name="add-circle" size={24} color={COLORS.card} />
          <Text style={styles.createButtonText}>Schedule New Ride</Text>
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
  addButton: {
    padding: 4,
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
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.padding,
  },
  rideCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  rideHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  rideDate: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  rideDateText: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginRight: SIZES.paddingSmall,
  },
  rideTimeText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
  statusBadge: {
    backgroundColor: COLORS.warning,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusBadgeCompleted: {
    backgroundColor: COLORS.success,
  },
  statusText: {
    color: COLORS.card,
    fontSize: 10,
    fontWeight: 'bold',
  },
  rideRoute: {
    marginBottom: SIZES.padding,
  },
  routeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.paddingSmall,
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
    marginBottom: SIZES.paddingSmall,
  },
  rideFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  rideInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rideInfoText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginLeft: SIZES.paddingSmall,
  },
  joinButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.padding,
    paddingVertical: 6,
    borderRadius: SIZES.borderRadiusSmall,
  },
  joinButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.small,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    padding: SIZES.paddingLarge,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.small,
  },
  emptyText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    marginTop: SIZES.padding,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginTop: 4,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    margin: SIZES.padding,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.medium,
  },
  createButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    marginLeft: SIZES.paddingSmall,
  },
});

export default ScheduledRidesScreen;

