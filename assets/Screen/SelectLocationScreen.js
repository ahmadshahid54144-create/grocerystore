import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View ,Text, TextInput, KeyboardAvoidingView,Platform, ScrollView} from 'react-native';

const App = () => {
    const navigation =useNavigation()
    return (
        <KeyboardAvoidingView
         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}>

                <View style={{marginTop:70,marginLeft:25}}>
     <TouchableOpacity
     onPress={() => navigation.goBack()}>
             <Image style={{width:10,height:18}}source={require('../image/reverse.png')}/>
             </TouchableOpacity>
 </View>

<View style={{alignSelf:'center',marginTop:40}}>

<Image style={{width:225,height:171}}source={require('../image/location.png')}/>
</View>


<View style={{alignSelf:'center',marginTop:40}}>

<Text style={{fontSize:26,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Select Your Location</Text>

</View>


<View style={{alignSelf:'center',marginTop:10}}>

<Text style={{fontSize:16,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy'}}>Swithch on your location to stay in tune with</Text>

</View>

<View style={{alignSelf:'center'}}>
<Text style={{fontSize:16,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy'}}>what’s happening in your area</Text>
</View>


<ScrollView
  contentContainerStyle={{flexGrow:1}}
//   keyboardShouldPersistTaps="handled"
  automaticallyAdjustContentInsets
>

   {/* Yahan apka sara UI code */}




<View style={{marginTop:130,marginLeft:20}}>

<Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy'}}>Your Zone</Text>

</View>

<View style={styles.txtinput}>


<TextInput
style={styles.text}
placeholder='City'
placeholderTextColor={'#B1B1B1'}

/>

<TouchableOpacity>
<Image style={{width:16,height:10,right:5,top:10}}source={require('../image/down.png')}/>
</TouchableOpacity>

</View>

<View style={{marginTop:30,marginLeft:20}}>

<Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy'}}>Your Area</Text>

</View>

<View style={styles.txtinput1}>


<TextInput
style={styles.text}
placeholder='Types of your area'
placeholderTextColor={'#B1B1B1'}
/>
<TouchableOpacity>
<Image style={{width:16,height:10,right:5,top:10}}source={require('../image/down.png')}/>
</TouchableOpacity>

</View>



<TouchableOpacity
style={{
  width:'88%',
  height:65,
  alignSelf:'center',
  justifyContent:'center',
  alignItems:'center',
  backgroundColor:'#53B175',
  borderRadius:19,
  marginTop:35
}}
activeOpacity={0.8}
onPress={()=>navigation.navigate('LoginScreen')}
>

  <Text style={{fontSize:18,fontWeight:'600',color:'#FFF'}}>Submit</Text>

</TouchableOpacity>



</ScrollView>

        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    txtinput:{

        width:'90%',
        height:41,
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        alignSelf:'center',
        flexDirection:'row',
        justifyContent:'space-between',
marginTop:15
    },
    text:{
        fontSize:18,
        fontWeight:'400',
        color:'#181725'
    },
    txtinput1:{
         width:'90%',
        height:41,
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        alignSelf:'center',
        flexDirection:'row',
        justifyContent:'space-between',
marginTop:15,
    },
    container:{
        flex:1,

    }
})

export default App;
