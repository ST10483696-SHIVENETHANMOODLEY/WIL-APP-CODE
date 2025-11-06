import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { courses, sixMonthCourses, sixWeekCourses } from '../data/courses';
import { theme, colors } from '../styles/theme';
import CourseCard from '../components/CourseCards';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const featuredSixMonth = sixMonthCourses.slice(0, 2);
  const featuredSixWeek = sixWeekCourses.slice(0, 2);

  return (
    <ScrollView style={theme.container}>
      {/* Header Section */}
      <View style={[theme.card, { backgroundColor: colors.darkBlue }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
          <View style={{ 
            width: 40, 
            height: 40, 
            backgroundColor: colors.white, 
            borderRadius: 8, 
            alignItems: 'center', 
            justifyContent: 'center',
            marginRight: 12 
          }}>
            <Text style={{ color: colors.darkBlue, fontWeight: 'bold', fontSize: 16 }}>EN</Text>
          </View>
          <Text style={{ fontSize: 24, fontWeight: '800', color: colors.white }}>
            UPSKILL TODAY
          </Text>
        </View>
        <Text style={{ color: '#E0F2FE', fontSize: 16, lineHeight: 24 }}>
          Empowering Nations provides high-quality skills training for domestic workers and gardeners. 
          We aim to support our community by upskilling individuals, enabling them to be more marketable, 
          and empowering them to become entrepreneurs.
        </Text>
      </View>

      {/* 6-Month Courses Section */}
      <View style={theme.card}>
        <Text style={theme.subtitle}>6-Month Learnerships</Text>
        {featuredSixMonth.map(courseName => (
          <CourseCard
            key={courses[courseName].id}
            course={courses[courseName]}
            onPress={(course) => navigation.navigate('CourseDetail', { courseName: course.name })}
          />
        ))}
        <TouchableOpacity 
          style={theme.button}
          onPress={() => navigation.navigate('Courses', { duration: '6-month' })}
        >
          <Text style={theme.buttonText}>VIEW ALL 6-MONTH COURSES</Text>
        </TouchableOpacity>
      </View>

      {/* 6-Week Courses Section */}
      <View style={theme.card}>
        <Text style={theme.subtitle}>6-Week Short Courses</Text>
        {featuredSixWeek.map(courseName => (
          <CourseCard
            key={courses[courseName].id}
            course={courses[courseName]}
            onPress={(course) => navigation.navigate('CourseDetail', { courseName: course.name })}
          />
        ))}
        <TouchableOpacity 
          style={theme.button}
          onPress={() => navigation.navigate('Courses', { duration: '6-week' })}
        >
          <Text style={theme.buttonText}>VIEW ALL 6-WEEK COURSES</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default HomeScreen;