// import { useNavigation } from '@react-navigation/native';
// import React from 'react';
// import { Image, StyleSheet, View ,Text, TextInput, TouchableOpacity, ScrollView} from 'react-native';

// const StoreScreen = () => {
//     const navigation =useNavigation()
//     return (
//         <View style={{flex:1,backgroundColor:'#FFFF',}}>
            
//             <View style={{alignSelf:'center',marginTop:50}}>
// <Image style={{width:35,height:40}}source={require('../image/colorcarrot.png')}/>
//             </View>

// <View style={{flexDirection:'row',alignSelf:'center',alignItems:'center',marginTop:5}}>

// <Image style={{width:15.13,height:18.17,right:5}}
// source={require('../image/loc.png')}/>

// <Text style={{fontSize:18,fontWeight:'600',color:'#4C4F4D',fontStyle:'Gilroy'}}>haka, Banassre</Text>


// </View>

// <View style={styles.txtinput}>

// <Image style={{width:18.21,height:18.21,left:15}}
// source={require('../image/search.png')}/>

// <TextInput
// style={styles.text}
// placeholder='Search Store'
// placeholderTextColor={'#7C7C7C'}
// autoCorrect={true}
// multiline={true}
// // autoCapitalize='words'
// // maxLength={}
// editable
// autoFocus={true}
// />


// </View>


// <View style={{alignItems:'center'}}>

// <Image style={{width:'88%',height:120,marginTop:20}}
// source={require('../image/poster.png')}/>

// </View>

// <ScrollView>

// <View style={{flexDirection:'row',justifyContent:'space-between',marginHorizontal:23,marginTop:20}}>

// <Text style={{fontSize:24,fontWeight:'600',color:'#030303',fontStyle:'Gilroy'}}>Exclusive Offer</Text>

// <TouchableOpacity>
//     <Text style={{fontSize:16,fontWeight:'600',color:'#53B175',fontStyle:'Gilroy',marginTop:5,right:7}}>See all</Text>
// </TouchableOpacity>



// </View>


// <ScrollView horizontal showsHorizontalScrollIndicator={false} >


// <View style={{flexDirection:'row',marginLeft:20,marginTop:20}}>


// <View style={styles.box}>


// <Image style={{width:105,height:85,top:5,alignSelf:'center'}}
// source={require('../image/banana.png')}/>


// <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Organic Bananas</Text>

// <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>7pcs, Priceg</Text>

// <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>

// <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

// <TouchableOpacity
// onPress={() => navigation.navigate("ProductScreen")}>
//     <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
// </TouchableOpacity>


// </View>
// </View>


// <View style={styles.boxx}>

// <Image style={{width:105,height:85,top:5,alignSelf:'center'}}
// source={require('../image/apple.png')}/>


// <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Red Apple</Text>

// <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>1kg, Priceg</Text>

// <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>

// <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

// <TouchableOpacity
// onPress={() => navigation.navigate('ProductdetailScreen')}
// >
//     <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
// </TouchableOpacity>


// </View>




// </View>



// <View style={styles.boxxx}>

// <Image style={{width:105,height:85,top:5,alignSelf:'center'}}
// source={require('../image/apple.png')}/>


// <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Red Apple</Text>

// <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>1kg, Priceg</Text>

// <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>

// <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

// <TouchableOpacity>
//     <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
// </TouchableOpacity>


// </View>





// </View>

// </View>



// </ScrollView>



// <View style={{flexDirection:'row',justifyContent:'space-between',marginHorizontal:23,marginTop:20}}>

// <Text style={{fontSize:24,fontWeight:'600',color:'#030303',fontStyle:'Gilroy'}}>Best Selling</Text>

// <TouchableOpacity>
//     <Text style={{fontSize:16,fontWeight:'600',color:'#53B175',fontStyle:'Gilroy',marginTop:5,right:7}}>See all</Text>
// </TouchableOpacity>



// </View>


// <ScrollView horizontal  showsHorizontalScrollIndicator={false} >


// <View style={{flexDirection:'row',marginLeft:20,marginTop:20}}>


// <View style={styles.box}>


// <Image style={{width:105,height:85,top:5,alignSelf:'center'}}
// source={require('../image/veg1.png')}/>


// <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Organic Capcicum</Text>

// <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>1kg, Priceg</Text>

// <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>

// <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

// <TouchableOpacity>
//     <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
// </TouchableOpacity>


// </View>
// </View>


// <View style={styles.boxx}>

// <Image style={{width:105,height:90,top:5,alignSelf:'center'}}
// source={require('../image/veg2.png')}/>


// <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Ginjer</Text>

// <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>1kg, Priceg</Text>

// <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>

// <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

// <TouchableOpacity>
//     <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
// </TouchableOpacity>


// </View>




// </View>



// <View style={styles.boxxx}>

// <Image style={{width:105,height:85,top:5,alignSelf:'center'}}
// source={require('../image/apple.png')}/>


// <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Red Apple</Text>

// <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>1kg, Priceg</Text>

// <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>

// <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

// <TouchableOpacity>
//     <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
// </TouchableOpacity>


// </View>





// </View>

// </View>


// </ScrollView>




// <View style={{flexDirection:'row',justifyContent:'space-between',marginHorizontal:23,marginTop:20}}>

// <Text style={{fontSize:24,fontWeight:'600',color:'#030303',fontStyle:'Gilroy'}}>Groceries</Text>

// <TouchableOpacity>
//     <Text style={{fontSize:16,fontWeight:'600',color:'#53B175',fontStyle:'Gilroy',marginTop:5,right:7}}>See all</Text>
// </TouchableOpacity>


// </View>


// <ScrollView horizontal  showsHorizontalScrollIndicator={false}>


// <TouchableOpacity activeOpacity={0.8}>
// <View style={styles.square}>

// <Image style={{width:72.9,height:72.9,left:15}}
// source={require('../image/beans.png')}/>

// <Text style={{fontSize:20,fontWeight:'600',color:'#3E423F',fontStyle:'Gilroy',left:25}}>Pulses</Text>

// </View>
// </TouchableOpacity>


// <TouchableOpacity activeOpacity={0.8}>

// <View style={styles.squaree}>


// <Image style={{width:72.9,height:72.9,left:15}}
// source={require('../image/rice.png')}/>

// <Text style={{fontSize:20,fontWeight:'600',color:'#3E423F',fontStyle:'Gilroy',left:25}}>Rice</Text>


// </View>

// </TouchableOpacity>

// <View style={styles.squareee}>


// <Image style={{width:72.9,height:72.9,left:15}}
// source={require('../image/rice.png')}/>

// <Text style={{fontSize:20,fontWeight:'600',color:'#3E423F',fontStyle:'Gilroy',left:25}}>Pulses</Text>


// </View>
// </ScrollView>



// <ScrollView horizontal showsHorizontalScrollIndicator={false} >


// <View style={{flexDirection:'row',marginLeft:20,marginTop:20}}>


// <View style={styles.box}>


// <Image style={{width:105,height:85,top:5,alignSelf:'center'}}
// source={require('../image/beef.png')}/>


// <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Beef Bone</Text>

// <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>1kg, Priceg</Text>

// <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>

// <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

// <TouchableOpacity>
//     <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
// </TouchableOpacity>


// </View>
// </View>


// <View style={styles.boxx}>

// <Image style={{width:125,height:90,top:5,alignSelf:'center'}}
// source={require('../image/chicken.png')}/>


// <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Broiler Chicken</Text>

// <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>1kg, Priceg</Text>

// <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>

// <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

// <TouchableOpacity>
//     <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
// </TouchableOpacity>


// </View>




// </View>



// <View style={styles.boxxx}>

// <Image style={{width:105,height:85,top:5,alignSelf:'center'}}
// source={require('../image/apple.png')}/>


// <Text style={{fontSize:16,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',top:10,right:5,marginTop:10}}>Red Apple</Text>

// <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy',top:10,right:5}}>1kg, Priceg</Text>

// <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:40}}>

// <Text style={{fontSize:20,fontWeight:'600',color:'#181725',fontStyle:'Gilroy-Bold',bottom:10}}>$4.99</Text>

// <TouchableOpacity>
//     <Image style={{width:45,height:45,bottom:20}}source={require('../image/additem.png')}/>
// </TouchableOpacity>


// </View>





// </View>

// </View>


// </ScrollView>







// </ScrollView>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//  txtinput:{
//     width:'87%',
//     height:55,
//     backgroundColor:'#F2F3F2',
//     borderRadius:15,
//     flexDirection:'row',
//     alignSelf:'center',
//     // justifyContent:'center',
//     alignItems:'center',
//     marginTop:25
//  },
//  text:{
//     fontSize:14,
//     color:'black',
//     left:20,
//     width:'85%'
//  },

//  box:{
//     width:180.32,
//     height:238.51,
//     borderWidth:1,
//     borderColor:'#E2E2E2',
//     borderRadius:18,
//     backgroundColor:'#FFF',
//     padding:20,
//     // justifyContent:'center'
//     // alignItems:'center'
//  },

//  boxx:{
//        width:180.32,
//     height:238.51,
//     left:20,
//     borderWidth:1,
//     borderColor:'#E2E2E2',
//     borderRadius:18,
//     backgroundColor:'#FFF',
//     // alignItems:'center'
//     padding:20,
//  },

//  boxxx:{
//   width:180.32,
//     height:238.51,
//     left:40,
//     borderWidth:1,
//     borderColor:'#E2E2E2',
//     borderRadius:18,
//     backgroundColor:'#FFF',
//     padding:20
//  },

//  square:{
//     width:248,
//     height:105,
//     borderRadius:18,
//     backgroundColor:'#f6dec5',
//     marginLeft:25,
//     flexDirection:'row',
//     alignItems:'center',
//     marginTop:15
//  },
//  squaree:{
//      width:248,
//     height:105,
//     borderRadius:18,
//     backgroundColor:'#cef3db',
//     marginLeft:25,
//     flexDirection:'row',
//     alignItems:'center',
//     marginTop:15
//  },
//  squareee:{
//      width:248,
//     height:105,
//     borderRadius:18,
//     backgroundColor:'#f6dec5',
//     marginLeft:25,
//     flexDirection:'row',
//     alignItems:'center',
//     marginTop:15
//  }

// })

// export default StoreScreen;




import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useContext, useState } from 'react';
import {
  Image,
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from 'react-native';
import { CartContext } from '../Navigation/CartContext';


const StoreScreen = () => {
  const navigation = useNavigation();

  const { cart, addToCart, removeFromCart } = useContext(CartContext);


//   const addToCart = (item) => {
//   setCart((prev) => [...prev, item]);
// };


// const addToCart = (item) => {
//   setCart((prev) => {
//     const existing = prev.find((p) => p.id === item.id);

//     if (existing) {
//       // increase quantity
//       return prev.map((p) =>
//         p.id === item.id ? { ...p, qty: (p.qty || 1) + 1 } : p
//       );
//     }

//     // new item
//     return [...prev, { ...item, qty: 1 }];
//   });
// };

// const removeFromCart = (id) => {
//   setCart((prev) => prev.filter((item) => item.id !== id));
// };

  
  const Data1 = [
    { id: '1', name: 'Organic Bananas',price:"4.99", img: require('../image/banana.png') },
    { id: '2', name: 'Red Apple',price:"3.99", img: require('../image/apple.png') },
    { id: '3', name: 'Red Apple',price:"3.99", img: require('../image/apple.png') },
  ];

  const data2 = [
    { id: '4', name: 'Organic Capcicum',price:"2.99", img: require('../image/veg1.png') },
    { id: '5', name: 'Ginger',price:"1.99", img: require('../image/veg2.png') },
    { id: '6', name: 'Red Apple',price:"5.99", img: require('../image/apple.png') },
  ];

  const data3 = [
    { id: '7', name: 'Pulses', img: require('../image/beans.png') },
    { id: '8', name: 'Rice', img: require('../image/rice.png') },
  ];


   const data4 = [
    { id: '9', name: 'Beef Bone',price:"7.99", img: require('../image/beef.png') },
    { id: '10', name: 'Broiler Chicken',price:"9.99", img: require('../image/chicken.png') },
    { id: '11', name: 'Red Apple',price:"6.99", img: require('../image/apple.png') },
  ];


  

  



  const renderProduct = ({ item }) => (
    <View style={styles.box}>
      <Image style={styles.productImg} source={item.img} />

      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.sub}>1kg, Price</Text>

      <View style={styles.row}>
      <Text style={styles.price}>${item.price}</Text>

        <TouchableOpacity
           onPress={() => addToCart(item)}> 
          <Image
            style={styles.addBtn}
            source={require('../image/additem.png')}
          />
        </TouchableOpacity>
      </View>
    </View>
  );


  const renderCategory = ({ item }) => (
    <TouchableOpacity activeOpacity={0.8}>
      <View style={styles.square}>
        <Image style={styles.catImg} source={item.img} />
        <Text style={styles.catText}>{item.name}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>

     
      <Image
        style={styles.logo}
        source={require('../image/colorcarrot.png')}
      />

      
      <View style={styles.locationRow}>
        <Image style={styles.locIcon} source={require('../image/loc.png')} />
        <Text style={styles.locText}>haka, Banassre</Text>
      </View>

      
      <View style={styles.txtinput}>
        <Image
          style={styles.searchIcon}
          source={require('../image/search.png')}
        />
        <TextInput placeholder="Search Store" style={styles.text} />
      </View>

      
      <Image
        style={styles.banner}
        source={require('../image/poster.png')}
      />




{cart.length > 0 && (
  <View style={styles.cartContainer}>
    <FlatList
      data={cart}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => (
        <View style={styles.cartItem}>

   <TouchableOpacity
      style={styles.crossBtn}
      onPress={() => removeFromCart(item.id)}
    >
        {/* <Image style={{width:14.16,height:14,}}
                    source={require('../image/cross.png')}/> */}
      
      <Text style={{fontSize:20,fontWeight:'500',color:"#0000",bottom:5}}>x</Text>

    </TouchableOpacity>



          <Image source={item.img} style={styles.cartImg} />
          <Text>{item.name}</Text>


<Text style={styles.qty}>Qty: {item.qty}</Text>

        </View>
      )}
    />
  </View>
)}


      
      <SectionHeader title="Exclusive Offer" />

      <FlatList
        data={Data1}
        renderItem={renderProduct}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 20,marginTop:15 }}
      />

     
      <SectionHeader title="Best Selling" />

      <FlatList
        data={data2}        renderItem={renderProduct}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 20,marginTop:15 }}
      />

    
      <SectionHeader title="Groceries" />

      <FlatList
        data={data3}
        renderItem={renderCategory}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 20, marginTop:15}}
      />

      <FlatList
        data={data4}
        renderItem={renderProduct}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 20 ,marginTop:15}}
      />

      {cart.length > 0 && (
  <TouchableOpacity style={styles.checkoutBtn}
  activeOpacity={0.8}
  
  onPress={() => { console.log("Cart Data:", cart);
    
    navigation.navigate('CartScreen', { cart  })
  }}
  >
    <Text style={styles.checkoutText}>Go to Checkout</Text>
  </TouchableOpacity>
)}
      

    </ScrollView>
  );
};


const SectionHeader = ({ title }) => (
  <View style={styles.header}>
    <Text style={styles.headerText}>{title}</Text>
    <Text style={styles.seeAll}>See all</Text>
  </View>
);

export default StoreScreen;



const styles = StyleSheet.create({
  

  crossBtn: {
  position: 'absolute',
  top: -5,
  right: 0,
  //  backgroundColor: '#53B175',
  width: 25,
  height: 28,
  // borderRadius: 50,
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 10,
},

qty: {
  fontSize: 12,
  fontWeight: 'bold',
  marginTop: 2,
},


  cartContainer: {
  height: 120,
  backgroundColor: '#fff',
  // paddingVertical: 10,
  marginTop: 25,
  marginLeft:15
},

cartItem: {
  alignItems: 'center',
  marginHorizontal: 10,
},

cartImg: {
  width: 65,
  height: 55,
  marginTop:10
},

checkoutBtn: {
  backgroundColor: '#53B175',
  height: 60,
  justifyContent: 'center',
  alignItems: 'center',
  margin: 20,
  borderRadius: 15,
},

checkoutText: {
  color: '#fff',
  fontSize: 18,
  fontWeight: 'bold',
},
  
  
  
  logo: {
    width: 35,
    height: 40,
    alignSelf: 'center',
    marginTop: 50,
  },

  locationRow: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    marginTop: 5,
  },

  locIcon: { width: 15, height: 18, marginRight: 5 },

  locText: { fontSize: 18, fontWeight: '600', color: '#4C4F4D' },

  txtinput: {
    width: '87%',
    height: 55,
    backgroundColor: '#F2F3F2',
    borderRadius: 15,
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    marginTop: 25,
  },

  searchIcon: { marginLeft: 15 ,width:20,height:20},

  text: { marginLeft: 10, width: '80%' },

  banner: {
    width: '88%',
    height: 120,
    alignSelf: 'center',
    marginTop: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 23,
    marginTop: 20,
  },

  headerText: { fontSize: 24, fontWeight: '600' },

  seeAll: { color: '#53B175', marginTop: 5 },

  box: {
    width: 180,
    height: 230,
    borderWidth: 1,
    borderColor: '#E2E2E2',
    borderRadius: 18,
    padding: 15,
    marginRight: 15,
  },

  productImg: {
    width: 100,
    height: 80,
    alignSelf: 'center',
  },

  title: { marginTop: 10, fontWeight: '600' },

  sub: { color: '#7C7C7C' },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },

  price: { fontSize: 18, fontWeight: 'bold' },

  addBtn: { width: 40, height: 40 },

  square: {
    width: 240,
    height: 100,
    borderRadius: 18,
    backgroundColor: '#f6dec5',
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
    paddingHorizontal: 10,
  },

  catImg: { width: 60, height: 60 },

  catText: { fontSize: 18, marginLeft: 10 },
});

