import { StyleSheet, Text, View, TextInput, Button, KeyboardAvoidingView, Platform } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState({});

  const validateForm = () => {
    let error = {}

    if (!username) error.username = 'Username is required';
    if (!password) error.password = 'Password is required';
    
      setError(error);
      return Object.keys(error).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      // Handle successful login logic here
      console.log('Submitted:', { username, password });
      setUsername('');
      setPassword('');
      setError({});
    }
  };
   
  return (
    <KeyboardAvoidingView behavior='padding' keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0} style = {styles.container}>
      <View style={ styles.form}>
        <Text style={styles.label}>Username</Text>
        <TextInput 
          style={styles.input} 
          placeholder='Enter your username' 
          value={username}
          onChangeText={setUsername}
        />
        error.username? (<Text style={styles.errorText}>{error.username}</Text>) : null
        <Text style={styles.label}>Password</Text>
        <TextInput 
          style={styles.input} 
          placeholder='Enter your password' 
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        error.password? (<Text style={styles.errorText}>{error.password}</Text>) : null
        <Button title='Login' onPress={handleSubmit} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5'
  },
  form: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    fontWeight: 'bold',
  },
  input: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
  },
});


