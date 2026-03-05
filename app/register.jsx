import { router } from 'expo-router'
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

const Register = () => {

    const goToRegister = () => {
        router.replace("/login")
    }

    return (
        <View style={styles.logIn}>
            <View style={styles.profile}></View>
            <TextInput placeholder='Username/Email' style={styles.user} />
            <TextInput placeholder='Password' style={styles.password} />
            <View style={styles.log}>
                <TouchableOpacity>
                    <Text style={styles.hehe}>LogIn</Text>
                </TouchableOpacity>
                <Text style={styles.dont}>Dont have an account?
                    <TouchableOpacity onPress={goToRegister}>
                        <span style={styles.register}>login here</span>
                    </TouchableOpacity>
                </Text>
            </View>


        </View>
    )
}

export default Register



const styles = StyleSheet.create({
    logIn: {
        flex: 1,
        backgroundColor: '#ffbdea'
    },

    profile: {
        height: 200,
        width: 200,
        borderWidth: 1,
        borderRadius: 100,
        alignSelf: 'center',
        margin: "10%",
        backgroundColor: "#ba52ff"
    },

    user: {
        borderWidth: 1,
        height: "6%",
        width: "70%",
        borderRadius: 50,
        alignSelf: "center",
        backgroundColor: "#e6c1ff"
    },

    password: {
        borderWidth: 1,
        height: "6%",
        width: "70%",
        borderRadius: 50,
        alignSelf: "center",
        margin: "10%",
        backgroundColor: "#e6c1ff"
    },

    log: {
        borderWidth: 1,
        height: "10%",
        width: "20%",
        borderRadius: 30,
        alignSelf: "center",
        backgroundColor: "#c797e8"
    },

    hehe: {
        textAlign: "center",
        margin: 17,
        fontSize: 10,
    },

    dont: {
        textAlign: "center",
        margin: 25,
        fontSize: 16
    },

    register: {
        color: "red",
    }

})