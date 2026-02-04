// Theme colors matching driver app
export const COLORS = {
  primary: '#FFC800',      // Yellow/Gold for actions
  secondary: '#007AFF',    // Blue for links/dispatch
  success: '#5CB85C',      // Green for success states
  warning: '#FF8C00',      // Orange for warnings
  error: '#FF3B30',        // Red for errors
  background: '#F5F5F5',   // Light gray background
  card: '#FFFFFF',         // White cards
  text: '#333333',         // Dark gray text
  textLight: '#666666',    // Medium gray text
  textSecondary: '#999999', // Light gray text
  border: '#E0E0E0',       // Light border
  shadow: '#000000',       // Shadow color
};

export const SIZES = {
  padding: 16,
  paddingSmall: 8,
  paddingLarge: 24,
  borderRadius: 12,
  borderRadiusSmall: 8,
  borderRadiusLarge: 16,
  fontSize: {
    small: 12,
    medium: 16,
    large: 20,
    xlarge: 24,
    xxlarge: 32,
  },
};

export const SHADOWS = {
  small: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  large: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
};

