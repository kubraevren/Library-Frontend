import { Alert, FlatList, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useEffect, useCallback } from 'react';
import ButtonComponent from '../Components/ButtonComponent';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PagesStackParamList } from '../Navigator/types';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 1. İMPORTLARIMIZI EKLİYORUZ
import { useDispatch, useSelector } from 'react-redux';
import { setBooks } from '../Slices/BookSlice'; // Senin yazdığın Slice aksiyonu
import { RootState } from '../Redux/store'; // Tip güvenliği için

type Nav = StackNavigationProp<PagesStackParamList, 'ListBook'>;


interface Book {
  serialNo: number;
  title: string;
  author: string;
  pageCount: number;
  status: string;
  category: string;
  imageUrl?: string;
}

const ListBook = () => {
  const navigation = useNavigation<Nav>();
  const dispatch = useDispatch();


  const books = useSelector((state: RootState) => state.Book.books);

  const loadBooks = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) return;

      const response = await fetch('http://192.168.120.55:8080/books', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.status === 403 || response.status === 401) {
        Alert.alert("Oturum", "Oturumunuz sonlanmış.");
        return;
      }

      const data = await response.json();

      if (Array.isArray(data)) {

        dispatch(setBooks(data));
      }
    } catch (err) {
      console.log("Fetch error:", err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadBooks();
    }, [])
  );

  const handlePressBook = (book: Book) => {
    //@ts-ignore 
    navigation.navigate('BookDetail', { bookId: book.serialNo });
  };


  const getStatusColor = (status: string) => {
    if (status === 'OKUNDU') return '#4CAF50';
    if (status === 'OKUNUYOR') return '#2196F3';
    return '#FF9800';
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => handlePressBook(item)}
    >
      <View style={styles.cardContent}>
        <Text style={styles.bookTitle}>{item.title}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Kütüphanem</Text>
        <Text style={styles.headerSubtitle}>Okuduğun ve okuyacağın her şey.</Text>
      </View>

      <FlatList
        data={books}
        keyExtractor={(item: any) => (item.serialNo).toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.floatingButtonContainer}>
        <ButtonComponent
          text='Yeni Kitap Ekle'
          onPress={() => navigation.navigate("AddBook")}
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: "#1a1a1a",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#888",
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    // Modern gölge (Shadow) ayarları
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3, // Android için
  },
  imagePlaceholder: {
    width: 60,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  imagePlaceholderText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },
  bookTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
    marginBottom: 4,
  },
  authorText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  badgesContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#555',
    textTransform: 'uppercase',
  },
  arrowContainer: {
    paddingLeft: 10,
  },
  arrowText: {
    fontSize: 24,
    color: '#ccc',
    fontWeight: '300',
  },
  floatingButtonContainer: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
  },
});

export default ListBook



