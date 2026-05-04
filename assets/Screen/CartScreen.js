
// import { useNavigation } from '@react-navigation/native';
// import React, { useState } from 'react';
// import { StyleSheet, View ,Text,Image,  TouchableOpacity, ScrollView,   } from 'react-native';
// import Modal from 'react-native-modal';

// const CartScreen = () => {

// const navigation =useNavigation()

// const [isModalVisible, setModalVisible] = useState(false);

//   const toggleModal = () => {
//     setModalVisible(!isModalVisible);
//   };

//          const [count, setCount] = useState(0);
    
//       function increase() {
//         setCount(count + 1);
//       }
    
//       function decrease() {
//         setCount(count - 1);
//       }


//   const [countnum, setCounts] = useState(0);
    
//       function increasee() {
//         setCounts(countnum + 1);
//       }
    
//       function decreasee() {
//         setCounts(countnum - 1);
//       }


//         const [countnumm, setCountss] = useState(0);
    
//       function increaseee() {
//         setCountss(countnumm + 1);
//       }
    
//       function decreaseee() {
//         setCountss(countnumm - 1);
//       }


//        const [countnummm, setCountsss] = useState(0);
    
//       function increaseeee() {
//         setCountsss(countnummm + 1);
//       }
    
//       function decreaseeee() {
//         setCountsss(countnummm - 1);
//       }


//       const [countnummmm, setCountssss] = useState(0);
    
//       function increaseeeee() {
//         setCountsss(countnummmm + 1);
//       }
    
//       function decreaseeeee() {
//         setCountsss(countnummmm - 1);
//       }

      
//       const [countnummmmfour, setCountsssss] = useState(0);
    
//       function increaseeeeee() {
//         setCountsssss(countnummmmfour + 1);
//       }
    
//       function decreaseeeeee() {
//         setCountsssss(countnummmmfour - 1);
//       }


//   return (
//     <View style={{flex:1,backgroundColor:'#FFF'}}>
    
//     <View style={{marginTop:50}}>
//         <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',alignSelf:'center'}}>My Cart</Text>
//     </View>
    
//     <View style={{
//         width:'100%',
//         borderBottomWidth:1,
//         borderColor:'#E2E2E2',
//         marginTop:30
//     }}>
    
//     </View>
    
//     <ScrollView>
    
//     <View style={{
//         width:'90%',
//         height:97,
//         borderWidth:1,
//         borderColor:'#FFF',
//         alignSelf:'center',
//         marginTop:25
//     }}>
    
    
//     <View style={{flexDirection:'row',justifyContent:'space-between'}}>
    
//     <Image style={{width:70.43,height:64.69,top:15}}
//     source={require('../image/veg1.png')}/>
    
//     <Text style={{fontSize:16,fontWeight:'500',color:'#181725',bottom:5,right:65,fontStyle:'Gilroy-Bold'}}>Bell Pepper Red</Text>
    
    
    
//     <TouchableOpacity>
//     <Image style={{width:14.16,height:14,}}
//     source={require('../image/cross.png')}/>
    
//     </TouchableOpacity>
    
    
    
    
//     </View>
    
    
//     <Text style={{fontSize:14,fontWeight:'500',color:'#7C7C7C',alignSelf:'center',right:63,bottom:47}}>1kg, Price</Text>
    
//     <View style={{flexDirection:'row',alignSelf:'center',justifyContent:'space-between'}}>
    
//     <View style={{
//         width:45.67,
//         height:45.67,
//         borderColor:'#F0F0F0',
//         borderWidth:1,
//         borderRadius:17,
//         bottom:30,
//         right:20,
//         justifyContent:'center',
//         alignItems:'center',alignSelf:'center',
//         // right:65,
//         // flexDirection:'row'
//     }}>
    
//     <TouchableOpacity
//     onPress={decrease}>
    
//     <Text style={{ fontSize:40,fontWeight:'600',color:'#B3B3B3',bottom:5 }}>-</Text>
//     </TouchableOpacity>
    
//     </View>
    
    
//     <Text style={{fontSize:16,fontWeight:'600',color:'black',right:5,bottom:15,fontStyle:'gilroy'}}>{count}</Text>
    
    
    
    
    
    
//     <View style={{
//         width:45.67,
//         height:45.67,
//         borderColor:'#F0F0F0',
//         borderWidth:1,
//         borderRadius:17,
//         bottom:30,
//         // right:10,
//         justifyContent:'center',
//         alignItems:'center',alignSelf:'center',
//         // right:65,
//         // flexDirection:'row'
//         left:10
//     }}>
    
//     <TouchableOpacity
//     onPress={increase}>
//     <Text style={{ fontSize:40,fontWeight:'600',color:'#53B175',bottom:5 }}>+</Text>
//     </TouchableOpacity>
    
//     </View>
    
    
    
    
//     <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:115,bottom:15}}>$4.99</Text>
    
//     </View>
    
    
//     {/* <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>$4.99</Text> */}
    
    
//     </View>
    
    
    
    
//     <View style={{
//         width:'90%',
//         borderBottomWidth:1,
//         borderColor:'#E2E2E2',
//         marginTop:30,
//         alignSelf:'center'
//     }}>
    
//     </View>
    
    
    
//     <View style={{
//         width:'90%',
//         height:97,
//         borderWidth:1,
//         borderColor:'#FFF',
//         alignSelf:'center',
//         marginTop:25
//     }}>
    
//     <View style={{flexDirection:'row',justifyContent:'space-between'}}>
    
//     <Image style={{width:86.43,height:64.69,top:15}}
//     source={require('../image/eg.png')}/>
    
//     <Text style={{fontSize:16,fontWeight:'500',color:'#181725',bottom:5,right:65,fontStyle:'Gilroy-Bold'}}>Egg Chicken Red</Text>
    
    
    
//     <TouchableOpacity>
//     <Image style={{width:14.16,height:14,}}
//     source={require('../image/cross.png')}/>
    
//     </TouchableOpacity>
    
    
    
    
//     </View>
    
    
//     <Text style={{fontSize:14,fontWeight:'500',color:'#7C7C7C',alignSelf:'center',right:55,bottom:47,fontStyle:'Gilroy-Bold'}}>4pcs, Price</Text>
    
//     <View style={{flexDirection:'row',alignSelf:'center',justifyContent:'space-between'}}>
    
//     <View style={{
//         width:45.67,
//         height:45.67,
//         borderColor:'#F0F0F0',
//         borderWidth:1,
//         borderRadius:17,
//         bottom:30,
//         right:15,
//         justifyContent:'center',
//         alignItems:'center',alignSelf:'center',
//         // right:65,
//         // flexDirection:'row'
//     }}>
    
//     <TouchableOpacity
//     onPress={decreasee}>
    
//     <Text style={{ fontSize:40,fontWeight:'600',color:'#B3B3B3',bottom:5 }}>-</Text>
//     </TouchableOpacity>
    
//     </View>
    
    
//     <Text style={{fontSize:16,fontWeight:'600',color:'black',bottom:15,fontStyle:'gilroy'}}>{countnum}</Text>
    
    
    
    
    
    
//     <View style={{
//         width:45.67,
//         height:45.67,
//         borderColor:'#F0F0F0',
//         borderWidth:1,
//         borderRadius:17,
//         bottom:30,
//         // right:10,
//         justifyContent:'center',
//         alignItems:'center',alignSelf:'center',
//         // right:65,
//         // flexDirection:'row'
//         left:20
//     }}>
    
//     <TouchableOpacity
//     onPress={increasee}>
//     <Text style={{ fontSize:40,fontWeight:'600',color:'#53B175',bottom:5 }}>+</Text>
//     </TouchableOpacity>
    
//     </View>
    
    
    
    
//     <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:115,bottom:15}}>$1.99</Text>
    
//     </View>
    
    
//     {/* <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>$4.99</Text> */}
    
    
//     </View>
    
    
    
//     <View style={{
//         width:'90%',
//         borderBottomWidth:1,
//         borderColor:'#E2E2E2',
//         marginTop:30,
//         alignSelf:'center'
//     }}>
    
//     </View>
    
    
    
//     <View style={{
//         width:'90%',
//         height:97,
//         borderWidth:1,
//         borderColor:'#FFF',
//         alignSelf:'center',
//         marginTop:25
//     }}>
    
//     <View style={{flexDirection:'row',justifyContent:'space-between'}}>
    
//     <Image style={{width:86.43,height:64.69,top:15}}
//     source={require('../image/banana.png')}/>
    
//     <Text style={{fontSize:16,fontWeight:'500',color:'#181725',bottom:5,right:65,fontStyle:'Gilroy-Bold'}}>Organic Bananas</Text>
    
    
    
//     <TouchableOpacity>
//     <Image style={{width:14.16,height:14,}}
//     source={require('../image/cross.png')}/>
    
//     </TouchableOpacity>
    
    
    
    
//     </View>
    
    
//     <Text style={{fontSize:14,fontWeight:'500',color:'#7C7C7C',alignSelf:'center',right:55,bottom:47}}>12kg, Price</Text>
    
//     <View style={{flexDirection:'row',alignSelf:'center',justifyContent:'space-between'}}>
    
//     <View style={{
//         width:45.67,
//         height:45.67,
//         borderColor:'#F0F0F0',
//         borderWidth:1,
//         borderRadius:17,
//         bottom:30,
//         right:15,
//         justifyContent:'center',
//         alignItems:'center',alignSelf:'center',
//         // right:65,
//         // flexDirection:'row'
//     }}>
    
//     <TouchableOpacity
//     onPress={decreaseeee}>
    
//     <Text style={{ fontSize:40,fontWeight:'600',color:'#B3B3B3',bottom:5 }}>-</Text>
//     </TouchableOpacity>
    
//     </View>
    
    
//     <Text style={{fontSize:16,fontWeight:'600',color:'black',bottom:15,fontStyle:'gilroy'}}>{countnummm}</Text>
    
    
    
    
    
    
//     <View style={{
//         width:45.67,
//         height:45.67,
//         borderColor:'#F0F0F0',
//         borderWidth:1,
//         borderRadius:17,
//         bottom:30,
//         // right:10,
//         justifyContent:'center',
//         alignItems:'center',alignSelf:'center',
//         // right:65,
//         // flexDirection:'row'
//         left:20
//     }}>
    
//     <TouchableOpacity
//     onPress={increaseeee}>
//     <Text style={{ fontSize:40,fontWeight:'600',color:'#53B175',bottom:5 }}>+</Text>
//     </TouchableOpacity>
    
//     </View>
    
    
    
    
//     <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:115,bottom:15}}>$3.00</Text>
    
//     </View>
    
    
//     {/* <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>$4.99</Text> */}
    
    
//     </View>
    
    
    
    
    
//     <View style={{
//         width:'90%',
//         borderBottomWidth:1,
//         borderColor:'#E2E2E2',
//         marginTop:30,
//         alignSelf:'center'
//     }}>
    
//     </View>
    
    
    
//     <View style={{
//         width:'90%',
//         height:97,
//         borderWidth:1,
//         borderColor:'#FFF',
//         alignSelf:'center',
//         marginTop:25
//     }}>
    
//     <View style={{flexDirection:'row',justifyContent:'space-between'}}>
    
//     <Image style={{width:86.43,height:70.69,top:15}}
//     source={require('../image/veg2.png')}/>
    
//     <Text style={{fontSize:16,fontWeight:'500',color:'#181725',bottom:5,right:103,fontStyle:'Gilroy-Bold'}}>Ginger</Text>
    
    
    
//     <TouchableOpacity>
//     <Image style={{width:14.16,height:14,}}
//     source={require('../image/cross.png')}/>
    
//     </TouchableOpacity>
    
    
    
    
//     </View>
    
    
//     <Text style={{fontSize:14,fontWeight:'500',color:'#7C7C7C',alignSelf:'center',right:53,bottom:52}}>4pcs, Price</Text>
    
//     <View style={{flexDirection:'row',alignSelf:'center',justifyContent:'space-between'}}>
    
//     <View style={{
//         width:45.67,
//         height:45.67,
//         borderColor:'#F0F0F0',
//         borderWidth:1,
//         borderRadius:17,
//         bottom:30,
//         right:15,
//         justifyContent:'center',
//         alignItems:'center',alignSelf:'center',
//         // right:65,
//         // flexDirection:'row'
//     }}>
    
//     <TouchableOpacity
//     onPress={decreaseeeeee}>
    
//     <Text style={{ fontSize:40,fontWeight:'600',color:'#B3B3B3',bottom:5 }}>-</Text>
//     </TouchableOpacity>
    
//     </View>
    
    
//     <Text style={{fontSize:16,fontWeight:'600',color:'black',bottom:15,fontStyle:'gilroy'}}>{countnummmmfour}</Text>
    
    
    
    
    
    
//     <View style={{
//         width:45.67,
//         height:45.67,
//         borderColor:'#F0F0F0',
//         borderWidth:1,
//         borderRadius:17,
//         bottom:30,
//         // right:10,
//         justifyContent:'center',
//         alignItems:'center',alignSelf:'center',
//         // right:65,
//         // flexDirection:'row'
//         left:20
//     }}>
    
//     <TouchableOpacity
//     onPress={increaseeeeee}>
//     <Text style={{ fontSize:40,fontWeight:'600',color:'#53B175',bottom:5 }}>+</Text>
//     </TouchableOpacity>
    
//     </View>
    
    
    
    
//     <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:115,bottom:15}}>$2.99</Text>
    
//     </View>
    
    
//     {/* <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>$4.99</Text> */}
    
    
//     </View>
    
    
    
    
    
//     <View style={{
//         width:'90%',
//         borderBottomWidth:1,
//         borderColor:'#E2E2E2',
//         marginTop:30,
//         alignSelf:'center'
//     }}>
    
//     </View>
    
    
    
//     <View style={{
//         width:'90%',
//         height:97,
//         borderWidth:1,
//         borderColor:'#FFF',
//         alignSelf:'center',
//         marginTop:25
//     }}>
    
//     <View style={{flexDirection:'row',justifyContent:'space-between'}}>
    
//     <Image style={{width:86.43,height:64.69,top:15}}
//     source={require('../image/apple.png')}/>
    
//     <Text style={{fontSize:16,fontWeight:'500',color:'#181725',bottom:5,right:65}}>Egg Chicken Red</Text>
    
    
    
//     <TouchableOpacity onPress={() => {
// alert("deleted")
//     }}>
//     <Image style={{width:14.16,height:14,}}
//     source={require('../image/cross.png')}/>
    
//     </TouchableOpacity>
    
    
    
    
//     </View>
    
    
//     <Text style={{fontSize:14,fontWeight:'500',color:'#7C7C7C',alignSelf:'center',right:55,bottom:47}}>4pcs, Price</Text>
    
//     <View style={{flexDirection:'row',alignSelf:'center',justifyContent:'space-between'}}>
    
//     <View style={{
//         width:45.67,
//         height:45.67,
//         borderColor:'#F0F0F0',
//         borderWidth:1,
//         borderRadius:17,
//         bottom:30,
//         right:15,
//         justifyContent:'center',
//         alignItems:'center',alignSelf:'center',
//         // right:65,
//         // flexDirection:'row'
//     }}>
    
//     <TouchableOpacity
//     onPress={decreaseee}>
    
//     <Text style={{ fontSize:40,fontWeight:'600',color:'#B3B3B3',bottom:5 }}>-</Text>
//     </TouchableOpacity>
    
//     </View>
    
    
//     <Text style={{fontSize:16,fontWeight:'600',color:'black',bottom:15,fontStyle:'gilroy'}}>{countnumm}</Text>
    
    
    
    
    
    
//     <View style={{
//         width:45.67,
//         height:45.67,
//         borderColor:'#F0F0F0',
//         borderWidth:1,
//         borderRadius:17,
//         bottom:30,
//         // right:10,
//         justifyContent:'center',
//         alignItems:'center',alignSelf:'center',
//         // right:65,
//         // flexDirection:'row'
//         left:20
//     }}>
    
//     <TouchableOpacity
//     onPress={increaseee}>
//     <Text style={{ fontSize:40,fontWeight:'600',color:'#53B175',bottom:5 }}>+</Text>
//     </TouchableOpacity>
    
//     </View>
    
    
    
    
//     <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:115,bottom:15}}>$1.99</Text>
    
//     </View>
    
    
//     {/* <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>$4.99</Text> */}
    
    
//     </View>
    
//     </ScrollView>
    
    
    
    
//     <TouchableOpacity
//     style={{
//       width:'88%',
//       height:67,
//       alignSelf:'center',
//       justifyContent:'center',
//       alignItems:'center',
//       backgroundColor:'#53B175',
//       borderRadius:19,
//     //   marginTop:30
//     bottom:20,
//     zIndex:10
//     }}
//     activeOpacity={0.8}
//     onPress={toggleModal}
//     >
    
//     <View style={{flexDirection:'row'}}>
    
//       <Text style={{fontSize:18,fontWeight:'600',color:'#FFF',fontStyle:'Gilroy'}}>Go to Checkout</Text>
    
    
//     <View style={{
//         width:43,
//         height:22,
//         borderRadius:4,
//         backgroundColor:'#489E67',
//         alignItems:'center',
//         justifyContent:'center',
//         left:70
//     }}>
    
//     <Text style={{fontSize:12,fontWeight:'600',color:'#FFF'}}>$12.96</Text>
//     </View>
    
//     </View>
    
    
//     </TouchableOpacity>
    
    


//       <Modal style={{width:'100%',right:20,marginTop:0,}} isVisible={isModalVisible}
//       onBackdropPress={toggleModal}
//       onBackButtonPress={toggleModal}>
//         <View style={{
//     backgroundColor:"#FFF",
//     // width:"100%",
//     // borderRadius:10,
//     height:550,
//     borderTopLeftRadius:30,
//     borderTopRightRadius:30,
//     padding:20,
//     top:180,
//     backgroundColor:'#FFF'
//   }}>
          
// <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginHorizontal:5,marginTop:10}}>

// <Text style={{fontSize:24,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Checkout</Text>


// <TouchableOpacity
// onPress={toggleModal}>

// <Image style={{width:15.71,height:15.53}}
// source={require('../image/bluecorss.png')}/>

// </TouchableOpacity>
// </View>


// <View style={{
//   width:'110%',
//   borderWidth:1,
//   borderBottomWidth:1,
//   borderColor:'#E2E2E2B2',
//   alignSelf:'center',
//   marginTop:40
// }}>

// </View>


// <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

// <Text style={{fontSize:18,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',left:10}}>Delivery</Text>

// <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:75}}>Select Method</Text>

// <TouchableOpacity>

// <Image style={{width:8.4,height:14,right:2}}
// source={require('../image/left.png')}/>

// </TouchableOpacity>
// </View>


// <View style={{
//   width:'100%',
//   borderWidth:1,
//   borderBottomWidth:1,
//   borderColor:'#E2E2E2B2',
//   alignSelf:'center',
//   marginTop:20
// }}>

// </View>

// <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

// <Text style={{fontSize:18,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',left:10}}>Pament</Text>

// <Image style={{left:115,width:21.61,height:16}}
// source={require('../image/card.png')}/>

// <TouchableOpacity>

// <Image style={{width:8.4,height:14,right:2}}
// source={require('../image/left.png')}/>

// </TouchableOpacity>
// </View>


// <View style={{
//   width:'100%',
//   borderWidth:1,
//   borderBottomWidth:1,
//   borderColor:'#E2E2E2B2',
//   alignSelf:'center',
//   marginTop:20
// }}>

// </View>


// <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

// <Text style={{fontSize:18,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',left:10}}>Promo Code</Text>

// <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:60}}>Pick discount</Text>

// <TouchableOpacity>

// <Image style={{width:8.4,height:14,right:2}}
// source={require('../image/left.png')}/>

// </TouchableOpacity>
// </View>


// <View style={{
//   width:'100%',
//   borderWidth:1,
//   borderBottomWidth:1,
//   borderColor:'#E2E2E2B2',
//   alignSelf:'center',
//   marginTop:20
// }}>

// </View>



// <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

// <Text style={{fontSize:18,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',left:10}}>Promo Code</Text>

// <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:60}}>Pick discount</Text>

// <TouchableOpacity>

// <Image style={{width:8.4,height:14,right:2}}
// source={require('../image/left.png')}/>

// </TouchableOpacity>
// </View>


// <View style={{
//   width:'100%',
//   borderWidth:1,
//   borderBottomWidth:1,
//   borderColor:'#E2E2E2B2',
//   alignSelf:'center',
//   marginTop:20
// }}>

// </View>


// <View style={{marginTop:20}}>
//   <Text style={{fontSize:14,fontWeight:'600',color:'#7C7C7C',fontStyle:'gilroy'}}>By placing an order you agree to our</Text>
// </View>

// <View style={{flexDirection:'row'}}>
// <Text style={{fontSize:14,fontWeight:'600',color:'#181725',fontStyle:'gilroy'}}>
// Terms </Text>

// <Text style={{fontSize:14,fontWeight:'600',color:'#7C7C7C',fontStyle:'gilroy'}}>
// And </Text>

// <Text style={{fontSize:14,fontWeight:'600',color:'#181725',fontStyle:'gilroy'}}>
// Conditons 
// </Text>

// </View>


// <TouchableOpacity
// style={{
//   width:'100%',
//   height:67,
//   alignSelf:'center',
//   justifyContent:'center',
//   alignItems:'center',
//   backgroundColor:'#53B175',
//   borderRadius:19,
//   // zIndex:20,
//   // bottom:100,
//   marginTop:0
// }}
// onPress={() => navigation.navigate("OderacceptedScreen")}
// activeOpacity={0.8}>

//   <Text style={{fontSize:18,fontWeight:'600',color:'#FFF'}}>Place Order</Text>

// </TouchableOpacity>
          
//         </View>
//       </Modal>


    
    
//        </View>
//   );
// }

// const styles = StyleSheet.create({})

// export default CartScreen;





import { useFocusEffect, useNavigation } from '@react-navigation/native';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { StyleSheet, View ,Text,FlatList,Image,TouchableOpacity,} from 'react-native';
 import Modal from 'react-native-modal';
// import { useRoute } from '@react-navigation/native';
import { CartContext } from '../Navigation/CartContext';

const CartScreen = () => {


  
    const { cart } = useContext(CartContext);

 const [carttItems, setCarttItems] = useState(cart);

  const totalPrice = carttItems.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );


 


const increaseQty = (id) => {
  setCarttItems(prev =>
    prev.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    )
  );
};

const decreaseQty = (id) => {
  setCarttItems(prev =>
    prev.map(item =>
      item.id === id && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    )
  );
};

const deleteItem = (id) => {
  setCarttItems(prev =>
    prev.filter(item => item.id !== id)
  );
};

  const [isModalVisible, setModalVisible] = useState(false);

const toggleModal = () => {
  setModalVisible(!isModalVisible);
};



    const navigation =useNavigation()
    
     useFocusEffect(
useCallback(() => {
setModalVisible(false); 
  }, [])
);
  
  

    const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image source={item.img} style={styles.image} />

        <View style={{ flex: 1, marginLeft: 10 }}>

        <View style={{flexDirection:'row',justifyContent:'space-between'}}>
          <Text style={styles.title}>{item.name}</Text>

        <TouchableOpacity onPress={() => deleteItem(item.id)}>
          <Image style={{width:14.16,height:14,}}
              source={require('../image/cross.png')}/>

                     </TouchableOpacity>
</View>

          <Text style={styles.sub}>{item.price}</Text>


          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.btn}
              onPress={() => decreaseQty(item.id)}
            >
              <Text style={styles.minus}>-</Text>
            </TouchableOpacity>

            <Text style={styles.qty}>{item.qty}</Text>

            <TouchableOpacity
              style={styles.btnn}
              onPress={() => increaseQty(item.id)}
            >
              <Text style={styles.plus}>+</Text>
            </TouchableOpacity>


 <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',right:5}}>{item.price}</Text>


          </View>
        </View>

      </View>
    </View>
  );


    return (
        <View style={{flex:1}}>
            



      <View style={{marginLeft:30,marginTop:40}}>
      
      <TouchableOpacity
       onPress={() => navigation.goBack()}>
          <Image style={{width:10,height:18}}source={require('../image/reverse.png')}/>
      </TouchableOpacity>
      
    
      
      
      
      </View>



<View style={{alignSelf:'center',marginTop:20}}>
<Text style={{fontSize:20,fontWeight:'500',color:'#181725'}}>My Cart</Text>
</View>

<View style={{
    alignSelf:'center',
    borderBottomWidth:1,
    width:"100%",
    borderColor:'#E2E2E2',
    marginTop:20

}}>

</View>


<FlatList
         data={carttItems}
       keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom:120}}
      />



    



      <Modal style={{width:'100%',right:20,marginTop:0,}} isVisible={isModalVisible}
      onBackdropPress={toggleModal}
      onBackButtonPress={toggleModal}>
        <View style={{
    backgroundColor:"#FFF",
    // width:"100%",
    // borderRadius:10,
    height:550,
    borderTopLeftRadius:30,
    borderTopRightRadius:30,
    padding:20,
    top:180,
    backgroundColor:'#FFF'
  }}>
          
<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginHorizontal:5,marginTop:10}}>

<Text style={{fontSize:24,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Checkout</Text>


<TouchableOpacity
onPress={toggleModal}>

<Image style={{width:15.71,height:15.53}}
source={require('../image/bluecorss.png')}/>

</TouchableOpacity>
</View>


<View style={{
  width:'110%',
  borderWidth:1,
  borderBottomWidth:1,
  borderColor:'#E2E2E2B2',
  alignSelf:'center',
  marginTop:40
}}>

</View>


<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

<Text style={{fontSize:18,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',left:10}}>Delivery</Text>

<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:75}}>Select Method</Text>

<TouchableOpacity>

<Image style={{width:8.4,height:14,right:2}}
source={require('../image/left.png')}/>

</TouchableOpacity>
</View>


<View style={{
  width:'100%',
  borderWidth:1,
  borderBottomWidth:1,
  borderColor:'#E2E2E2B2',
  alignSelf:'center',
  marginTop:20
}}>

</View>

<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

<Text style={{fontSize:18,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',left:10}}>Pament</Text>

<Image style={{left:115,width:21.61,height:16}}
source={require('../image/card.png')}/>

<TouchableOpacity>

<Image style={{width:8.4,height:14,right:2}}
source={require('../image/left.png')}/>

</TouchableOpacity>
</View>


<View style={{
  width:'100%',
  borderWidth:1,
  borderBottomWidth:1,
  borderColor:'#E2E2E2B2',
  alignSelf:'center',
  marginTop:20
}}>

</View>


<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

<Text style={{fontSize:18,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',left:10}}>Promo Code</Text>

<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:60}}>Pick discount</Text>

<TouchableOpacity>

<Image style={{width:8.4,height:14,right:2}}
source={require('../image/left.png')}/>

</TouchableOpacity>
</View>


<View style={{
  width:'100%',
  borderWidth:1,
  borderBottomWidth:1,
  borderColor:'#E2E2E2B2',
  alignSelf:'center',
  marginTop:20
}}>

</View>



<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:20}}>

<Text style={{fontSize:18,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',left:10}}>Promo Code</Text>

<Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',left:60}}>Pick discount</Text>

<TouchableOpacity>

<Image style={{width:8.4,height:14,right:2}}
source={require('../image/left.png')}/>

</TouchableOpacity>
</View>


<View style={{
  width:'100%',
  borderWidth:1,
  borderBottomWidth:1,
  borderColor:'#E2E2E2B2',
  alignSelf:'center',
  marginTop:20
}}>

</View>


<View style={{marginTop:20}}>
  <Text style={{fontSize:14,fontWeight:'600',color:'#7C7C7C',fontStyle:'gilroy'}}>By placing an order you agree to our</Text>
</View>

<View style={{flexDirection:'row'}}>
<Text style={{fontSize:14,fontWeight:'600',color:'#181725',fontStyle:'gilroy'}}>
Terms </Text>

<Text style={{fontSize:14,fontWeight:'600',color:'#7C7C7C',fontStyle:'gilroy'}}>
And </Text>

<Text style={{fontSize:14,fontWeight:'600',color:'#181725',fontStyle:'gilroy'}}>
Conditons 
</Text>

</View>


<TouchableOpacity
style={{
  width:'100%',
  height:67,
  alignSelf:'center',
  justifyContent:'center',
  alignItems:'center',
  backgroundColor:'#53B175',
  borderRadius:19,
  // zIndex:20,
  // bottom:100,
  marginTop:0
}}
onPress={() => navigation.navigate("OrderAcceptedScreen")}
activeOpacity={0.8}>

  <Text style={{fontSize:18,fontWeight:'600',color:'#FFF'}}>Place Order</Text>

</TouchableOpacity>
          
        </View>
      </Modal>


    <TouchableOpacity
    style={{
     position: 'absolute',
    bottom: 80,
    left: 25,
    right: 25,
    height: 67,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#53B175',
    borderRadius: 19,
    // elevation:10

    }}
    activeOpacity={0.8}
    onPress={toggleModal}
    >
    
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
    
    <Text style={{fontSize:12,fontWeight:'600',color:'#FFF'}}>
  ${totalPrice.toFixed(2)}
</Text>
    </View>
    
    </View>
    
    
    </TouchableOpacity>



        </View>
    );
}

const styles = StyleSheet.create({





  card: {
    padding: 20,
    borderBottomWidth: 1,
    borderColor: '#E2E2E2',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 70,
    height: 70,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  sub: {
    color: '#777',
    marginTop: 5,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    justifyContent:'space-between'
  },
  btn: {
    width: 35,
    height: 35,
    borderWidth: 1,
    borderRadius: 10,
    borderColor:'#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    
  },
    btnn: {
    width: 35,
    height: 35,
    borderWidth: 1,
    borderRadius: 10,
    borderColor:'#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight:150
  },
  minus: {
    fontSize: 40,
    color: '#999',
    bottom:10
  },
  plus: {
    fontSize: 20,
    color: '#53B175',
  },
  qty: {
    marginHorizontal: 10,
    fontSize: 16,
  },
  checkout: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    backgroundColor: '#53B175',
    padding: 15,
    borderRadius: 15,
  },

    
})

export default CartScreen;
