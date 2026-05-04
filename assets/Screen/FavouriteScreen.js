
import React, { useState } from 'react';
import { StyleSheet, View,Text,Image, TextInput, TouchableOpacity, ScrollView  } from 'react-native';
import Modal from 'react-native-modal';
const FavouriteScreen = () => {
  
  const [isModalVisible, setModalVisible] = useState(false);
  
    const toggleModal = () => {
      setModalVisible(!isModalVisible);
    };
  
  return (
        <View style={{flex:1,backgroundColor:'#FFF'}}>
    
    
    <View style={{marginTop:30}}>
        <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',alignSelf:'center'}}>Favorurite</Text>
    </View>
    
    <View style={{
        width:'100%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:30
    }}>
    
    </View>
    
    
    <View style={{flexDirection:'row',marginLeft:30,marginTop:40}}>
    
    <Image style={{width:30.91,height:54.9}}
    source={require('../image/two.png')}/>
    
    
    <View
    style={{
      width:289,
      height:42.84,
      borderWidth:1,
      borderColor:'#FFF',
      left:30,
      top:5
    }}>
    
    
    
    <Text style={{fontSize:16,fontWeight:'500',color:'#181725',fontStyle:'Gilroy-Bold',bottom:5}}>Sprite Can</Text>
    
    <View style={{flexDirection:'row',justifyContent:'space-between'}}>
    
    <Text style={{fontSize:14,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Medium',}}>325ml, Price</Text>
    
    <Text style={{fontSize:16,fontWeight:'600',fontStyle:'gilroy',color:'#181725',bottom:15,left:65}}>$1.50</Text>
    
    <TouchableOpacity>
    <Image style={{width:8.4,height:14,bottom:11.5,marginRight:10}}
    source={require('../image/left.png')}/>
    </TouchableOpacity>
    
    </View>
    
    </View>
    
    
    </View>
    
    
    <View style={{
        width:'90%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:25,
        alignSelf:'center'
    }}>
    
    </View>
    
    
    <View style={{flexDirection:'row',marginLeft:30,marginTop:25}}>
    
    <Image style={{width:30.91,height:54.9}}
    source={require('../image/one.png')}/>
    
    
    <View
    style={{
      width:289,
      height:42.84,
      borderWidth:1,
      borderColor:'#FFF',
      left:30,
      top:5
    }}>
    
    
    
    <Text style={{fontSize:16,fontWeight:'500',color:'#181725',fontStyle:'Gilroy-Bold',bottom:5}}>Diet Coke</Text>
    
    <View style={{flexDirection:'row',justifyContent:'space-between'}}>
    
    <Text style={{fontSize:14,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Medium',}}>325ml, Price</Text>
    
    <Text style={{fontSize:16,fontWeight:'600',fontStyle:'gilroy',color:'#181725',bottom:15,left:65}}>$1.99</Text>
    
    <TouchableOpacity>
    <Image style={{width:8.4,height:14,bottom:11.5,marginRight:10}}
    source={require('../image/left.png')}/>
    </TouchableOpacity>
    
    </View>
    
    </View>
    
    
    </View>
    
    
    <View style={{
        width:'90%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:25,
        alignSelf:'center'
    }}>
    
    </View>
    
    <View style={{flexDirection:'row',marginLeft:30,marginTop:25}}>
    
    <Image style={{width:30.91,height:54.9}}
    source={require('../image/three.png')}/>
    
    
    <View
    style={{
      width:289,
      height:42.84,
      borderWidth:1,
      borderColor:'#FFF',
      left:30,
      top:5
    }}>
    
    
    
    <Text style={{fontSize:16,fontWeight:'500',color:'#181725',fontStyle:'Gilroy-Bold',bottom:5}}>Apple & Grape Juice</Text>
    
    <View style={{flexDirection:'row',justifyContent:'space-between'}}>
    
    <Text style={{fontSize:14,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Medium',}}>2L, Price</Text>
    
    <Text style={{fontSize:16,fontWeight:'600',fontStyle:'gilroy',color:'#181725',bottom:15,left:73}}>$15.50</Text>
    
    <TouchableOpacity>
    <Image style={{width:8.4,height:14,bottom:11.5,marginRight:10}}
    source={require('../image/left.png')}/>
    </TouchableOpacity>
    
    </View>
    
    </View>
    
    
    </View>
    
    
    <View style={{
        width:'90%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:25,
        alignSelf:'center'
    }}>
    
    </View>
    
    
    <View style={{flexDirection:'row',marginLeft:30,marginTop:25}}>
    
    <Image style={{width:30.91,height:54.9}}
    source={require('../image/five.png')}/>
    
    
    <View
    style={{
      width:289,
      height:42.84,
      borderWidth:1,
      borderColor:'#FFF',
      left:30,
      top:5
    }}>
    
    
    
    <Text style={{fontSize:16,fontWeight:'500',color:'#181725',fontStyle:'Gilroy-Bold',bottom:5}}>Coca Cola Can</Text>
    
    <View style={{flexDirection:'row',justifyContent:'space-between'}}>
    
    <Text style={{fontSize:14,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Medium',}}>325ml, Price</Text>
    
    <Text style={{fontSize:16,fontWeight:'600',fontStyle:'gilroy',color:'#181725',bottom:15,left:65}}>$4.99</Text>
    
    <TouchableOpacity>
    <Image style={{width:8.4,height:14,bottom:11.5,marginRight:10}}
    source={require('../image/left.png')}/>
    </TouchableOpacity>
    
    </View>
    
    </View>
    
    
    </View>
    
    
    <View style={{
        width:'90%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:25,
        alignSelf:'center'
    }}>
    
    </View>
    
    <View style={{flexDirection:'row',marginLeft:30,marginTop:25}}>
    
    <Image style={{width:30.91,height:54.9}}
    source={require('../image/six.png')}/>
    
    
    <View
    style={{
      width:289,
      height:42.84,
      borderWidth:1,
      borderColor:'#FFF',
      left:30,
      top:5
    }}>
    
    
    
    <Text style={{fontSize:16,fontWeight:'500',color:'#181725',fontStyle:'Gilroy-Bold',bottom:5}}>Pepsi Can </Text>
    
    <View style={{flexDirection:'row',justifyContent:'space-between'}}>
    
    <Text style={{fontSize:14,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Medium',}}>330ml, Price</Text>
    
    <Text style={{fontSize:16,fontWeight:'600',fontStyle:'gilroy',color:'#181725',bottom:15,left:65}}>$4.99</Text>
    
    <TouchableOpacity>
    <Image style={{width:8.4,height:14,bottom:11.5,marginRight:10}}
    source={require('../image/left.png')}/>
    </TouchableOpacity>
    
    </View>
    
    </View>
    
    
    </View>
    
    
    <View style={{
        width:'90%',
        borderBottomWidth:1,
        borderColor:'#E2E2E2',
        marginTop:25,
        alignSelf:'center'
    }}>
    
    </View>
    
    
    
    
    
    
    
    
    
    
    
    
    <TouchableOpacity
    style={{
      width:'88%',
      height:67,
      alignSelf:'center',
      justifyContent:'center',
      alignItems:'center',
      backgroundColor:'#53B175',
      borderRadius:19,
    //   marginTop:30
    marginTop:45,
    zIndex:10
    }}
    activeOpacity={0.8}
    onPress={toggleModal}
    
    >
    
    <View style={{flexDirection:'row'}}>
    
      <Text style={{fontSize:18,fontWeight:'600',color:'#FFF',fontStyle:'Gilroy'}}>Add All To Cart</Text>
    
    
    
    
    
    
    
    </View>
    
    
    </TouchableOpacity>
    
    


      <Modal style={{width:'90%',alignSelf:'center'}} isVisible={isModalVisible}
      onBackdropPress={toggleModal}
      onBackButtonPress={toggleModal}>
        <View style={{
    backgroundColor:"#FFF",
    // width:"100%",
    // borderRadius:10,
    height:600,
  borderRadius:18,
    padding:20,
    top:10,
    backgroundColor:'#FFF'
  }}>
          

<TouchableOpacity
onPress={toggleModal}>

<Image style={{width:15.71,height:15.53,top:5}}
source={require('../image/bluecorss.png')}/>

</TouchableOpacity>

<View>
  
<Image style={{width:222.35,height:221.85,alignSelf:'center',marginTop:20}}
source={require('../image/bag.png')}/>

</View>


<View style={{alignSelf:'center',marginTop:50}}>
  <Text style={{fontSize:28,fontWeight:'600',fontStyle:'Gilroy',color:'#181725'}}>Oops! Order Failed</Text>
</View>


<View style={{alignSelf:'center',marginTop:15}}>
  <Text style={{fontSize:16,fontWeight:'400',fontStyle:'Gilroy-Medium',color:'#7C7C7C'}}>Something went tembly wrong.</Text>
</View>

          


<TouchableOpacity
style={{
  width:'90%',
  height:67,
  alignSelf:'center',
  justifyContent:'center',
  alignItems:'center',
  backgroundColor:'#53B175',
  borderRadius:19,
  // zIndex:20,
  // bottom:100
  marginTop:65
}}
activeOpacity={0.8}>

  <Text style={{fontSize:18,fontWeight:'600',color:'#FFF',fontStyle:'Gilroy'}}>Please Try Again</Text>

</TouchableOpacity>


<TouchableOpacity
style={{alignSelf:'center',marginTop:20}}activeOpacity={0.5}>
    <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Back to home</Text>
</TouchableOpacity>





        </View>
      </Modal>






    
    
        </View>
        
  );
}

const styles = StyleSheet.create({})

export default FavouriteScreen;
