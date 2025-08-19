import React, { useState } from 'react';
import {Text, Pressable, Alert} from 'react-native';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import generatePass from '../../services/passwordService';
import * as Clipboard from 'expo-clipboard';

export function BatButton() {
    const [pass, setPass] = useState('')
    function handleGenerateButton() {
       let generateToken = generatePass()
       setPass(generateToken) 
    }
    function handleCopyButton() {
      Clipboard.setStringAsync(pass);
      Alert.alert('Copied!', 'Password copied to clipboard.');
    }
    return (
    <>
     <BatTextInput pass={pass}/>
      <Pressable
        onPress= {handleGenerateButton}
        
      >
         <Text>⚡Generate⚡⛱️</Text>
      </Pressable>
     <Pressable
        onPress={() => handleCopyButton()}
        
      >
         <Text >⚡Copy⚡⛱️</Text>
      </Pressable>
    </>
  );
}