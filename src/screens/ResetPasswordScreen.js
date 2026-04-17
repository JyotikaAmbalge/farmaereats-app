import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import Input from '../components/Input';
import Button from '../components/Button';
import { api } from '../services/api';

export default function ResetPasswordScreen({ navigation, route }) {
  const { token } = route.params;

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const resetPassword = async () => {
    if (!password || !confirmPassword) {
      Alert.alert('Error', 'Fill all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    try {
      setLoading(true);

      const res = await api.post('/user/reset-password', {
        token: token,
        password: password,
        cpassword: confirmPassword,
      });

      console.log(res.data);

      if (res.data.success === "true") {
        Alert.alert('Success', res.data.message);

        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      } else {
        Alert.alert('Error', res.data.message);
      }
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Reset password failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        Reset Password
      </Text>

      <Input
        icon="lock-closed-outline"
        placeholder="New Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Input
        icon="lock-closed-outline"
        placeholder="Confirm Password"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <Button
        title={loading ? 'Resetting...' : 'Reset Password'}
        onPress={resetPassword}
        disabled={loading}
      />
    </View>
  );
}