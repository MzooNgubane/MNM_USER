import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const SupportReportProblemScreen = ({ navigation }) => {
  const [problemType, setProblemType] = useState('');
  const [description, setDescription] = useState('');

  const problemTypes = [
    'Payment Issue',
    'Driver Problem',
    'App Bug',
    'Safety Concern',
    'Other',
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Report Problem</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.label}>Problem Type</Text>
          {problemTypes.map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeButton,
                problemType === type && styles.typeButtonSelected
              ]}
              onPress={() => setProblemType(type)}
            >
              <Text style={[
                styles.typeText,
                problemType === type && styles.typeTextSelected
              ]}>
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Describe the problem in detail..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={6}
            placeholderTextColor={COLORS.textLight}
          />
        </View>

        <TouchableOpacity style={styles.submitButton}>
          <Text style={styles.submitButtonText}>Submit Report</Text>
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
  section: {
    padding: SIZES.padding,
  },
  label: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.padding,
  },
  typeButton: {
    backgroundColor: COLORS.card,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    marginBottom: SIZES.padding,
    ...SHADOWS.small,
  },
  typeButtonSelected: {
    backgroundColor: COLORS.primary,
  },
  typeText: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
  },
  typeTextSelected: {
    color: COLORS.text,
    fontWeight: '600',
  },
  textArea: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    minHeight: 120,
    textAlignVertical: 'top',
    ...SHADOWS.small,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    margin: SIZES.padding,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  submitButtonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
  },
});

export default SupportReportProblemScreen;

