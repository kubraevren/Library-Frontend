import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'

interface InputComponentProps {
    value : any,
    onChangeText:any,
    placeholder : string,
    secureTextEntry? : boolean,
    keyboardType: 'default' | 'email-address' | 'numeric',
    autoCapitalize ?: 'none' | 'sentences' | 'characters' ,
    editable?:boolean
}

const InputComponent = ( {value, placeholder,onChangeText,secureTextEntry,keyboardType, autoCapitalize,editable} : InputComponentProps ) => {
  return (
    <View>

      <TextInput
                value={value}  
                placeholder={placeholder}
                onChangeText={onChangeText}
                secureTextEntry={secureTextEntry}
                keyboardType= {keyboardType}
                style = {styles.input}
                autoCapitalize= {autoCapitalize}
                editable={editable}
                />
    </View>
  )
}

export default InputComponent

const styles = StyleSheet.create({
    input : {
        borderWidth : 1,
        borderColor : '#61b2beff',
        width : 340,
        height : 50,
        borderRadius:20,
        padding : 15,
    }
})