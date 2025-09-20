import { StyleSheet } from 'react-native';

export const COLORS = {
  primary: '#00BFA5',
  backgroundGray: '#E0E0E0',
  white: '#FFFFFF',
  black: '#000000',
  gray: '#808080',
  lightGray: '#F5F5F5',
};

export const FONTS = {
  title: { fontSize: 48, fontWeight: 'bold' },
  label: { fontSize: 16, fontWeight: '600' },
  body: { fontSize: 14, color: COLORS.gray },
};

export const SPACING = {
  small: 8,
  medium: 16,
  large: 24,
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: SPACING.medium,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 8,
    padding: SPACING.medium,
    marginBottom: SPACING.medium,
    fontSize: 16,
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    padding: SPACING.medium,
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
