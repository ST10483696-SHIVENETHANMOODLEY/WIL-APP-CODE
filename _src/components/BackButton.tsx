import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons'; // CHANGED
import { colors } from '../styles/theme';

const BackButton: React.FC = () => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity 
      style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: 16, 
        marginLeft: 16,
        paddingVertical: 8 
      }}
      onPress={() => navigation.goBack()}
    >
      <Ionicons name="arrow-back" size={20} color={colors.darkBlue} /> {/* CHANGED */}
      <Text style={{ 
        marginLeft: 8, 
        fontSize: 16, 
        fontWeight: '600', 
        color: colors.darkBlue 
      }}>
        Back
      </Text>
    </TouchableOpacity>
  );
};

export default BackButton;