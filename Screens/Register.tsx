import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import InputComponent from '../Components/InputComponent';
import ButtonComponent from '../Components/ButtonComponent';

const BASE_URL = 'http://192.168.120.55:8080';

const Register = ({ navigation }: any) => {

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


 const handleRegister = async () => {
    console.log("Gönderilecek Veriler:", { username, email, password });

    if (!username || !email || !password) {
        Alert.alert("Hata", "Lütfen tüm alanları doldurunuz.");
        return;
    }

    try {
        const response = await fetch(`${BASE_URL}/user`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
              username: username, 
              email: email,
              password: password 
          })
        });

        if (!response.ok) {
            const errorText = await response.text(); 
            console.log("Sunucu Hatası:", errorText);
            Alert.alert("Kayıt Başarısız", "Hata: " + (errorText || "Bir şeyler ters gitti."));
            return;
        }

        const raw = await response.text();
        if (raw) {
          console.log("Kayıt cevabı:", raw);
        }

        Alert.alert("Başarılı", "Kayıt oluşturuldu, giriş yapabilirsiniz.");
        navigation.navigate('Login');

    } catch (error) {
        console.error("Fetch Hatası:", error);
        Alert.alert("Hata", "Sunucuya bağlanılamadı.");
    }
  }
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Kayıt Ol</Text>

      <InputComponent keyboardType='default'
        value={username}
        onChangeText={(text: string) => setUsername(text)}
        placeholder='Kullanıcı adını giriniz...'
        autoCapitalize='none'
      />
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
        <ButtonComponent text='Kayıt Ol' onPress={handleRegister} />
        <TouchableOpacity style={styles.kaydol}
          onPress={() => navigation.navigate('Login')}>
          <Text style={styles.text}> Hesabınız var mı? Giriş Yapın! </Text>
        </TouchableOpacity>
      </View>

    </View>
  )
}

export default Register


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
