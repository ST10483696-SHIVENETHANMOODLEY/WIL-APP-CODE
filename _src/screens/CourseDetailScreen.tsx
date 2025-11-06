import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { courses } from '../data/courses';
import { theme, colors } from '../styles/theme';
import BackButton from '../components/BackButton';

type CourseDetailScreenRouteProp = RouteProp<RootStackParamList, 'CourseDetail'>;
type CourseDetailScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'CourseDetail'>;

interface Props {
  route: CourseDetailScreenRouteProp;
  navigation: CourseDetailScreenNavigationProp;
}

const CourseDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { courseName } = route.params;
  const course = courses[courseName];

  if (!course) {
    return (
      <View style={theme.container}>
        <BackButton />
        <View style={theme.card}>
          <Text style={theme.title}>Course Not Found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={theme.container}>
      <BackButton />
      <ScrollView>
        <View style={theme.card}>
          <Text style={theme.title}>{course.name}</Text>
          <View style={{ 
            backgroundColor: colors.darkBlue, 
            paddingHorizontal: 12, 
            paddingVertical: 6, 
            borderRadius: 16,
            alignSelf: 'flex-start',
            marginBottom: 16
          }}>
            <Text style={{ color: colors.white, fontSize: 12, fontWeight: '600' }}>
              {course.duration} Programme | Fees: R{course.fee.toLocaleString('en-ZA')}
            </Text>
          </View>

          <View style={{ marginBottom: 24 }}>
            <Text style={theme.subtitle}>Purpose</Text>
            <Text style={theme.text}>{course.purpose}</Text>
          </View>

          <Text style={theme.subtitle}>Course Content</Text>
          {course.content.map((item, index) => (
            <View key={index} style={{ flexDirection: 'row', marginBottom: 8 }}>
              <Text style={{ color: colors.darkGreen, marginRight: 8 }}>•</Text>
              <Text style={[theme.text, { flex: 1 }]}>{item}</Text>
            </View>
          ))}

          <TouchableOpacity 
            style={[theme.button, { marginTop: 24 }]}
            onPress={() => navigation.navigate('Calculator')}
          >
            <Text style={theme.buttonText}>Go to Fees Calculator</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default CourseDetailScreen;