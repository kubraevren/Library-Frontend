import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

interface PagesHeaderProp {
    text : string
}

const PagesHeader = ( { text } : PagesHeaderProp ) => {

    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <MaterialIcons name="arrow-back-ios" size={24} color="black" onPress={navigation.goBack}/>
            <Text style = {styles.text}>{text}</Text>
            <Text>    </Text>
        </View>
    )
}

export default PagesHeader

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: 50,
        marginTop: 30,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
    },
    text : {
        fontSize : 20,
        fontWeight : 500,
    }

})