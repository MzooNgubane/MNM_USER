import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const RankQueueScreen = ({ route, navigation }) => {
  const { rankId, rankName, destination, queuePosition: initialPosition } = route.params || { 
    rankId: '1', 
    rankName: 'Bree Street Taxi Rank',
    destination: 'Soweto: Freedom Park',
  };
  const [queuePosition, setQueuePosition] = useState(initialPosition || 5);
  const [estimatedWait, setEstimatedWait] = useState(15);
  const [isInQueue, setIsInQueue] = useState(true);
  const [taxisAhead, setTaxisAhead] = useState(4);
  const [totalInQueue, setTotalInQueue] = useState(12);
  const [userStatus, setUserStatus] = useState('on_way'); // 'on_way', 'at_rank', 'ready_to_board'
  const [hasArrived, setHasArrived] = useState(false);
  
  // Mock real-time updates - matches driver app structure
  useEffect(() => {
    const interval = setInterval(() => {
      if (queuePosition > 1) {
        setQueuePosition(prev => prev - 1);
        setTaxisAhead(prev => Math.max(0, prev - 1));
        setEstimatedWait(prev => Math.max(0, prev - 2));
        
        // When position reaches 1, user is ready to board
        if (queuePosition === 2) {
          setUserStatus('ready_to_board');
        }
      }
    }, 30000); // Update every 30 seconds (mock)
    
    return () => clearInterval(interval);
  }, [queuePosition]);

  // Handle arrival at rank
  const handleArriveAtRank = () => {
    setHasArrived(true);
    setUserStatus('at_rank');
  };

  const handleLeaveQueue = () => {
    setIsInQueue(false);
    navigation.goBack();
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
        {/* Rank Info Card */}
        <View style={styles.rankInfoCard}>
          <View style={styles.rankHeader}>
            <Ionicons name="location" size={24} color={COLORS.primary} />
            <View style={styles.rankHeaderContent}>
              <Text style={styles.rankName}>{rankName}</Text>
              {destination && (
                <Text style={styles.destinationText}>
                  <Ionicons name="flag" size={14} color={COLORS.textLight} /> {destination}
                </Text>
              )}
            </View>
          </View>
          <View style={styles.rankStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{totalInQueue}</Text>
              <Text style={styles.statLabel}>In Queue</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>2</Text>
              <Text style={styles.statLabel}>Loading</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statLabel}>Available</Text>
            </View>
          </View>
        </View>

        {/* User Status Badge */}
        {isInQueue && (
          <View style={styles.statusBadgeCard}>
            <View style={[
              styles.statusBadge,
              userStatus === 'ready_to_board' && styles.statusBadgeReady,
              userStatus === 'at_rank' && styles.statusBadgeAtRank
            ]}>
              <Ionicons 
                name={
                  userStatus === 'ready_to_board' ? 'checkmark-circle' :
                  userStatus === 'at_rank' ? 'location' :
                  'time'
                } 
                size={20} 
                color={COLORS.card} 
              />
              <Text style={styles.statusBadgeText}>
                {userStatus === 'ready_to_board' ? 'Ready to Board!' :
                 userStatus === 'at_rank' ? 'At Rank - Waiting' :
                 'On Your Way - Virtual Queue'}
              </Text>
            </View>
            {!hasArrived && userStatus === 'on_way' && (
              <TouchableOpacity 
                style={styles.arriveButton}
                onPress={handleArriveAtRank}
              >
                <Ionicons name="checkmark" size={16} color={COLORS.success} />
                <Text style={styles.arriveButtonText}>I've Arrived at Rank</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Queue Position Card */}
        {isInQueue && (
          <View style={styles.queueCard}>
            <View style={styles.queueHeader}>
              <Ionicons name="time" size={32} color={COLORS.warning} />
              <View style={styles.queuePositionInfo}>
                <Text style={styles.positionLabel}>Your Position</Text>
                <Text style={styles.positionNumber}>#{queuePosition}</Text>
                {queuePosition === 1 && (
                  <Text style={styles.readyText}>🎉 Your turn next!</Text>
                )}
              </View>
            </View>

            <View style={styles.queueVisualization}>
              <Text style={styles.visualizationTitle}>Taxis Ahead of You</Text>
              <View style={styles.taxiRow}>
                {Array.from({ length: Math.min(taxisAhead + 1, 8) }).map((_, i) => {
                  const isCurrent = i === taxisAhead;
                  return (
                    <View 
                      key={i} 
                      style={[
                        styles.taxiIcon, 
                        isCurrent && styles.taxiIconCurrent
                      ]}
                    >
                      <Ionicons 
                        name={isCurrent ? 'car' : 'car-outline'} 
                        size={20} 
                        color={isCurrent ? COLORS.card : COLORS.textLight} 
                      />
                    </View>
                  );
                })}
                {taxisAhead > 7 && (
                  <Text style={styles.moreText}>+{taxisAhead - 7}</Text>
                )}
              </View>
            </View>

            <View style={styles.estimateCard}>
              <View style={styles.estimateItem}>
                <Ionicons name="hourglass-outline" size={20} color={COLORS.textLight} />
                <View style={styles.estimateInfo}>
                  <Text style={styles.estimateLabel}>Estimated Wait Time</Text>
                  <Text style={styles.estimateValue}>{estimatedWait} minutes</Text>
                </View>
              </View>
              <View style={styles.estimateItem}>
                <Ionicons name="people-outline" size={20} color={COLORS.textLight} />
                <View style={styles.estimateInfo}>
                  <Text style={styles.estimateLabel}>People Ahead</Text>
                  <Text style={styles.estimateValue}>{totalInQueue - queuePosition}</Text>
                </View>
              </View>
            </View>

            {queuePosition === 1 && userStatus === 'ready_to_board' && (
              <TouchableOpacity 
                style={styles.boardButton}
                onPress={() => navigation.navigate('RankBoardingScreen', {
                  rankId,
                  rankName,
                  destination,
                })}
              >
                <Ionicons name="car" size={20} color={COLORS.card} />
                <Text style={styles.boardButtonText}>Board Taxi</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity 
              style={styles.leaveButton}
              onPress={handleLeaveQueue}
            >
              <Ionicons name="exit-outline" size={20} color={COLORS.error} />
              <Text style={styles.leaveButtonText}>Leave Queue</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Notifications */}
        <View style={styles.notificationCard}>
          <Ionicons name="notifications" size={24} color={COLORS.secondary} />
          <View style={styles.notificationContent}>
            <Text style={styles.notificationTitle}>Stay Alert!</Text>
            <Text style={styles.notificationText}>
              You'll be notified when it's your turn to board. Make sure your notifications are enabled.
            </Text>
          </View>
        </View>

        {/* Tips */}
        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>💡 Tips</Text>
          <View style={styles.tipItem}>
            <Text style={styles.tipText}>• Keep your app open for real-time updates</Text>
            <Text style={styles.tipText}>• Be ready when your position reaches #1</Text>
            <Text style={styles.tipText}>• You can leave the queue anytime</Text>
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
  rankInfoCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.medium,
  },
  rankHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  rankHeaderContent: {
    flex: 1,
    marginLeft: SIZES.paddingSmall,
  },
  rankName: {
    fontSize: SIZES.fontSize.large,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  destinationText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
  },
  rankStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: SIZES.fontSize.xlarge,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.border,
  },
  queueCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.medium,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
  },
  queueHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.paddingLarge,
  },
  queuePositionInfo: {
    marginLeft: SIZES.padding,
  },
  positionLabel: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
  },
  positionNumber: {
    fontSize: SIZES.fontSize.xxlarge,
    fontWeight: 'bold',
    color: COLORS.warning,
  },
  readyText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.success,
    fontWeight: '600',
    marginTop: SIZES.paddingSmall,
  },
  statusBadgeCard: {
    margin: SIZES.padding,
    marginTop: 0,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.warning,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    marginBottom: SIZES.paddingSmall,
  },
  statusBadgeReady: {
    backgroundColor: COLORS.success,
  },
  statusBadgeAtRank: {
    backgroundColor: COLORS.secondary,
  },
  statusBadgeText: {
    color: COLORS.card,
    fontSize: SIZES.fontSize.medium,
    fontWeight: 'bold',
    marginLeft: SIZES.paddingSmall,
  },
  arriveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.card,
    padding: SIZES.paddingSmall,
    borderRadius: SIZES.borderRadiusSmall,
    borderWidth: 1,
    borderColor: COLORS.success,
  },
  arriveButtonText: {
    color: COLORS.success,
    fontSize: SIZES.fontSize.small,
    fontWeight: '600',
    marginLeft: SIZES.paddingSmall,
  },
  boardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.success,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadiusSmall,
    marginBottom: SIZES.padding,
  },
  boardButtonText: {
    color: COLORS.card,
    fontSize: SIZES.fontSize.medium,
    fontWeight: 'bold',
    marginLeft: SIZES.paddingSmall,
  },
  queueVisualization: {
    marginBottom: SIZES.paddingLarge,
    paddingBottom: SIZES.paddingLarge,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  visualizationTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.padding,
  },
  taxiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  taxiIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    marginBottom: 8,
  },
  taxiIconCurrent: {
    backgroundColor: COLORS.warning,
  },
  moreText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    marginLeft: 4,
  },
  estimateCard: {
    backgroundColor: COLORS.background,
    borderRadius: SIZES.borderRadiusSmall,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
  },
  estimateItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  estimateInfo: {
    marginLeft: SIZES.padding,
    flex: 1,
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
  leaveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadiusSmall,
    borderWidth: 1,
    borderColor: COLORS.error,
  },
  leaveButtonText: {
    color: COLORS.error,
    fontWeight: '600',
    fontSize: SIZES.fontSize.medium,
    marginLeft: SIZES.paddingSmall,
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.secondary,
  },
  notificationContent: {
    flex: 1,
    marginLeft: SIZES.padding,
  },
  notificationTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  notificationText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    lineHeight: 20,
  },
  tipsCard: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    marginTop: 0,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
  },
  tipsTitle: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.paddingSmall,
  },
  tipItem: {
    marginLeft: SIZES.paddingSmall,
  },
  tipText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    lineHeight: 22,
    marginBottom: 4,
  },
});

export default RankQueueScreen;

