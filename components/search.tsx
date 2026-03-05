import React from 'react'
import { StyleSheet, TextInput } from 'react-native'

const Search = (props: any) => {

    return (
        // <View style={styles.container}>

        <TextInput
            placeholder='Search'
            style={styles.container}
            onChangeText={(text) => props.onChangeText(text)} />

        // </View>



    )
}

export default Search

const styles = StyleSheet.create({
    input: {
    },
    container: {
        borderWidth: 1,
        width: '90%',
        // height: 40,
        borderRadius: 50,
        alignSelf: 'center',
        marginTop: 45,
        backgroundColor: "pink",
        padding:10
    },
    hosen: {
        borderWidth: 1,
        width: 150,
        height: 150,
        marginTop: 50,
        backgroundColor: "red",

    },
    nayosha: {

    }



})