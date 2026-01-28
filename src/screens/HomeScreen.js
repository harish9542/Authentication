import React, { useContext, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated, Easing } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ConfirmModal from '../components/ConfirmModal';
import { AuthContext } from '../context/AuthContext';
import AppButton from '../components/AppButton';
import { COLORS } from '../theme/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { STRINGS } from '../constants/strings';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { user, logout } = useContext(AuthContext);

  const bgAnim = useRef(new Animated.Value(0)).current;
  const cardAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bgAnim, { toValue: 1, duration: 5000, useNativeDriver: true }),
        Animated.timing(bgAnim, { toValue: 0, duration: 5000, useNativeDriver: true })
      ])
    ).start();

    Animated.timing(cardAnim, { toValue: 1, duration: 600, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [bgAnim, cardAnim]);

  const bgScale = bgAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.06] });
  const bgOpacity = bgAnim.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0.6] });
  const SCREEN_GRADIENT = [COLORS.danger, COLORS.primaryDark];

  const [modalVisible, setModalVisible] = React.useState(false);

  const confirmLogout = () => setModalVisible(true);

  const handleCancel = () => setModalVisible(false);
  const handleConfirm = () => {
    setModalVisible(false);
    logout();
  };

  return (
    <SafeAreaView style={styles.screen}>
  <LinearGradient colors={SCREEN_GRADIENT} style={styles.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
      <View style={styles.backgroundWrap} pointerEvents="none">
        <Animated.View style={[styles.bgCircle, { transform: [{ scale: bgScale }], opacity: bgOpacity, backgroundColor: COLORS.primary }]} />
        <Animated.View style={[styles.bgCircle2, { transform: [{ scale: bgScale }], opacity: bgOpacity, backgroundColor: COLORS.secondary }]} />
      </View>

      <Animated.View style={[styles.card, { opacity: cardAnim, transform: [{ translateY: cardAnim.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }] }] }>
  <Text style={styles.title}>{STRINGS.HELLO_PREFIX}{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>

  <AppButton title={STRINGS.BTN_LOGOUT} onPress={confirmLogout} />
      </Animated.View>

      <ConfirmModal
        visible={modalVisible}
        title={STRINGS.CONFIRM_LOGOUT_TITLE}
        message={STRINGS.CONFIRM_LOGOUT_MESSAGE}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
        gradientColors={SCREEN_GRADIENT}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  card: {
    width: Math.min(720, width - 40),
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 28,
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
    alignItems: 'center',
    alignSelf: 'center'
  },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.text },
  email: { marginVertical: 10, color: COLORS.muted }
});

const bgSize = Math.max(width * 0.8, 300);
const bgSize2 = Math.max(width * 0.6, 220);

const bgStyles = StyleSheet.create({
  bgCircle: {
    position: 'absolute',
    width: bgSize,
    height: bgSize,
    borderRadius: bgSize / 2,
    top: -bgSize * 0.25,
    left: -bgSize * 0.25,
    opacity: 0.5
  },
  bgCircle2: {
    position: 'absolute',
    width: bgSize2,
    height: bgSize2,
    borderRadius: bgSize2 / 2,
    bottom: -bgSize2 * 0.3,
    right: -bgSize2 * 0.3,
    opacity: 0.45
  }
});

Object.assign(styles, {
  backgroundWrap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  bgCircle: bgStyles.bgCircle,
  bgCircle2: bgStyles.bgCircle2
  ,
  gradient: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }
});
