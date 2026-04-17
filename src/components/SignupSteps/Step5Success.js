import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../Button';
import Icon from 'react-native-vector-icons/Ionicons';

export default function Step5Success({ navigation }) {
  return (
    <View style={styles.container}>

      <View style={styles.centerContent}>
        <Icon name="checkmark-outline" size={90} color="green" />

        <Text style={styles.title}>You're all done!</Text>

        <Text style={styles.subtitle}>
          Hang tight! We are currently reviewing your account and will follow
          up with you in 2-3 business days. In the meantime, you can set up
          your inventory.
        </Text>
      </View>

      <View style={styles.bottomContainer}>
        <Button
          title="Got it!"
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },

  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    marginTop: 15,
    marginBottom: 10,
    textAlign: 'center',
  },

  subtitle: {
    color: '#a6a4a4',
    fontWeight: '500',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 10,
  },

  bottomContainer: {
    bottomContainer: {
      position: 'absolute',
      bottom: 0,
      left: 20,
      right: 20,
    },
  },
});