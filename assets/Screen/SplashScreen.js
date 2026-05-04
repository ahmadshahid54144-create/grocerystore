// import { useNavigation } from '@react-navigation/native';
// import { useEffect } from 'react';
// import * as SplashScreen from 'expo-splash-screen';
// import { Text, View, Button ,Image, TouchableOpacity,} from 'react-native';

// const SplashScreen = ({ navigation }) => {

//   // const navigation =useNavigation()
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       BootSplash.hide({ fade: true }).catch(() => {});
//       navigation.navigate('Home'); 
//     }, 5000); 

    
//     return () => clearTimeout(timer);
//   }, []); //
  
  

//   return (
//     <View style={{flex:1,backgroundColor:'#53B175',justifyContent:'center'}}>
      
//       <View style={{flexDirection:'row',alignSelf:'center'}}>

// <TouchableOpacity
// onPress={()=>navigation.navigate('OnboardingScreen')}>

// <Image   style={{width:50.7,height:60.61,top:15,right:15}} source={require('../image/carrot.png')}/>

// </TouchableOpacity>

// {/* <View style={{alignItems:'center'}}> */}
// <Text style={{fontSize:50, fontWeight:'bold',color:'#FFF',letterSpacing:2,}}>nectar</Text>
// {/* </View> */}



// </View>


// <View style={{alignSelf:'center'}}>

//   <Text style={{fontSize:14,fontWeight:'500',color:'#FFF',letterSpacing:3,left:24,bottom:10}}>online groceriet</Text>
// </View>






//     </View>
//   );
// }
// export default SplashScreen;

import React, { useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { Text, View, Image, TouchableOpacity } from 'react-native';

// Prevent splash from auto hiding
SplashScreen.preventAutoHideAsync();

const SplashScreenssss = ({ navigation }) => {

  useEffect(() => {

    const prepare = async () => {
      try {

        
        await new Promise(resolve => setTimeout(resolve, 2000));

      
        await SplashScreen.hideAsync();

        
        navigation.replace('OnboardingScreen');

      } catch (e) {
        console.log(e);
      }
    };

    prepare();

  }, []);

  return (
    <View style={{flex:1,backgroundColor:'#53B175',justifyContent:'center'}}>

      <View style={{flexDirection:'row',alignSelf:'center'}}>
        <TouchableOpacity
          onPress={() => navigation.navigate('OnboardingScreen')}>
          <Image
            style={{width:50.7,height:60.61,top:15,right:15}}
            source={require('../image/carrot.png')}/>
        </TouchableOpacity>

        <Text style={{fontSize:50,fontWeight:'bold',color:'#FFF',letterSpacing:2}}>nectar </Text>
      </View>

      <View style={{alignSelf:'center'}}>
        <Text style={{fontSize:14,fontWeight:'500',color:'#FFF',letterSpacing:3,left:24,bottom:10}}>online groceries </Text>
      </View>

    </View>
  );
};

export default SplashScreenssss;