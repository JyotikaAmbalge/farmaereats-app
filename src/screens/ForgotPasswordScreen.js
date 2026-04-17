import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import Input from '../components/Input';
import Button from '../components/Button';
import { api } from '../services/api';

export default function ForgotPasswordScreen({ navigation }) {
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);

  const formatPhone = (phone) => {
    if (!phone) return phone;
    return phone.startsWith('+') ? phone : `+91${phone}`;
  };


  const sendOtp = async () => {
    if (!mobile) {
      Alert.alert('Error', 'Please enter mobile number');
      return;
    }

    try {
      setLoading(true);

      const res = await api.post('/user/forgot-password', {
        mobile: formatPhone(mobile),
      });

      console.log(res.data);

      if (res.data.success === "true") {
        Alert.alert('Success', res.data.message);

        navigation.navigate('VerifyOtp', { mobile });
      } else {
        Alert.alert('Error', res.data.message);
      }
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        Forgot Password
      </Text>

      <Input
        icon="call-outline"
        placeholder="Enter Mobile Number"
        value={mobile}
        onChangeText={setMobile}
      />

      <Button
        title={loading ? 'Sending...' : 'Send OTP'}
        onPress={sendOtp}
        disabled={loading}
      />
    </View>
  );
}