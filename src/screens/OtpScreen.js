import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import Input from '../components/Input';
import Button from '../components/Button';
import { api } from '../services/api';

export default function OtpScreen({ navigation, route }) {
  const { mobile } = route.params;

  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const verifyOtp = async () => {
    if (!otp) {
      Alert.alert('Error', 'Enter OTP');
      return;
    }

    try {
      setLoading(true);

      const res = await api.post('/user/verify-otp', {
        otp: otp,
      });

      console.log(res.data);

      if (res.data.success === "true") {
        Alert.alert('Success', res.data.message);

        navigation.navigate('ResetPassword', {
          token: res.data.token,
        });
      } else {
        Alert.alert('Error', res.data.message);
      }
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>
        OTP Verification
      </Text>

      <Text style={{ marginBottom: 20, color: '#666' }}>
        Enter OTP sent to {mobile}
      </Text>

      <Input
        icon="key-outline"
        placeholder="Enter OTP"
        value={otp}
        onChangeText={setOtp}
        keyboardType="numeric"
      />

      <Button
        title={loading ? 'Verifying...' : 'Verify OTP'}
        onPress={verifyOtp}
        disabled={loading}
      />
    </View>
  );
}