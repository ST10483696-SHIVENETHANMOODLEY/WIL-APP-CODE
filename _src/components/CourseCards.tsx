import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Course } from '../types';
import { theme, colors } from '../styles/theme';

interface CourseCardProps {
  course: Course;
  onPress: (course: Course) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onPress }) => {
  return (
    <TouchableOpacity 
      style={[theme.card, { marginVertical: 4 }]}
      onPress={() => onPress(course)}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: colors.darkGreen }}>
            {course.name}
          </Text>
          <Text style={{ fontSize: 12, color: '#666', marginTop: 4 }}>
            {course.duration} Programme
          </Text>
        </View>
        <Text style={{ fontSize: 18, fontWeight: '700', color: colors.darkBlue }}>
          R {course.fee.toLocaleString('en-ZA')}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default CourseCard;