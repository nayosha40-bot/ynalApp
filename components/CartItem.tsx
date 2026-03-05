import YnalAppContext from '@/store/context';
import { AntDesign, Entypo } from '@expo/vector-icons';
import React, { useContext } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CartItem = (props) => {
  const data = props.data
  const context = useContext(YnalAppContext)
  console.log('props:', props);

  const onPlusPress = () => {
    const order_cart = context.cart
      .find((item) =>
        item.data?.name == props.name)

    if (!order_cart) {
      alert("no item")
    }
    order_cart.count++;
    context.setCart([...context.cart]);
  }
  const onMinusPress = () => {
    const order_cart = context.cart
      .find((item) =>
        item.data?.name == props.name)

    if (!order_cart) {
      alert("no item")
    }

    if (order_cart.count == 1) {
      const resulet = confirm('هل تريد حذف المنتج؟')
      if (resulet) {
        deleteitem()
        return
      }
    }
    if (order_cart.count > 1) {
      order_cart.count--;
      context.setCart([...context.cart]);
    }
  }

  const deleteitem = () => {
    const cart = context.cart.filter((item) =>
      item.data.name !== props.name
    )
    console.log(cart);

    context.setCart([...cart]);
  }

  return (
    <View style={styles.cart}>
      <TouchableOpacity onPress={deleteitem} style={styles.trash}>
        <AntDesign name="close" size={19} color="black" />
      </TouchableOpacity>
      <View style={styles.mias}>
        <Entypo onPress={onPlusPress} style={styles.saim} name="circle-with-plus" size={24} color="black" />
        <Entypo onPress={onMinusPress} name="circle-with-minus" size={24} color="black" />
      </View>
      <View style={styles.insqwer}>
        <Text style={styles.name}>{props.name}</Text>
        <Text style={styles.pricetxt}>{props.count} x {props.price}₪ = {props.count * props.price}₪</Text>
        {/* <Text style={styles.description}>{props.description}</Text> */}
      </View>
      <Image source={props.img} style={styles.mig} />
    </View>
  )
}

export default CartItem

const styles = StyleSheet.create({
  cart: {
    borderWidth: 1,
    width: "80%",
    borderRadius: 10,
    alignSelf: 'center',
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  insqwer: {
    width: "60%",
    justifyContent: 'center'
  },
  img: {

  },
  mig: {
    height: 70,
    width: 70,
    marginLeft: 10,
    borderRadius: 10
  },
  description: {
    width: '100%',
    textAlign: 'right'
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  pricetxt: {
    textAlign: 'right',
  },
  mias: {
    flexDirection: "row",
    alignItems: 'center'
  },
  saim: {
    margin: 10
  },
  trash: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 10
  }
})
