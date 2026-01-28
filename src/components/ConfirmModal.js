import React, { useEffect, useRef } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../theme/colors';
import { STRINGS } from '../constants/strings';

export default function ConfirmModal({ visible, title, message, onCancel, onConfirm, cancelLabel, confirmLabel }) {
  const scale = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    if (visible) {
      Animated.spring(scale, { toValue: 1, friction: 6, useNativeDriver: true }).start();
    } else {
      scale.setValue(0.9);
    }
  }, [visible, scale]);

  return (
    <Modal animationType="fade" transparent visible={visible}>
      <View style={styles.overlay}>
        <Animated.View style={[styles.card, { transform: [{ scale }] }] }>
          <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.gradientFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
          <Text style={[styles.title, styles.titleOnGradient]}>{title}</Text>
          <Text style={[styles.message, styles.messageOnGradient]}>{message}</Text>

          <View style={styles.row}>
            <TouchableOpacity style={[styles.btn, styles.btnCancel]} onPress={onCancel} activeOpacity={0.8}>
              <Text style={[styles.btnText, styles.cancelText]}>❌ {cancelLabel || STRINGS.CONFIRM_CANCEL}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.btnConfirm]} onPress={onConfirm} activeOpacity={0.9}>
              <Text style={[styles.btnText, styles.confirmText]}>✅ {confirmLabel || STRINGS.CONFIRM_OK_LOGOUT}</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(12,14,20,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  card: {
    width: '96%',
    maxWidth: 540,
    backgroundColor: COLORS.card,
    borderRadius: 18,
    paddingVertical: 28,
    paddingHorizontal: 22,
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 28,
    elevation: 14
  },
  title: { fontSize: 20, fontWeight: '800', color: COLORS.text, marginBottom: 10 },
  message: { color: COLORS.muted, marginBottom: 22, textAlign: 'center', lineHeight: 22, fontSize: 15 },
  gradientFill: { ...StyleSheet.absoluteFillObject, borderRadius: 18 },
  titleOnGradient: { color: '#fff' },
  messageOnGradient: { color: 'rgba(255,255,255,0.9)' },
  row: { flexDirection: 'row', width: '100%', justifyContent: 'space-between' },
  btn: { flex: 1, paddingVertical: 16, borderRadius: 14, alignItems: 'center', marginHorizontal: 8 },
  btnCancel: { backgroundColor: COLORS.inputBg, borderWidth: 1, borderColor: COLORS.border },
  btnConfirm: { backgroundColor: COLORS.primary },
  btnText: { fontWeight: '900', fontSize: 16 },
  cancelText: { color: COLORS.text },
  confirmText: { color: '#fff' }
});
