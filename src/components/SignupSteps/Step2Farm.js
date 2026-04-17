import React from 'react';
import { View, Text } from 'react-native';
import Input from '../Input';
import { Dropdown } from 'react-native-element-dropdown';

export default function Step2Farm({ formData, setFormData, errors }) {

    const states = [
        { label: 'Karnataka', value: 'Karnataka' },
        { label: 'Maharashtra', value: 'Maharashtra' },
        { label: 'Tamil Nadu', value: 'Tamil Nadu' },
        { label: 'Kerala', value: 'Kerala' },
        { label: 'Goa', value: 'Goa' },
        { label: 'Bihar', value: 'Bihar' },
        { label: 'Rajasthan', value: 'Rajasthan' },
        { label: 'Gujarat', value: 'Gujarat' },
        { label: 'Odisha', value: 'Odisha' },
    ];


    return (
        <View>

            <Text style={{
                fontSize: 32,
                fontWeight: 'bold',
                marginBottom: 30,
            }}>
                Farm Info
            </Text>

            <Input
                icon="pricetag-outline"
                placeholder="Business Name"
                value={formData.business_name}
                onChangeText={v =>
                    setFormData({ ...formData, business_name: v })
                }
            />
            {errors.business_name && <Text style={{ color: 'red' }}>{errors.business_name}</Text>}

            <Input
                icon="happy-outline"
                placeholder="Informal Name"
                value={formData.informal_name}
                onChangeText={v =>
                    setFormData({ ...formData, informal_name: v })
                }
            />

            <Input
                icon="home-outline"
                placeholder="Street Address"
                value={formData.address}
                onChangeText={v =>
                    setFormData({ ...formData, address: v })
                }
            />
            {errors.address && <Text style={{ color: 'red' }}>{errors.address}</Text>}


            <Input
                icon="location-outline"
                placeholder="City"
                value={formData.city}
                onChangeText={v =>
                    setFormData({ ...formData, city: v })
                }
            />
            {errors.city && <Text style={{ color: 'red' }}>{errors.city}</Text>}


            <View style={{ flexDirection: 'row', gap: 10, zIndex: 999 }}>
                <View style={{ flex: 1, zIndex: 999 }}>
                    <Dropdown
                        data={states}
                        labelField="label"
                        valueField="value"
                        placeholder="State"
                        value={formData.state}
                        onChange={item => {
                            setFormData({ ...formData, state: item.value });
                        }}
                        style={{
                            backgroundColor: '#d9d9e3',
                            borderRadius: 12,
                            paddingHorizontal: 12,
                            height: 45,
                            color: '#8c8b8b',
                        }}
                        containerStyle={{ zIndex: 9999 }}
                        itemContainerStyle={{ zIndex: 9999 }}
                    />
                    {errors.state && <Text style={{ color: 'red' }}>{errors.state}</Text>}
                </View>

                <View style={{ flex: 1 }}>
                    <Input
                        placeholder="Zip Code"
                        value={formData.zip_code}
                        onChangeText={v =>
                            setFormData({ ...formData, zip_code: v })
                        }
                    />
                    {errors.zip_code && <Text style={{ color: 'red' }}>{errors.zip_code}</Text>}
                </View>
            </View>
        </View>
    );
}