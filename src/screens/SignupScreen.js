import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView, KeyboardAvoidingView } from 'react-native';
import Button from '../components/Button';
import * as DocumentPicker from '@react-native-documents/picker';
import { api } from '../services/api';
import Icon from 'react-native-vector-icons/Ionicons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { PermissionsAndroid, Platform, Alert } from 'react-native';

import Step1Basic from '../components/SignupSteps/Step1Basic';
import Step2Farm from '../components/SignupSteps/Step2Farm';
import Step3Upload from '../components/SignupSteps/Step3Upload';
import Step4Hours from '../components/SignupSteps/Step4Hours';
import Step5Success from '../components/SignupSteps/Step5Success';

export default function SignupScreen({ navigation }) {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    confirm_password: '',
    role: 'farmer',
    business_name: '',
    informal_name: '',
    address: '',
    city: '',
    state: '',
    zip_code: '',
    business_hours: {},
    registration_proof: [],
    device_token: 'test',
    type: 'email',
  });

  const toggleDay = (day) => {
    let updated = { ...formData.business_hours };

    if (updated[day]) {
      delete updated[day];
    } else {
      updated[day] = [];
    }

    setFormData({
      ...formData,
      business_hours: updated,
    });
  };

  const toggleSlot = (day, slot) => {
    let updated = { ...formData.business_hours };

    if (!updated[day]) updated[day] = [];

    if (updated[day].includes(slot)) {
      updated[day] = updated[day].filter(s => s !== slot);
    } else {
      updated[day].push(slot);
    }

    setFormData({
      ...formData,
      business_hours: updated,
    });
  };

  const pickFile = async () => {
    try {
      const results = await DocumentPicker.pick({
        allowMultiSelection: true,
        mode: 'open',
      });

      const files = Array.isArray(results) ? results : [results];

      const formatted = files.map(file => ({
        uri: file.uri,
        name: file.name || `file_${Date.now()}`,
        type: file.type || 'application/octet-stream',
      }));

      setFormData(prev => ({
        ...prev,
        registration_proof: [
          ...prev.registration_proof,
          ...formatted,
        ],
      }));
    } catch (err) {
      console.log('Picker Error:', err);
    }
  };

  const formatPhone = (phone) => {
    if (!phone) return phone;
    return phone.startsWith('+') ? phone : `+91${phone}`;
  };

  const registerUser = async () => {
    try {
      const hasFile =
        formData.registration_proof &&
        formData.registration_proof.length > 0;

      let response;

      if (hasFile) {
        const data = new FormData();

        Object.keys(formData).forEach((key) => {
          if (key === "phone") {
            data.append("phone", formatPhone(formData.phone));

          } else if (key === "registration_proof") {
            formData.registration_proof.forEach((file) => {
              data.append("registration_proof", {
                uri: file.uri,
                name: file.name || "file.jpg",
                type: file.type || "image/jpeg",
              });
            });

          } else if (key === "business_hours") {
            data.append("business_hours", JSON.stringify(formData.business_hours));

          } else {
            data.append(key, formData[key]);
          }
        });

        try {
          response = await api.post("/user/register", data, {
            headers: { "Content-Type": "multipart/form-data" },
          });
        } catch (multipartError) {
          console.log("Multipart failed, falling back to JSON");

          response = await api.post("/user/register", {
            ...formData,
            phone: formatPhone(formData.phone),
            business_hours: JSON.stringify(formData.business_hours),
          });
        }
      }

      else {
        response = await api.post("/register", {
          ...formData,
          business_hours: JSON.stringify(formData.business_hours),
        });
      }

      return response.data;
    } catch (err) {
      console.log("Register error:", err?.response?.data || err.message);
      throw err;
    }
  };

  const validateStep = () => {
    let newErrors = {};

    if (step === 1) {
      if (!formData.full_name) {
        newErrors.full_name = "Name required";
      }

      if (!formData.email) {
        newErrors.email = "Email required";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Invalid email format";
      }

      if (!formData.phone) {
        newErrors.phone = "Phone required";
      } else if (!/^\d{10}$/.test(formData.phone)) {
        newErrors.phone = "Enter valid 10-digit phone number";
      }

      if (!formData.password) {
        newErrors.password = "Password required";
      } else if (formData.password.length < 6) {
        newErrors.password = "Min 6 characters";
      }

      if (!formData.confirm_password) {
        newErrors.confirm_password = "Confirm your password";
      } else if (formData.password !== formData.confirm_password) {
        newErrors.confirm_password = "Passwords do not match";
      }
    }

    if (step === 2) {
      if (!formData.business_name) {
        newErrors.business_name = "Business name required";
      }

      if (!formData.address) {
        newErrors.address = "Address required";
      }

      if (!formData.city) {
        newErrors.city = "City required";
      }

      if (!formData.state) {
        newErrors.state = "State required";
      }

      if (!formData.zip_code) {
        newErrors.zip_code = "Zip code required";
      } else if (!/^\d{6}$/.test(formData.zip_code)) {
        newErrors.zip_code = "Enter valid 6-digit zip code";
      }
    }

    if (step === 3) {
      if (!formData.registration_proof || formData.registration_proof.length === 0) {
        newErrors.registration_proof = "Upload at least one file";
      }
    }

    if (step === 4) {
      if (!formData.business_hours || Object.keys(formData.business_hours).length === 0) {
        newErrors.hours = "Select at least one day";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const removeFile = (indexToRemove) => {
    const updatedFiles = formData.registration_proof.filter(
      (_, index) => index !== indexToRemove
    );

    setFormData({
      ...formData,
      registration_proof: updatedFiles,
    });
  };

  const openCamera = async () => {
    const hasPermission = await requestCameraPermission();

    if (!hasPermission) return;

    const result = await launchCamera({
      mediaType: 'photo',
      quality: 0.7,
      saveToPhotos: true,
    });

    if (result.didCancel || !result.assets?.length) return;

    const file = result.assets[0];

    const formatted = {
      uri: file.uri,
      name: file.fileName || `photo_${Date.now()}.jpg`,
      type: file.type || 'image/jpeg',
    };

    setFormData(prev => ({
      ...prev,
      registration_proof: [...prev.registration_proof, formatted],
    }));
  };


  const openGallery = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 0,
      quality: 0.7,
    });

    if (result.didCancel || !result.assets?.length) return;

    const files = result.assets.map(file => ({
      uri: file.uri,
      name: file.fileName || `gallery_${Date.now()}.jpg`,
      type: file.type || 'image/jpeg',
    }));

    setFormData(prev => ({
      ...prev,
      registration_proof: [...prev.registration_proof, ...files],
    }));
  };

  const requestCameraPermission = async () => {
    if (Platform.OS !== 'android') return true;

    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'App needs camera access',
          buttonPositive: 'OK',
        }
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      return false;
    }
  };

  const testApi = async () => {
    try {
      const res = await api.get('/');
      console.log(res.data);
      alert('API Reachable');
    } catch (err) {
      console.log(err);
      alert('Cannot Reach API');
    }
  };


  const testRegisterJson = async () => {
    try {
      const res = await api.post('/user/login', {
        email: 'test@test.com',
        password: '12345678',
        role: 'farmer',
        device_token: '123',
        type: 'email',
        social_id: '',
      });

      console.log(res.data);
      alert(JSON.stringify(res.data));
    } catch (err) {
      console.log(err);
      alert(err.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            padding: 20,
            paddingBottom: 130,
            flexGrow: 1
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: '400',
              marginTop: 20,
              marginBottom: 30
            }}
          >
            FarmerEats
          </Text>

          {step < 5 && (
            <Text
              style={{
                fontSize: 14,
                fontWeight: 'bold',
                marginBottom: 8,
                color: '#a6a4a4'
              }}
            >
              Signup {step} of 4
            </Text>
          )}

          {step === 1 && (
            <Step1Basic formData={formData} setFormData={setFormData} errors={errors} />
          )}

          {step === 2 && (
            <Step2Farm formData={formData} setFormData={setFormData} errors={errors} />
          )}

          {step === 3 && (
            <Step3Upload
              formData={formData}
              pickFile={pickFile}
              removeFile={removeFile}
              openCamera={openCamera}
              openGallery={openGallery}
              errors={errors}
            />
          )}

          {step === 4 && (
            <Step4Hours
              formData={formData}
              toggleDay={toggleDay}
              toggleSlot={toggleSlot}
              errors={errors}
              testApi={testApi}
            />
          )}

          {step === 5 && (
            <Step5Success navigation={navigation} />
          )}
        </ScrollView>

        {step < 5 && (
          <View
            style={{
              position: 'absolute',
              bottom: 30,
              left: 0,
              right: 0,
              backgroundColor: '#fff',
              paddingHorizontal: 20,
              paddingVertical: 15,
              borderTopColor: '#eee'
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              {step === 1 ? (
                <Text
                  onPress={() => navigation.navigate('Login')}
                  style={{
                    color: 'black',
                    textDecorationLine: 'underline',
                    paddingLeft: 10
                  }}
                >
                  Login
                </Text>
              ) : (
                <Text onPress={() => setStep(step - 1)}>
                  <Icon name="arrow-back-outline" size={32} color="black" />
                </Text>
              )}

              {step < 4 ? (
                <Button
                  title="Continue"
                  onPress={() => {
                    if (validateStep()) setStep(step + 1);
                  }}
                />
              ) : (
                <>

                  <Button
                    title={loading ? 'Submitting...' : 'Signup'}
                    onPress={async () => {
                      if (!validateStep()) return;

                      try {
                        setLoading(true);

                        const res = await registerUser();

                        console.log("SUCCESS:", res);

                        setStep(5);
                      } catch (err) {
                        console.log("SIGNUP ERROR:", err);
                        Alert.alert("Signup Failed", err?.message || "Something went wrong");
                      } finally {
                        setLoading(false);
                      }
                    }}
                  />

                </>
              )}
            </View>
          </View>
        )}
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

