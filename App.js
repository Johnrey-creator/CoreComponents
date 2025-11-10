// import React from 'react';
// import {ActivityIndicator, StyleSheet} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const App = () => (
//   <SafeAreaProvider>
//     <SafeAreaView style={[styles.container, styles.horizontal]}>
//       <ActivityIndicator />
//       <ActivityIndicator size="large" />
//       <ActivityIndicator size="small" color="#0000ff" />
//       <ActivityIndicator size="large" color="#00ff00" />
//     </SafeAreaView>
//   </SafeAreaProvider>
// );

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//   },
//   horizontal: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     padding: 10,
//   },
// });

// export default App;

// -----------------------------------------------------------------------------------------------

// import React from 'react';
// import {StyleSheet, Button, View, Text, Alert} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const Separator = () => <View style={styles.separator} />;

// const App = () => (
//   <SafeAreaProvider>
//     <SafeAreaView style={styles.container}>
//       <View>
//         <Text style={styles.title}>
//           The title and onPress handler are required. It is recommended to set
//           accessibilityLabel to help make your app usable by everyone.
//         </Text>
//         <Button
//           title="Press me"
//           onPress={() => Alert.alert('Simple Button pressed')}
//         />
//       </View>
//       <Separator />
//       <View>
//         <Text style={styles.title}>
//           Adjust the color in a way that looks standard on each platform. On
//           iOS, the color prop controls the color of the text. On Android, the
//           color adjusts the background color of the button.
//         </Text>
//         <Button
//           title="Press me"
//           color="#f194ff"
//           onPress={() => Alert.alert('Button with adjusted color pressed')}
//         />
//       </View>
//       <Separator />
//       <View>
//         <Text style={styles.title}>
//           All interaction for the component are disabled.
//         </Text>
//         <Button
//           title="Press me"
//           disabled
//           onPress={() => Alert.alert('Cannot press this one')}
//         />
//       </View>
//       <Separator />
//       <View>
//         <Text style={styles.title}>
//           This layout strategy lets the title define the width of the button.
//         </Text>
//         <View style={styles.fixToText}>
//           <Button
//             title="Left button"
//             onPress={() => Alert.alert('Left button pressed')}
//           />
//           <Button
//             title="Right button"
//             onPress={() => Alert.alert('Right button pressed')}
//           />
//         </View>
//       </View>
//     </SafeAreaView>
//   </SafeAreaProvider>
// );

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     marginHorizontal: 16,
//   },
//   title: {
//     textAlign: 'center',
//     marginVertical: 8,
//   },
//   fixToText: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   separator: {
//     marginVertical: 8,
//     borderBottomColor: '#737373',
//     borderBottomWidth: StyleSheet.hairlineWidth,
//   },
// });

// export default App;

// -------------------------------------------------------------------------

// import React from 'react';
// import {View, FlatList, StyleSheet, Text, StatusBar} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const DATA = [
//   {
//     id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
//     title: 'First Item',
//   },
//   {
//     id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
//     title: 'Second Item',
//   },
//   {
//     id: '58694a0f-3da1-471f-bd96-145571e29d72',
//     title: 'Third Item',
//   },
// ];

// const Item = ({title}) => (
//   <View style={styles.item}>
//     <Text style={styles.title}>{title}</Text>
//   </View>
// );

// const App = () => (
//   <SafeAreaProvider>
//     <SafeAreaView style={styles.container}>
//       <FlatList
//         data={DATA}
//         renderItem={({item}) => <Item title={item.title} />}
//         keyExtractor={item => item.id}
//       />
//     </SafeAreaView>
//   </SafeAreaProvider>
// );

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     marginTop: StatusBar.currentHeight || 0,
//   },
//   item: {
//     backgroundColor: '#f9c2ff',
//     padding: 20,
//     marginVertical: 8,
//     marginHorizontal: 16,
//   },
//   title: {
//     fontSize: 32,
//   },
// });

// export default App;

// --------------------------------------------------------------------------------------------


// import React from 'react';
// import {Image, StyleSheet} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   tinyLogo: {
//     width: 50,
//     height: 50,
//   },
//   logo: {
//     width: 66,
//     height: 58,
//   },
// });

// const DisplayAnImage = () => (
//   <SafeAreaProvider>
//     <SafeAreaView style={styles.container}>
//       <Image
//         style={styles.tinyLogo}
//         source={require('@expo/snack-static/react-native-logo.png')}
//       />
//       <Image
//         style={styles.tinyLogo}
//         source={{
//           uri: 'https://reactnative.dev/img/tiny_logo.png',
//         }}
//       />
//       <Image
//         style={styles.logo}
//         source={{
//           uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg==',
//         }}
//       />
//     </SafeAreaView>
//   </SafeAreaProvider>
// );

// export default DisplayAnImage;

// ----------------------------------------------------------------------------------------------

// import React from 'react';
// import {ImageBackground, StyleSheet, Text} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const image = {uri: 'https://legacy.reactjs.org/logo-og.png'};

// const App = () => (
//   <SafeAreaProvider>
//     <SafeAreaView style={styles.container} edges={['left', 'right']}>
//       <ImageBackground source={image} resizeMode="cover" style={styles.image}>
//         <Text style={styles.text}>Inside</Text>
//       </ImageBackground>
//     </SafeAreaView>
//   </SafeAreaProvider>
// );

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   image: {
//     flex: 1,
//     justifyContent: 'center',
//   },
//   text: {
//     color: 'white',
//     fontSize: 42,
//     lineHeight: 84,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     backgroundColor: '#000000c0',
//   },
// });

// export default App;

// ---------------------------------------------------------------------------------------

// import React from 'react';
// import {
//   View,
//   KeyboardAvoidingView,
//   TextInput,
//   StyleSheet,
//   Text,
//   Platform,
//   TouchableWithoutFeedback,
//   Button,
//   Keyboard,
// } from 'react-native';

// const KeyboardAvoidingComponent = () => {
//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       style={styles.container}>
//       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//         <View style={styles.inner}>
//           <Text style={styles.header}>Header</Text>
//           <TextInput placeholder="Username" style={styles.textInput} />
//           <View style={styles.btnContainer}>
//             <Button title="Submit" onPress={() => null} />
//           </View>
//         </View>
//       </TouchableWithoutFeedback>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   inner: {
//     padding: 24,
//     flex: 1,
//     justifyContent: 'space-around',
//   },
//   header: {
//     fontSize: 36,
//     marginBottom: 48,
//   },
//   textInput: {
//     height: 40,
//     borderColor: '#000000',
//     borderBottomWidth: 1,
//     marginBottom: 36,
//   },
//   btnContainer: {
//     backgroundColor: 'white',
//     marginTop: 12,
//   },
// });

// export default KeyboardAvoidingComponent;

// ------------------------------------------------------------------------------------------

// import React, {useState} from 'react';
// import {Alert, Modal, StyleSheet, Text, Pressable, View} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const App = () => {
//   const [modalVisible, setModalVisible] = useState(false);
//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.centeredView}>
//         <Modal
//           animationType="slide"
//           transparent={true}
//           visible={modalVisible}
//           onRequestClose={() => {
//             Alert.alert('Modal has been closed.');
//             setModalVisible(!modalVisible);
//           }}>
//           <View style={styles.centeredView}>
//             <View style={styles.modalView}>
//               <Text style={styles.modalText}>Hello World!</Text>
//               <Pressable
//                 style={[styles.button, styles.buttonClose]}
//                 onPress={() => setModalVisible(!modalVisible)}>
//                 <Text style={styles.textStyle}>Hide Modal</Text>
//               </Pressable>
//             </View>
//           </View>
//         </Modal>
//         <Pressable
//           style={[styles.button, styles.buttonOpen]}
//           onPress={() => setModalVisible(true)}>
//           <Text style={styles.textStyle}>Show Modal</Text>
//         </Pressable>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   centeredView: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalView: {
//     margin: 20,
//     backgroundColor: 'white',
//     borderRadius: 20,
//     padding: 35,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 4,
//     elevation: 5,
//   },
//   button: {
//     borderRadius: 20,
//     padding: 10,
//     elevation: 2,
//   },
//   buttonOpen: {
//     backgroundColor: '#F194FF',
//   },
//   buttonClose: {
//     backgroundColor: '#2196F3',
//   },
//   textStyle: {
//     color: 'white',
//     fontWeight: 'bold',
//     textAlign: 'center',
//   },
//   modalText: {
//     marginBottom: 15,
//     textAlign: 'center',
//   },
// });

// export default App;

// -------------------------------------------------------------------------------------

// import React, {useState} from 'react';
// import {Pressable, StyleSheet, Text, View} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const App = () => {
//   const [timesPressed, setTimesPressed] = useState(0);

//   let textLog = '';
//   if (timesPressed > 1) {
//     textLog = timesPressed + 'x onPress';
//   } else if (timesPressed > 0) {
//     textLog = 'onPress';
//   }

//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container}>
//         <Pressable
//           onPress={() => {
//             setTimesPressed(current => current + 1);
//           }}
//           style={({pressed}) => [
//             {
//               backgroundColor: pressed ? 'rgb(210, 230, 255)' : 'white',
//             },
//             styles.wrapperCustom,
//           ]}>
//           {({pressed}) => (
//             <Text style={styles.text}>{pressed ? 'Pressed!' : 'Press Me'}</Text>
//           )}
//         </Pressable>
//         <View style={styles.logBox}>
//           <Text testID="pressable_press_console">{textLog}</Text>
//         </View>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//   },
//   text: {
//     fontSize: 16,
//   },
//   wrapperCustom: {
//     borderRadius: 8,
//     padding: 6,
//   },
//   logBox: {
//     padding: 20,
//     margin: 10,
//     borderWidth: StyleSheet.hairlineWidth,
//     borderColor: '#f0f0f0',
//     backgroundColor: '#f9f9f9',
//   },
// });

// export default App;

// ---------------------------------------------------------------------------------------------

// import React from 'react';
// import {RefreshControl, ScrollView, StyleSheet, Text} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const App = () => {
//   const [refreshing, setRefreshing] = React.useState(false);

//   const onRefresh = React.useCallback(() => {
//     setRefreshing(true);
//     setTimeout(() => {
//       setRefreshing(false);
//     }, 2000);
//   }, []);

//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container}>
//         <ScrollView
//           contentContainerStyle={styles.scrollView}
//           refreshControl={
//             <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//           }>
//           <Text>Pull down to see RefreshControl indicator</Text>
//         </ScrollView>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   scrollView: {
//     flex: 1,
//     backgroundColor: 'pink',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });

// export default App;

// ------------------------------------------------------------------------------------------------

// import React from 'react';
// import {StyleSheet, Text, ScrollView, StatusBar} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const App = () => (
//   <SafeAreaProvider>
//     <SafeAreaView style={styles.container} edges={['top']}>
//       <ScrollView style={styles.scrollView}>
//         <Text style={styles.text}>
//           Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
//           eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
//           minim veniam, quis nostrud exercitation ullamco laboris nisi ut
//           aliquip ex ea commodo consequat. Duis aute irure dolor in
//           reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
//           pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
//           culpa qui officia deserunt mollit anim id est laborum.
//         </Text>
//       </ScrollView>
//     </SafeAreaView>
//   </SafeAreaProvider>
// );

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingTop: StatusBar.currentHeight,
//   },
//   scrollView: {
//     backgroundColor: 'pink',
//   },
//   text: {
//     fontSize: 42,
//     padding: 12,
//   },
// });

// export default App;

// -----------------------------------------------------------------------------------------

// import React from 'react';
// import {StyleSheet, Text, View, SectionList, StatusBar} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const DATA = [
//   {
//     title: 'Main dishes',
//     data: ['Pizza', 'Burger', 'Risotto'],
//   },
//   {
//     title: 'Sides',
//     data: ['French Fries', 'Onion Rings', 'Fried Shrimps'],
//   },
//   {
//     title: 'Drinks',
//     data: ['Water', 'Coke', 'Beer'],
//   },
//   {
//     title: 'Desserts',
//     data: ['Cheese Cake', 'Ice Cream'],
//   },
// ];

// const App = () => (
//   <SafeAreaProvider>
//     <SafeAreaView style={styles.container} edges={['top']}>
//       <SectionList
//         sections={DATA}
//         keyExtractor={(item, index) => item + index}
//         renderItem={({item}) => (
//           <View style={styles.item}>
//             <Text style={styles.title}>{item}</Text>
//           </View>
//         )}
//         renderSectionHeader={({section: {title}}) => (
//           <Text style={styles.header}>{title}</Text>
//         )}
//       />
//     </SafeAreaView>
//   </SafeAreaProvider>
// );

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingTop: StatusBar.currentHeight,
//     marginHorizontal: 16,
//   },
//   item: {
//     backgroundColor: '#f9c2ff',
//     padding: 20,
//     marginVertical: 8,
//   },
//   header: {
//     fontSize: 32,
//     backgroundColor: '#fff',
//   },
//   title: {
//     fontSize: 24,
//   },
// });

// export default App;

// ---------------------------------------------------------------------------------------------

// import React, {useState} from 'react';
// import {Switch, StyleSheet} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const App = () => {
//   const [isEnabled, setIsEnabled] = useState(false);
//   const toggleSwitch = () => setIsEnabled(previousState => !previousState);

//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container}>
//         <Switch
//           trackColor={{false: '#767577', true: '#81b0ff'}}
//           thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
//           ios_backgroundColor="#3e3e3e"
//           onValueChange={toggleSwitch}
//           value={isEnabled}
//         />
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });

// export default App;

// --------------------------------------------------------------------------------------------

// import React, {useState} from 'react';
// import {Text, StyleSheet} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const TextInANest = () => {
//   const [titleText, setTitleText] = useState("Bird's Nest");
//   const bodyText = 'This is not really a bird nest.';

//   const onPressTitle = () => {
//     setTitleText("Bird's Nest [pressed]");
//   };

//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container}>
//         <Text style={styles.baseText}>
//           <Text style={styles.titleText} onPress={onPressTitle}>
//             {titleText}
//             {'\n'}
//             {'\n'}
//           </Text>
//           <Text numberOfLines={5}>{bodyText}</Text>
//         </Text>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   baseText: {
//     fontFamily: 'Cochin',
//   },
//   titleText: {
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
// });

// export default TextInANest;

// ---------------------------------------------------------------------------------------

// import React from 'react';
// import {StyleSheet, TextInput} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const TextInputExample = () => {
//   const [text, onChangeText] = React.useState('Useless Text');
//   const [number, onChangeNumber] = React.useState('');

//   return (
//     <SafeAreaProvider>
//       <SafeAreaView>
//         <TextInput
//           style={styles.input}
//           onChangeText={onChangeText}
//           value={text}
//         />
//         <TextInput
//           style={styles.input}
//           onChangeText={onChangeNumber}
//           value={number}
//           placeholder="useless placeholder"
//           keyboardType="numeric"
//         />
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   input: {
//     height: 40,
//     margin: 12,
//     borderWidth: 1,
//     padding: 10,
//   },
// });

// export default TextInputExample;

// ----------------------------------------------------------------------------------------------

// import React, {useState} from 'react';
// import {StyleSheet, Text, TouchableHighlight, View} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const TouchableHighlightExample = () => {
//   const [count, setCount] = useState(0);
//   const onPress = () => setCount(count + 1);

//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container}>
//         <TouchableHighlight onPress={onPress}>
//           <View style={styles.button}>
//             <Text>Touch Here</Text>
//           </View>
//         </TouchableHighlight>
//         <View style={styles.countContainer}>
//           <Text style={styles.countText}>{count || null}</Text>
//         </View>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     paddingHorizontal: 10,
//   },
//   button: {
//     alignItems: 'center',
//     backgroundColor: '#DDDDDD',
//     padding: 10,
//   },
//   countContainer: {
//     alignItems: 'center',
//     padding: 10,
//   },
//   countText: {
//     color: '#FF00FF',
//   },
// });

// export default TouchableHighlightExample;

// -------------------------------------------------------------------------------------------

// import React, {useState} from 'react';
// import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const App = () => {
//   const [count, setCount] = useState(0);
//   const onPress = () => setCount(prevCount => prevCount + 1);

//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container}>
//         <View style={styles.countContainer}>
//           <Text>Count: {count}</Text>
//         </View>
//         <TouchableOpacity style={styles.button} onPress={onPress}>
//           <Text>Press Here</Text>
//         </TouchableOpacity>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     paddingHorizontal: 10,
//   },
//   button: {
//     alignItems: 'center',
//     backgroundColor: '#DDDDDD',
//     padding: 10,
//   },
//   countContainer: {
//     alignItems: 'center',
//     padding: 10,
//   },
// });

// export default App;

// ---------------------------------------------------------------------------------------

// import React, {useState} from 'react';
// import {StyleSheet, TouchableWithoutFeedback, Text, View} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const TouchableWithoutFeedbackExample = () => {
//   const [count, setCount] = useState(0);

//   const onPress = () => {
//     setCount(count + 1);
//   };

//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container}>
//         <View style={styles.countContainer}>
//           <Text style={styles.countText}>Count: {count}</Text>
//         </View>
//         <TouchableWithoutFeedback onPress={onPress}>
//           <View style={styles.button}>
//             <Text>Touch Here</Text>
//           </View>
//         </TouchableWithoutFeedback>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     paddingHorizontal: 10,
//   },
//   button: {
//     alignItems: 'center',
//     backgroundColor: '#DDDDDD',
//     padding: 10,
//   },
//   countContainer: {
//     alignItems: 'center',
//     padding: 10,
//   },
//   countText: {
//     color: '#FF00FF',
//   },
// });

// export default TouchableWithoutFeedbackExample;

// -----------------------------------------------------------------------------------------------

// import React from 'react';
// import {View, Text} from 'react-native';
// import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

// const ViewBoxesWithColorAndText = () => {
//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={{flexDirection: 'row'}}>
//         <View style={{height: 100, backgroundColor: 'blue', flex: 0.2}} />
//         <View style={{height: 100, backgroundColor: 'red', flex: 0.4}} />
//         <Text>Hello World!</Text>
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// };

// export default ViewBoxesWithColorAndText;

// ---------------------------------------------------------------------------------------

import React from 'react';
import {View, VirtualizedList, StyleSheet, Text, StatusBar} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const getItem = (_data, index) => ({
  id: Math.random().toString(12).substring(0),
  title: `Item ${index + 1}`,
});

const getItemCount = _data => 50;

const Item = ({title}) => (
  <View style={styles.item}>
    <Text style={styles.title}>{title}</Text>
  </View>
);

const App = () => (
  <SafeAreaProvider>
    <SafeAreaView style={styles.container} edges={['top']}>
      <VirtualizedList
        initialNumToRender={4}
        renderItem={({item}) => <Item title={item.title} />}
        keyExtractor={item => item.id}
        getItemCount={getItemCount}
        getItem={getItem}
      />
    </SafeAreaView>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight,
  },
  item: {
    backgroundColor: '#f9c2ff',
    height: 150,
    justifyContent: 'center',
    marginVertical: 8,
    marginHorizontal: 16,
    padding: 20,
  },
  title: {
    fontSize: 32,
  },
});

export default App;