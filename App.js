
import React from 'react';
import { enableScreens } from 'react-native-screens';
enableScreens();
import { NavigationContainer } from '@react-navigation/native'
import StackNavigator from './assets/Navigation/StackNavigator'
import { CartProvider } from './assets/Navigation/CartContext';


export default function () {
  
  return (
    
<CartProvider>
    <NavigationContainer>    
                     <StackNavigator/>
    </NavigationContainer>
</CartProvider>

  );
}




// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   StyleSheet,
//   ActivityIndicator,
//   SafeAreaView,
// } from 'react-native';
// import axios from 'axios';

// const UsersScreen = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   const fetchUsers = async () => {
//     try {
//       const response = await axios.get(
//         'https://jsonplaceholder.typicode.com/users'
//       );
//       console.log('killlsadllasdaldasldas',response,'<><<><><><><><><>hello?????????')
//       setUsers(response.data);
//     } catch (err) {
//       setError('Something went wrong while fetching users.');
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);




//   const renderItem = ({ item }) => (
//     <View style={styles.card}>
//       <Text style={styles.name}>{item.name}</Text>
//       <Text>Username: {item.username}</Text>
//       <Text>Email: {item.email}</Text>
//       <Text>City: {item.address?.city}</Text>
//     </View>
//   );


//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" />
//         <Text>Loading users...</Text>
//       </View>
//     );
//   }

//   if (error) {
//     return (
//       <View style={styles.center}>
//         <Text style={{ color: 'red' }}>{error}</Text>
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <FlatList
//         data={users}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={renderItem}
//         contentContainerStyle={{ paddingBottom: 20 }}
//       />
//     </SafeAreaView>
//   );
// };

// export default UsersScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f2f2f2',
//   },
//   card: {
//     backgroundColor: '#fff',
//     marginHorizontal: 10,
//     marginTop: 10,
//     padding: 15,
//     borderRadius: 10,
//     elevation: 3,
//     // height:100
//   },
//   name: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 5,
//   },
//   center: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   }, 
// }); 
    
    
    



// import React from 'react';
// import { View, Button, Alert } from 'react-native';

// const App = () => {

//   const updateUser = async () => {
//     try {
//       const response = await fetch('https://fakestoreapi.com/products/1', {
//         method: 'DELETE',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         });
//   //       body: JSON.stringify({
        
//   // title: "New Product",
//   // price: 200,
//   // description: "Updated product",
//   // image: "https://i.pravatar.cc",
//   // category: "electronics"
 
        
//       // });

//       const data = await response.json();

//       console.log('Response:', data);

//       Alert.alert('Success ✅', 'Product added successfully!');
//     } catch (error) {
//       console.log('Error:', error);
//       Alert.alert('Error ❌', 'Something went wrong');
//     }
//   };


//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Button title="update" onPress={updateUser} />
//     </View>
//   );
// };


// export default App;





//  import axios from 'axios';

// const addProduct = async () => {
//   try {
//     const res = await axios.post('https://fakestoreapi.com/products', {
//       title: 'React Native Product',
//       price: 50,
//       description: 'Awesome product',
//       image: 'https://i.pravatar.cc',
//       category: 'electronics',
//     });

//     console.log(res.data);
//   } catch (err) {
//     console.log(err);
//   }
// };




// import React from 'react';
// // import { Text } from 'react-native';
// import { StyleSheet, View ,Text,Button} from 'react-native';

// const App = () => {

//     const saveApidata = async() => {

//         const data={
//             title:"ahmad",
//             price:19,
//             description: "hi im ahmad"
//         }
//         console.log('hello>>>>>>>>',data)


// const url = "https://fakestoreapi.com/products";
// let result = await fetch(url ,{
//     method:"POST",
//     headers:{"Content-Type":"application/json"},
//     body:JSON.stringify(data)
// })

// result = result.json();
// console.warn(result);

//     }


//     return (
//         <View style={{marginTop:50}}>
//             <Text style={{fontSize:20,fontWeight:'600',alignSelf:'center'}}>Post api data</Text>

// <Button title='open data' onPress={saveApidata} />



//         </View>
//     );
// }

// const styles = StyleSheet.create({})

// export default App;










// import React, { useEffect, useState } from 'react';
// import { StyleSheet, View ,Text, ScrollView } from 'react-native';

// const App = () => {

// const [data,setData]=useState([]);

//   const callAPIdata = async () => {
//     const url = "https://fakestoreapi.com/products";
//     let result = await fetch(url);
//     result = await result.json();
//     setData(result);
//   }

// useEffect(() => {
//   callAPIdata()
// },[])

//   return (
//     <ScrollView>
//       <Text style={{fontSize:25,left:20,top:50}}>API</Text>

//       {
//         data.length > 0 ?
//         data.map((item) => (
//  <View key={item.id} style={{margin:20,top:50}}>
//     <Text style={{fontSize:20}}>ID: {item.id}</Text>
//      <Text style={{fontSize:20}}>Title: {item.title}</Text>
//      <Text style={{fontSize:20}}>Price: {item.price}</Text>
//     <Text style={{fontSize:20}}>Desc: {item.description}</Text>
//     <Text style={{fontSize:20}}>Desc: {item.category}</Text>
//    {/* <Text style={{fontSize:20}}>Desc: {item.image}</Text>
//    <Text style={{fontSize:20}}>Desc: {item.rating}</Text>
//   <Text style={{fontSize:20}}>Desc: {item.rate}</Text>
//   <Text style={{fontSize:20}}>Desc: {item.count}</Text> */}

//           </View>
// ))
//         : <Text>Loading...</Text>
//       }

//     </ScrollView>
//   );
// }

// export default App;










// import React, { useState } from "react";
// import { View, TextInput, Button, Text, StyleSheet } from "react-native";

// export default function FormScreen() {

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const validate = () => {
//     if (email === "" || password === "") {
//       setError("All fields are required");
//       return false;
//     }

//     if (!email.includes("@")) {
//       setError("Invalid Email");
//       return false;
//     }

//     if (password.length < 6) {
//       setError("Password must be at least 6 characters");
//       return false;
//     }

//     setError("")
//     return true;
//   };

//   const handleSubmit = () => {
//     if (validate()) {
//       alert("Form Submitted ✅");
//     }
//   };

//   return (
//     <View style={styles.container}>
      
//       <TextInput
//         placeholder="Enter Email"
//         style={styles.input}
//         value={email}
//         onChangeText={setEmail}
//       />

//       <TextInput
//         placeholder="Enter Password"
//         style={styles.input}
//         secureTextEntry
//         value={password}
//         onChangeText={setPassword}
//       />

//       {error !== "" && <Text style={styles.error}>{error}</Text>}

//       <Button title="Submit" onPress={handleSubmit} />

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { padding: 20 },
//   input: {
//     borderWidth: 1,
//     marginBottom: 10,
//     padding: 10
//   },
//   error: {
//     color: "red",
//     marginBottom: 10
//   }
// });










// import React from 'react';
// import { View, TextInput, Button, Text } from 'react-native';
// import { Formik } from 'formik';

// const LoginScreen = () => {
//   return (
//     <Formik
//       initialValues={{ email: '', password: '' }}

//       onSubmit={(values) => {
//         console.log(values);
//         alert("Login Successful");
//       }}

//       validate={(values) => {
//         const errors = {};

//         if (!values.email) {
//           errors.email = 'Email is required';
//         } else if (!values.email.includes('@')) {
//           errors.email = 'Invalid email';
//         }

//         if (!values.password) {
//           errors.password = 'Password is required';
//         } else if (values.password.length < 8) {
//           errors.password = 'Min 8 characters required';
//         }

//         return errors;
//       }}
//     >
//       {({
//         handleChange,
//         handleBlur,
//         handleSubmit,
//         values,
//         errors,
//         touched
//       }) => (
//         <View>

//           <TextInput
//           style={{marginTop:100,width:"80%",height:70,borderWidth:1,alignSelf:'center',alignItems:'center'}}
//             placeholder="Email"
//             onChangeText={handleChange('email')}
//             onBlur={handleBlur('email')}
//             value={values.email}
//           />

//           {touched.email && errors.email && (
//             <Text style={{color:'red'}}>{errors.email}</Text>
//           )}

//           <TextInput
//             placeholder="Password"
//             secureTextEntry
//             onChangeText={handleChange('password')}
//             onBlur={handleBlur('password')}
//             value={values.password}
//           />

//           {touched.password && errors.password && (
//             <Text style={{color:'red'}}>{errors.password}</Text>
//           )}

//           <Button title="Login" onPress={handleSubmit} />

//         </View>
//       )}
//     </Formik>
//   );
// };

// export default LoginScreen;














// import React from 'react';
// import { View, TextInput, Text, Button } from 'react-native';
// import { Formik } from 'formik';
// import * as Yup from 'yup';

// // ✅ Validation Schema
// const validationSchema = Yup.object().shape({
//   email: Yup.string("@")
//     .email('Invalid Email')
//     .required('Email is required'),

//   password: Yup.string()
//     .min(8, 'Minimum 8 characters')
//     .required('Password is required'),
// });

// const LoginScreen = () => {
//   return (
//     <Formik
//       initialValues={{ email: 'ahmad12@22', password: 'ahmad123' }}
//       validationSchema={validationSchema}   // 👈 Yup use ہو رہا ہے
//       onSubmit={(values) => {
//         console.log(values);
//         alert("Login Success");
//       }}
//     >
//       {({
//         handleChange,
//         handleBlur,
//         handleSubmit,
//         values,
//         errors,
//         touched
//       }) => (
//         <View>

//           {/* EMAIL */}
//           <TextInput
//             placeholder="Email"
//             onChangeText={handleChange('email')}
//             onBlur={handleBlur('email')}
//             value={values.email}
//           />

//           {touched.email && errors.email && (
//             <Text style={{ color: 'red' }}>{errors.email}</Text>
//           )}

//           {/* PASSWORD */}
//           <TextInput
//             placeholder="Password"
//             secureTextEntry
//             onChangeText={handleChange('password')}
//             onBlur={handleBlur('password')}
//             value={values.password}
//           />

//           {touched.password && errors.password && (
//             <Text style={{ color: 'red' }}>{errors.password}</Text>
//           )}

//           <Button title="Login" onPress={handleSubmit} />

//         </View>
//       )}
//     </Formik>
//   );
// };

// export default LoginScreen;






// // import { useNavigation } from '@react-navigation/native';
// import { useState } from 'react';
// // import React, { useState } from 'react';
// import { Image, StyleSheet, View ,Text, TextInput, TouchableOpacity} from 'react-native';



// const LoginScreen = () => {
//     // const navigation =useNavigation()

//     const [email, setEmail] = useState('')
// const [password, setPassword]= useState('')
// const [confirmpassword, setConfirmpassword]= useState('')
// const [error, setError] = useState('')

// const validate = () => {
//  if (email === "" || password === "" || confirmpassword === ""){
// setError ("All fileds ar required")
// return false
// }

// if (!email.includes("@")){
// setError("Invalid Email")
// return false
// }

// if (password.length < 8){
//   setError("Password must be at least 8 characters")
//   return false  
// }

// if (confirmpassword.length < 8){
//   setError("Confirm password must be at least 8 characters")
//   return false  
// }

// if (password !== confirmpassword) {
//    setError("Password not match");
//    return false;
//  }




// setError ("");
// return true;

// };


// const loginsubmit = () => {
//     if (validate()){
//       alert ("Login Successful")  
//     }
// }



//     return (
//         <View style={{flex:1,backgroundColor:'#FFFF',}}>
            
//             <View style={{alignSelf:'center',marginTop:70}}>
// <Image style={{width:49,height:56}}source={require('./assets/image/colorcarrot.png')}/>
//             </View>


// <View style={{marginTop:80,marginLeft:20}}>

// <Text style={{fontSize:26,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Loging</Text>

// </View>

// <View style={{marginTop:10,marginLeft:20}}>

// <Text style={{fontSize:16,fontWeight:'400',color:'#7C7C7C',fontStyle:'Gilroy-Medium'}}>Enter your emails and password</Text>

// </View>


// <View style={{marginLeft:20,marginTop:40}}>
//     <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy'}}>Email</Text>
// </View>

// <TextInput
// style={styles.txtin}
// placeholder='Email@gmail.com'
// placeholderTextColor={'#B1B1B1'}
// onChangeText={setEmail}
// />

// <View style={{marginLeft:20,marginTop:20}}>
//     <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy'}}>Password</Text>
// </View>

// <TextInput
// style={styles.txtin1}
// placeholder='Type Password'
// secureTextEntry
// placeholderTextColor={'#B1B1B1'}

// onChangeText={setPassword}
// />

// <View style={{marginLeft:20,marginTop:20}}>
//     <Text style={{fontSize:16,fontWeight:'600',color:'#7C7C7C',fontStyle:'Gilroy'}}>Confirm Password</Text>
// </View>



// <TextInput
// style={styles.txtin2}
// placeholder='Type'
// secureTextEntry
// placeholderTextColor={'#B1B1B1'}
// onChangeText={setConfirmpassword}
// />





// {error !== "" && <Text style={styles.error}>{error}</Text>}




// <TouchableOpacity style={{left:258,marginTop:10}}>
//     <Text style={{fontSize:14,fontWeight:'400',color:'#181725',}}>Forgot Password?</Text>
// </TouchableOpacity>


// <TouchableOpacity
// style={{
//   width:'88%',
//   height:65,
//   alignSelf:'center',
//   justifyContent:'center',
//   alignItems:'center',
//   backgroundColor:'#53B175',
//   borderRadius:19,
//   marginTop:30
// }}
// activeOpacity={0.8}
// onPress={loginsubmit}
// >

//   <Text style={{fontSize:18,fontWeight:'600',color:'#FFF'}}>Log in</Text>

// </TouchableOpacity>


// <View style={{flexDirection:'row',alignSelf:'center',marginTop:20}}>

// <Text style={{fontSize:14,fontWeight:'600',color:'#181725',fontStyle:'Gilroy'}}>Don’t have an account? </Text>

// <TouchableOpacity>
//     <Text style={{fontSize:14,fontWeight:'600',color:'#53B175',fontStyle:'Gilroy'}}>Singup</Text>
// </TouchableOpacity>


// </View>



//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     txtin:{
//         width:'90%',
//         borderBottomWidth:1,
//         borderColor:'#E2E2E2',
//         alignSelf:'center',
//         fontSize:18,
//         fontWeight:'400',
//         color:'#181725',
//         marginTop:5
//     },
//     txtin1:{
//          width:'90%',
//         borderBottomWidth:1,
//         borderColor:'#E2E2E2',
//         alignSelf:'center',
//         fontSize:18,
//         fontWeight:'400',
//         color:'#181725',
//         marginTop:5
//     },

// txtin2:{
//          width:'90%',
//         borderBottomWidth:1,
//         borderColor:'#E2E2E2',
//         alignSelf:'center',
//         fontSize:18,
//         fontWeight:'400',
//         color:'#181725',
//         marginTop:5
//     },




//     error: {
//     color: "red",
//     marginBottom: 10,
//     marginLeft:25
//   }
// })

// export default LoginScreen;





// import React, { useEffect, useState } from 'react';
// import { StyleSheet, View ,Text, Button } from 'react-native';

// const App = () => {

//     const [count,setCount]=useState(0);

// useEffect(() => {
//    console.warn("helo ahmad");
       
// },[]);

//     return (
//         <View>
//             <Text style={{marginLeft:20,fontSize:26,marginTop:50,fontWeight:'900'}}>Ahmad Shahid {count}</Text>

// <Button title='login' onPress={()=> setCount(count+1)}/>


//         </View>
//     );
// }

// const styles = StyleSheet.create({})

// export default App;












// import React, { useEffect, useState } from 'react';
// import { Button, StyleSheet, Text, View } from 'react-native';

// const App = () => {

//       const [count,setCount]=useState(0);

//       const [data,setdata]=useState(100);


//       useEffect(()=> {
//         console.warn("click on conuter");
        
//       },[count]);


//       useEffect(()=> {
//         console.warn("click on data");
        
//       },[data]);


//     return (
//         <View>
//             <Text style={{fontSize:26,marginLeft:20,marginTop:50}}>{data}use effect as component did update{count}</Text>

// <Button title='counter' onPress={()=> setCount(count+1) }/>

// <Button title='data' onPress={()=> setdata(data+1) }/>


// <User info={{data, count }} />


//         </View>

//     );
// }

// const User=(props)=> {

//     useEffect(()=> {
//      console.warn("call the counter");
        
//     },[props.info.data])

//     useEffect(()=> {
//      console.warn("call the data");
        
//     },[props.info.count])


//     return (
// <View>
//             <Text style={{fontSize:30,marginLeft:20,marginTop:50, color:'red'}}>data: {props.info.count}</Text>

//    <Text style={{fontSize:30,marginLeft:20,marginTop:50, color:'red'}}>data: {props.info.data}</Text>



//         </View>

// )}






// const styles = StyleSheet.create({})

// export default App;






// import React from 'react';
// import { Platform, StyleSheet, Text, View } from 'react-native';

// const App = () => {
//     return (
//         <View>
            
// <Text style={{fontSize:30,alignSelf:'center',marginTop:70}}>helo ahmad </Text>


// {

// Platform.OS=="android"?

// <View style={{backgroundColor:'pink',width:200,height:200,}}></View>
// :

// <View style={{backgroundColor:'blue',width:200,height:200}}></View>


// }


// <Text style={styles.txt}>hey whatss up</Text>


// {/* <Text></Text> */}


//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     txt:{
//       color: Platform.OS=="ios"?"red":"green",
//       fontSize:26
//     }
// })

// export default App;



// // import { useNavigation } from '@react-navigation/native';
// import React, { useState } from 'react';
// import {
//   StyleSheet,
//   View,
//   Text,
//   Image,
//   TouchableOpacity,
//   FlatList,
// } from 'react-native';
// import Modal from 'react-native-modal';

// const CartScreen = () => {
// //   const navigation = useNavigation();

//   const [isModalVisible, setModalVisible] = useState(false);

//   const toggleModal = () => {
//     setModalVisible(!isModalVisible);
//   };

//   // ✅ Single State for all items
//   const [cartItems, setCartItems] = useState([
//     {
//       id: '1',
//       name: 'Bell Pepper Red',
//       qty: 1,
//       price: 4.99,
//       image: require('./assets/image/veg1.png'),
//     },
//     {
//       id: '2',
//       name: 'Egg Chicken Red',
//       qty: 1,
//       price: 1.99,
//       image: require('./assets/image/eg.png'),
//     },
//     {
//       id: '3',
//       name: 'Organic Bananas',
//       qty: 1,
//       price: 3.0,
//       image: require('./assets/image/banana.png'),
//     },
//     {
//       id: '4',
//       name: 'Ginger',
//       qty: 1,
//       price: 2.99,
//       image: require('./assets/image/veg2.png'),
//     },
//   ]);

//   // ✅ Increase
//   const increaseQty = (id) => {
//     const updated = cartItems.map(item =>
//       item.id === id ? { ...item, qty: item.qty + 1 } : item
//     );
//     setCartItems(updated);
//   };

//   // ✅ Decrease
//   const decreaseQty = (id) => {
//     const updated = cartItems.map(item =>
//       item.id === id && item.qty > 1
//         ? { ...item, qty: item.qty - 1 }
//         : item
//     );
//     setCartItems(updated);
//   };

//   // ✅ Delete item
//   const deleteItem = (id) => {
//     const filtered = cartItems.filter(item => item.id !== id);
//     setCartItems(filtered);
//   };

//   // ✅ Total Price
//   const totalPrice = cartItems.reduce(
//     (sum, item) => sum + item.qty * item.price,
//     0
//   );

//   // ✅ Render Item
//   const renderItem = ({ item }) => (
//     <View style={styles.card}>
//       <View style={styles.row}>
//         <Image source={item.image} style={styles.image} />

//         <View style={{ flex: 1, marginLeft: 10 }}>
//           <Text style={styles.title}>{item.name}</Text>
//           <Text style={styles.sub}>Price: ${item.price}</Text>

//           <View style={styles.qtyRow}>
//             <TouchableOpacity
//               style={styles.btn}
//               onPress={() => decreaseQty(item.id)}
//             >
//               <Text style={styles.minus}>-</Text>
//             </TouchableOpacity>

//             <Text style={styles.qty}>{item.qty}</Text>

//             <TouchableOpacity
//               style={styles.btn}
//               onPress={() => increaseQty(item.id)}
//             >
//               <Text style={styles.plus}>+</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         <TouchableOpacity onPress={() => deleteItem(item.id)}>
//           <Text style={{ fontSize: 18 }}>❌</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   return (
//     <View style={{ flex: 1, backgroundColor: '#FFF' }}>
//       <Text style={styles.header}>My Cart</Text>

//       {/* ✅ FlatList */}
//       <FlatList
//         data={cartItems}
//         keyExtractor={(item) => item.id}
//         renderItem={renderItem}
//         contentContainerStyle={{ paddingBottom: 100 }}
//       />

//       {/* ✅ Checkout Button */}
//       <TouchableOpacity style={styles.checkout} onPress={toggleModal}>
//         <Text style={{ color: '#FFF', fontSize: 18 }}>
//           Go to Checkout (${totalPrice.toFixed(2)})
//         </Text>
//       </TouchableOpacity>

//       {/* ✅ Modal */}
//       <Modal isVisible={isModalVisible} onBackdropPress={toggleModal}>
//         <View style={styles.modal}>
//           <Text style={{ fontSize: 22, fontWeight: '600' }}>
//             Checkout
//           </Text>

//           <Text style={{ marginTop: 20 }}>
//             Total: ${totalPrice.toFixed(2)}
//           </Text>

//           <TouchableOpacity
//             style={styles.placeOrder}
//             // onPress={() => navigation.navigate('OderacceptedScreen')}
//           >
//             <Text style={{ color: '#FFF' }}>Place Order</Text>
//           </TouchableOpacity>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// export default CartScreen;

// const styles = StyleSheet.create({
//   header: {
//     fontSize: 20,
//     fontWeight: '600',
//     textAlign: 'center',
//     marginTop: 50,
//   },
//   card: {
//     padding: 15,
//     borderBottomWidth: 1,
//     borderColor: '#eee',
//   },
//   row: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   image: {
//     width: 70,
//     height: 70,
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   sub: {
//     color: '#777',
//     marginTop: 5,
//   },
//   qtyRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   btn: {
//     width: 35,
//     height: 35,
//     borderWidth: 1,
//     borderRadius: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   minus: {
//     fontSize: 20,
//     color: '#999',
//   },
//   plus: {
//     fontSize: 20,
//     color: '#53B175',
//   },
//   qty: {
//     marginHorizontal: 10,
//     fontSize: 16,
//   },
//   checkout: {
//     position: 'absolute',
//     bottom: 20,
//     alignSelf: 'center',
//     backgroundColor: '#53B175',
//     padding: 15,
//     borderRadius: 15,
//   },
//   modal: {
//     backgroundColor: '#FFF',
//     padding: 20,
//     borderRadius: 20,
//   },
//   placeOrder: {
//     marginTop: 20,
//     backgroundColor: '#53B175',
//     padding: 15,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
// });



// import React, { useState } from 'react';
// import { StyleSheet, View ,Text,FlatList,Image,TouchableOpacity,} from 'react-native';
// // import { FlatList } from 'react-native-gesture-handler';

// const App = () => {

//     const [cartItems, setCartItems] = useState([

//          {
//       id: '1',
//       name: 'Bell Pepper Red',
//       qty: 1,
//       price: "1kg, Price",
//       rate:"$4.99",
//       image: require('./assets/image/veg1.png'),
//     },
//     {
//       id: '2',
//       name: 'Egg Chicken Red',
//       qty: 1,
//       price: "4pcs, Price",
//       rate:"$1.99",
//       image: require('./assets/image/eg.png'),
//     },
//     {
//       id: '3',
//       name: 'Organic Bananas',
//       qty: 1,
//       price: "12kg, Price",
//        rate:"$3.00",
//       image: require('./assets/image/banana.png'),
//     },
//     {
//       id: '4',
//       name: 'Ginger',
//       qty: 1,
//       price: "250gm, Price",
//        rate:"$2.99",
//       image: require('./assets/image/veg2.png'),
      
//     },
//  {
//       id: '5',
//       name: 'Ginger',
//       qty: 1,
//       price: 2.99,
//       image: require('./assets/image/veg2.png'),
//     },
//      {
//       id: '6',
//       name: 'Ginger',
//       qty: 1,
//       price: 2.99,
//       image: require('./assets/image/veg2.png'),
//     },

//     {
//       id: '7',
//       name: 'Ginger',
//       qty: 1,
//       price: 2.99,
//       image: require('./assets/image/veg2.png'),
//     },

//     ]);

    
//   const increaseQty = (id) => {
//     const updated = cartItems.map(item =>
//       item.id === id ? { ...item, qty: item.qty + 1 } : item
//     );
//     setCartItems(updated);
//   };

  
//   const decreaseQty = (id) => {
//     const updated = cartItems.map(item =>
//       item.id === id && item.qty > 1
//         ? { ...item, qty: item.qty - 1 }
//         : item
//     );
//     setCartItems(updated);
//   };

  
//   const deleteItem = (id) => {
//     const filtered = cartItems.filter(item => item.id !== id);
//     setCartItems(filtered);
//   };

  
//   const totalPrice = cartItems.reduce(
//     (sum, item) => sum + item.qty * item.price,
//     0
//   );

//     const renderItem = ({ item }) => (
//     <View style={styles.card}>
//       <View style={styles.row}>
//         <Image source={item.image} style={styles.image} />

//         <View style={{ flex: 1, marginLeft: 10 }}>

//         <View style={{flexDirection:'row',justifyContent:'space-between'}}>
//           <Text style={styles.title}>{item.name}</Text>

//         <TouchableOpacity onPress={() => deleteItem(item.id)}>
//           <Image style={{width:14.16,height:14,}}
//               source={require('./assets/image/cross.png')}/>

//                      </TouchableOpacity>
// </View>

//           <Text style={styles.sub}>{item.price}</Text>


//           <View style={styles.qtyRow}>
//             <TouchableOpacity
//               style={styles.btn}
//               onPress={() => decreaseQty(item.id)}
//             >
//               <Text style={styles.minus}>-</Text>
//             </TouchableOpacity>

//             <Text style={styles.qty}>{item.qty}</Text>

//             <TouchableOpacity
//               style={styles.btnn}
//               onPress={() => increaseQty(item.id)}
//             >
//               <Text style={styles.plus}>+</Text>
//             </TouchableOpacity>


//  <Text style={{fontSize:18,fontWeight:'600',color:'#181725',fontStyle:'Gilroy',right:5}}>{item.rate}</Text>


//           </View>
//         </View>

//       </View>
//     </View>
//   );


//     return (
//         <View>
            
// <View style={{alignSelf:'center',marginTop:50}}>
// <Text style={{fontSize:20,fontWeight:'500',color:'#181725'}}>My Cart</Text>
// </View>

// <View style={{
//     alignSelf:'center',
//     borderBottomWidth:1,
//     width:"100%",
//     borderColor:'#E2E2E2',
//     marginTop:20

// }}>

// </View>


// <FlatList
//          data={cartItems}
//         keyExtractor={(item) => item.id}
//         renderItem={renderItem}
//         contentContainerStyle={{ paddingBottom: 100 }}
//       />



//     <TouchableOpacity
//     style={{
//       width:'88%',
//       height:67,
//       alignSelf:'center',
//       justifyContent:'center',
//       alignItems:'center',
//       backgroundColor:'#53B175',
//       borderRadius:19,
      
// // bottom:250,
//     zIndex:10
//     }}
//     activeOpacity={0.8}
//     // onPress={toggleModal}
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
    
//     <Text style={{fontSize:12,fontWeight:'600',color:'#FFF'}}>
//   ${totalPrice.toFixed(2)}
// </Text>
//     </View>
    
//     </View>
    
    
//     </TouchableOpacity>
    



//         </View>
//     );
// }

// const styles = StyleSheet.create({





//   card: {
//     padding: 20,
//     borderBottomWidth: 1,
//     borderColor: '#eee',
//   },
//   row: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   image: {
//     width: 70,
//     height: 70,
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   sub: {
//     color: '#777',
//     marginTop: 5,
//   },
//   qtyRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 10,
//     justifyContent:'space-between'
//   },
//   btn: {
//     width: 35,
//     height: 35,
//     borderWidth: 1,
//     borderRadius: 10,
//     borderColor:'#F0F0F0',
//     justifyContent: 'center',
//     alignItems: 'center',
    
//   },
//     btnn: {
//     width: 35,
//     height: 35,
//     borderWidth: 1,
//     borderRadius: 10,
//     borderColor:'#F0F0F0',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight:150
//   },
//   minus: {
//     fontSize: 40,
//     color: '#999',
//     bottom:10
//   },
//   plus: {
//     fontSize: 20,
//     color: '#53B175',
//   },
//   qty: {
//     marginHorizontal: 10,
//     fontSize: 16,
//   },
//   checkout: {
//     position: 'absolute',
//     bottom: 20,
//     alignSelf: 'center',
//     backgroundColor: '#53B175',
//     padding: 15,
//     borderRadius: 15,
//   },

    
// })

// export default App;



// import React, { useState } from 'react';
// import { View, Text, StyleSheet, Dimensions, Image } from 'react-native';
// import Carousel from 'react-native-snap-carousel';

// const { width: screenWidth } = Dimensions.get('window');

// const data = [
//   {
//     title: 'First Item',
//     image: 'real.png',
//   },
//   {
//     title: 'Second Item',
//     image: 'banana.png',
//   },
//   {
//     title: 'Third Item',
//     image: '1.png',
//   },
// ];

// const MyCarousel = () => {
//   const [activeIndex, setActiveIndex] = useState(0);

//   const renderItem = ({ item }) => {
//     return (
//       <View style={styles.card}>
//         <Image source={{ uri: item.image }} style={styles.image} />
//         <Text style={styles.title}>{item.title}</Text>
//       </View>
//     );
//   };

//   return (
//     <View>
//       <Carousel
//         data={data}
//         renderItem={renderItem}
//         sliderWidth={screenWidth}
//         itemWidth={300}
//         onSnapToItem={(index) => setActiveIndex(index)}
//       />
//     </View>
//   );
// };

// export default MyCarousel;

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 10,
//     alignItems: 'center',
//   },
//   image: {
//     width: 280,
//     height: 150,
//     borderRadius: 10,
//   },
//   title: {
//     marginTop: 10,
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });