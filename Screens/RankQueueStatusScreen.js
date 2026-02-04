import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const RankQueueStatusScreen = ({ route, navigation }) => {
  const { rankId, rankName, destination } = route.params || {
    rankId: '1',
    rankName: 'Bree Street Taxi Rank',
    destination: 'Soweto: Freedom Park',
  };

  // Real-time queue data - matches driver app structure
  const [queueData, setQueueData] = useState({
    // People currently inside taxi (loading)
    passengersInTaxi: 8,
    // Total capacity
    capacity: 15,
    // People in virtual queue (on their way)
    peopleInQueueComing: 12,
    // People physically at rank waiting
    peopleAtRank: 5,
    // Available taxis and their loads
    availableTaxis: [
      { id: '1', plate: 'ABC 123 GP', currentLoad: 8, capacity: 15, status: 'loading' },
      { id: '2', plate: 'XYZ 456 GP', currentLoad: 0, capacity: 15, status: 'waiting' },
      { id: '3', plate: 'DEF 789 GP', currentLoad: 12, capacity: 15, status: 'loading' },
    ],
    // User's position in queue
    userQueuePosition: null, // null if not in queue
    // Estimated wait time
    estimatedWaitTime: 15,
  });

  const seatsRemaining = queueData.capacity - queueData.passengersInTaxi;
  const totalWaiting = queueData.peopleInQueueComing + queueData.peopleAtRank;

  // Auto-update queue data (mock real-time)
  useEffect(() => {
    const interval = setInterval(() => {
      setQueueData(prev => ({
        ...prev,
        estimatedWaitTime: Math.max(0, prev.estimatedWaitTime - 1),
      }));
    }, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const handleJoinQueue = () => {
    // Join virtual queue
    setQueueData(prev => ({
      ...prev,
      userQueuePosition: totalWaiting + 1,
      peopleInQueueComing: prev.peopleInQueueComing + 1,
    }));
    navigation.navigate('RankQueueScreen', {
      rankId,
      rankName,
      destination,
      queuePosition: totalWaiting + 1,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Queue Status</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Route Info */}
        <View style={styles.routeCard}>
          <View style={styles.routeHeader}>
            <Ionicons name="location" size={24} color={COLORS.primary} />
            <View style={styles.routeInfo}>
              <Text style={styles.routeLabel}>From</Text>
              <Text style={styles.routeText}>{rankName}</Text>
            </View>
          </View>
          <View style={styles.routeDivider} />
          <View style={styles.routeHeader}>
            <Ionicons name="flag" size={24} color={COLORS.error} />
            <View style={styles.routeInfo}>
              <Text style={styles.routeLabel}>To</Text>
              <Text style={styles.routeText}>{destination}</Text>
            </View>
          </View>
        </View>

        {/* Real-Time Status Dashboard */}
        <View style={styles.statusCard}>
          <Text style={styles.cardTitle}>Real-Time Queue Status</Text>
          
          {/* People in Taxi (Loading) */}
          <View style={styles.statusRow}>
            <View style={[styles.statusIndicator, { backgroundColor: COLORS.success }]} />
            <View style={styles.statusContent}>
              <Text style={styles.statusLabel}>People in Taxi (Loading)</Text>
              <Text style={styles.statusValue}>{queueData.passengersInTaxi} / {queueData.capacity}</Text>
              <Text style={styles.statusSubtext}>{seatsRemaining} seats remaining</Text>
            </View>
          </View>

          {/* People in Queue Coming */}
          <View style={styles.statusRow}>
            <View style={[styles.statusIndicator, { backgroundColor: COLORS.warning }]} />
            <View style={styles.statusContent}>
              <Text style={styles.statusLabel}>In Queue (On Their Way)</Text>
              <Text style={styles.statusValue}>{queueData.peopleInQueueComing}</Text>
              <Text style={styles.statusSubtext}>Users who joined but haven't arrived</Text>
            </View>
          </View>

          {/* People at Rank */}
          <View style={styles.statusRow}>
            <View style={[styles.statusIndicator, { backgroundColor: COLORS.secondary }]} />
            <View style={styles.statusContent}>
              <Text style={styles.statusLabel}>At Rank (Waiting)</Text>
              <Text style={styles.statusValue}>{queueData.peopleAtRank}</Text>
              <Text style={styles.statusSubtext}>Physically present at rank</Text>
            </View>
          </View>

          {/* Total Waiting */}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Waiting</Text>
            <Text style={styles.totalValue}>{totalWaiting} people</Text>
          </View>
        </View>

        {/* Available Taxis */}
        <View style={styles.taxisCard}>
          <Text style={styles.cardTitle}>Available Taxis & Current Load</Text>
          {queueData.availableTaxis.map((taxi) => (
            <View key={taxi.id} style={styles.taxiItem}>
              <View style={styles.taxiHeader}>
                <Ionicons name="car" size={24} color={COLORS.primary} />
                <View style={styles.taxiInfo}>
                  <Text style={styles.taxiPlate}>{taxi.plate}</Text>
                  <Text style={styles.taxiStatus}>
                    {taxi.status === 'loading' ? 'Loading' : 'Waiting'}
                  </Text>
                </View>
              </View>
              <View style={styles.taxiCapacity}>
                <View style={styles.capacityBar}>
                  <View 
                    style={[
                      styles.capacityFill, 
                      { width: `${(taxi.currentLoad / taxi.capacity) * 100}%` }
                    ]} 
                  />
                </View>
                <Text style={styles.capacityText}>
                  {taxi.currentLoad} / {taxi.capacity} passengers
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Estimated Wait Time */}
        <View style={styles.waitTimeCard}>
          <Ionicons name="time" size={32} color={COLORS.warning} />
          <Text style={styles.waitTimeLabel}>Estimated Wait Time</Text>
          <Text style={styles.waitTimeValue}>{queueData.estimatedWaitTime} minutes</Text>
          <Text style={styles.waitTimeNote}>
            Based on current queue and taxi loading status
          </Text>
        </View>

        {/* Action Buttons */}
        {!queueData.userQueuePosition ? (
          <View style={styles.actionsContainer}>
            <TouchableOpacity 
              style={styles.joinButton}
              onPress={handleJoinQueue}
            >
              <Ionicons name="people" size={24} color={COLORS.text} />
              <Text style={styles.joinButtonText}>Join Virtual Queue</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.fetchButton}
              onPress={() => navigation.navigate('FetchToRankScreen', { rankId, rankName })}
            >
              <Ionicons name="car" size={24} color={COLORS.secondary} />
              <Text style={styles.fetchButtonText}>Request Fetch to Rank</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.inQueueCard}>
            <Ionicons name="checkmark-circle" size={48} color={COLORS.success} />
            <Text style={styles.inQueueTitle}>You're in Queue!</Text>
            <Text style={styles.inQueuePosition}>Position #{queueData.userQueuePosition}</Text>
            <TouchableOpacity 
              style={styles.viewQueueButton}
              onPress={() => navigation.navigate('RankQueueScreen', {
                rankId,
                rankName,
                destination,
                queuePosition: queueData.userQueuePosition,
              })}
            >
              <Text style={styles.viewQueueButtonText}>View Queue Details</Text>
            </TouchableOpacity>
          </View>
        )}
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
  routeCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.medium,
  },
  routeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  routeInfo: {
    marginLeft: SIZES.padding,
    flex: 1,
  },
  routeLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  routeText: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
  },
  routeDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SIZES.padding,
  },
  statusCard: {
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
  statusRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SIZES.padding,
    paddingBottom: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  statusIndicator: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: SIZES.padding,
    marginTop: 2,
  },
  statusContent: {
    flex: 1,
  },
  statusLabel: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  statusValue: {
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 2,
  },
  statusSubtext: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SIZES.padding,
    borderTopWidth: 2,
    borderTopColor: COLORS.primary,
    marginTop: SIZES.padding,
  },
  totalLabel: {
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  totalValue: {
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  taxisCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  taxiItem: {
    marginBottom: SIZES.padding,
    paddingBottom: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  taxiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.paddingSmall,
  },
  taxiInfo: {
    marginLeft: SIZES.padding,
    flex: 1,
  },
  taxiPlate: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  taxiStatus: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
  taxiCapacity: {
    marginTop: SIZES.paddingSmall,
  },
  capacityBar: {
    height: 8,
    backgroundColor: COLORS.background,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: SIZES.paddingSmall,
  },
  capacityFill: {
    height: '100%',
    backgroundColor: COLORS.secondary,
    borderRadius: 4,
  },
  capacityText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.text,
    textAlign: 'center',
  },
  waitTimeCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.paddingLarge,
    alignItems: 'center',
    ...SHADOWS.small,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
  },
  waitTimeLabel: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    marginTop: SIZES.padding,
    marginBottom: SIZES.paddingSmall,
  },
  waitTimeValue: {
    fontSize: SIZES.fontSize.xxlarge,
    fontWeight: 'bold',
    color: COLORS.warning,
    marginBottom: SIZES.paddingSmall,
  },
  waitTimeNote: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    textAlign: 'center',
  },
  actionsContainer: {
    padding: SIZES.padding,
  },
  joinButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    marginBottom: SIZES.padding,
    ...SHADOWS.medium,
  },
  joinButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    marginLeft: SIZES.paddingSmall,
  },
  fetchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.card,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    borderWidth: 2,
    borderColor: COLORS.secondary,
    ...SHADOWS.small,
  },
  fetchButtonText: {
    color: COLORS.secondary,
    fontSize: SIZES.fontSize.medium,
    fontWeight: 'bold',
    marginLeft: SIZES.paddingSmall,
  },
  inQueueCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.paddingLarge,
    alignItems: 'center',
    ...SHADOWS.medium,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.success,
  },
  inQueueTitle: {
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SIZES.padding,
    marginBottom: SIZES.paddingSmall,
  },
  inQueuePosition: {
    fontSize: SIZES.fontSize.xxlarge,
    fontWeight: 'bold',
    color: COLORS.success,
    marginBottom: SIZES.padding,
  },
  viewQueueButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SIZES.paddingLarge,
    paddingVertical: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    marginTop: SIZES.padding,
  },
  viewQueueButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.medium,
    fontWeight: 'bold',
  },
});

export default RankQueueStatusScreen;

