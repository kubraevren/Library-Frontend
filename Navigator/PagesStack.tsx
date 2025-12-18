// Dosya: src/Navigator/PagesStack.tsx

import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import ListBook from '../Screens/ListBook';
import AddBook from '../Screens/AddBook';
import Home from '../Screens/Home';
import BookDetail from '../Screens/BookDetail';

// YENİ: Tipi artık kendi içinden değil, types dosyasından alıyor
import { PagesStackParamList } from './types'; 

const Stack = createStackNavigator<PagesStackParamList>();

const PagesStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, cardStyle: { backgroundColor: 'white' } }}>
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="ListBook" component={ListBook} />
      <Stack.Screen name="BookDetail" component={BookDetail} />
      <Stack.Screen name="AddBook" component={AddBook} />
    </Stack.Navigator>
  )
}

export default PagesStack