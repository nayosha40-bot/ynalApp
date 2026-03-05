import YnalAppContext from '@/store/context'
import { useLocalSearchParams } from 'expo-router'
import React, { useContext, useState } from 'react'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'


const ProductScreen = () => {
  const params = useLocalSearchParams()
  const data = JSON.parse(params.data)
  const context = useContext(YnalAppContext);
  const [count, setCount] = useState(1);
  const onPlusPress = () => {
    setCount(count + 1);
    console.log("count:", count);
  };

  const onBuyPress = () => {
    const order_cart = context.cart
      .find((item) =>
        item.data.name == data.name)

    if (order_cart) {
      order_cart.count += count;
      context.setCart([...context.cart]);
      return
    };

    const order={
      data,
      count,
    }
    const cartCopy = context.cart;

    console.log("copy : ", context);


    cartCopy?.push(order);
    context?.setCart(cartCopy);
  }

  const onMinusPress = () => {
    if (count > 1) {
      setCount(count - 1)
    }

  }

  return (
    <View>
      <Image source={data.img} style={styles.img} />

      <View style={styles.mig}>
        <Text style={styles.name}>{data.name}</Text>
        <Text style={styles.description}>{data.description}</Text>
        <Text style={styles.price}>{data.price}₪</Text>
      </View>



      <View style={styles.plas}>
        <TouchableOpacity onPress={onPlusPress}>
          <Text style={styles.minos}>+</Text>
        </TouchableOpacity>

        <Text style={styles.minos}>{count}</Text>
        <TouchableOpacity onPress={onMinusPress}>
          <Text style={styles.minos}>-</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.total}>{count * data.price}₪</Text>

      <TouchableOpacity onPress={onBuyPress}>
        <View style={styles.buy}>
          <Text style={styles.byu}>🛒اضف الى عربة التسوق</Text>
        </View>
      </TouchableOpacity>
    </View>


  )

}

export default ProductScreen

const styles = StyleSheet.create({
  img: {
    height: "60%",
    alignSelf: "center"
  },
  mig: {
    alignSelf: "center",
    fontSize: 80,
    textAlign: "right",
    width: '100%',
    padding: 8,
  },
  name: {
    textAlign: "right",
  },

  description: {
    textAlign: "right",
  },
  price: {
    textAlign: "right",
  },


  plas: {
    flexDirection: "row",
    alignSelf: 'flex-end',
  },
  minos: {
    fontSize: 40,
    margin: 10
  },
  buy: {
    borderWidth: 1,
    height: 40,
    width: "80%",
    alignSelf: "center",
    borderRadius: 50,
    marginTop: 80,
    alignItems: "center",
    justifyContent: 'center',
  },

  byu: {
    fontSize:25
  }

})
