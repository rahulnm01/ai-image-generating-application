import { View, Text, FlatList, Dimensions, Image, ActivityIndicator, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import GlobalApi from '../../services/GlobalApi'
import Colors from '../../constants/Colors';
import { useRouter } from 'expo-router';

export default function AllUsersCreation() {
    const [pageSize,setPageSize]=useState(5);
    const [loading,setLoading]=useState(false);
    const [aiImageList,setAiImageList]=useState([]);
    const router=useRouter();

    const ColoumnWidth=Dimensions.get('screen').width*0.9/2

    useEffect(()=>{
        setAiImageList([])
        GetAllAiImages(pageSize);
    },[])

    // used to fetch all user images
    const GetAllAiImages=async(size)=>{
        // setLoading(true);
        // setAiImageList([])
        const result=await GlobalApi.GetAllAiImages(size);
        console.log("ALL IMAGES",result.data.data);
        const resultdata=result.data.data;

        resultdata?.forEach(element=>{
            setAiImageList(prev=>[...prev,element]);
        })
        // setLoading(false);
    }

    const RenderFooter=()=>{
        if(!loading){
            return <ActivityIndicator size={'large'} color={Colors.PRIMARY} />
        }
        return null;
    }

    const OnImageClickHandle=(item)=>{
        router.push({
            pathname:'viewAiImage',
            params:{
                imageUrl:item.imageUrl,
                prompt:'Hidden'
            }
        })
    }

  return (
    <View style={{
        marginTop:20
    }}>
      <Text style={{
        fontSize:20,
        fontWeight:'bold',
        padding:20
      }}>COLLECTION</Text>

    <FlatList
    data={aiImageList}
    nestedScrollEnabled={true}
    numColumns={2}
    onEndReached={()=>GetAllAiImages(pageSize+5)}
    onEndReachedThreshold={0.7}
    ListFooterComponent={RenderFooter}
    renderItem={({item,index})=>(
        <TouchableOpacity 
        onPress={()=>OnImageClickHandle(item)}
        style={{
            margin:9
        }}>
            <Image source={{uri:item?.imageUrl}}
            style={{
                width:ColoumnWidth,
                height:250,
                borderRadius:15,
            }}
            />
        </TouchableOpacity>

    )}
    />
    </View>
  )
}