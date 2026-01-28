import React, { useState, useContext, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Animated, Easing } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AuthContext } from '../context/AuthContext';
import AppInput from '../components/AppInput';
import PasswordInput from '../components/PasswordInput';
import AppButton from '../components/AppButton';
import { COLORS } from '../theme/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { STRINGS } from '../constants/strings';

const { width } = Dimensions.get('window');

export default function SignupScreen({ navigation }) {
  const { signup } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const cardAnim = useRef(new Animated.Value(0)).current;

  const bgAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bgAnim, { toValue: 1, duration: 4000, useNativeDriver: true }),
        Animated.timing(bgAnim, { toValue: 0, duration: 4000, useNativeDriver: true })
      ])
    ).start();

    Animated.timing(cardAnim, { toValue: 1, duration: 600, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [bgAnim, cardAnim]);

  const handleSignup = async () => {
    const ok = await signup(name, email, password);
    // after successful signup we return to Login and clear fields there
    if (ok) {
      navigation.navigate('Login', { from: 'signup' });
    }
  };

  const bgScale = bgAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.06] });
  const bgOpacity = bgAnim.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0.6] });
  const SCREEN_GRADIENT = [COLORS.danger, COLORS.primaryDark];

  return (
    <SafeAreaView style={styles.screen}>
  <LinearGradient colors={SCREEN_GRADIENT} style={styles.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
      <View style={styles.backgroundWrap} pointerEvents="none">
        <Animated.View style={[styles.bgCircle, { transform: [{ scale: bgScale }], opacity: bgOpacity, backgroundColor: COLORS.primary }]} />
        <Animated.View style={[styles.bgCircle2, { transform: [{ scale: bgScale }], opacity: bgOpacity, backgroundColor: COLORS.secondary }]} />
      </View>

      <Animated.View style={[styles.card, { opacity: cardAnim, transform: [{ translateY: cardAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }] }>
  <Text style={styles.title}>{STRINGS.TITLE_CREATE_ACCOUNT}</Text>
  <Text style={styles.subtitle}>{STRINGS.SUB_CREATE}</Text>

  <AppInput placeholder={STRINGS.PLACEHOLDER_NAME} onChangeText={setName} />
  <AppInput placeholder={STRINGS.PLACEHOLDER_EMAIL} onChangeText={setEmail} keyboardType="email-address" />
        <PasswordInput value={password} onChangeText={setPassword} />

  <AppButton title={STRINGS.BTN_SIGNUP} onPress={handleSignup} />

        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.footerLink}>
          <Text style={styles.link}>{STRINGS.LINK_ALREADY_ACCOUNT}</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center'
  },
  card: {
    width: Math.min(520, width - 40),
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 28,
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10
  },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.text, marginBottom: 6 },
  subtitle: { color: COLORS.muted, marginBottom: 18 },
  footerLink: { marginTop: 6, alignItems: 'center' },
  link: { color: COLORS.primary, fontWeight: '700' }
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
