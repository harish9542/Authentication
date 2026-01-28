import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { COLORS } from '../theme/colors';

export default function AppButton({ title, onPress, variant = 'primary', style }) {
  const bg = variant === 'primary' ? COLORS.primary : COLORS.card;
  const textColor = variant === 'primary' ? '#fff' : COLORS.primary;

  return (
    <TouchableOpacity activeOpacity={0.88} onPress={onPress} style={[styles.wrapper, style]}>
      <View style={[styles.button, { backgroundColor: bg }]}> 
        <Text style={[styles.text, { color: textColor }]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 12,
    width: '100%'
  },
  button: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6
  },
  text: {
    fontSize: 16,
    fontWeight: '700'
  }
});
