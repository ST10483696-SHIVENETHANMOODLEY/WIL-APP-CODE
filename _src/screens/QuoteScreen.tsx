import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  Alert 
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { theme } from '../styles/theme';
import BackButton from '../components/BackButton';

type QuoteScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Quote'>;

interface Props {
  navigation: QuoteScreenNavigationProp;
}

const QuoteScreen: React.FC<Props> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (!name || !email || !phone || !message) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    Alert.alert(
      'Success', 
      'Thank you for your quote request! We will contact you shortly.',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );

    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <View style={theme.container}>
      <BackButton />
      <ScrollView>
        <View style={theme.card}>
          <Text style={theme.title}>Request a Quote</Text>
          <Text style={[theme.text, { marginBottom: 24 }]}>
            Need a quote for bulk employee training? Fill out the form below, and we'll contact you shortly.
          </Text>

          <TextInput
            style={theme.input}
            placeholder="Your Full Name / Company Name"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={theme.input}
            placeholder="Email Address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={theme.input}
            placeholder="Phone Number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <TextInput
            style={[theme.input, { height: 100, textAlignVertical: 'top' }]}
            placeholder="Your Request / Message (e.g., I would like a quote for 5 employees to take the Landscaping and First Aid courses.)"
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={4}
          />

          <TouchableOpacity style={theme.button} onPress={handleSubmit}>
            <Text style={theme.buttonText}>Submit Quote Request</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default QuoteScreen;