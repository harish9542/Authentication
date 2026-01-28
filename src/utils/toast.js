import Toast from 'react-native-toast-message';
import { STRINGS } from '../constants/strings';

export const showSuccess = message =>
  Toast.show({ type: STRINGS.TOAST_SUCCESS, text1: message });

export const showError = message =>
  Toast.show({ type: STRINGS.TOAST_ERROR, text1: message });
