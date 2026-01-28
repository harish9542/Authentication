import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Image } from 'react-native';
import { STRINGS } from '../constants/strings';
import { COLORS } from '../theme/colors';

export default function PasswordInput({ value, onChangeText, placeholder = STRINGS.PLACEHOLDER_PASSWORD }) {
  const [secure, setSecure] = useState(true);

  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secure}
        placeholder={placeholder}
        placeholderTextColor={COLORS.gray}
        style={styles.input}
      />
      <TouchableOpacity
        onPress={() => setSecure(!secure)}
        style={styles.toggleBtn}
        accessibilityLabel={secure ? 'Show password' : 'Hide password'}
        accessibilityRole="button"
        activeOpacity={0.8}
      >
        <Image
          source={secure ? require('../Images/eye.png') : require('../Images/hidden.png')}
          style={styles.icon}
          accessibilityIgnoresInvertColors
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.02,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    color: COLORS.text,
    fontSize: 16
  },
  toggleBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  icon: {
  width: 20,
  height: 20,
  tintColor: COLORS.primary,
  resizeMode: 'contain'
  }
});
