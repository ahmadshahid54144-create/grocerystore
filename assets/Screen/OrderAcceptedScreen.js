import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const OderacceptedScreen = () => {

    const navigation =useNavigation()
    return (
        <View style={{flex:1,backgroundColor:'#FFF'}}>
            
            

<Image style={{width:'100%',height:510,zIndex:10}}
source={require('../image/uperpic.png')}/>

            
<View style={{alignSelf:'center',bottom:360,zIndex:10}}>
    <Image style={{width:249,height:220}}
    source={require('../image/tick.png')}/>
</View>


<View style={{zIndex:20,alignSelf:'center',bottom:300}}>

    <Text style={{fontSize:28,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Your Order has been</Text>

<Text style={{fontSize:28,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',alignSelf:'center'}}>accepted</Text>

</View>

<View style={{zIndex:20,alignSelf:'center',bottom:280}}>

    <Text style={{fontSize:16,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Medium'}}>Your items has been placcd and is on </Text>

<Text style={{fontSize:16,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Medium',alignSelf:'center'}}>it’s way to being processed</Text>

</View>



<TouchableOpacity
style={{
  width:'85%',
  height:67,
  alignSelf:'center',
  justifyContent:'center',
  alignItems:'center',
  backgroundColor:'#53B175',
  borderRadius:19,
  zIndex:20,
  bottom:100
}}
activeOpacity={0.8}
onPress={() => navigation.navigate("SplashScreen")}
>

  <Text style={{fontSize:18,fontWeight:'600',color:'#FFF'}}>Track Order</Text>

</TouchableOpacity>


<TouchableOpacity
style={{zIndex:20,bottom:85,alignSelf:'center'}}activeOpacity={0.5}
onPress={() => navigation.goBack()}>
    <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Back to home</Text>
</TouchableOpacity>



<Image style={{width:'100%',height:450,alignSelf:'center',bottom:450,zIndex:10}}
source={require('../image/downpic.png')}/>



        </View>
    );
}

const styles = StyleSheet.create({})

export default OderacceptedScreen;
