import { StyleSheet, View, Text, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import { login, logout } from '../Slices/IsAuthSlice'
import { useDispatch, useSelector } from 'react-redux'
import InputComponent from '../Components/InputComponent'
import ButtonComponent from '../Components/ButtonComponent'
import AsyncStorage from '@react-native-async-storage/async-storage'

const BASE_URL = 'http://192.168.120.55:8080';

const Login = ({ navigation }: any) => {
    const dispatch = useDispatch();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert("Eksik Bilgi", "Email ve şifreyi doldurun.");
            return;
        }

        try {
            const response = await fetch(`${BASE_URL}/user/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();


            if (response.ok && data) {
                if (data.token) {
                    await AsyncStorage.setItem('token', data.token);
                    console.log("Token kaydedildi:", data.token);
                }
                Alert.alert("Giriş Başarılı!", "HOŞGELDİN!");
                dispatch(login(data));
            } else {
                const mesaj = data?.message  || "Email veya şifre hatalı!";
                Alert.alert("Giriş Başarısız", mesaj);
            }
        } catch (error) {
            console.log("Login Hatası:", error);
            Alert.alert("Bağlantı Hatası", "Sunucuya ulaşılamadı.");
        }
    }

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Giriş Yap</Text>

            <InputComponent
                value={email}
                onChangeText={(text: string) => setEmail(text)}
                placeholder='Email giriniz...'
                autoCapitalize='none'
                keyboardType='email-address'
            />

            <InputComponent keyboardType='default'
                value={password}
                onChangeText={(text: string) => setPassword(text)}
                placeholder='Şifrenizi giriniz...'
                secureTextEntry={true}
            />
            <View style={styles.buttonWrapper}>
                <ButtonComponent text='Giriş Yap' onPress={handleLogin} />
                <TouchableOpacity style={styles.kaydol}
                    onPress={() => navigation.navigate('Register')}>
                    <Text style={styles.text}> Hesabınız Yok mu? Kaydolun! </Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}

export default Login

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        gap: 30,
    },
    title: {
        fontSize: 32,
        fontWeight: 500,
        color: '#14515bff'
    },
    buttonWrapper: {
        gap: 20,
        alignItems: "center",
        justifyContent: "center"
    },
    kaydol: {
        width: 180,
        height: 18,
        alignItems: "center",
        justifyContent: "center",
        borderBottomWidth: 1,
        borderBottomColor: "blue",
    },
    text: {
        color: 'blue',
        width: 400,
        textAlign: 'center'
    }

})

