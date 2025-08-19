import React from 'react';
import { Text, Pressable, Alert } from 'react-native';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import generatePass from '../../services/passwordService';
import * as Clipboard from 'expo-clipboard';
import { styles } from './BatButtonStyles';

interface BatButtonProps {
  pass: string;
  setPass: (value: string) => void;
}

export function BatButton({ pass, setPass }: BatButtonProps) {
  function handleGenerateButton() {
    const generateToken = generatePass();
    setPass(generateToken);
  }

  function handleCopyButton() {
    Clipboard.setStringAsync(pass);
    Alert.alert('Copied!', 'Password copied to clipboard.');
  }

  return (
    <>
      <BatTextInput pass={pass} />
      
      <Pressable
        onPress={handleGenerateButton}
        style={styles.button}
      >
        <Text style={styles.text}>⚡Generate⚡</Text>
      </Pressable>

      <Pressable
        onPress={handleCopyButton}
        style={styles.button}
      >
        <Text style={styles.text}>⚡Copy⚡⛱️</Text>
      </Pressable>
    </>
  );
}
