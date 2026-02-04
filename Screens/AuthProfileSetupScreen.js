import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const AuthProfileSetupScreen = ({ route, navigation }) => {
  const { phone } = route.params || { phone: '' };
  
  const [formData, setFormData] = useState({
    fullName: '',
    idNumber: '',
    region: '',
    homeAddress: '',
    workAddress: '',
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isNavigating, setIsNavigating] = useState(false);
  const totalSteps = 3;

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (isNavigating) return; // Prevent multiple navigations
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    } else {
      navigation.goBack();
    }
  };

  const handleComplete = () => {
    // Skip validation - proceed directly to permissions
    if (isNavigating) return; // Prevent multiple navigations
    setIsNavigating(true);
    navigation.navigate('PermissionsScreen');
  };

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Personal Information</Text>
      <Text style={styles.stepSubtitle}>Let's start with your basic details</Text>
      
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Full Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          value={formData.fullName}
          onChangeText={(value) => updateField('fullName', value)}
          placeholderTextColor={COLORS.textLight}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>ID Number *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your ID number"
          value={formData.idNumber}
          onChangeText={(value) => updateField('idNumber', value)}
          keyboardType="number-pad"
          maxLength={13}
          placeholderTextColor={COLORS.textLight}
        />
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Location Details</Text>
      <Text style={styles.stepSubtitle}>Help us find the best routes for you</Text>
      
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Region *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Gauteng, Western Cape"
          value={formData.region}
          onChangeText={(value) => updateField('region', value)}
          placeholderTextColor={COLORS.textLight}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Home Address *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Enter your home address"
          value={formData.homeAddress}
          onChangeText={(value) => updateField('homeAddress', value)}
          multiline
          numberOfLines={3}
          placeholderTextColor={COLORS.textLight}
        />
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Work Address (Optional)</Text>
      <Text style={styles.stepSubtitle}>Add your work location for faster booking</Text>
      
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Work Address</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Enter your work address (optional)"
          value={formData.workAddress}
          onChangeText={(value) => updateField('workAddress', value)}
          multiline
          numberOfLines={3}
          placeholderTextColor={COLORS.textLight}
        />
      </View>

      <View style={styles.infoCard}>
        <Ionicons name="information-circle" size={20} color={COLORS.secondary} />
        <Text style={styles.infoText}>
          You can update this information later in your profile settings
        </Text>
      </View>
    </View>
  );

  const isStepValid = () => {
    // Skip validation - allow proceeding without filling all fields
    return true;
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${(currentStep / totalSteps) * 100}%` }]} />
            </View>
            <Text style={styles.progressText}>Step {currentStep} of {totalSteps}</Text>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
          <View style={styles.content}>
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.button}
            onPress={handleNext}
          >
            <Text style={styles.buttonText}>
              {currentStep === totalSteps ? 'Complete Setup' : 'Continue'}
            </Text>
            <Ionicons 
              name={currentStep === totalSteps ? 'checkmark-circle' : 'arrow-forward'} 
              size={20} 
              color={COLORS.card} 
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    padding: SIZES.padding,
    backgroundColor: COLORS.card,
    ...SHADOWS.small,
  },
  backButton: {
    padding: 4,
    marginBottom: SIZES.padding,
  },
  progressContainer: {
    marginTop: SIZES.paddingSmall,
  },
  progressBar: {
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: SIZES.paddingSmall,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
  },
  progressText: {
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: SIZES.paddingLarge,
  },
  stepContainer: {
    marginBottom: SIZES.paddingLarge,
  },
  stepTitle: {
    fontSize: SIZES.fontSize.xxlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.paddingSmall,
  },
  stepSubtitle: {
    fontSize: SIZES.fontSize.medium,
    color: COLORS.textLight,
    marginBottom: SIZES.paddingLarge,
  },
  inputGroup: {
    marginBottom: SIZES.paddingLarge,
  },
  label: {
    fontSize: SIZES.fontSize.medium,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.paddingSmall,
  },
  input: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    fontSize: SIZES.fontSize.medium,
    color: COLORS.text,
    ...SHADOWS.small,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.padding,
    ...SHADOWS.small,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.secondary,
  },
  infoText: {
    flex: 1,
    fontSize: SIZES.fontSize.small,
    color: COLORS.textLight,
    marginLeft: SIZES.paddingSmall,
    lineHeight: 20,
  },
  footer: {
    padding: SIZES.padding,
    backgroundColor: COLORS.card,
    ...SHADOWS.medium,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.medium,
  },
  buttonDisabled: {
    backgroundColor: COLORS.textLight,
    opacity: 0.5,
  },
  buttonText: {
    color: COLORS.text,
    fontSize: SIZES.fontSize.large,
    fontWeight: 'bold',
    marginRight: SIZES.paddingSmall,
  },
});

export default AuthProfileSetupScreen;
