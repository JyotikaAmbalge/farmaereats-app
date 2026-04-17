import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import Input from '../components/Input';
import Button from '../components/Button';
import { api } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateLogin = () => {
    let newErrors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Minimum 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const loginUser = async () => {
    if (!validateLogin()) return;

    setLoading(true);

    try {
      const res = await api.post('/user/login', {
        email,
        password,
        role: 'farmer',
        device_token: 'test',
        type: 'email',
      });

      console.log("LOGIN RESPONSE:", res.data);

      if (res?.data?.token) {
        await AsyncStorage.setItem('token', res.data.token);

        navigation.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        });
      } else {
        alert(res.data.message || "Login failed");
      }

    } catch (err) {
      console.log(err);
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{
      flex: 1,
      backgroundColor: '#fff',
      padding: 20,
      justifyContent: 'center'
    }}>

      <Text style={{
        position: 'absolute',
        top: 50,
        left: 20,
        fontSize: 16,
        fontWeight: '400'
      }}>
        FarmerEats
      </Text>

      <Text style={{
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20
      }}>
        Welcome Back!
      </Text>

      <View style={{ flexDirection: 'row', marginBottom: 60 }}>
        <Text style={{ color: '#a6a4a4', fontWeight: '500' }}>
          New here?
        </Text>

        <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
          <Text style={{
            color: '#D97B66',
            fontWeight: '500',
            marginLeft: 5
          }}>
            Create account
          </Text>
        </TouchableOpacity>
      </View>

      <Input
        icon="at-outline"
        placeholder="Email Address"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setErrors(prev => ({ ...prev, email: null }));
        }}
      />
      {errors.email && (
        <Text style={{ color: 'red', marginBottom: 10 }}>
          {errors.email}
        </Text>
      )}

      <Input
        icon="lock-closed-outline"
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          setErrors(prev => ({ ...prev, password: null }));
        }}
        showForgot={true}
        onForgotPress={() => navigation.navigate('ForgotPassword')}
      />
      {errors.password && (
        <Text style={{ color: 'red', marginBottom: 10 }}>
          {errors.password}
        </Text>
      )}

      <Button
        title={loading ? "Logging in..." : "Login"}
        onPress={loginUser}
        disabled={loading}
      />

      <Text style={{
        marginVertical: 45,
        textAlign: 'center',
        color: '#a6a4a4',
        fontWeight: '500',
        fontSize: 12
      }}>
        or login with
      </Text>

      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 10,
      }}>

        <View style={{
          borderWidth: 1,
          borderColor: '#ddd',
          borderRadius: 25,
          padding: 12,
          paddingHorizontal: 30
        }}>
          <Image
            source={require('../assets/google.jpg')}
            style={{ width: 22, height: 22 }}
          />
        </View>

        <View style={{
          borderWidth: 1,
          borderColor: '#ddd',
          borderRadius: 25,
          padding: 12,
          paddingHorizontal: 30
        }}>
          <Icon name="logo-apple" size={26} color="#000" />
        </View>

        <View style={{
          borderWidth: 1,
          borderColor: '#ddd',
          borderRadius: 25,
          padding: 12,
          paddingHorizontal: 30
        }}>
          <Icon name="logo-facebook" size={26} color="#1877F2" />
        </View>

      </View>
    </View>
  );
}