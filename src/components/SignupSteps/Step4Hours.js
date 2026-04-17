import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const days = [
  { label: "M", key: "mon" },
  { label: "T", key: "tue" },
  { label: "W", key: "wed" },
  { label: "Th", key: "thu" },
  { label: "F", key: "fri" },
  { label: "S", key: "sat" },
  { label: "Su", key: "sun" },
];

const slots = [
  "8:00am - 10:00am",
  "10:00am - 1:00pm",
  "1:00pm - 4:00pm",
  "4:00pm - 7:00pm",
  "7:00pm - 10:00pm"
];

export default function Step4Hours({
  formData,
  toggleDay,
  toggleSlot,
}) {
  const [selectedDay, setSelectedDay] = useState("mon");

  const selectedSlots =
    formData.business_hours[selectedDay] || [];

  const handleDayPress = (dayKey) => {
    setSelectedDay(dayKey);
    toggleDay(dayKey);
  };

  return (
    <View>

      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          marginBottom: 30,
        }}
      >
        Business Hours
      </Text>

      <Text
        style={{
          fontSize: 14,
          lineHeight: 20,
          color: "#a6a4a4",
          marginBottom: 40,
          fontWeight: 'bold'
        }}
      >
        Choose the hours your farm is open for pickups.
        {"\n"}
        This will allow customers to order deliveries.
      </Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 22,
        }}
      >
        {days.map((day) => {
          const active = selectedDay === day.key;

          return (
            <TouchableOpacity
              key={day.key}
              onPress={() => handleDayPress(day.key)}
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: active
                  ? "#d77457"
                  : "#f2f0ef",
                borderWidth: active ? 0 : 1,
                borderColor: "#e4dfdc",
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  color: active ? "#fff" : "#8f8884",
                  fontWeight: "600",
                }}
              >
                {day.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
        }}
      >
        {slots.map((slot) => {
          const active =
            selectedSlots.includes(slot);

          return (
            <TouchableOpacity
              key={slot}
              onPress={() =>
                toggleSlot(selectedDay, slot)
              }
              style={{
                width: "48%",
                height: 42,
                borderRadius: 8,
                marginBottom: 10,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: active
                  ? "#efbe56"
                  : "#f1f1f1",
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  color: "#2d211b",
                  fontWeight: "500",
                }}
              >
                {slot}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

    </View>
  );
}