import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

export default function AppInput(props) {
  return (
    <TextInput
      placeholderTextColor={COLORS.gray}
      {...props}
      style={[styles.input, props.style]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
    color: COLORS.text,
    fontSize: 16,
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.03,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2
  }
});
