import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import YnalAppContext from './context';

const Provider = (props) => {
  const [cart, setCart] = useState([]);
   const [favorat, setfavorat] = useState([]);
  const value = {
    cart,
    setCart,
    favorat, setfavorat
  };
  return (
    <YnalAppContext.Provider value={value}>
      {props.children}
    </YnalAppContext.Provider>
  );
};

export default Provider

const styles = StyleSheet.create({})