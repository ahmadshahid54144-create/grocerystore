import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { StyleSheet, View,Image, Text, TouchableOpacity, Linking, TextInput, KeyboardAvoidingView,Platform, ScrollView } from 'react-native';
import {CountryPicker} from "react-native-country-codes-picker";

const SigninScreen = () => {

  const navigation =useNavigation()

    const [show, setShow] = useState(false);
  const [countryCode, setCountryCode] = useState('');

   const [flag, setFlag] = useState("🇵🇰");



  return (
    <KeyboardAvoidingView
     style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}>
    {/* <View style={{flex:1,backgroundColor:'#FFF'}}> */}
      
<Image style={{width:'100%',height:385}}
source={require('../image/veg.png')}/>

<View style={{marginLeft:20,marginTop:40}}>

<Text style={{fontSize:27,fontWeight:'600',color:'#030303',fontStyle:'Gilroy'}}>
  Get your groceries
</Text>

<Text style={{fontSize:27,fontWeight:'600',color:'#030303',fontStyle:'Gilroy'}}>
  with nectar
</Text>

</View>



{/* 
 <ScrollView
    contentContainerStyle={{ flexGrow: 1 }}
    keyboardShouldPersistTaps="handled"
  > */}




<View style={{flexDirection:'row',marginLeft:25,}}>

<TouchableOpacity
        onPress={() => setShow(true)}
        style={{
            width: '15%',
            height: 60,
            // backgroundColor: 'black',
            // padding: 10,
            alignItems:'center',
            justifyContent:'center',
            borderBottomWidth:1,
            borderColor:'#E2E2E2',
            // alignSelf:'center',
            bottom:10,
            flexDirection:'row'
        }}
      >


        <Text style={{
            color: 'black',
            fontSize: 20,
            // top:10
        }}>
            {flag}
        </Text>





        <Text style={{
            color: 'black',
            fontSize: 20,
            // top:10
        }}>
            {countryCode}
        </Text>
      </TouchableOpacity>

      {/* // For showing picker just put show state to show prop */}
      <CountryPicker
        show={show}
        inputPlaceholderTextColor={'#931f1f'}
        // inputPlaceholder='your'
        // showOnly={['UA','EN']}
        // when picker button press you will get the country object with dial code
        pickerButtonOnPress={(item) => {
          setCountryCode(item.dial_code);
        setFlag(item.flag)
          setShow(false);
          
          
        }}
      />


<TextInput
style={{
        width: '78%',
            height: 60,
            // backgroundColor: 'black',
            padding: 10,
            borderBottomWidth:1,
            borderColor:'#E2E2E2',
            // alignSelf:'center',
            bottom:10,
            fontSize:20,
            // bottom:
}}/>





</View>




{/* </ScrollView> */}




<View style={{marginTop:30}}>

<TouchableOpacity
onPress={()=>navigation.navigate('NumberScreen')}>

<Text style={{fontSize:14,fontWeight:'600',color:'#828282',alignSelf:'center'}}>Or connect with social media</Text>

</TouchableOpacity>

    </View>



<TouchableOpacity
style={{
    width:'87%',
    height:69,
    backgroundColor:'#5383EC',
    borderRadius:19,
    alignSelf:'center',
alignItems:'center',
justifyContent:'center',
marginTop:40

}}
onPress={() => Linking.openURL('https://www.google.com')}
activeOpacity={0.8}
>

<View style={{flexDirection:'row'}}>

<Image style={{width:23,height:24,right:45}}source={require('../image/google.png')}/>

<Text style={{fontSize:18,fontWeight:'600',color:'#FFF',fontStyle:'Gilroy',}}>Continue with Google</Text>

</View>


</TouchableOpacity>


<TouchableOpacity
style={{
    width:'87%',
    height:69,
    backgroundColor:'#4A66AC',
    borderRadius:19,
    alignSelf:'center',
alignItems:'center',
justifyContent:'center',
marginTop:15
}}
onPress={() => Linking.openURL('https://www.facebook.com')}
activeOpacity={0.8}
>

<View style={{flexDirection:'row'}}>

<Image style={{width:12,height:24,right:40}}source={require('../image/facebook.png')}/>

<Text style={{fontSize:18,fontWeight:'600',color:'#FFF',fontStyle:'Gilroy',}}>Continue with Facebook</Text>

</View>


</TouchableOpacity>









     {/* </View> */}
     </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#FFF'
  }
})

export default SigninScreen;

