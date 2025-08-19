import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './BatLogoStyles';

export function BatLogo() {
  return (
    <>
    <Text style={styles.title}>
        Bat Pass Generator
    </Text>
    <Image
       source={require('../../../assets/batLogo.png')}
       style={{
        resizeMode:'contain',
        height:200,
        backgroundColor: 'green'
       }}
    />
    </>
  );
}