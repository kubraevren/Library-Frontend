import { StyleSheet, Text, View, Alert, TouchableOpacity, Modal, FlatList } from 'react-native';
import React, { useState } from 'react';
import InputComponent from '../Components/InputComponent';
import ButtonComponent from '../Components/ButtonComponent';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FormWrapper from '../Components/FormWrapper';


import { useDispatch } from 'react-redux';
import { addBook } from '../Slices/BookSlice';

const AddBook = () => {
  const navigation = useNavigation();

  const dispatch = useDispatch();

  const [isbn, setIsbn] = useState('');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [pageCount, setPageCount] = useState('');
  const [category, setCategory] = useState('');

  const [status, setStatus] = useState<'READ' | 'READING' | 'TO_READ' | ''>('');
  const [modalVisible, setModalVisible] = useState(false);

const statusOptions = [
    { label: 'OKUNDU', value: 'READ' },
    { label: 'OKUNUYOR', value: 'READING' },
    { label: 'OKUNACAK', value: 'TO_READ' }
  ];
  const handleSave = async () => {
    if (!isbn || !title || !author || !pageCount || !status) {
      Alert.alert("Eksik Bilgi", "Lütfen tüm alanları doldurunuz ve bir durum seçiniz.");
      return;
    }

    const token = await AsyncStorage.getItem('token');
    if (!token) {
      Alert.alert("Hata", "Oturum süreniz dolmuş, lütfen tekrar giriş yapın.");
      navigation.navigate("Login" as never);
      return;
    }

    const newBook = {
      serialNo: parseInt(isbn),
      title: title,
      author: author,
      pageCount: parseInt(pageCount),
      category: category ? category : "Genel",
      status: status
    };

    try {
      const response = await fetch('http://192.168.120.55:8080/books', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newBook),
      });

      if (response.ok) {

        dispatch(addBook(newBook));

        Alert.alert("Başarılı", "Kitap kütüphaneye eklendi!");
        navigation.goBack();
      } else {
        const errorText = await response.text();
        Alert.alert("Hata", "Kaydedilemedi: " + errorText);
      }
    } catch (error) {
      console.log("Fetch Error:", error);
      Alert.alert("Bağlantı Hatası", "Sunucuya ulaşılamadı.");
    }
  };

  const handleSelectStatus = (selectedValue: string) => {
    setStatus(selectedValue as 'READ' | 'READING' | 'TO_READ');
    setModalVisible(false);
  };

  return (
    <FormWrapper extraScrollHeight={120}>
      <View style={styles.container}>
        <Text style={styles.header}>Yeni Kitap Ekle</Text>

        <View style={styles.inputsContainer}>
          <InputComponent
            value={isbn}
            placeholder="ISBN / Barkod No"
            onChangeText={setIsbn}
            keyboardType={'numeric'} />

          <InputComponent
            value={title}
            placeholder="Kitap Adı"
            onChangeText={setTitle}
            autoCapitalize="sentences" keyboardType={'default'} />

          <InputComponent
            value={author}
            placeholder="Yazar"
            onChangeText={setAuthor}
            autoCapitalize="sentences" keyboardType={'default'} />

          <InputComponent
            value={pageCount}
            placeholder="Sayfa Sayısı"
            onChangeText={setPageCount}
            keyboardType="numeric"
          />

          <InputComponent
            value={category}
            placeholder="Kategori (Roman, Tarih...)"
            onChangeText={setCategory} keyboardType={'default'} />

          <TouchableOpacity onPress={() => setModalVisible(true)}>
            <InputComponent
              value={statusOptions.find(opt=>opt.value===status)?.label}
              placeholder="Durum Seçiniz (Tıklayın)"
              onChangeText={() => { }}
              keyboardType={'default'}
              editable={false}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.buttonWrapper}>
          <ButtonComponent text="Kaydet" onPress={handleSave} width={250} />
        </View>
      </View>

      {/* Modal aynı kalıyor */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Bir Durum Seçin</Text>
            <FlatList
              data={statusOptions}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => handleSelectStatus(item.value)}>
                  <Text style={styles.modalItemText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButtonText}>İptal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </FormWrapper>
  );
};

export default AddBook;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: "800",
    marginTop: 50,
    marginBottom: 50,
    color: "#222",
    alignSelf: "center",
  },
  inputsContainer: {
    gap: 16,
  },
  buttonWrapper: {
    alignSelf: "center",
    marginTop: 40
  },
  // --- MODAL STİLLERİ ---
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // Yarı saydam siyah arka plan
    justifyContent: 'center', // Dikey ortalama
    alignItems: 'center', // Yatay ortalama
  },
  modalContent: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    maxHeight: 300, // Çok uzun olursa taşmasın
    elevation: 5, // Android gölgesi
    shadowColor: '#000', // iOS gölgesi
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
  modalItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalItemText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  closeButton: {
    marginTop: 15,
    backgroundColor: '#ff4444',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
  }
});