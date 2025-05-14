import { View, Text } from 'react-native'
import React, { useContext, useEffect } from 'react'
import { Tabs } from 'expo-router'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Entypo from '@expo/vector-icons/Entypo';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';
import GlobalApi from '../../services/GlobalApi';
import {useUser} from '@clerk/clerk-expo'
import {UserDetailContext} from './../../context/UserDetailContext'

export default function TabLayout() {

    const {user}=useUser()
    const {userDetail,setUserDetail}=useContext(UserDetailContext)

    useEffect(()=>{
        user&&VerifyUser();
    },[user])

    const VerifyUser=async()=>{
        const result=await GlobalApi.GetUserInfo(user?.primaryEmailAddress?.emailAddress)
        console.log(result.data.data);

        if(result.data.data.length!=0)
        {
            setUserDetail(result.data.data[0]);
            return ;
        }

        try{
            const data={
                UserEmail:user?.primaryEmailAddress?.emailAddress,
                UserName:user?.fullName
            }
            const result=await GlobalApi.CreateNewUser(data)
            console.log(result?.data.data);
            setUserDetail(result.data.data[0])
        }catch(e){

        }
    }



  return (
    <Tabs screenOptions={{
        headerShown:false,
        tabBarActiveTintColor:Colors.PRIMARY
    }}>
        <Tabs.Screen name='home'
        options={{
            title:'Home',
            tabBarIcon:({color})=><FontAwesome5 name="home" size={24} color="color" />
        }}
        
        />
        <Tabs.Screen name='collection' 
        options={{
            title:'Collection',
            tabBarIcon:({color})=><Entypo name="folder" size={24} color="black" />
        }} />
        <Tabs.Screen name='profile' 
        options={{
            title:'Profile',
            tabBarIcon:({color})=><FontAwesome name="user" size={24} color="black" />
        }} />
    </Tabs>
  )
}