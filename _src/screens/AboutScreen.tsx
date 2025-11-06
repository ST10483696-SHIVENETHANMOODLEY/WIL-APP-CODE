import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { theme, colors } from '../styles/theme';
import BackButton from '../components/BackButton';

type AboutScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'About'>;

interface Props {
  navigation: AboutScreenNavigationProp;
}

const AboutScreen: React.FC<Props> = ({ navigation }) => {
  const history = "Empowering Nations was established in 2022 and offers courses in Johannesburg. Hundreds of domestic workers and gardeners have been trained on both the six-month long Learnerships and six-week Short Skills Training Programmes to empower themselves and can provide more marketable skills.";
  
  const mission = "Our mission is to support our community by upskilling domestic workers and gardeners, enabling them to be more marketable when seeking employment and to be paid at a higher rate because of these additional skills. We aim to foster entrepreneurship, enabling graduates to set up their own small businesses.";

  return (
    <View style={theme.container}>
      <BackButton />
      <ScrollView>
        <View style={theme.card}>
          <Text style={theme.title}>About Empowering Nations</Text>

          <View style={[theme.card, { backgroundColor: '#E0F2FE', marginVertical: 8 }]}>
            <Text style={[theme.subtitle, { color: colors.darkBlue }]}>Our History</Text>
            <Text style={theme.text}>{history}</Text>
          </View>

          <View style={[theme.card, { marginVertical: 8 }]}>
            <Text style={theme.subtitle}>Our Mission</Text>
            <Text style={theme.text}>{mission}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default AboutScreen;