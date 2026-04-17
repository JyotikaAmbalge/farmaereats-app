import React from 'react';
import { View, Text, Image } from 'react-native';
import Input from '../Input';
import Icon from 'react-native-vector-icons/Ionicons';

export default function Step1Basic({ formData, setFormData, errors }) {
    return (
        <View>

            <Text style={{
                fontSize: 36,
                fontWeight: 'bold',
                marginBottom: 15,
            }}>
                Welcome!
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
                        source={require('../../assets/google.jpg')} // download official logo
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

            <Text style={{
                marginVertical: 30,
                textAlign: 'center',
                color: '#a6a4a4',
                fontWeight: '500',
                fontSize: 12
            }}>
                or signup with
            </Text>

            <Input
                icon="person-outline"
                placeholder="Full Name"
                value={formData.full_name}
                onChangeText={v =>
                    setFormData({ ...formData, full_name: v })
                }
            />
            {errors.full_name && <Text style={{ color: 'red' }}>{errors.full_name}</Text>}

            <Input
                icon="at-outline"
                placeholder="Email Address"
                value={formData.email}
                onChangeText={v =>
                    setFormData({ ...formData, email: v })
                }
            />
            {errors.email && <Text style={{ color: 'red' }}>{errors.email}</Text>}

            <Input
                icon="call-outline"
                placeholder="Phone Number"
                keyboardType="numeric"
                maxLength={10}
                value={formData.phone}
                onChangeText={v =>
                    setFormData({ ...formData, phone: v.replace(/[^0-9]/g, '') })
                }
            />
            {errors.phone && <Text style={{ color: 'red' }}>{errors.phone}</Text>}

            <Input
                icon="lock-closed-outline"
                placeholder="Password"
                secureTextEntry
                value={formData.password}
                onChangeText={v =>
                    setFormData({ ...formData, password: v })
                }
            />
            {errors.password && <Text style={{ color: 'red' }}>{errors.password}</Text>}

            <Input
                icon="lock-closed-outline"
                placeholder="Re-enter Password"
                secureTextEntry
                value={formData.confirm_password}
                onChangeText={v =>
                    setFormData({ ...formData, confirm_password: v })
                }
            />
            {errors.confirm_password && <Text style={{ color: 'red' }}>{errors.confirm_password}</Text>}

        </View>
    );
}