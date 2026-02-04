import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const SupportFAQScreen = ({ navigation }) => {
  const [expandedItems, setExpandedItems] = useState([]);

  const faqs = [
    {
      id: '1',
      question: 'How do I join a taxi rank queue?',
      answer: 'Navigate to the Rank List screen, select a rank, and tap "Join Queue". You\'ll see your position in real-time.',
    },
    {
      id: '2',
      question: 'How do I request a fetch-to-rank ride?',
      answer: 'Go to Home screen, tap "Request Ride", then select "Fetch to Rank". Enter your pickup location and select the destination rank.',
    },
    {
      id: '3',
      question: 'How do I schedule a ride?',
      answer: 'Go to the Scheduled Rides screen and tap "Schedule New Ride". Fill in the details and confirm.',
    },
    {
      id: '4',
      question: 'What payment methods are accepted?',
      answer: 'We accept cash, credit/debit cards, and mobile money. You can manage payment methods in your Profile.',
    },
    {
      id: '5',
      question: 'How do I track my ride?',
      answer: 'Once your ride is confirmed, you\'ll see a tracking screen with real-time driver location and ETA.',
    },
  ];

  const toggleItem = (id) => {
    setExpandedItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>FAQ</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          {faqs.map((faq) => (
            <TouchableOpacity
              key={faq.id}
              style={styles.faqCard}
              onPress={() => toggleItem(faq.id)}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqQuestion}>{faq.question}</Text>
                <Ionicons
                  name={expandedItems.includes(faq.id) ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color={COLORS.textLight}
                />
              </View>
              {expandedItems.includes(faq.id) && (
                <Text style={styles.faqAnswer}>{faq.answer}</Text>
              )}
            </TouchableOpacity>
          ))}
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
  section: {
    padding: SIZES.padding,
  },
  faqCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  faqQuestion: {
    flex: 1,
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginRight: SIZES.padding,
  },
  faqAnswer: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginTop: SIZES.padding,
    lineHeight: 20,
  },
});

export default SupportFAQScreen;

