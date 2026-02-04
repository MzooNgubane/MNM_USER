import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const RankListScreen = ({ navigation, route }) => {
  const { selectMode, onSelect } = route.params || {};
  const [searchQuery, setSearchQuery] = useState('');

  const [ranks] = useState([
    {
      id: '1',
      name: 'Bree Street Taxi Rank',
      distance: '0.5 km',
      queue: 12,
      loading: 2,
      available: 8,
      status: 'active',
      destination: 'Soweto: Freedom Park',
      rating: 4.5,
    },
    {
      id: '2',
      name: 'Westside Taxi Rank',
      distance: '1.2 km',
      queue: 8,
      loading: 1,
      available: 12,
      status: 'active',
      destination: 'Alexandra',
      rating: 4.2,
    },
    {
      id: '3',
      name: 'Eastside Taxi Rank',
      distance: '2.0 km',
      queue: 15,
      loading: 3,
      available: 5,
      status: 'busy',
      destination: 'Tembisa',
      rating: 4.0,
    },
    {
      id: '4',
      name: 'Central Taxi Rank',
      distance: '0.8 km',
      queue: 5,
      loading: 1,
      available: 15,
      status: 'active',
      destination: 'Sandton',
      rating: 4.7,
    },
  ]);

  const filteredRanks = ranks.filter(rank =>
    rank.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return COLORS.success;
      case 'busy': return COLORS.warning;
      default: return COLORS.textLight;
    }
  };

  const handleRankPress = (rank) => {
    if (selectMode && onSelect) {
      onSelect(rank);
    } else {
      navigation.navigate('RankDetailsScreen', { rankId: rank.id, rankName: rank.name });
    }
  };

  const renderRankItem = ({ item }) => (
    <TouchableOpacity
      style={styles.rankCard}
      onPress={() => handleRankPress(item)}
    >
      <View style={styles.rankHeader}>
        <View style={styles.rankTitleContainer}>
          <Ionicons name="location" size={24} color={COLORS.primary} />
          <View style={styles.rankTitle}>
            <Text style={styles.rankName}>{item.name}</Text>
            <View style={styles.rankMeta}>
              <Ionicons name="star" size={14} color={COLORS.warning} />
              <Text style={styles.rankRating}>{item.rating}</Text>
              <Text style={styles.rankDistance}>• {item.distance} away</Text>
            </View>
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.status) }]} />
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {item.status.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.rankInfo}>
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="people" size={16} color={COLORS.textLight} />
            <Text style={styles.infoText}>{item.queue} in queue</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="car" size={16} color={COLORS.textLight} />
            <Text style={styles.infoText}>{item.loading} loading</Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
            <Text style={styles.infoText}>{item.available} available</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="flag" size={16} color={COLORS.secondary} />
            <Text style={styles.infoText}>{item.destination}</Text>
          </View>
        </View>
      </View>

      <View style={styles.rankActions}>
        <TouchableOpacity 
          style={styles.viewButton}
          onPress={() => handleRankPress(item)}
        >
          <Text style={styles.viewButtonText}>View Details</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.joinButton}
          onPress={() => navigation.navigate('RankQueueScreen', { 
            rankId: item.id, 
            rankName: item.name 
          })}
        >
          <Text style={styles.joinButtonText}>Join Queue</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Taxi Ranks</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.textLight} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search ranks..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={COLORS.textLight}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color={COLORS.textLight} />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filteredRanks}
        renderItem={renderRankItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="location-outline" size={64} color={COLORS.textLight} />
            <Text style={styles.emptyText}>No ranks found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your search</Text>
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    paddingHorizontal: SIZES.padding,
    ...SHADOWS.small,
  },
  searchIcon: {
    marginRight: SIZES.paddingSmall,
  },
  searchInput: {
    flex: 1,
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    paddingVertical: SIZES.padding,
  },
  listContent: {
    padding: SIZES.padding,
    paddingTop: 0,
  },
  rankCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.medium,
  },
  rankHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SIZES.padding,
  },
  rankTitleContainer: {
    flexDirection: 'row',
    flex: 1,
  },
  rankTitle: {
    marginLeft: SIZES.paddingSmall,
    flex: 1,
  },
  rankName: {
    fontSize: SIZES.fontSize.large,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  rankMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankRating: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.text,
    marginLeft: 4,
    fontWeight: '600',
  },
  rankDistance: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginLeft: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  rankInfo: {
    marginBottom: SIZES.padding,
    paddingBottom: SIZES.padding,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: SIZES.paddingSmall,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  infoText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.text,
    marginLeft: SIZES.paddingSmall,
  },
  rankActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  viewButton: {
    flex: 1,
    padding: SIZES.padding,
    backgroundColor: COLORS.background,
    borderRadius: SIZES.borderRadiusSmall,
    alignItems: 'center',
    marginRight: SIZES.paddingSmall,
  },
  viewButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
  },
  joinButton: {
    flex: 1,
    padding: SIZES.padding,
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.borderRadiusSmall,
    alignItems: 'center',
    marginLeft: SIZES.paddingSmall,
  },
  joinButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.medium,
    fontWeight: 'bold',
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

export default RankListScreen;
