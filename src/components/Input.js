import React from 'react';
import { View, TextInput, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function Input({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  icon,
  showForgot = false,
  onForgotPress
}) {
  return (
    <View style={{ marginBottom: 20 }}>

      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#d9d9e3',
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 45,
      }}>

        <Icon name={icon} size={20} color="#000000" style={{ marginRight: 10 }} />

        <TextInput
          style={{ flex: 1, color: '#000' }}
          placeholder={placeholder}
          placeholderTextColor="#8c8b8b"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
        />

        {showForgot && (
          <TouchableOpacity onPress={onForgotPress}>
            <Text style={{
              color: '#D97B66',
              fontSize: 12,
              fontWeight: '500'
            }}>
              Forgot?
            </Text>
          </TouchableOpacity>
        )}

      </View>
    </View>
  );
}