import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';

export default function HomeScreen({ navigation }) {

  const logout = async () => {
    await AsyncStorage.removeItem('token');

    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <View style={styles.container}>

      <View style={styles.topBar}>
        <View />

        <TouchableOpacity onPress={logout}>
          <Icon name="log-out-outline" size={30} color="#D97B66" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Welcome</Text>

        <Text style={styles.subtitle}>
          You are successfully logged in.
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 20,
  },

  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 50,
    height: 50,
  },

  content: {
    flex: 1,
    justifyContent: 'flex-start',
    marginTop: 80,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: '#a6a4a4',
  },
});