import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export default function Button({ title, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: '#D97B66',
        padding: 15,
        borderRadius: 25,
        alignItems: 'center',
        marginTop: 10,
        paddingHorizontal: 60
      }}
    >
      <Text style={{
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16
      }}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}