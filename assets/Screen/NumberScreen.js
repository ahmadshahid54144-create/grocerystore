import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { StyleSheet, Text, View,Image, TouchableOpacity, TextInput } from 'react-native';
import {CountryPicker} from "react-native-country-codes-picker";



const App = () => {

  const navigation =useNavigation()

  const [phone, setPhone] =useState ('');

   const [show, setShow] = useState(false);
  const [countryCode, setCountryCode] = useState('');

  const [flag, setFlag] = useState("🇵🇰");

    return (
        <View style={{backgroundColor:'#FFF',flex:1}}>

<View style={{marginTop:70,marginLeft:25}}>
    <TouchableOpacity
    onPress={() => navigation.goBack()}
   >
            <Image style={{width:10,height:18}}source={require('../image/reverse.png')}/>
            </TouchableOpacity>
</View>

<View style={{marginTop:50,marginLeft:25}}>

<Text style={{fontSize:26,fontWeight:'600',color:'#181725',lineHeight:29,fontStyle:'Gilroy'}}>Enter your mobile number</Text>

</View>


<View style={{marginTop:30,marginLeft:25}}>

<Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C'}}>Mobile Number</Text>

</View>



<View style={{flexDirection:'row',marginLeft:25}}>

<TouchableOpacity
        onPress={() => setShow(true)}
        style={{
            width: '15%',
            height: 60,
            // backgroundColor: 'black',
            flexDirection:'row',
            alignItems:'center',
            justifyContent:'center',
            // padding: 10,
            borderBottomWidth:1,
            borderColor:'#E2E2E2',
            // alignSelf:'center',
            bottom:10,
            
            
        }}
      >


        <Text style={{
            // color: 'black',
            // flexDirection:'row',
            fontSize: 18,
            // top:10,
            marginLeft:5
        }}>
          
            {flag}
        </Text>

        
        <Text style={{
            color: 'black',
            // flexDirection:'row',
            fontSize: 20,
            // top:10
        }}>
          
            {countryCode}
        </Text>
      </TouchableOpacity>

      {/* // For showing picker just put show state to show prop */}
      <CountryPicker
        show={show}
        inputPlaceholderTextColor={'#1f9329'}
        inputPlaceholder='with flag'
        // showOnly={['UA','EN']}
        // when picker button press you will get the country object with dial code
        pickerButtonOnPress={(item) => {
          setCountryCode(item.dial_code);
          setFlag(item.flag)
          setShow(false);
          
          
        }}
      />


<TextInput
value={phone}
onChangeText={setPhone}


style={{
        width: '78%',
            height: 60,
            // backgroundColor: 'black',
            
            borderBottomWidth:1,
            borderColor:'#E2E2E2',
            // alignSelf:'center',
            bottom:10,
            fontSize:20,
            // bottom:
}}

/>

</View>



<View style={{alignItems:'flex-end',marginRight:20,top:250}}>

<TouchableOpacity
 onPress={() => {
if(phone.length < 10) {
// alert("enter valid number");
} else {
 navigation.navigate('VerificationScreen'); }
}}
>

<Image style={{width:67,height:67}}
source={require('../image/next.png')}/>

</TouchableOpacity>

</View>



        </View>
    );
}

const styles = StyleSheet.create({})

export default App;
