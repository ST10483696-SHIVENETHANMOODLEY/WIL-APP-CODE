import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { courses, sixMonthCourses, sixWeekCourses } from '../data/courses';
import { theme } from '../styles/theme';
import BackButton from '../components/BackButton';
import CourseCard from '../components/CourseCards';

type CoursesScreenRouteProp = RouteProp<RootStackParamList, 'Courses'>;
type CoursesScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Courses'>;

interface Props {
  route: CoursesScreenRouteProp;
  navigation: CoursesScreenNavigationProp;
}

const CoursesScreen: React.FC<Props> = ({ route, navigation }) => {
  const { duration } = route.params || {};
  const courseList = duration === '6-month' ? sixMonthCourses : sixWeekCourses;
  const title = duration === '6-month' ? '6-Month Learnerships' : '6-Week Short Courses';

  return (
    <View style={theme.container}>
      <BackButton />
      <ScrollView>
        <View style={theme.card}>
          <Text style={theme.title}>{title}</Text>
          <Text style={[theme.text, { marginBottom: 16 }]}>
            Click any course to view its details and content.
          </Text>
          
          {courseList.map(courseName => (
            <CourseCard
              key={courses[courseName].id}
              course={courses[courseName]}
              onPress={(course) => navigation.navigate('CourseDetail', { courseName: course.name })}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default CoursesScreen;