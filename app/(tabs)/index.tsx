import ProductItem from '@/components/ProductItem'
import Search from '@/components/search'
import { getAllProducts } from '@/constants/api'
import React, { useEffect, useState } from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'

const index = () => {
  const [data, setData]=useState([])

  const [filterData, setFilterData] = useState(data);

  const onChangeText = (text: string) => {
    const filter = data.filter((item) =>
      item.name.toLocaleLowerCase()
        .includes(text.toLocaleLowerCase())
    );
    setFilterData(filter);
  };

  const getAllProdeuctsFromDB=async()=>{
    await  getAllProducts().then((res) =>{
      console.log(res);
      
      setData(res);
      setFilterData(res)
    });
  };

  const renderItems = () => {
    return filterData.map((item) => {
      return <ProductItem
        name={item.name}
        price={item.price}
        img={{uri:item.images[0]}}
        description={item.description} />
    })
  }

  useEffect(()=>{
    getAllProdeuctsFromDB()
  },[])



  return (

    <View style={{ flex: 1 }}>
      <Search onChangeText={(text)=>onChangeText(text)}/>

      <ScrollView>
        {renderItems()}
      </ScrollView>

    </View>

  )
}

export default index

const styles = StyleSheet.create({
  rose: {
    backgroundColor: "white",
    flex: 1
  },


})