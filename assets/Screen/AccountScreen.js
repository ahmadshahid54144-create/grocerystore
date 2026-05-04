import { useNavigation } from '@react-navigation/native';
import React, { useState } from "react";
import { View, Button, Image, StyleSheet, TouchableOpacity,Text } from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function AccountScreen() {

  const navigation =useNavigation()

  const [image, setImage] = useState(null);

  const pickImage = async () => {

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4,3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(resultassets[0].uri);
    }
  };

  return (
    <View style={styles.container}>

      {/* <Button title="Pick Image" onPress={pickImage} /> */}

 <View style={{flexDirection:'row',padding:20,marginTop:70}}>
<TouchableOpacity onPress={pickImage}>

  <Image
    style={styles.image}
    source={
      image
        ? { uri: image }
        : require('../image/picker.jpg')
    }
  />

</TouchableOpacity>

<Text></Text>

<View style={{flexDirection:'row',padding:10,bottom:5,left:5,}}>

<Text style={{fontSize:20,fontWeight:'400',color:'#181725',fontStyle:'Gilroy-Bold'}}>Afsar Hossen</Text>

<TouchableOpacity>
<Image style={{width:15,height:15,left:5,top:7}}
source={require('../image/edit.png')}/>
</TouchableOpacity>

</View>

</View>

<View style={{marginLeft:100,bottom:55}}>
  <Text style={{fontSize:16,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Regular'}}>Imshuvo97@gmail.com</Text>
</View>



    <View style={{
        width:'100%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        // marginTop:30,
        bottom:10
    }}>
    
    </View>
    
<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:5}}>

<Image style={{width:18,height:20,left:20}}
source={require('../image/a1.png')}/>

<Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',right:130}}>Orders</Text>


<TouchableOpacity>

  <Image style={{width:8.4,height:14,right:20}}
  source={require('../image/left.png')}/>
  
</TouchableOpacity>


</View>


<View style={{
        width:'100%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:15,
        // bottom:10
    }}>
    
    </View>
    


<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

<Image style={{width:20,height:15.02,left:20}}
source={require('../image/a2.png')}/>

<Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',right:113}}>My Details</Text>


<TouchableOpacity>

  <Image style={{width:8.4,height:14,right:20}}
  source={require('../image/left.png')}/>
  
</TouchableOpacity>


</View>


<View style={{
        width:'90%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:15,
        // bottom:10
        alignSelf:'center'
    }}>
    
    </View>



<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

<Image style={{width:16.81,height:20.17,left:20}}
source={require('../image/a3.png')}/>

<Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',right:86}}>Delivery Address</Text>


<TouchableOpacity>

  <Image style={{width:8.4,height:14,right:20}}
  source={require('../image/left.png')}/>
  
</TouchableOpacity>


</View>


<View style={{
        width:'90%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:15,
        // bottom:10
        alignSelf:'center'
    }}>
    
    </View>

<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

<Image style={{width:20,height:13.45,left:20,}}
source={require('../image/a4.png')}/>

<Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',right:80}}>Payment Methods</Text>


<TouchableOpacity>

  <Image style={{width:8.4,height:14,right:20}}
  source={require('../image/left.png')}/>
  
</TouchableOpacity>


</View>


<View style={{
        width:'100%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:15,
        // bottom:10
    }}>
    
    </View>


<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

<Image style={{width:22.57,height:21.68,left:20}}
source={require('../image/a5.png')}/>

<Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',right:107}}>Promo Cord</Text>


<TouchableOpacity>

  <Image style={{width:8.4,height:14,right:20}}
  source={require('../image/left.png')}/>
  
</TouchableOpacity>


</View>


<View style={{
        width:'100%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:15,
        // bottom:10
    }}>
    
    </View>

<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

<Image style={{width:17.98,height:20,left:20}}
source={require('../image/a6.png')}/>

<Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',right:97}}>Notifecations </Text>


<TouchableOpacity>

  <Image style={{width:8.4,height:14,right:20}}
  source={require('../image/left.png')}/>
  
</TouchableOpacity>


</View>


<View style={{
        width:'100%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:15,
        // bottom:10
    }}>
    
    </View>

<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

<Image style={{width:20,height:20,left:20}}
source={require('../image/a7.png')}/>

<Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',right:135}}>Help</Text>


<TouchableOpacity>

  <Image style={{width:8.4,height:14,right:20}}
  source={require('../image/left.png')}/>
  
</TouchableOpacity>


</View>


<View style={{
        width:'100%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:15,
        // bottom:10
    }}>
    
    </View>




<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

<Image style={{width:20,height:20,left:20}}
source={require('../image/a8.png')}/>

<Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',right:135}}>About </Text>


<TouchableOpacity>

  <Image style={{width:8.4,height:14,right:20}}
  source={require('../image/left.png')}/>
  
</TouchableOpacity>


</View>


<View style={{
        width:'100%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:15,
        // bottom:10
    }}>
    
    </View>






<TouchableOpacity
style={{
  width:'88%',
  height:67,
  alignSelf:'center',
  justifyContent:'center',
  // alignItems:'center',
  backgroundColor:'#F2F3F2',
  borderRadius:19,
  // zIndex:20,
  // bottom:100,
  marginTop:80
}}
activeOpacity={0.5}
onPress={() => navigation.navigate('SplashScreen')}
>

<View style={{flexDirection:'row',}}>

<Image style={{width:18,height:18,marginLeft:20,top:3}}
source={require('../image/logout.png')}/>

  <Text style={{fontSize:18,fontWeight:'600',color:'#53B175',left:100}}>Log Out</Text>

</View>

</TouchableOpacity>





    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
backgroundColor:'#FFF'
    // justifyContent:"center",
    // alignItems:"center"
  },

  image:{
    width:63.44,
    height:64.32,
    // marginTop:20
    borderRadius:27
  }
});