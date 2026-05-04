import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Image, StyleSheet, View ,Text, TextInput, TouchableOpacity, KeyboardAvoidingView,Platform, ScrollView} from 'react-native';

const App = () => {
    const navigation =useNavigation()


    const apiCall = async() => {

        // const data={
        //     username:"username",
        //     email:"email",
        //     password:"password"
        // };

        console.log("Sending Data:", form);

try {
const url ="https://fakestoreapi.com/products";
let response = await fetch(url ,{
    method:"Post",
    headers:{ "Content-Type": "application/json"},

    body:JSON.stringify(form)
})

const result = await response.json();
console.log("API Response:", result);
return true;

    }
    
    catch (error) {
        console.log("Error :",error);
        return false
    }

};




const [error, setError] = useState('')

const [form, setForm] = useState({
    username:"",
    email:"",
    password:""
});


const validate = () => {
if (!form.username || !form.email || !form.password){
setError ('all fields are required')
return false;
}
  
if (!form.email.includes('@')){
 setError('invalid email')
 return false;   
}

if (form.password.length < 8){
 setError ("at least 8 characters of password")
 return false;   
}

setError ("");
return true;

}


const signupsubmit = async() => {
    if (validate()){

        const success = await apiCall();
// setError('please all fields are required')
    //   alert ("singup Successful")  
    if (success) { alert ("signup successfull")
    navigation.navigate('BottomtabNavigation')
    }
else{
    alert("API error")
}


    }
};


    return (
        // <KeyboardAvoidingView
        //  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        //         style={styles.container}>
         <View style={{backgroundColor:'#FFFF',flex:1}}> 
            
            <View style={{alignSelf:'center',marginTop:70}}>
<Image style={{width:49,height:56}}source={require('../image/colorcarrot.png')}/>
            </View>


<View style={{marginTop:80,marginLeft:20}}>

<Text style={{fontSize:26,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Sign Up</Text>

</View>

<View style={{marginTop:10,marginLeft:20}}>

<Text style={{fontSize:16,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Medium'}}>Enter your credentials to continue</Text>

</View>


<View style={{marginLeft:20,marginTop:30}}>
    <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy'}}>Username</Text>
</View>

<TextInput
style={styles.txtin}
placeholder='Username'
placeholderTextColor={'#B1B1B1'}
value={form.username}
onChangeText={(text) => setForm({ ...form, username: text })}
/>

<View style={{marginLeft:20,marginTop:20}}>
    <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy'}}>Email</Text>
</View>

<TextInput
style={styles.txtin1}
placeholder='email@gmail.com'
// secureTextEntry
value={form.email}
placeholderTextColor={'#B1B1B1'}
onChangeText={(text) => setForm ({...form, email: text})}
/>





<View style={{marginLeft:20,marginTop:20}}>
    <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy'}}>Password</Text>
</View>





<TextInput
style={styles.txtin2}
placeholder='password'
value={form.password}
secureTextEntry
placeholderTextColor={'#B1B1B1'}
onChangeText={(text) => setForm ({...form, password: text})}
/>

{error !== "" && <Text style={styles.error}>{error}</Text>}


<View style={{flexDirection:'row',marginLeft:22,marginTop:15}}>

<Text style={{fontSize:14,fontWeight:'400',color:'#030303',fontStyle:'Gilroy-Medium'}}>By continuing you agree to our </Text>

<TouchableOpacity>
    <Text style={{fontSize:14,fontWeight:'400',color:'#53B175',}}>Terms of Service</Text>
</TouchableOpacity>
</View>


<View style={{flexDirection:'row',marginLeft:22,marginTop:2}}>

<Text style={{fontSize:14,fontWeight:'400',color:'#030303',fontStyle:'Gilroy-Medium'}}>
and </Text>

<TouchableOpacity>
    <Text style={{fontSize:14,fontWeight:'400',color:'#53B175',}}>Privacy Policy.</Text>
</TouchableOpacity>
</View>




<TouchableOpacity
style={{
  width:'90%',
  height:65,
  alignSelf:'center',
  justifyContent:'center',
  alignItems:'center',
  backgroundColor:'#53B175',
  borderRadius:19,
  marginTop:40
}}
activeOpacity={0.8}
onPress={signupsubmit}
>

  <Text style={{fontSize:18,fontWeight:'600',color:'#FFF'}}>Sing Up</Text>

</TouchableOpacity>


<View style={{flexDirection:'row',alignSelf:'center',marginTop:20}}>

<Text style={{fontSize:14,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Already have an account? </Text>

<TouchableOpacity>
    <Text style={{fontSize:14,fontWeight:'600',color:'#53B175',fontStyle:'Gilroy'}}>Singup</Text>
</TouchableOpacity>


</View>




        </View>
        // </KeyboardAvoidingView>
        
    );
}

const styles = StyleSheet.create({
    container:{
flex:1,
backgroundColor:'#FFF'
    },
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
    txtin2:{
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
    marginBottom: 10,
    marginLeft:25
  }
})

export default App;
