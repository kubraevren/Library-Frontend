import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import PagesStack from './PagesStack';
import AuthStack from './AuthStack';
import {useSelector } from 'react-redux';
import { RootState } from '../Redux/store';

const Stack = createStackNavigator();

const RootNavigation = () => {

    const isAuth = useSelector((state: RootState) => state.IsAuth.isAuth);

    return (
        <Stack.Navigator screenOptions={{ headerShown: false, cardStyle: { backgroundColor: 'white' } }} >
            {!isAuth
                ?
                <Stack.Screen name='AuthStack' component={AuthStack} />
                :
                <Stack.Screen name='PagesStack' component={PagesStack} />
            }

        </Stack.Navigator>

    )
}

export default RootNavigation