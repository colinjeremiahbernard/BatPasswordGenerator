import { StatusBar } from "expo-status-bar";
import React, {useState} from "react";
import {Text, View} from "react-native"; 
import styles from './Style';
import {BatLogo} from '../../components/BatLogo/BatLogo'
import { BatTextInput } from "../../components/BatTextInput/BatTextInput";
import { BatButton } from "../../components/BatButton/BatButton";

export default function Home() {
  const [pass, setPass] = useState('');
    return ( 
    <View style={styles.appContainer}>
      <View style={styles.logoContainer}>
        <BatLogo/>
      </View>
      <View style={styles.inputContainer}>
        <BatTextInput pass={pass}/>
        <BatButton pass={pass} 
            setPass={setPass}/>
      </View>
    
    <StatusBar style="light"/>
    </View>
    )
}


