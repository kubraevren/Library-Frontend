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
        width: 170,
        height: 45,
        backgroundColor: '#edefefff',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#63d2e3ff',
    },
    text: {
        fontSize: 17,
        fontWeight: 500,
    }
})