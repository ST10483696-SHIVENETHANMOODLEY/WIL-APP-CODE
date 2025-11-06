import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { courses } from '../data/courses';
import { theme, colors } from '../styles/theme';
import BackButton from '../components/BackButton';

type CalculatorScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Calculator'>;

interface Props {
  navigation: CalculatorScreenNavigationProp;
}

const CalculatorScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedCourses, setSelectedCourses] = useState<Set<string>>(new Set());
  const [grossFee, setGrossFee] = useState(0);
  const [discountRate, setDiscountRate] = useState(0);
  const [netFee, setNetFee] = useState(0);

  useEffect(() => {
    calculateFees();
  }, [selectedCourses]);

  const toggleCourse = (courseName: string) => {
    const newSelected = new Set(selectedCourses);
    if (newSelected.has(courseName)) {
      newSelected.delete(courseName);
    } else {
      newSelected.add(courseName);
    }
    setSelectedCourses(newSelected);
  };

  const calculateFees = () => {
    const count = selectedCourses.size;
    let gross = 0;

    selectedCourses.forEach(courseName => {
      gross += courses[courseName].fee;
    });

    let discount = 0;
    if (count === 2) {
      discount = 0.05; // 5%
    } else if (count === 3) {
      discount = 0.10; // 10%
    } else if (count >= 4) {
      discount = 0.15; // 15%
    }

    const discountAmount = gross * discount;
    const net = gross - discountAmount;

    setGrossFee(gross);
    setDiscountRate(discount);
    setNetFee(net);
  };

  return (
    <View style={theme.container}>
      <BackButton />
      <ScrollView>
        <View style={theme.card}>
          <Text style={theme.title}>Calculate Total Fees</Text>
          <Text style={[theme.text, { marginBottom: 16 }]}>
            Select the courses you wish to enroll in to see the applicable discount applied to the total fee.
          </Text>

          {/* Discount Info */}
          <View style={{ 
            backgroundColor: '#E0F2FE', 
            padding: 16, 
            borderRadius: 8, 
            borderLeftWidth: 4, 
            borderLeftColor: colors.darkBlue,
            marginBottom: 24
          }}>
            <Text style={[theme.subtitle, { color: colors.darkBlue }]}>Discount Structure</Text>
            <Text style={theme.text}>• One course: No discount</Text>
            <Text style={theme.text}>• Two courses: 5% discount</Text>
            <Text style={theme.text}>• Three courses: 10% discount</Text>
            <Text style={theme.text}>• More than three courses: 15% discount</Text>
          </View>

          {/* Course Selection */}
          <Text style={theme.subtitle}>Available Courses</Text>
          {Object.keys(courses).map(courseName => (
            <TouchableOpacity
              key={courses[courseName].id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 16,
                borderWidth: 1,
                borderColor: selectedCourses.has(courseName) ? colors.darkGreen : colors.border,
                borderRadius: 8,
                marginBottom: 8,
                backgroundColor: selectedCourses.has(courseName) ? '#F0FDF4' : colors.white
              }}
              onPress={() => toggleCourse(courseName)}
            >
              <View style={{
                width: 20,
                height: 20,
                borderRadius: 4,
                borderWidth: 2,
                borderColor: selectedCourses.has(courseName) ? colors.darkGreen : colors.border,
                backgroundColor: selectedCourses.has(courseName) ? colors.darkGreen : 'transparent',
                marginRight: 12
              }} />
              <Text style={[theme.text, { flex: 1 }]}>
                {courseName} (R{courses[courseName].fee.toLocaleString('en-ZA')})
              </Text>
            </TouchableOpacity>
          ))}

          {/* Fee Summary */}
          <View style={{
            backgroundColor: colors.darkGreen,
            padding: 20,
            borderRadius: 8,
            marginTop: 24
          }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: '#BBF7D0', marginBottom: 16 }}>
              Fee Summary
            </Text>
            
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ color: colors.white, fontSize: 16 }}>Total Courses Selected:</Text>
              <Text style={{ color: '#FEF08A', fontSize: 16, fontWeight: '700' }}>
                {selectedCourses.size}
              </Text>
            </View>
            
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ color: colors.white, fontSize: 16 }}>Gross Fee:</Text>
              <Text style={{ color: '#FEF08A', fontSize: 16, fontWeight: '700' }}>
                R {grossFee.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
              </Text>
            </View>
            
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ color: colors.white, fontSize: 16 }}>Discount Applied:</Text>
              <Text style={{ color: '#FCA5A5', fontSize: 16, fontWeight: '700' }}>
                {(discountRate * 100).toFixed(0)}%
              </Text>
            </View>
            
            <View style={{ 
              borderTopWidth: 1, 
              borderTopColor: 'rgba(255, 255, 255, 0.3)', 
              paddingTop: 12, 
              marginTop: 8 
            }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: colors.white, fontSize: 20, fontWeight: '700' }}>NET FEE:</Text>
                <Text style={{ color: '#FEF08A', fontSize: 20, fontWeight: '700' }}>
                  R {netFee.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default CalculatorScreen;