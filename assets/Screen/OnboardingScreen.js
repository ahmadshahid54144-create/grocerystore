import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, View,Text, ImageBackground, Image, TouchableOpacity, } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  const navigation =useNavigation()
  return (
    // <SafeAreaProvider>
     <View style={{flex:1,}}> 
  
      <ImageBackground style={{width:'100%',height:'100%',justifyContent:'center',}}
      source={
        require('../image/backwal.jpg')
}>



<Image style={{width:49,height:57,alignSelf:'center',marginTop:370}}
source={require('../image/carrot.png')}/>

<View style={{marginTop:15}}>
<Text style={{fontSize:48,fontWeight:'600',color:'#FFF',alignSelf:'center'}}>Welcome </Text>
<Text style={{fontSize:48,fontWeight:'600',color:'#FFF',alignSelf:'center',bottom:5}}>to our store</Text>

<Text style={{fontSize:16,fontWeight:'500',color:'#FCFCFCB2',alignSelf:'center'}}>Ger your groceries in as fast as one hour</Text>

</View>


<TouchableOpacity
style={{
  width:'85%',
  height:65,
  alignSelf:'center',
  justifyContent:'center',
  alignItems:'center',
  backgroundColor:'#53B175',
  borderRadius:19,
  marginTop:30
}}
activeOpacity={0.8}
onPress={()=>navigation.navigate('SigninScreen')}
>

  <Text style={{fontSize:18,fontWeight:'600',color:'#FFF'}}>Get Started</Text>

</TouchableOpacity>







      </ImageBackground>


{/* </SafeAreaView> */}

     </View> 
    //  </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({})

export default App;
