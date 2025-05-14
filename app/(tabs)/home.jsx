import { View, Text, FlatList } from 'react-native'
import React from 'react'
import Header from '../../components/Home/Header'
import Banner from '../../components/Home/Banner'
import AiFeaturedModel from '../../components/Home/AiFeaturedModel'
import AllUsersCreation from '../../components/Home/AllUsersCreation'

export default function Home() {
  return (
    <FlatList 
    data={[1]}
    // style={{
    //   padding:20,
    //   marginTop:20
    // }}
    nestedScrollEnabled={true}
    renderItem={({ item })=> (
    <View style={{
      padding:20,
      marginTop:10
    }}>
      {/* header */}
      <Header/>
      {/* Banner */}
      <Banner/>
      {/* Featured List*/}
      <AiFeaturedModel/>

      {/* users creation */}
      <AllUsersCreation/>
    </View>
    )}
    >
    </FlatList>
  )
}