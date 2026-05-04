import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View,Image,Text } from 'react-native';
import { OtpInput } from "react-native-otp-entry";


const App = () => {
  const navigation =useNavigation()

  const [otp, setOtp]=useState("")

    return (
        <View style={{flex:1}}>

            <View style={{marginTop:70,marginLeft:25}}>
     <TouchableOpacity
      onPress={() => navigation.goBack()}
     >
             <Image style={{width:10,height:18}}source={require('../image/reverse.png')}/>
             </TouchableOpacity>
 </View>


 <View style={{marginTop:50,marginLeft:25}}>

 <Text style={{fontSize:26,fontWeight:'600',color:'#181725',lineHeight:29,fontStyle:'Gilroy'}}>Enter your 4-digit code</Text>

 </View>


 <View style={{marginTop:30,marginLeft:25}}>

 <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C'}}>Code</Text>

 </View>

{/* <OtpInput numberOfDigits={6} onTextChange={(text) => console.log(text)} /> */}

<OtpInput
  numberOfDigits={4}
   onTextChange={(text) => setOtp(text)}
//   focusColor="green"
//   autoFocus={false}
//   hideStick={true}
  placeholder="----"
//   blurOnFilled={true}
//   disabled={false}
  
//   type="numeric"
//   secureTextEntry={false}
  focusStickBlinkingDuration={500}
//   onFocus={() => console.log("Focused")}
//   onBlur={() => console.log("Blurred")}
//   onTextChange={(text) => console.log(text)}
//   onFilled={(text) => console.log(`OTP is ${text}`)}
  textInputProps={{
    // accessibilityLabel: "One-Time Password",
  }}
  textProps={{
    // accessibilityRole: "text",
    // accessibilityLabel: "OTP digit",
    // allowFontScaling: false,
  }}
  theme={{
    containerStyle: styles.container,
    // pinCodeContainerStyle: styles.pinCodeContainer,
    // pinCodeTextStyle: styles.pinCodeText,
    // focusStickStyle: styles.focusStick,
    // focusedPinCodeContainerStyle: styles.activePinCodeContainer,
    // placeholderTextStyle: styles.placeholderText,
    // filledPinCodeContainerStyle: styles.filledPinCodeContainer,
    // disabledPinCodeContainerStyle: styles.disabledPinCodeContainer,
  }}
/>


<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginHorizontal:15,top:250}}>


<TouchableOpacity>

<Text style={{fontSize:18,fontWeight:'400',color:'#53B175',fontStyle:'Gilroy-Medium',left:10}}>Resend Code</Text>

</TouchableOpacity>

<TouchableOpacity
 onPress={()=> {

  if (otp.length < 4) {
    alert ('enter the 4 digit otp')
  }
  else{
 navigation.navigate('SelectLocationScreen')}
 
 }}
>

<Image style={{width:67,height:67}}
source={require('../image/next.png')}/>

</TouchableOpacity>

</View>





        </View>
    );
}

const styles = StyleSheet.create({
container:{
    borderBottomWidth:1,
    width:0,
    borderRadius:0,
    borderTopWidth:0,
    marginLeft:25,
    marginTop:20

}

})

export default App;
