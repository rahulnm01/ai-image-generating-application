import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import GlobalApi from '../../services/GlobalApi'
import Colors from '../../constants/Colors';
import { useRouter } from 'expo-router';

export default function AiFeaturedModel() {

    const [aiModelList,setAiModelList]=useState([]);
    const router=useRouter();

    useEffect(()=>{
        GetAiModelFeaturedList();
    },[])

    const GetAiModelFeaturedList=async()=>{
        const result=await GlobalApi.GetFeaturedCategoryList();
        console.log(result.data.data)
        setAiModelList(result.data.data);
    }

    const OnClickAiModel=(item)=>{
        router?.push({
          pathname:'FormInput',
          params:item
        })
    }

  return (
    <View style={{
        marginTop:20
    }}>
      <Text style={{
        fontSize:22,
        fontWeight:'bold'
      }}>FEATURED</Text>

      <FlatList 
      data={aiModelList}
      numColumns={3}
      renderItem={({item,index})=>(

        <TouchableOpacity onPress={()=>OnClickAiModel(item)}  style={{
            flex:1,
            marginRight:33,
            marginTop:10,
            marginLeft:8
        }}>
            <View style={{
                padding:10,
                borderRadius:8,
                justifyContent:'space-between',
                backgroundColor:Colors.LIGHT_GRAY,
                borderRadius:7
            }}>
                <Image source={{uri:item?.icon?.url}}
                style={{
                    width:60,
                    height:60,
                    alignItems:'center'
                }}
                />
            </View>
            <Text style={{
                fontSize:20,
                textAlign:'center',
                color:Colors.PRIMARY
            }}>{item?.name}</Text>
        </TouchableOpacity>
      )}
      />
    </View>
  )
}