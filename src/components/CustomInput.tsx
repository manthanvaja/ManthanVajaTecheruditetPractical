import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SPACING } from '../styles/global';

interface CustomInputProps {
  placeholder: string;
  secureTextEntry?: boolean;
  showEye?: boolean;
  value: string;
  onChangeText: (text: string) => void;
}

const CustomInput: React.FC<CustomInputProps> = ({
  placeholder,
  secureTextEntry = false,
  showEye = false,
  value,
  onChangeText,
}) => {
  const [hidePassword, setHidePassword] = React.useState(secureTextEntry);

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        secureTextEntry={hidePassword}
        value={value}
        onChangeText={onChangeText}
      />
      {showEye && (
        <Icon
          name={hidePassword ? 'visibility-off' : 'visibility'}
          size={20}
          color={COLORS.gray}
          style={styles.eyeIcon}
          onPress={() => setHidePassword(!hidePassword)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    position: 'relative',
  },
  input: {
    color: COLORS.black,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 8,
    padding: SPACING.medium,
    marginBottom: SPACING.medium,
    fontSize: 16,
  },
  eyeIcon: {
    position: 'absolute',
    right: SPACING.medium,
    top: SPACING.medium,
  },
});

export default CustomInput;
