import { Alert, FlatList, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useEffect, useCallback } from 'react';
import ButtonComponent from '../Components/ButtonComponent';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PagesStackParamList } from '../Navigator/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from 'react-redux';
import { setBooks } from '../Slices/BookSlice';
import { RootState } from '../Redux/store';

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
    if (status === 'READ') return '#4CAF50';
    if (status === 'READING') return '#2196F3';
    return '#FF9800';
  };

  const  getStatusLabel=(status:string)=>{
    if(status==='READ')
      return 'OKUNDU'
    else if(status==='READING')
      return 'OKUNUYOR'
    else
      return 'OKUNACAK'
  }
  const renderItem = ({ item }: { item: any }) => (

    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => handlePressBook(item)}
    >
      <View style={styles.cardContent}>
        <View style={[styles.anchor, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.anchorText}>{item.title.charAt(0)}</Text>
        </View>
        <View style={styles.bu}>
          <Text style={styles.bookTitle}>{item.title}</Text>
          <Text style={styles.authorText}>{item.author}</Text>
          <View style={[styles.statusBadge, { borderColor: getStatusColor(item.status) }]}>
            <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
              {getStatusLabel(item.status)} {/* Örn: OKUNDU */}
            </Text>
          </View>
        </View>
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
        <TouchableOpacity
          onPress={() => navigation.navigate("AddBook")}
          style={styles.buton}
        >
          <Text style={styles.butonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  headerContainer: {
    backgroundColor: 'rgba(126, 188, 212, 0.71)',
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '500',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.53)',
    fontWeight: '400',
  },
  listContent: {
    width: '100%',
    paddingBottom: 20,
    gap: 15,
    paddingHorizontal: 15,
    paddingTop: 20,
    backgroundColor: 'white',
  },
  // --- KARTIN ANA GÖVDESİ ---
  card: {
    padding: 15,
    borderRadius: 20,
    backgroundColor: 'white',
    elevation: 5,
    marginBottom: 5,
  },
  cardContent: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  anchor: {
    width: 50,
    height: 50,
    backgroundColor: 'rgba(126, 188, 212, 0.71)',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',

  },
  anchorText: {
    fontWeight: 'bold',
    fontSize: 28,
    color: 'white'
  },
  bookTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'left',
    marginBottom: 4,
  },
  authorText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'left',
  },
  bu: {
    justifyContent: 'space-between',
    paddingLeft: 15,
    flex: 1,
    alignItems: 'flex-start'
  },
  statusBadge: {

    marginTop: 10,
    borderWidth: 1,
    borderRadius: 12,
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 10,
    alignSelf: 'flex-start'


  },
  statusText: {
    fontSize: 10,
    alignSelf: 'center',
    fontWeight: 'bold',
  },
  floatingButtonContainer: {
    padding: 40,
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    bottom: 60,

  },
  buton: {
    backgroundColor: 'rgba(176, 99, 175, 0.95)',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  butonText: {
    fontSize: 32
  }
});

export default ListBook



