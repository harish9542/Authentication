import React, { createContext, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { showSuccess, showError } from '../utils/toast';
import { STRINGS } from '../constants/strings';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [credentials, setCredentials] = useState(null);

  const signup = async (name, email, password) => {
    if (!name || !email || !password) {
      showError(STRINGS.MSG_ALL_FIELDS_REQUIRED);
      return false;
    }

    const data = { name, email, password };
    setCredentials(data);
    await AsyncStorage.setItem('credentials', JSON.stringify(data));
  showSuccess(STRINGS.MSG_SIGNUP_SUCCESS);
    return true;
  };

  const login = async (email, password) => {
    const stored =
      credentials ||
      JSON.parse(await AsyncStorage.getItem('credentials'));

    if (!stored) {
      showError(STRINGS.MSG_NO_ACCOUNT);
      return;
    }

    if (stored.email === email && stored.password === password) {
      setUser({ name: stored.name, email });
  showSuccess(STRINGS.MSG_LOGIN_SUCCESS);
    } else {
  showError(STRINGS.MSG_INVALID_CREDENTIALS);
    }
  };

  const logout = () => {
    setUser(null);
  showSuccess(STRINGS.MSG_LOGGED_OUT);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
