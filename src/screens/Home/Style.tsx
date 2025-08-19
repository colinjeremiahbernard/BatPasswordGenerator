import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: 'aqua',
    alignItems: 'center',
    justifyContent: 'center',
    
  },
  logoContainer:{
    flexDirection:'column',
    borderColor:'red',
    borderWidth:4,
    justifyContent:'center',
    alignContent:'center',
    marginBottom:60,
    paddingTop:20,
    paddingBottom:10,
    backgroundColor:'blue'
  },
  inputContainer:{
    width:'80%',
    alignItems:'center',
    borderColor:'red',
    borderWidth:4,
  }
});

export default styles