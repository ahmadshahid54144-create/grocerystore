// import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, View, Text,  Image, TextInput, TouchableOpacity, ScrollView } from 'react-native';

const ExplorScreen = ({ navigation }) => {
  //  const navigation =useNavigation()
  return (
    
         <View style={{flex:1,backgroundColor:'#FFF'}}>
    
          <View style={{alignSelf:'center',marginTop:60}}>
            <Text style={{fontSize:20,color:'#181725'}}> Find Product </Text>
          </View>
    
    
    <View style={styles.txtinput}>
    
    <Image style={{width:18.21,height:18.21,left:15}}
    source={require('../image/search.png')}/>
    
    <TextInput
    style={styles.text}
    placeholder='Search Store'
    placeholderTextColor={'#7C7C7C'}
    autoCorrect
    />
    
    
    </View>
    
    
    
    
    
          <ScrollView>
            
    
    
     <View style={{flexDirection:'row',marginTop:20,marginLeft:14}}>
    
     <TouchableOpacity style={{
      width:174.5,
      height:189.11,
      borderRadius:18,
      borderWidth:1,
      borderColor:'#53B175B2',
      backgroundColor:'#53B1751A',
      alignItems:'center',
      justifyContent:'center'
    }}>
    
     <Image style={{width:111.38,height:74.9,bottom:5}}source={require('../image/1.png')}/>
    
     <View style={{top:5}}>
       <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>Frash Fruits</Text>
       <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>& Vegetable</Text>
    
     </View>
    
    
    
     </TouchableOpacity>
    
    
    
    
     <TouchableOpacity style={{
      width:174.5,
      height:189.11,
       borderRadius:18,
      borderWidth:1,
      borderColor:'#F8A44CB2',
      backgroundColor:'#F8A44C1A',
       alignItems:'center',
      justifyContent:'center',
      left:10
    }}>
    
     <Image style={{width:111.38,height:74.9,bottom:5}}source={require('../image/2.png')}/>
    
     <View style={{top:5}}>
       <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>Cooking Oil</Text>
       <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>& Ghee</Text>
    
     </View>
    
    
    
     </TouchableOpacity>
    
    
    
    
    
    
    
    
     </View>
    
    
    
     <View style={{flexDirection:'row',marginTop:15,marginLeft:14}}>
    
     <TouchableOpacity style={{
      width:174.5,
      height:189.11,
      borderRadius:18,
      borderWidth:1,
      borderColor:'#F7A593',
      backgroundColor:'#F7A59340',
      alignItems:'center',
      justifyContent:'center'
    }}>
    
     <Image style={{width:111.38,height:74.9,bottom:5}}source={require('../image/3.png')}/>
    
     <View style={{top:5}}>
       <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>Meat & Fish</Text>
       {/* <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>& Vegetable</Text> */}
    
     </View>
    
    
    
    </TouchableOpacity>
    
    
    
    
    <TouchableOpacity style={{
      width:174.5,
      height:189.11,
      borderRadius:18,
      borderWidth:1,
      borderColor:'#D3B0E0',
      backgroundColor:'#D3B0E040',
      alignItems:'center',
      justifyContent:'center',
      left:10
    }}>
    
    <Image style={{width:111.38,height:74.9,bottom:5}}source={require('../image/4.png')}/>
    
     <View style={{top:5}}>
      <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>Bakery & Snacks</Text>
      {/* <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>& Ghee</Text> */}
    
    </View>
    
    
    
    </TouchableOpacity>
    
    
    
    
    
    
    
    
    </View>
    
    
    <View style={{flexDirection:'row',marginTop:15,marginLeft:14}}>
    
    <TouchableOpacity style={{
      width:174.5,
      height:189.11,
      borderRadius:18,
      borderWidth:1,
      borderColor:'#FDE598',
      backgroundColor:'#FDE59840',
       alignItems:'center',
      justifyContent:'center'
    }}>
    
    <Image style={{width:111.38,height:74.9,bottom:5}}source={require('../image/5.png')}/>
    
    <View style={{top:5}}>
      <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>Dairy & Eggs</Text>
      {/* <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>& Vegetable</Text> */}
    
    </View>
    
    
    
    </TouchableOpacity>
    
    
    
    
     <TouchableOpacity style={{
       width:174.5,
       height:189.11,
       borderRadius:18,
       borderWidth:1,
       borderColor:'#B7DFF5',
       backgroundColor:'#B7DFF540',
       alignItems:'center',
      justifyContent:'center',
      left:10
     }}
     onPress={() => navigation.navigate("BeveragScreen")}
     >
    
     <Image style={{width:111.38,height:74.9,bottom:5}}source={require('../image/6.png')}/>
    
     <View style={{top:5}}>
       <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>Beverages</Text>
       {/* <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>& Ghee</Text> */}
    
     </View>
    
    
    
     </TouchableOpacity>
    
    
    
    
    
    
    
    
    </View>
    
    
    
    
    <View style={{flexDirection:'row',marginTop:15,marginLeft:14}}>
    
    <TouchableOpacity style={{
      width:174.5,
       height:189.11,
      borderRadius:18,
      borderWidth:1,
      borderColor:'#D3B0E0',
      backgroundColor:'#D3B0E040',
      alignItems:'center',
      justifyContent:'center'
    }}>
    
    <Image style={{width:111.38,height:74.9,bottom:5}}source={require('../image/3.png')}/>
    
    <View style={{top:5}}>
      <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>Meat & Fish</Text>
      {/* <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>& Vegetable</Text> */}
    
    </View>
    
    
    
    </TouchableOpacity>
    
    
    
    
    <TouchableOpacity style={{
      width:174.5,
      height:189.11,
      borderRadius:18,
      borderWidth:1,
      borderColor:'#F7A593',
      backgroundColor:'#F7A59340',
      alignItems:'center',
      justifyContent:'center',
      left:10
    }}>
    
    <Image style={{width:111.38,height:74.9,bottom:5}}source={require('../image/4.png')}/>
    
    <View style={{top:5}}>
      <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>Bakery & Snacks</Text>
      {/* <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>& Ghee</Text> */}
    
    </View>
    
    
    
    </TouchableOpacity>
    
    
    
    
    
    
    
    
    </View>
    
    
    
    
    
    
    
    
          </ScrollView>
    
        </View>
  );
}

const styles = StyleSheet.create({   
 
  txtinput:{
    width:'88%',
    height:51.57,
    backgroundColor:'#F2F3F2',
    borderRadius:15,
    flexDirection:'row',
    alignSelf:'center',
    // justifyContent:'center',
    alignItems:'center',
    marginTop:25,
    
 },
 text:{
    fontSize:14,
    fontWeight:'600',
    color:'black',
    left:20
 },
 container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor:'#FFF'
  },
  
  

 })

export default ExplorScreen;

