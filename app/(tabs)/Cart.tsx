import CartItem from '@/components/CartItem';
import YnalAppContext from '@/store/context';
import React, { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

const Cart = () => {
    const context = useContext(YnalAppContext);
    const Cart = context.cart;

    console.log("cart:", Cart);


    const calculate = () => {
        var sum = 0;
        Cart.forEach((item) => {
            const price = item.data.price * item.count;
            sum = sum + price;
        });
        return sum;
    };

    const renderItem = () => {

        return Cart.map((item1) => {

            const item = item1.data;
            return (
                <CartItem {...item1.data} count={item1.count} />
            )
        })
    }



    return (
        <View style={styles.contenr}>
            <Text style={styles.cartshop}>سلة المشتريات</Text>

            <ScrollView>
                {renderItem()}
            </ScrollView>


            <View style={styles.bottom}>
                <View style={styles.textbottom}>
                    <Text style={styles.byu}>المجموع الكلي:  {calculate()}</Text>
                </View>
                <View style={styles.textbottom}>
                    <Text style={styles.byu}>☽اتمام عملية الشراء</Text>
                </View>
            </View>


            {/* <CartItem /> */}
        </View >
    );
};

export default Cart

const styles = StyleSheet.create({
    contenr: {
        flex: 1,

    },
    cartshop: {
        fontSize: 50,
        textAlign: "center",

    },

    byu: {
        // height: 50,
        textAlign: "center",
        fontSize: 20,

    },
    bottom: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginBottom: 20
    },
    textbottom: {
        borderWidth: 1,
        width: "35%",
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50,

    }

})