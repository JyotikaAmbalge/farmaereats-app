import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Modal from 'react-native-modal';

export default function Step3Upload({
  formData,
  pickFile,
  removeFile,
  openCamera,
  openGallery,
}) {

  const [visible, setVisible] = useState(false);

  const closeModal = () => setVisible(false);

  const handleAction = (fn) => {
    closeModal();
    setTimeout(() => fn(), 300);
  };

  return (
    <View>

      <Text
        style={{
          fontSize: 32,
          fontWeight: 'bold',
          marginBottom: 30,
        }}
      >
        Verification
      </Text>

      <Text
        style={{
          color: '#a6a4a4',
          fontWeight: 'bold',
          fontSize: 14,
          marginBottom: 40,
        }}
      >
        Attached proof of Department of Agriculture registrations i.e. Florida Fresh, USDA Approved, USDA Organic
      </Text>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <TouchableOpacity
          onPress={() => setVisible(true)}
          style={{ flex: 1 }}
        >
          <Text
            style={{
              color: 'black',
              fontWeight: '500',
              fontSize: 16,
            }}
          >
            Attach proof of registration
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={openCamera}
          style={{
            backgroundColor: '#D97B66',
            padding: 12,
            borderRadius: 50,
            marginLeft: 10,
          }}
        >
          <Icon
            name="camera-outline"
            size={28}
            color="white"
          />
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: 15 }}>
        {formData.registration_proof?.map((file, index) => (
          <View
            key={index}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 8,
              backgroundColor: '#f5f5f5',
              padding: 10,
              borderRadius: 8,
            }}
          >
            <Text
              style={{ flex: 1, fontSize: 14 }}
              numberOfLines={1}
            >
              {file.name}
            </Text>

            <TouchableOpacity onPress={() => removeFile(index)}>
              <Icon
                name="close-outline"
                size={22}
                color="black"
              />
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <Modal
        isVisible={visible}
        onBackdropPress={closeModal}
        onBackButtonPress={closeModal}
        style={{ justifyContent: 'flex-end', margin: 0 }}
      >
        <View
          style={{
            backgroundColor: 'white',
            padding: 20,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: 'bold',
              marginBottom: 20,
              textAlign: 'center',
            }}
          >
            Upload Proof
          </Text>

          <TouchableOpacity
            onPress={() => handleAction(openCamera)}
            style={styles.row}
          >
            <Icon name="camera-outline" size={22} />
            <Text style={styles.text}>Camera</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleAction(openGallery)}
            style={styles.row}
          >
            <Icon name="image-outline" size={22} />
            <Text style={styles.text}>Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleAction(pickFile)}
            style={styles.row}
          >
            <Icon name="document-outline" size={22} />
            <Text style={styles.text}>Files</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={closeModal}
            style={{
              marginTop: 10,
              padding: 14,
              borderRadius: 10,
              backgroundColor: '#eee',
            }}
          >
            <Text style={{ textAlign: 'center' }}>
              Cancel
            </Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = {
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  text: {
    marginLeft: 12,
    fontSize: 16,
  },
};