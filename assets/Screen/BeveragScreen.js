
import { useNavigation } from '@react-navigation/native';
import React, { useContext } from 'react';
import { StyleSheet, View ,Image,TouchableOpacity,Text, ScrollView} from 'react-native';
import { CartContext } from '../Navigation/CartContext';

const BeveragScreen = () => {
    const navigation =useNavigation()

    const { addToCart } = useContext(CartContext)

    // const { cart, addToCart, removeFromCart } = useContext(CartContext);

  return (
    <View style={{flex:1,backgroundColor:'#FFF'}}>
      

      <View style={{flexDirection:'row',justifyContent:'space-between',top:40,marginHorizontal:30,zIndex:20}}>
      
      <TouchableOpacity
       onPress={() => navigation.goBack()}>
          <Image style={{width:10,height:18}}source={require('../image/reverse.png')}/>
      </TouchableOpacity>
      
      <Text style={{fontSize:20,fontWeight:'500',color:'#181725',fontStyle:'Gilroy-Bold'}}>Beverages</Text>
      
      <TouchableOpacity>
          <Image style={{width:18.86,height:18.86}}source={require('../image/share.png')}/>
      </TouchableOpacity>
      
      
      </View>
      

<ScrollView>

<View style={{flexDirection:'row',marginLeft:20,marginTop:70}}>


<View style={styles.box}>


<Image style={{width:44.49,height:89.36,top:5,alignSelf:'center'}}
source={require('../image/one.png')}/>


<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Diet Coke</Text>

<Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>355ml, Price</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:45}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$1.99</Text>

<TouchableOpacity
 onPress={() =>
    addToCart({
 id: 'b1',
 name: 'Diet Coke',
 price: 1.99,
img: require('../image/one.png'),
    })
  }
>
    <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
</TouchableOpacity>


</View>
</View>


<View style={styles.boxx}>

<Image style={{width:44.49,height:89.36,top:5,alignSelf:'center'}}
source={require('../image/two.png')}/>


<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Sprite Can</Text>

<Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>325ml, Price</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:45}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$1.50</Text>

<TouchableOpacity
 onPress={() =>
    addToCart({
      id: 'b2',
      name: 'Sprite Can',
      price: 1.50,
      img: require('../image/two.png'),
    })
  }>
    <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
</TouchableOpacity>


</View>

</View>
</View>



<View style={{flexDirection:'row',marginLeft:20,marginTop:20}}>


<View style={styles.box}>


<Image style={{width:44.49,height:89.36,top:5,alignSelf:'center'}}
source={require('../image/three.png')}/>


<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Apple & Grape 
Juice</Text>

<Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>2L, Price</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:30}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$15.99</Text>

<TouchableOpacity
onPress={() =>
    addToCart({
      id: 'b3',
      name: 'Apple & Grape Juice',
      price: 15.99,
      img: require('../image/three.png'),
    })
  }
>
    <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
</TouchableOpacity>


</View>
</View>


<View style={styles.boxx}>

<Image style={{width:44.49,height:89.36,top:5,alignSelf:'center'}}
source={require('../image/four.png')}/>


<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Orenge Juice</Text>

<Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:15,right:5}}>2L, Price</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:45}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$15.99</Text>

<TouchableOpacity
onPress={() =>
    addToCart({
      id: 'b4',
      name: 'Orenge Juice',
      price: 15.99,
      img: require('../image/four.png'),
    })
  }>
    <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
</TouchableOpacity>


</View>

</View>
</View>


<View style={{flexDirection:'row',marginLeft:20,marginTop:20}}>


<View style={styles.box}>


<Image style={{width:44.49,height:89.36,top:5,alignSelf:'center'}}
source={require('../image/five.png')}/>


<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Coca Cola Can</Text>

<Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>325ml, Price</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:45}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

<TouchableOpacity
onPress={() =>
    addToCart({
      id: 'b5',
      name: 'Coca Cola Can',
      price: 4.99,
      img: require('../image/five.png'),
    })
  }>
    <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
</TouchableOpacity>


</View>
</View>


<View style={styles.boxx}>

<Image style={{width:44.49,height:89.36,top:5,alignSelf:'center'}}
source={require('../image/six.png')}/>


<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Pepsi Can </Text>

<Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>330ml, Price</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:45}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

<TouchableOpacity
onPress={() =>
    addToCart({
      id: 'b6',
      name: 'Pepsi Can',
      price: 4.99,
      img: require('../image/six.png'),
    })
  }>
    <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
</TouchableOpacity>


</View>

</View>
</View>


<View style={{flexDirection:'row',marginLeft:20,marginTop:20}}>


<View style={styles.box}>


<Image style={{width:105,height:85,top:5,alignSelf:'center'}}
source={require('../image/banana.png')}/>


<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Organic Bananas</Text>

<Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>7pcs, Priceg</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

<TouchableOpacity>
    <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
</TouchableOpacity>


</View>
</View>


<View style={styles.boxx}>

<Image style={{width:105,height:85,top:5,alignSelf:'center'}}
source={require('../image/apple.png')}/>


<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Red Apple</Text>

<Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>1kg, Priceg</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

<TouchableOpacity>
    <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
</TouchableOpacity>


</View>

</View>
</View>




</ScrollView>





    </View>
  );
}

const styles = StyleSheet.create({
   box:{
    width:173.32,
    height:248.51,
    borderWidth:1,
    borderColor:'#E2E2E2',
    borderRadius:18,
    backgroundColor:'#FFF',
    padding:20,
    // justifyContent:'center'
    // alignItems:'center'
 },

 boxx:{
       width:173.32,
    height:248.51,
    left:10,
    borderWidth:1,
    borderColor:'#E2E2E2',
    borderRadius:18,
    backgroundColor:'#FFF',
    // alignItems:'center'
    padding:20,
 },
})

export default BeveragScreen;
