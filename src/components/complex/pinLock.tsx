import React, { useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
  TextInput,
  Switch,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import exData from '../../lib/utils/ext';

const PinScreen = () => {
  const [pin, setPin] = useState<string>('');
  const [storedPin, setStoredPin] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    const fetchStoredPin = async () => {
      const savedPin = await AsyncStorage.getItem('userPin');
      if (savedPin) {
        setStoredPin(savedPin);
      }
    };
    fetchStoredPin();
  }, []);

  const handlePressNumber = (num: string) => {
    if (pin.length < 4) {
      setPin(pin + num);
    }
  };

  const handleDelete = () => setPin(pin.slice(0, -1));

  const handleSubmit = async () => {
    if (pin.length === 4) {
      await AsyncStorage.setItem('userPin', pin);
      setStoredPin(pin);
    }
  };

  const handleClearStoredPin = async () => {
    await AsyncStorage.removeItem('userPin');
    setStoredPin(null);
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <View style={[styles.container, isDarkMode && styles.darkMode]}>
      <TextInput
        style={styles.input}
        value={inputText}
        onChangeText={setInputText}
        placeholder="Escribe aquí"
      />

      <View style={styles.pinContainer}>
        {[0, 1, 2, 3].map((_, index) => (
          <View
            key={index}
            style={[
              styles.pinDigit,
              pin.length > index && styles.pinDigitFilled,
            ]}
          />
        ))}
      </View>

      <View style={styles.keypadContainer}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map(
          (num, index) => (
            <TouchableOpacity
              key={index}
              style={styles.key}
              onPress={() => handlePressNumber(num)}>
              <View style={styles.keyText} />
            </TouchableOpacity>
          ),
        )}
        <TouchableOpacity style={styles.key} onPress={handleDelete}>
          <View style={styles.keyText} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <View style={styles.submitButtonText} />
      </TouchableOpacity>

      {storedPin && (
        <TouchableOpacity
          style={styles.clearButton}
          onPress={handleClearStoredPin}>
          <View style={styles.clearButtonText} />
        </TouchableOpacity>
      )}

      <View style={styles.pinContainer}>
        {[0, 1, 2, 3].map((_, index) => (
          <>
            <View
              key={index}
              style={[
                styles.pinDigit,
                storedPin && storedPin[index] === pin[index]
                  ? styles.pinDigitFilled
                  : styles.pinDigit,
              ]}
            />
            {exData(index, 3) && <View style={styles.pinDigit} />}
          </>
        ))}
      </View>

      <View style={styles.switchContainer}>
        <Text style={styles.label}>Dark Mode</Text>
        <Switch value={isDarkMode} onValueChange={handleToggleDarkMode} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f3f6f9',
  },
  darkMode: {
    backgroundColor: '#333',
  },
  input: {
    width: '80%',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 20,
    fontSize: 16,
    color: '#333',
  },
  pinContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '60%',
    marginBottom: 30,
  },
  pinDigit: {
    borderBottomWidth: 2,
    width: 20,
    height: 20,
    marginHorizontal: 10,
    borderColor: '#A68EFC',
  },
  pinDigitFilled: {
    borderBottomWidth: 0,
    backgroundColor: '#A68EFC',
    borderRadius: 10,
  },
  keypadContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '60%',
    marginBottom: 20,
  },
  key: {
    width: '30%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#A68EFC',
    backgroundColor: '#EDE7F6',
  },
  keyText: {
    fontSize: 24,
    color: '#A68EFC',
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#A68EFC',
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 20,
    marginBottom: 10,
  },
  submitButtonText: {
    height: 20,
  },
  clearButton: {
    marginTop: 10,
  },
  clearButtonText: {
    height: 20,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  label: {
    fontSize: 16,
    marginRight: 10,
  },
});

export default PinScreen;
