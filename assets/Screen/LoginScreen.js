import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { useEffect, useState } from 'react';
// import React, { useState } from 'react';
import { Image, StyleSheet, View ,Text, TextInput, TouchableOpacity} from 'react-native';



const LoginScreen = () => {
    const navigation =useNavigation()

    const [email, setEmail] = useState('')
const [password, setPassword]= useState('')
// const [confirmpassword, setConfirmpassword]= useState('')
const [error, setError] = useState('')

const [data, setData] = useState('')


const [loading, setLoading] = useState('')

useEffect(() => {
  axios.get('https://jsonplaceholder.typicode.com/posts')
    .then(res => {
      setData(res.data);
      setLoading(false);
    })
    .catch(err => console.log(err));
}, []);



const validate = () => {
 if (email === "" || password === "" ){
setError ("All fileds ar required")
return false
}

if (!email.includes("@")){
setError("Invalid Email")
return false
}

if (password.length < 8){
  setError("Password must be at least 8 characters")
  return false  
}

// if (confirmpassword.length < 8){
//   setError("Confirm password must be at least 8 characters")
//   return false  
// }





setError ("");
return true;

};

const loginsubmit = () => {
  if (validate()) {
    axios.post('https://jsonplaceholder.typicode.com/posts', 
{ email:email, password:password
}) 
.then(response => {
      console.log(response.data);
      alert("Login Successful ✅");
      navigation.navigate('SignupScreen'); })
    .catch(error => {
      console.log(error);
      setError("Login failed");
    });

  }
};


    return (
        <View style={{flex:1,backgroundColor:'#FFFF',}}>
            
            <View style={{alignSelf:'center',marginTop:70}}>
<Image style={{width:49,height:56}}source={require('../image/colorcarrot.png')}/>
            </View>


<View style={{marginTop:80,marginLeft:20}}>

<Text style={{fontSize:26,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Loging</Text>

</View>

<View style={{marginTop:10,marginLeft:20}}>

<Text style={{fontSize:16,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Medium'}}>Enter your emails and password</Text>

</View>


<View style={{marginLeft:20,marginTop:40}}>
    <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy'}}>Email</Text>
</View>

<TextInput
style={styles.txtin}
placeholder='Email@gmail.com'
placeholderTextColor={'#B1B1B1'}
onChangeText={setEmail}
/>

<View style={{marginLeft:20,marginTop:20}}>
    <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy'}}>Password</Text>
</View>

<TextInput
style={styles.txtin1}
placeholder='Type Password'
secureTextEntry
placeholderTextColor={'#B1B1B1'}
onChangeText={setPassword}
/>

{error !== "" && <Text style={styles.error}>{error}</Text>}




<TouchableOpacity style={{left:258,marginTop:10}}>
    <Text style={{fontSize:14,fontWeight:'400',color:'#181725',}}>Forgot Password?</Text>
</TouchableOpacity>


<TouchableOpacity
style={{
  width:'88%',
  height:65,
  alignSelf:'center',
  justifyContent:'center',
  alignItems:'center',
  backgroundColor:'#53B175',
  borderRadius:19,
  marginTop:30
}}
activeOpacity={0.8}
onPress={loginsubmit}
>

  <Text style={{fontSize:18,fontWeight:'600',color:'#FFF'}}>Log in</Text>

</TouchableOpacity>


<View style={{flexDirection:'row',alignSelf:'center',marginTop:20}}>

<Text style={{fontSize:14,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Don’t have an account? </Text>

<TouchableOpacity>
    <Text style={{fontSize:14,fontWeight:'600',color:'#53B175',fontStyle:'Gilroy'}}>Singup</Text>
</TouchableOpacity>


</View>



        </View>
    );
}

const styles = StyleSheet.create({
    txtin:{
        width:'90%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        alignSelf:'center',
        fontSize:18,
        fontWeight:'400',
        color:'#181725',
        marginTop:5
    },
    txtin1:{
         width:'90%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        alignSelf:'center',
        fontSize:18,
        fontWeight:'400',
        color:'#181725',
        marginTop:5
    },
    error: {
    color: "red",
    top:10,
    marginBottom: 10,
    marginLeft:25
  }
})

export default LoginScreen;
