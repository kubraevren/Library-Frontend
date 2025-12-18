import { Image, StyleSheet, Text, View, Alert, TouchableOpacity } from 'react-native'
import React from 'react'
import PagesHeader from '../Components/PagesHeader';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../Redux/store';
import { deleteBook } from '../Slices/BookSlice';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BookDetail = ({ route }: any) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();

    const { bookId } = route.params;

    const bookDetail = useSelector((state: RootState) =>
        state.Book.books.find(book => book.serialNo === bookId)
    );

    if (!bookDetail) {
        return (
            <View style={styles.center}>
                <Text>Kitap bulunamadı.</Text>
            </View>
        )
    }

    const handleDelete = async () => {
        Alert.alert(
            "Kitabı Sil",
            "Bu kitabı kütüphaneden silmek istediğine emin misin?",
            [
                { text: "Vazgeç", style: "cancel" },
                {
                    text: "Sil",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            const token = await AsyncStorage.getItem('token');
                            const response = await fetch(`http://192.168.120.55:8080/books/${bookId}`, {
                                method: 'DELETE',
                                headers: { 'Authorization': `Bearer ${token}` }
                            });

                            if (response.ok) {
                                dispatch(deleteBook(bookId));
                                Alert.alert("Başarılı", "Kitap silindi.");
                                navigation.goBack();
                            } else {
                                Alert.alert("Hata", "Silinemedi.");
                            }
                        } catch (e) {
                            console.log(e);
                            Alert.alert("Hata", "Bağlantı hatası.");
                        }
                    }
                }
            ]
        );
    };

    return (
        <View style={styles.container}>
            <PagesHeader text='Kitap Detay' />

            <Image
                style={styles.image}
                source={bookDetail.imageUrl ? { uri: bookDetail.imageUrl } : require('../assets/daglar.webp')}
            />

            <View style={styles.infoWrapper}>
                <Text style={styles.bookTitle} numberOfLines={3}>{bookDetail.title}</Text>

                <Text style={styles.authorText}>Yazar: {bookDetail.author}</Text>
                <Text style={styles.detailText}>Sayfa: {bookDetail.pageCount}</Text>
                <Text style={styles.detailText}>Kategori: {bookDetail.category}</Text>

                <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>{bookDetail.status}</Text>
                </View>
            </View>

            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                    <Text style={styles.deleteButtonText}>Kitabı Sil</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}

export default BookDetail

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: 200,
        height: 300,
        alignSelf: "center",
        marginTop: 30,
        resizeMode: "cover",
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    infoWrapper: {
        alignItems: "center",
        marginTop: 30,
        paddingHorizontal: 20,
        gap: 8,
    },
    bookTitle: {
        fontSize: 26,
        fontWeight: "bold",
        textAlign: 'center',
        color: '#222',
        marginBottom: 5,
    },
    authorText: {
        fontSize: 18,
        color: '#555',
        fontWeight: '500',
    },
    detailText: {
        fontSize: 16,
        color: '#777',
    },
    statusBadge: {
        marginTop: 10,
        backgroundColor: '#e0f7fa',
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 20,
    },
    statusText: {
        color: '#006064',
        fontWeight: 'bold',
    },
    buttonContainer: {
        marginTop: 40,
        alignItems: 'center',
    },
    deleteButton: {
        backgroundColor: '#FFEBEE',
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#FFCDD2'
    },
    deleteButtonText: {
        color: '#D32F2F',
        fontWeight: 'bold',
        fontSize: 16
    }
});