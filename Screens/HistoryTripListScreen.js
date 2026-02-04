import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const HistoryTripListScreen = ({ navigation }) => {
  const [trips] = useState([
    {
      id: '1',
      date: '2024-01-15',
      time: '17:30',
      origin: 'Work Address',
      destination: 'Bree Street Taxi Rank',
      type: 'fetch',
      fare: 25,
      status: 'completed',
      driver: 'John D.',
      rating: 5,
    },
    {
      id: '2',
      date: '2024-01-15',
      time: '08:00',
      origin: 'Home',
      destination: 'Bree Street Taxi Rank',
      type: 'fetch',
      fare: 25,
      status: 'completed',
      driver: 'Sarah M.',
      rating: 4,
    },
    {
      id: '3',
      date: '2024-01-14',
      time: '18:00',
      origin: 'Bree Street Taxi Rank',
      destination: 'Soweto: Freedom Park',
      type: 'rank',
      fare: 30,
      status: 'completed',
      driver: null,
      rating: null,
    },
    {
      id: '4',
      date: '2024-01-13',
      time: '17:30',
      origin: 'Work Address',
      destination: 'Home',
      type: 'scheduled',
      fare: 35,
      status: 'completed',
      driver: null,
      rating: 4,
    },
  ]);

  const getTypeIcon = (type) => {
    switch (type) {
      case 'fetch': return 'car';
      case 'rank': return 'people';
      case 'scheduled': return 'calendar';
      default: return 'location';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'fetch': return COLORS.secondary;
      case 'rank': return COLORS.primary;
      case 'scheduled': return COLORS.success;
      default: return COLORS.textLight;
    }
  };

  const renderTripItem = ({ item }) => (
    <TouchableOpacity
      style={styles.tripCard}
      onPress={() => navigation.navigate('HistoryTripReceiptScreen', { tripId: item.id })}
    >
      <View style={styles.tripHeader}>
        <View style={[styles.typeIcon, { backgroundColor: getTypeColor(item.type) + '20' }]}>
          <Ionicons name={getTypeIcon(item.type)} size={24} color={getTypeColor(item.type)} />
        </View>
        <View style={styles.tripInfo}>
          <Text style={styles.tripDate}>
            {new Date(item.date).toLocaleDateString('en-US', { 
              weekday: 'short', 
              month: 'short', 
              day: 'numeric' 
            })}
          </Text>
          <Text style={styles.tripTime}>{item.time}</Text>
        </View>
        <View style={styles.fareContainer}>
          <Text style={styles.fare}>R{item.fare}</Text>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
          </View>
        </View>
      </View>

      <View style={styles.tripRoute}>
        <View style={styles.routeItem}>
          <View style={[styles.routeDot, { backgroundColor: COLORS.success }]} />
          <Text style={styles.routeText} numberOfLines={1}>{item.origin}</Text>
        </View>
        <View style={styles.routeLine} />
        <View style={styles.routeItem}>
          <View style={[styles.routeDot, { backgroundColor: COLORS.error }]} />
          <Text style={styles.routeText} numberOfLines={1}>{item.destination}</Text>
        </View>
      </View>

      {item.driver && (
        <View style={styles.tripFooter}>
          <Ionicons name="person" size={16} color={COLORS.textLight} />
          <Text style={styles.driverText}>Driver: {item.driver}</Text>
          {item.rating && (
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color={COLORS.warning} />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
          )}
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Trip History</Text>
        <TouchableOpacity onPress={() => navigation.navigate('HistoryLostAndFoundScreen')}>
          <Ionicons name="search" size={24} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{trips.length}</Text>
          <Text style={styles.statLabel}>Total Trips</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            R{trips.reduce((sum, trip) => sum + trip.fare, 0)}
          </Text>
          <Text style={styles.statLabel}>Total Spent</Text>
        </View>
      </View>

      <FlatList
        data={trips}
        renderItem={renderTripItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="time-outline" size={64} color={COLORS.textLight} />
            <Text style={styles.emptyText}>No trip history</Text>
            <Text style={styles.emptySubtext}>Your completed trips will appear here</Text>
          </View>
        }
      />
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
    fontSize: SIZES.fontSize.xxlarge,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: SIZES.padding,
    paddingBottom: 0,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginHorizontal: SIZES.paddingSmall,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  statNumber: {
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
  listContent: {
    padding: SIZES.padding,
  },
  tripCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.medium,
  },
  tripHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  typeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.padding,
  },
  tripInfo: {
    flex: 1,
  },
  tripDate: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  tripTime: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
  fareContainer: {
    alignItems: 'flex-end',
  },
  fare: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  statusBadge: {
    backgroundColor: COLORS.success + '20',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    color: COLORS.success,
    fontWeight: 'bold',
  },
  tripRoute: {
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
  tripFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  driverText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginLeft: SIZES.paddingSmall,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  ratingText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.text,
    marginLeft: 4,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    padding: SIZES.paddingLarge * 2,
  },
  emptyText: {
    fontSize: SIZES.fontSize.large,
    color: COLORS.text,
    marginTop: SIZES.padding,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    marginTop: SIZES.paddingSmall,
  },
});

export default HistoryTripListScreen;

