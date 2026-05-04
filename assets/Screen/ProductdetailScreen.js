import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { useRoute } from '@react-navigation/native';
import { StyleSheet, View,Text, Image, TouchableOpacity } from 'react-native';

const ProductdetailScreen = () => {

     const route = useRoute();
const { product } = route.params;

const navigation =useNavigation()
     const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  function decrease() {
    setCount(count - 1);
  }

const addToCart = () => {
  const item = {
    id: product.id,
    name: product.name,
    qty: count > 0 ? count : 1,
    price: product.price,
    image: product.img,
  };

  navigation.navigate('CartScreen', { item });
};

    return (
        <View style={{flex:1,backgroundColor:'#FFF'}}>

<View style={{flexDirection:'row',justifyContent:'space-between',top:60,marginHorizontal:20,zIndex:20}}>

<TouchableOpacity
onPress={() => navigation.goBack()}>
    <Image style={{width:10,height:18}}source={require('../image/reverse.png')}/>
</TouchableOpacity>


<TouchableOpacity>
    <Image style={{width:18.86,height:18.86}}source={require('../image/load.png')}/>
</TouchableOpacity>


</View>


<View style={{zIndex:30,overflow:'hidden',top:70}}>

<Image style={{width:329,height:200,alignSelf:'center',}}
source={(product.img)}/>

</View>




<View>
    
<Image style={{width:'100%',height:361,borderBottomLeftRadius:25,borderBottomRightRadius:25,bottom:250,overflow:'hidden',zIndex:10}}
source={require('../image/blur.png')}/>

    </View>            

<View style={{flexDirection:'row',justifyContent:'space-between',bottom:230,marginHorizontal:18}}>

<Text style={{fontSize:25,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',left:5}}>{product.name}</Text>


<TouchableOpacity>

<Image style={{width:24,height:24,top:3,right:5,}}
source={require('../image/dil.png')}/>

</TouchableOpacity>


</View>

<Text style={{fontSize:16,fontWeight:'600',fontStyle:'Gilroy',color:'#7C7C7C',bottom:220,left:25}}>1kg, Price</Text>


 <View style={{flexDirection:'row',justifyContent:'space-between',marginLeft:20,bottom:180}}>

<TouchableOpacity
onPress={decrease}>
    <Text style={{fontSize:45,width:20,height:120,fontWeight:'600',color:'#B3B3B3',bottom:18}}>-</Text>
</TouchableOpacity>

<View style={{
    width:45.67,
    height:45.67,
    borderColor:'#E2E2E2',
    borderWidth:1,
    borderRadius:17,
    bottom:10,
    right:30,
    justifyContent:'center',
    alignItems:'center'
}}>

<Text style={{ fontSize: 18,fontWeight:'600',color:'#181725' }}>{count}</Text>

</View>



<TouchableOpacity
onPress={increase}>
    <Text style={{fontSize:35,width:20,height:120,fontWeight:'400',color:'#53B175',marginRight:80,bottom:13,right:60}}>+</Text>
</TouchableOpacity>



<Text style={{fontSize:24,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',marginRight:20,bottom:5}}>${product.price}</Text>


</View> 


<View style={{
    borderBottomWidth:1,
    borderColor:'#E2E2E2B2',
    width:'90%',
alignSelf:'center',
bottom:230
}}>

</View>


<View style={{flexDirection:'row',justifyContent:'space-between',bottom:210,marginHorizontal:20}}>

<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Product Detail</Text>

<TouchableOpacity>
<Image style={{width:20,height:12,top:2}}
source={require('../image/down.png')}/>
</TouchableOpacity>


</View>


<View style={{bottom:200,marginLeft:22}}>

<Text style={{fontSize:13,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Medium'}}>Apples are nutritious. Apples may be good for weight loss. </Text>

<Text style={{fontSize:13,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Medium'}}>apples may be good for your heart. As part of a healtful </Text>


<Text style={{fontSize:13,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Medium'}}>and varied diet.</Text>

</View>



<View style={{
    borderBottomWidth:1,
    borderColor:'#E2E2E2B2',
    width:'90%',
alignSelf:'center',
bottom:175
}}>

</View>



<View style={{flexDirection:'row',justifyContent:'space-between',bottom:160,marginHorizontal:20,}}>

<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:2}}>Nutritions</Text>



<View style={{
    width:35.61,
    height:19,
    backgroundColor:'#EBEBEB',
    borderRadius:5,
    alignItems:'center',
    justifyContent:'center',
    left:105,
    top:2
}}>

<Text style={{fontSize:10,fontWeight:'600',color:'#7C7C7C'}}>100gr</Text>
</View>


<TouchableOpacity>
<Image style={{width:8.4,height:14,top:2}}
source={require('../image/left.png')}/>
</TouchableOpacity>


</View>


<View style={{
    borderBottomWidth:1,
    borderColor:'#E2E2E2B2',
    width:'90%',
alignSelf:'center',
bottom:145
}}>

</View>


<View style={{flexDirection:'row',justifyContent:'space-between',bottom:130,marginHorizontal:20,left:3}}>

<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Review</Text>

<Image style={{width:14.72,height:14,left:160,top:2}}source={require('../image/star.png')}/>
<Image style={{width:14.72,height:14,left:125,top:2}}source={require('../image/star.png')}/>
<Image style={{width:14.72,height:14,left:90,top:2}}source={require('../image/star.png')}/>
<Image style={{width:14.72,height:14,left:55,top:2}}source={require('../image/star.png')}/>
<Image style={{width:14.72,height:14,left:20,top:2}}source={require('../image/star.png')}/>

<TouchableOpacity>
<Image style={{width:8.4,height:14,top:3}}
source={require('../image/left.png')}/>
</TouchableOpacity>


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
bottom:115
}}
activeOpacity={0.8}
onPress={addToCart}
>

  <Text style={{fontSize:18,fontWeight:'600',color:'#FFF',fontStyle:'Gilroy'}}>Add To Basket</Text>

</TouchableOpacity>



        </View>
    );
}

const styles = StyleSheet.create({})

export default ProductdetailScreen;
