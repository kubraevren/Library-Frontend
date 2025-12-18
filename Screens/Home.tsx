import { StyleSheet, Text, TouchableOpacity, View, StatusBar } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { AntDesign } from '@expo/vector-icons';
// DÜZELTME BURADA: React Native yerine bu kütüphaneden çekiyoruz
import { SafeAreaView } from 'react-native-safe-area-context';

const Home = () => {
  const nav = useNavigation();

  return (
    // style={{flex: 1}} veriyoruz ki ekranı kaplasın
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
      <View style={styles.container}>
        
        {/* Buton 1 */}
        <TouchableOpacity style={styles.card}
          activeOpacity={0.8}
          onPress={() => nav.navigate('ListBook' as never)}>
          <AntDesign name="book" size={30} color="#333" />
          <Text style={styles.text}>Kütüphaneni Gör</Text>
        </TouchableOpacity>

        {/* Buton 2 */}
        <TouchableOpacity style={styles.card}
          activeOpacity={0.8}
          onPress={() => nav.navigate('AddBook' as never)}>
          <AntDesign name="plus-circle" size={30} color="#333" />
          <Text style={styles.text}>Kitap Ekle</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  card: {
    width: 340,
    height: 110,
    backgroundColor: '#fff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
});