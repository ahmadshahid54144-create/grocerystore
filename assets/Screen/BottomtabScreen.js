
import { useNavigation } from '@react-navigation/native';
import React, { useState } from "react";
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons,} from "@expo/vector-icons";

const Tab = createBottomTabNavigator();
const navigation =useNavigation()
// Home Screen
function ShopScreen() {
  return (
    
      <View style={{flex:1,backgroundColor:'#FFFF',}}>
                
                <View style={{alignSelf:'center',marginTop:60}}>
    <Image style={{width:35,height:40}}source={require('../image/colorcarrot.png')}/>
                </View>
    
    <View style={{flexDirection:'row',alignSelf:'center',alignItems:'center',marginTop:5}}>
    
    <Image style={{width:15.13,height:18.17,right:5}}
    source={require('../image/loc.png')}/>
    
    <Text style={{fontSize:18,fontWeight:'600',color:'#4C4F4D',fontStyle:'Gilroy'}}>haka, Banassre</Text>
    
    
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
    
    
    <View style={{alignItems:'center'}}>
    
    <Image style={{width:'88%',height:120,marginTop:20}}
    source={require('../image/poster.png')}/>
    
    </View>
    
    <ScrollView>
    
    <View style={{flexDirection:'row',justifyContent:'space-between',marginHorizontal:23,marginTop:20}}>
    
    <Text style={{fontSize:24,fontWeight:'600',color:'#030303',fontStyle:'Gilroy'}}>Exclusive Offer</Text>
    
    <TouchableOpacity
    onPress={()=>navigation.navigate('SplashScreen')}
    >
        <Text style={{fontSize:16,fontWeight:'600',color:'#53B175',fontStyle:'Gilroy',marginTop:5,right:7}}>See all</Text>
    </TouchableOpacity>
    
    
    
    </View>
    
    
    <ScrollView horizontal showsHorizontalScrollIndicator={false} >
    
    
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
    
    
    
    <View style={styles.boxxx}>
    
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
    
    
    
    <View style={{flexDirection:'row',justifyContent:'space-between',marginHorizontal:23,marginTop:20}}>
    
    <Text style={{fontSize:24,fontWeight:'600',color:'#030303',fontStyle:'Gilroy'}}>Best Selling</Text>
    
    <TouchableOpacity>
        <Text style={{fontSize:16,fontWeight:'600',color:'#53B175',fontStyle:'Gilroy',marginTop:5,right:7}}>See all</Text>
    </TouchableOpacity>
    
    
    
    </View>
    
    
    <ScrollView horizontal showsHorizontalScrollIndicator={false} >
    
    
    <View style={{flexDirection:'row',marginLeft:20,marginTop:20}}>
    
    
    <View style={styles.box}>
    
    
    <Image style={{width:105,height:85,top:5,alignSelf:'center'}}
    source={require('../image/veg1.png')}/>
    
    
    <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Organic Capcicum</Text>
    
    <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>1kg, Priceg</Text>
    
    <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>
    
    <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>
    
    <TouchableOpacity>
        <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
    </TouchableOpacity>
    
    
    </View>
    </View>
    
    
    <View style={styles.boxx}>
    
    <Image style={{width:105,height:90,top:5,alignSelf:'center'}}
    source={require('../image/veg2.png')}/>
    
    
    <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Ginjer</Text>
    
    <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>1kg, Priceg</Text>
    
    <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>
    
    <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>
    
    <TouchableOpacity>
        <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
    </TouchableOpacity>
    
    
    </View>
    
    
    
    
    </View>
    
    
    
    <View style={styles.boxxx}>
    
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
    
    
    
    
    <View style={{flexDirection:'row',justifyContent:'space-between',marginHorizontal:23,marginTop:20}}>
    
    <Text style={{fontSize:24,fontWeight:'600',color:'#030303',fontStyle:'Gilroy'}}>Groceries</Text>
    
    <TouchableOpacity>
        <Text style={{fontSize:16,fontWeight:'600',color:'#53B175',fontStyle:'Gilroy',marginTop:5,right:7}}>See all</Text>
    </TouchableOpacity>
    
    
    </View>
    
    
    <ScrollView horizontal  showsHorizontalScrollIndicator={false}>
    
    
    <TouchableOpacity activeOpacity={0.8}>
    <View style={styles.square}>
    
    <Image style={{width:72.9,height:72.9,left:15}}
    source={require('../image/beans.png')}/>
    
    <Text style={{fontSize:20,fontWeight:'600',color:'#3E423F',fontStyle:'Gilroy',left:25}}>Pulses</Text>
    
    </View>
    </TouchableOpacity>
    
    
    <TouchableOpacity activeOpacity={0.8}>
    
    <View style={styles.squaree}>
    
    
    <Image style={{width:72.9,height:72.9,left:15}}
    source={require('../image/rice.png')}/>
    
    <Text style={{fontSize:20,fontWeight:'600',color:'#3E423F',fontStyle:'Gilroy',left:25}}>Rice</Text>
    
    
    </View>
    
    </TouchableOpacity>
    
    <View style={styles.squareee}>
    
    
    <Image style={{width:72.9,height:72.9,left:15}}
    source={require('../image/rice.png')}/>
    
    <Text style={{fontSize:20,fontWeight:'600',color:'#3E423F',fontStyle:'Gilroy',left:25}}>Pulses</Text>
    
    
    </View>
    </ScrollView>
    
    
    
    <ScrollView horizontal showsHorizontalScrollIndicator={false} >
    
    
    <View style={{flexDirection:'row',marginLeft:20,marginTop:20}}>
    
    
    <View style={styles.box}>
    
    
    <Image style={{width:105,height:85,top:5,alignSelf:'center'}}
    source={require('../image/beef.png')}/>
    
    
    <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Beef Bone</Text>
    
    <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>1kg, Priceg</Text>
    
    <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>
    
    <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>
    
    <TouchableOpacity>
        <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
    </TouchableOpacity>
    
    
    </View>
    </View>
    
    
    <View style={styles.boxx}>
    
    <Image style={{width:125,height:90,top:5,alignSelf:'center'}}
    source={require('../image/chicken.png')}/>
    
    
    <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Broiler Chicken</Text>
    
    <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>1kg, Priceg</Text>
    
    <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>
    
    <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>
    
    <TouchableOpacity>
        <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
    </TouchableOpacity>
    
    
    </View>
    
    
    
    
    </View>
    
    
    
    <View style={styles.boxxx}>
    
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
    
    
    
    
    
    
    
    </ScrollView>
            </View>



  );
}

// Profile Screen
function ExploreScreen() {

    
    
  return (
    <View style={{flex:1,backgroundColor:'#fff',}}>

<View style={{flexDirection:'row',marginTop:30,alignItems:'center',justifyContent:'space-between'}}>


<View style={styles.txtinput1}>

<Image style={{width:18.21,height:18.21,left:15}}
source={require('../image/search.png')}/>

<TextInput
style={styles.text}
placeholder='Search Store'
placeholderTextColor={'#7C7C7C'}
autoCorrect
/>


</View>

<TouchableOpacity>
<Image style={{width:16.8,height:17.85,right:20,top:10}}
source={require('../image/share.png')}/>
</TouchableOpacity>

</View>



<ScrollView>

<View style={{flexDirection:'row',marginLeft:20,marginTop:40}}>


<View style={styles.box}>


<Image style={{width:121.69,height:121.69,alignSelf:'center'}}
source={require('../image/eg.png')}/>


<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',right:5,}}>Egg Chicken Red</Text>

<Text style={{fontSize:14,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',right:5}}>4pcs, Price</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:25}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$1.99</Text>

<TouchableOpacity>
    <Image style={{width:45,height:45,bottom:20,left:5}}source={require('../image/additem.png')}/>
</TouchableOpacity>


</View>
</View>


<View style={styles.boxx}>

<Image style={{width:129.06,height:85.83,top:5,alignSelf:'center',marginTop:5}}
source={require('../image/egg.png')}/>


<Text style={{fontSize:15,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:17,right:5,marginTop:10}}>Egg Chicken White</Text>

<Text style={{fontSize:14,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:19,right:5}}>180g, Price</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:45}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10,}}>$1.50</Text>

<TouchableOpacity>
    <Image style={{width:45,height:45,bottom:20,left:5}}source={require('../image/additem.png')}/>
</TouchableOpacity>


</View>

</View>
</View>



<View style={{flexDirection:'row',marginLeft:20,marginTop:20}}>


<View style={styles.box}>


<Image style={{width:72.39,height:96.9,top:5,alignSelf:'center'}}
source={require('../image/pasta.png')}/>


<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Egg Pasta </Text>

<Text style={{fontSize:14,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:15,right:5}}>30gm, Price</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:45}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10,right:5}}>$15.99</Text>

<TouchableOpacity>
    <Image style={{width:45,height:45,bottom:20,left:5}}source={require('../image/additem.png')}/>
</TouchableOpacity>


</View>
</View>


<View style={styles.boxx}>

<Image style={{width:61.35,height:93.52,top:5,alignSelf:'center'}}
source={require('../image/noodle.png')}/>


<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Egg Noodles</Text>

<Text style={{fontSize:14,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:15,right:5}}>2L, Price</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:45}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$15.99</Text>

<TouchableOpacity>
    <Image style={{width:45,height:45,bottom:20,left:5}}source={require('../image/additem.png')}/>
</TouchableOpacity>


</View>

</View>
</View>


<View style={{flexDirection:'row',marginLeft:20,marginTop:20}}>


<View style={styles.box}>


<Image style={{width:51.46,height:91.88,top:5,alignSelf:'center'}}
source={require('../image/jam.png')}/>


<Text style={{fontSize:14,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Mayonnais Eggless</Text>

<Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>325ml, Price</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:45}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

<TouchableOpacity>
    <Image style={{width:45,height:45,bottom:20,left:5}}source={require('../image/additem.png')}/>
</TouchableOpacity>


</View>
</View>


<View style={styles.boxx}>

<Image style={{width:100.63,height:65.41,alignSelf:'center',marginTop:20}}
source={require('../image/noodles.png')}/>


<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Egg Noodles</Text>

<Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:15,right:5}}>330ml, Price</Text>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:50}}>

<Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

<TouchableOpacity>
    <Image style={{width:45,height:45,bottom:20,left:5}}source={require('../image/additem.png')}/>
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

// Settings Screen
function CartScreen() {
    
         const [count, setCount] = useState(0);
    
      function increase() {
        setCount(count + 1);
      }
    
      function decrease() {
        setCount(count - 1);
      }


  const [countnum, setCounts] = useState(0);
    
      function increasee() {
        setCounts(countnum + 1);
      }
    
      function decreasee() {
        setCounts(countnum - 1);
      }


        const [countnumm, setCountss] = useState(0);
    
      function increaseee() {
        setCountss(countnumm + 1);
      }
    
      function decreaseee() {
        setCountss(countnumm - 1);
      }


       const [countnummm, setCountsss] = useState(0);
    
      function increaseeee() {
        setCountsss(countnummm + 1);
      }
    
      function decreaseeee() {
        setCountsss(countnummm - 1);
      }


      const [countnummmm, setCountssss] = useState(0);
    
      function increaseeeee() {
        setCountsss(countnummmm + 1);
      }
    
      function decreaseeeee() {
        setCountsss(countnummmm - 1);
      }

      
      const [countnummmmfour, setCountsssss] = useState(0);
    
      function increaseeeeee() {
        setCountsssss(countnummmmfour + 1);
      }
    
      function decreaseeeeee() {
        setCountsssss(countnummmmfour - 1);
      }


  return (
   <View style={{flex:1,backgroundColor:'#FFF'}}>

<View style={{marginTop:50}}>
    <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',alignSelf:'center'}}>My Cart</Text>
</View>

<View style={{
    width:'100%',
    borderBottomWidth:1,
    borderColor:'#E2E2E2',
    marginTop:30
}}>

</View>

<ScrollView>

<View style={{
    width:'90%',
    height:97,
    borderWidth:1,
    borderColor:'#FFF',
    alignSelf:'center',
    marginTop:25
}}>


<View style={{flexDirection:'row',justifyContent:'space-between'}}>

<Image style={{width:70.43,height:64.69,top:15}}
source={require('../image/veg1.png')}/>

<Text style={{fontSize:16,fontWeight:'500',color:'#181725',bottom:5,right:65,fontStyle:'Gilroy-Bold'}}>Bell Pepper Red</Text>



<TouchableOpacity>
<Image style={{width:14.16,height:14,}}
source={require('../image/cross.png')}/>

</TouchableOpacity>




</View>


<Text style={{fontSize:14,fontWeight:'500',color:'#7C7C7C',alignSelf:'center',right:63,bottom:47}}>1kg, Price</Text>

<View style={{flexDirection:'row',alignSelf:'center',justifyContent:'space-between'}}>

<View style={{
    width:45.67,
    height:45.67,
    borderColor:'#F0F0F0',
    borderWidth:1,
    borderRadius:17,
    bottom:30,
    right:20,
    justifyContent:'center',
    alignItems:'center',alignSelf:'center',
    // right:65,
    // flexDirection:'row'
}}>

<TouchableOpacity
onPress={decrease}>

<Text style={{ fontSize:40,fontWeight:'600',color:'#B3B3B3',bottom:5 }}>-</Text>
</TouchableOpacity>

</View>


<Text style={{fontSize:16,fontWeight:'600',color:'black',right:5,bottom:15,fontStyle:'gilroy'}}>{count}</Text>






<View style={{
    width:45.67,
    height:45.67,
    borderColor:'#F0F0F0',
    borderWidth:1,
    borderRadius:17,
    bottom:30,
    // right:10,
    justifyContent:'center',
    alignItems:'center',alignSelf:'center',
    // right:65,
    // flexDirection:'row'
    left:10
}}>

<TouchableOpacity
onPress={increase}>
<Text style={{ fontSize:40,fontWeight:'600',color:'#53B175',bottom:5 }}>+</Text>
</TouchableOpacity>

</View>




<Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:115,bottom:15}}>$4.99</Text>

</View>


{/* <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>$4.99</Text> */}


</View>




<View style={{
    width:'90%',
    borderBottomWidth:1,
    borderColor:'#E2E2E2',
    marginTop:30,
    alignSelf:'center'
}}>

</View>



<View style={{
    width:'90%',
    height:97,
    borderWidth:1,
    borderColor:'#FFF',
    alignSelf:'center',
    marginTop:25
}}>

<View style={{flexDirection:'row',justifyContent:'space-between'}}>

<Image style={{width:86.43,height:64.69,top:15}}
source={require('../image/eg.png')}/>

<Text style={{fontSize:16,fontWeight:'500',color:'#181725',bottom:5,right:65,fontStyle:'Gilroy-Bold'}}>Egg Chicken Red</Text>



<TouchableOpacity>
<Image style={{width:14.16,height:14,}}
source={require('../image/cross.png')}/>

</TouchableOpacity>




</View>


<Text style={{fontSize:14,fontWeight:'500',color:'#7C7C7C',alignSelf:'center',right:55,bottom:47,fontStyle:'Gilroy-Bold'}}>4pcs, Price</Text>

<View style={{flexDirection:'row',alignSelf:'center',justifyContent:'space-between'}}>

<View style={{
    width:45.67,
    height:45.67,
    borderColor:'#F0F0F0',
    borderWidth:1,
    borderRadius:17,
    bottom:30,
    right:15,
    justifyContent:'center',
    alignItems:'center',alignSelf:'center',
    // right:65,
    // flexDirection:'row'
}}>

<TouchableOpacity
onPress={decreasee}>

<Text style={{ fontSize:40,fontWeight:'600',color:'#B3B3B3',bottom:5 }}>-</Text>
</TouchableOpacity>

</View>


<Text style={{fontSize:16,fontWeight:'600',color:'black',bottom:15,fontStyle:'gilroy'}}>{countnum}</Text>






<View style={{
    width:45.67,
    height:45.67,
    borderColor:'#F0F0F0',
    borderWidth:1,
    borderRadius:17,
    bottom:30,
    // right:10,
    justifyContent:'center',
    alignItems:'center',alignSelf:'center',
    // right:65,
    // flexDirection:'row'
    left:20
}}>

<TouchableOpacity
onPress={increasee}>
<Text style={{ fontSize:40,fontWeight:'600',color:'#53B175',bottom:5 }}>+</Text>
</TouchableOpacity>

</View>




<Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:115,bottom:15}}>$1.99</Text>

</View>


{/* <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>$4.99</Text> */}


</View>



<View style={{
    width:'90%',
    borderBottomWidth:1,
    borderColor:'#E2E2E2',
    marginTop:30,
    alignSelf:'center'
}}>

</View>



<View style={{
    width:'90%',
    height:97,
    borderWidth:1,
    borderColor:'#FFF',
    alignSelf:'center',
    marginTop:25
}}>

<View style={{flexDirection:'row',justifyContent:'space-between'}}>

<Image style={{width:86.43,height:64.69,top:15}}
source={require('../image/banana.png')}/>

<Text style={{fontSize:16,fontWeight:'500',color:'#181725',bottom:5,right:65,fontStyle:'Gilroy-Bold'}}>Organic Bananas</Text>



<TouchableOpacity>
<Image style={{width:14.16,height:14,}}
source={require('../image/cross.png')}/>

</TouchableOpacity>




</View>


<Text style={{fontSize:14,fontWeight:'500',color:'#7C7C7C',alignSelf:'center',right:55,bottom:47}}>12kg, Price</Text>

<View style={{flexDirection:'row',alignSelf:'center',justifyContent:'space-between'}}>

<View style={{
    width:45.67,
    height:45.67,
    borderColor:'#F0F0F0',
    borderWidth:1,
    borderRadius:17,
    bottom:30,
    right:15,
    justifyContent:'center',
    alignItems:'center',alignSelf:'center',
    // right:65,
    // flexDirection:'row'
}}>

<TouchableOpacity
onPress={decreaseeee}>

<Text style={{ fontSize:40,fontWeight:'600',color:'#B3B3B3',bottom:5 }}>-</Text>
</TouchableOpacity>

</View>


<Text style={{fontSize:16,fontWeight:'600',color:'black',bottom:15,fontStyle:'gilroy'}}>{countnummm}</Text>






<View style={{
    width:45.67,
    height:45.67,
    borderColor:'#F0F0F0',
    borderWidth:1,
    borderRadius:17,
    bottom:30,
    // right:10,
    justifyContent:'center',
    alignItems:'center',alignSelf:'center',
    // right:65,
    // flexDirection:'row'
    left:20
}}>

<TouchableOpacity
onPress={increaseeee}>
<Text style={{ fontSize:40,fontWeight:'600',color:'#53B175',bottom:5 }}>+</Text>
</TouchableOpacity>

</View>




<Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:115,bottom:15}}>$3.00</Text>

</View>


{/* <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>$4.99</Text> */}


</View>





<View style={{
    width:'90%',
    borderBottomWidth:1,
    borderColor:'#E2E2E2',
    marginTop:30,
    alignSelf:'center'
}}>

</View>



<View style={{
    width:'90%',
    height:97,
    borderWidth:1,
    borderColor:'#FFF',
    alignSelf:'center',
    marginTop:25
}}>

<View style={{flexDirection:'row',justifyContent:'space-between'}}>

<Image style={{width:86.43,height:70.69,top:15}}
source={require('../image/veg2.png')}/>

<Text style={{fontSize:16,fontWeight:'500',color:'#181725',bottom:5,right:103,fontStyle:'Gilroy-Bold'}}>Ginger</Text>



<TouchableOpacity>
<Image style={{width:14.16,height:14,}}
source={require('../image/cross.png')}/>

</TouchableOpacity>




</View>


<Text style={{fontSize:14,fontWeight:'500',color:'#7C7C7C',alignSelf:'center',right:53,bottom:52}}>4pcs, Price</Text>

<View style={{flexDirection:'row',alignSelf:'center',justifyContent:'space-between'}}>

<View style={{
    width:45.67,
    height:45.67,
    borderColor:'#F0F0F0',
    borderWidth:1,
    borderRadius:17,
    bottom:30,
    right:15,
    justifyContent:'center',
    alignItems:'center',alignSelf:'center',
    // right:65,
    // flexDirection:'row'
}}>

<TouchableOpacity
onPress={decreaseeeeee}>

<Text style={{ fontSize:40,fontWeight:'600',color:'#B3B3B3',bottom:5 }}>-</Text>
</TouchableOpacity>

</View>


<Text style={{fontSize:16,fontWeight:'600',color:'black',bottom:15,fontStyle:'gilroy'}}>{countnummmmfour}</Text>






<View style={{
    width:45.67,
    height:45.67,
    borderColor:'#F0F0F0',
    borderWidth:1,
    borderRadius:17,
    bottom:30,
    // right:10,
    justifyContent:'center',
    alignItems:'center',alignSelf:'center',
    // right:65,
    // flexDirection:'row'
    left:20
}}>

<TouchableOpacity
onPress={increaseeeeee}>
<Text style={{ fontSize:40,fontWeight:'600',color:'#53B175',bottom:5 }}>+</Text>
</TouchableOpacity>

</View>




<Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:115,bottom:15}}>$2.99</Text>

</View>


{/* <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>$4.99</Text> */}


</View>





<View style={{
    width:'90%',
    borderBottomWidth:1,
    borderColor:'#E2E2E2',
    marginTop:30,
    alignSelf:'center'
}}>

</View>



<View style={{
    width:'90%',
    height:97,
    borderWidth:1,
    borderColor:'#FFF',
    alignSelf:'center',
    marginTop:25
}}>

<View style={{flexDirection:'row',justifyContent:'space-between'}}>

<Image style={{width:86.43,height:64.69,top:15}}
source={require('../image/apple.png')}/>

<Text style={{fontSize:16,fontWeight:'500',color:'#181725',bottom:5,right:65}}>Egg Chicken Red</Text>



<TouchableOpacity>
<Image style={{width:14.16,height:14,}}
source={require('../image/cross.png')}/>

</TouchableOpacity>




</View>


<Text style={{fontSize:14,fontWeight:'500',color:'#7C7C7C',alignSelf:'center',right:55,bottom:47}}>4pcs, Price</Text>

<View style={{flexDirection:'row',alignSelf:'center',justifyContent:'space-between'}}>

<View style={{
    width:45.67,
    height:45.67,
    borderColor:'#F0F0F0',
    borderWidth:1,
    borderRadius:17,
    bottom:30,
    right:15,
    justifyContent:'center',
    alignItems:'center',alignSelf:'center',
    // right:65,
    // flexDirection:'row'
}}>

<TouchableOpacity
onPress={decreaseee}>

<Text style={{ fontSize:40,fontWeight:'600',color:'#B3B3B3',bottom:5 }}>-</Text>
</TouchableOpacity>

</View>


<Text style={{fontSize:16,fontWeight:'600',color:'black',bottom:15,fontStyle:'gilroy'}}>{countnumm}</Text>






<View style={{
    width:45.67,
    height:45.67,
    borderColor:'#F0F0F0',
    borderWidth:1,
    borderRadius:17,
    bottom:30,
    // right:10,
    justifyContent:'center',
    alignItems:'center',alignSelf:'center',
    // right:65,
    // flexDirection:'row'
    left:20
}}>

<TouchableOpacity
onPress={increaseee}>
<Text style={{ fontSize:40,fontWeight:'600',color:'#53B175',bottom:5 }}>+</Text>
</TouchableOpacity>

</View>




<Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:115,bottom:15}}>$1.99</Text>

</View>


{/* <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>$4.99</Text> */}


</View>

</ScrollView>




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
bottom:20,
zIndex:10
}}
activeOpacity={0.8}>

<View style={{flexDirection:'row'}}>

  <Text style={{fontSize:18,fontWeight:'600',color:'#FFF',fontStyle:'Gilroy'}}>Go to Checkout</Text>


<View style={{
    width:43,
    height:22,
    borderRadius:4,
    backgroundColor:'#489E67',
    alignItems:'center',
    justifyContent:'center',
    left:70
}}>

<Text style={{fontSize:12,fontWeight:'600',color:'#FFF'}}>$12.96</Text>
</View>

</View>


</TouchableOpacity>




   </View>
  );
}

function FavouriteScreen() {
  return (
    <View style={{flex:1,backgroundColor:'#FFF'}}>


<View style={{marginTop:50}}>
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
<Image style={{width:8.4,height:14,bottom:10}}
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


<View style={{flexDirection:'row',marginLeft:30,marginTop:35}}>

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
<Image style={{width:8.4,height:14,bottom:10}}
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

<View style={{flexDirection:'row',marginLeft:30,marginTop:35}}>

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
<Image style={{width:8.4,height:14,bottom:10}}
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


<View style={{flexDirection:'row',marginLeft:30,marginTop:35}}>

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
<Image style={{width:8.4,height:14,bottom:10}}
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

<View style={{flexDirection:'row',marginLeft:30,marginTop:35}}>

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
<Image style={{width:8.4,height:14,bottom:10}}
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
marginTop:60,
zIndex:10
}}
activeOpacity={0.8}>

<View style={{flexDirection:'row'}}>

  <Text style={{fontSize:18,fontWeight:'600',color:'#FFF',fontStyle:'Gilroy'}}>Add All To Cart</Text>







</View>


</TouchableOpacity>




    </View>
  );
}

function AccountScreen() {
  return (
    
    
     <View style={{flex:1,backgroundColor:'#FFF'}}>

      <View style={{alignSelf:'center',marginTop:40}}>
        <Text style={{fontSize:20,color:'#181725'}}>
          Find Products
        </Text>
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
        


 <View style={{flexDirection:'row',marginTop:20,marginLeft:25}}>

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



 <View style={{flexDirection:'row',marginTop:15,marginLeft:25}}>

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


<View style={{flexDirection:'row',marginTop:15,marginLeft:25}}>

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
 }}>

 <Image style={{width:111.38,height:74.9,bottom:5}}source={require('../image/6.png')}/>

 <View style={{top:5}}>
   <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>Beverages</Text>
   {/* <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',}}>& Ghee</Text> */}

 </View>



 </TouchableOpacity>








</View>




<View style={{flexDirection:'row',marginTop:15,marginLeft:25}}>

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


export default function App() {
  return (



    <NavigationContainer >
      <Tab.Navigator
        screenOptions={({ route ,}) => ({
          headerShown: false,
          // marginbottom:0,
          tabBarStyle:{
            borderTopLeftRadius:15,
            borderTopRightRadius:15
          },
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === "Shop") {
              iconName = focused ? "storefront" : "storefront-outline";
            } else if (route.name === "Explore") {
              iconName = focused ? "search" : "search-outline";
            } else if (route.name === "Cart") {
              iconName = focused ? "cart" : "cart-outline";
            }
 else if (route.name === "Favourite") {
              iconName = focused 
              ? "heart" 
              : "heart-outline";
            }

else if (route.name === "Account") {
              iconName = focused 
              ? "person" 
              : "person-outline";
            }



            return <Ionicons name={iconName} size={24} color={color} />;
          },
          tabBarActiveTintColor: "#53B175",
          tabBarInactiveTintColor: "#181725",
        })}
      >
        <Tab.Screen name="Shop" component={ShopScreen} />
        <Tab.Screen name="Explore" component={ExploreScreen} />
        <Tab.Screen name="Cart" component={CartScreen} />
        <Tab.Screen name="Favourite" component={FavouriteScreen} />
<Tab.Screen name="Account" component={AccountScreen} />

      </Tab.Navigator>
      
    </NavigationContainer>
    
    
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor:'#FFF',
  },
  text: {
    fontSize: 22,
    fontWeight: "bold",
  },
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
    color:'black',
    left:20
 },

  txtinput1:{
    width:'82%',
    height:51.57,
    backgroundColor:'#F2F3F2',
    borderRadius:15,
    flexDirection:'row',
    alignSelf:'center',
    // justifyContent:'center',
    alignItems:'center',
    marginTop:25,
    marginLeft:20
 },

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

 
 boxxx:{
  width:180.32,
    height:238.51,
    left:40,
    borderWidth:1,
    borderColor:'#E2E2E2',
    borderRadius:18,
    backgroundColor:'#FFF',
    padding:20
 },

 square:{
    width:248,
    height:105,
    borderRadius:18,
    backgroundColor:'#f6dec5',
    marginLeft:25,
    flexDirection:'row',
    alignItems:'center',
    marginTop:15
 },
 squaree:{
     width:248,
    height:105,
    borderRadius:18,
    backgroundColor:'#cef3db',
    marginLeft:25,
    flexDirection:'row',
    alignItems:'center',
    marginTop:15
 },
 squareee:{
     width:248,
    height:105,
    borderRadius:18,
    backgroundColor:'#f6dec5',
    marginLeft:25,
    flexDirection:'row',
    alignItems:'center',
    marginTop:15
 }



});