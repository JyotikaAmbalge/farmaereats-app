import React, { useRef, useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import PagerView from 'react-native-pager-view';

const slides = [
  {
    title: "Quality",
    desc: "Sell your farm fresh products directly to consumers, cutting out the middleman and reducing emissions of the global supply chain.",
    image: require('../assets/onboard1.png'),
    color: '#5EA25F',
  },
  {
    title: "Convenient",
    desc: "Our team of delivery drivers will make sure your orders are picked up on time and promptly delivered to your customers.",
    image: require('../assets/onboard2.png'),
    color: '#D97B66',
  },
  {
    title: "Local",
    desc: "We love the earth and know you do too! Join us in reducing our local carbon footprint one order at a time.",
    image: require('../assets/onboard3.png'),
    color: '#E6B85C',
  }
];

export default function OnboardingScreen({ navigation }) {
  const pagerRef = useRef(null);
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    if (index < slides.length - 1) {
      pagerRef.current.setPage(index + 1);
    } else {
      navigation.replace('Login');
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      let nextIndex = (index + 1) % slides.length;
      pagerRef.current.setPage(nextIndex);
    }, 2500);

    return () => clearInterval(interval);
  }, [index]);


  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>

      <PagerView
        style={{ flex: 1 }}
        initialPage={0}
        ref={pagerRef}
        onPageSelected={(e) => setIndex(e.nativeEvent.position)}
      >
        {slides.map((item, i) => (
          <View key={i} style={{ flex: 1 }}>

            <View style={{
              flex: 3,
              backgroundColor: item.color,
              overflow: 'hidden'
            }}>
              <Image
                source={item.image}
                style={{
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                }}
                resizeMode="cover"
              />
            </View>

            <View style={{
              flex: 2.7,
              backgroundColor: '#fff',
              borderTopLeftRadius: 40,
              borderTopRightRadius: 40,
              marginTop: -30,
              padding: 20,
              alignItems: 'center'
            }}>

              <Text style={{
                fontSize: 22,
                fontWeight: 'bold',
                marginBottom: 22,
                marginTop: 10
              }}>
                {item.title}
              </Text>

              <Text style={{
                textAlign: 'center',
                color: '#666',
                fontSize: 15,
                marginBottom: 30
              }}>
                {item.desc}
              </Text>

              <View style={{
                flexDirection: 'row',
                marginBottom: 60
              }}>
                {slides.map((_, dotIndex) => (
                  <View
                    key={dotIndex}
                    style={{
                      width: dotIndex === index ? 12 : 6,
                      height: 6,
                      borderRadius: 4,
                      margin: 4,
                      backgroundColor: 'black',
                    }}
                  />
                ))}
              </View>

              <TouchableOpacity
                onPress={handleNext}
                style={{
                  backgroundColor: item.color,
                  paddingVertical: 15,
                  paddingHorizontal: 40,
                  borderRadius: 25,
                  marginBottom: 10
                }}
              >
                <Text style={{
                  color: '#fff',
                  fontWeight: 'bold'
                }}>
                  Join the movement!
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => navigation.replace('Login')}>
                <Text style={{
                  textDecorationLine: 'underline',
                  color: '#333'
                }}>
                  Login
                </Text>
              </TouchableOpacity>

            </View>
          </View>
        ))}
      </PagerView>
    </View>
  );
}