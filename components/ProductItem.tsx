import { MaterialIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

const ProductItem = (props: any) => {

    const router = useRouter()
    const [isFavorate, setIsFavorate] = useState(false);

    const onItemPress = () => {
        const str = JSON.stringify(props);
        router.push({
            pathname: '/ProductScreen',
            params: { data: str }
        });
    };

    return (

        <TouchableOpacity onPress={() => onItemPress()}>

            <View style={styles.container}>

                <View style={styles.nayosha}>
                    <Text style={styles.name}>{props.name}</Text>
                    <Text style={styles.description} numberOfLines={2}>{props.description}</Text>
                    <Text style={styles.price}>{props.price}₪</Text>
                </View>
                {isFavorate ? (
                    <MaterialIcons
                        name="favorite"
                        size={24}
                        color="blue"
                        onPress={() => setIsFavorate(!isFavorate)}
                        style={styles.icon}
                    />
                ) : (
                    <MaterialIcons
                        name="favorite-border"
                        size={24}
                        color="black"
                        onPress={() => setIsFavorate(!isFavorate)}
                        style={styles.icon}
                    />
                )}

                <Image source={props.img} style={styles.sedra} />
            </View>

        </TouchableOpacity>




    )
}

export default ProductItem

const styles = StyleSheet.create({
    hosen: {
        borderWidth: 1,
        width: 150,
        marginTop: 50,
        backgroundColor: "red",
        height: 150

    },
    nayosha: {
        marginTop: 10,

    },

    description: {
        textAlign: "right",
        width: '45%',
        alignSelf: 'flex-end'
    },

    price: {
        textAlign: "right"
    },

    sedra: {
        height: 100,
        width: 90,
        borderRadius: 15,
        marginLeft: 10
    },
    container: {
        flexDirection: "row",
        borderWidth: 1,
        marginTop: 10,
        // height: 150
        width: '90%',
        alignSelf: 'center',
        justifyContent: 'flex-end',
        borderRadius: 15
    },

    mama: {
        flex: 1,
        backgroundColor: "white"

    },
    icon: {
        position: 'absolute',
        left: 10,
        top: 10,
        zIndex: 10
    },
    name: {
        fontSize: 17,
        fontWeight: 'bold'
    }





})