import React from 'react';
import { TextInput } from 'react-native';
import { styles } from './BatTextInputStyles';

interface BatTextInputProps {
  pass:string;
  setPass?: (value:string) => void;
}

export function BatTextInput({pass, setPass}: BatTextInputProps) {
  return (
    
  <TextInput
      style={styles.inputer}
      placeholder='Generated Password'
      value={pass}
      onChangeText={setPass}
      editable={!!setPass}
      secureTextEntry={false}
      autoCapitalize='none'
      autoCorrect={false}
/>
    
  );
}