import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const ProfileEmergencyContactsScreen = ({ navigation }) => {
  const [contacts] = useState([
    {
      id: '1',
      name: 'Sarah Mthembu',
      phone: '+27 11 234 5678',
      relationship: 'Spouse',
      isPrimary: true,
    },
    {
      id: '2',
      name: 'John Dlamini',
      phone: '+27 82 345 6789',
      relationship: 'Friend',
      isPrimary: false,
    },
  ]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Emergency Contacts</Text>
        <TouchableOpacity onPress={() => {}}>
          <Ionicons name="add" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={20} color={COLORS.error} />
          <Text style={styles.infoText}>
            Add emergency contacts who can be notified in case of an emergency during your trips.
          </Text>
        </View>

        <View style={styles.section}>
          {contacts.map((contact) => (
            <View key={contact.id} style={styles.contactCard}>
              <View style={styles.contactHeader}>
                <View style={styles.avatar}>
                  <Ionicons name="person" size={24} color={COLORS.primary} />
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactName}>{contact.name}</Text>
                  <Text style={styles.contactPhone}>{contact.phone}</Text>
                  <Text style={styles.contactRelationship}>{contact.relationship}</Text>
                </View>
                {contact.isPrimary && (
                  <View style={styles.primaryBadge}>
                    <Text style={styles.primaryText}>Primary</Text>
                  </View>
                )}
              </View>
              <View style={styles.contactActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="call-outline" size={20} color={COLORS.secondary} />
                  <Text style={styles.actionText}>Call</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="create-outline" size={20} color={COLORS.text} />
                  <Text style={styles.actionText}>Edit</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add-circle" size={24} color={COLORS.primary} />
          <Text style={styles.addButtonText}>Add Emergency Contact</Text>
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
    borderLeftColor: COLORS.error,
  },
  infoText: {
    flex: 1,
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginLeft: SIZES.paddingSmall,
    lineHeight: 20,
  },
  section: {
    padding: SIZES.padding,
  },
  contactCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.padding,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.padding,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  contactPhone: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  contactRelationship: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textSecondary,
  },
  primaryBadge: {
    backgroundColor: COLORS.success + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  primaryText: {
    fontSize: 10,
    color: COLORS.success,
    fontWeight: 'bold',
  },
  contactActions: {
    flexDirection: 'row',
    paddingTop: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: SIZES.padding,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    padding: SIZES.paddingSmall,
    borderRadius: SIZES.borderRadiusSmall,
  },
  actionText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.text,
    marginLeft: SIZES.paddingSmall,
    fontWeight: '500',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    margin: SIZES.padding,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.medium,
  },
  addButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.medium,
    fontWeight: 'bold',
    marginLeft: SIZES.paddingSmall,
  },
});

export default ProfileEmergencyContactsScreen;

