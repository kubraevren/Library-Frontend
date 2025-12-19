import { StyleSheet, TouchableOpacity, Text } from 'react-native'
import React from 'react'

interface ButonProps {
    text: string,
    onPress: () => void,
    width?: number,
    height?: number,
}

const ButtonComponent = ({ text, onPress, width = 170, height = 45 }: ButonProps) => {
    return (
        <TouchableOpacity onPress={onPress} style={[styles.buton, { width, height }]}>
            <Text style={styles.text}>{text}</Text>
        </TouchableOpacity>
    )
}

export default ButtonComponent

const styles = StyleSheet.create({
    buton: {
        width: 220,
        height: 45,
        backgroundColor: '#rgba(126, 188, 212, 0.71)',
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 0,
        borderColor: '#2b3738ff',
    },
    text: {
        fontSize: 17,
        fontWeight: 500,
        color: 'white'

    }
})