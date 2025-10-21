import { Tabs } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import { useTheme } from '@/Hooks/UseTheme'

const TabsLayout = () => {

  const {colors} = useTheme()
  return (
    <Tabs
    screenOptions={{
    tabBarActiveTintColor:colors.primary,
    tabBarInactiveTintColor:colors.textMuted,
    tabBarStyle:{
      backgroundColor:colors.surface,
      borderTopWidth:1,
      borderTopColor:colors.border,
      height:60,
      paddingBottom:5,
      paddingTop:5,
    },
    tabBarLabelStyle:{
      fontSize:14,
      fontWeight:"bold",
      // color:"white"
    },
    headerShown:false
    }}>
      <Tabs.Screen
      name='index' 
      options={{
        title:"todos",
        tabBarIcon:({color,size})=> <Ionicons name='flash-outline' color={color} size={size} />
      }}></Tabs.Screen>
 

   <Tabs.Screen
      name='settings' 
      options={{
        title:"settings",
        tabBarIcon:({color,size})=> <Ionicons name='settings' color={color} size={size} />
      }}></Tabs.Screen>

      
    </Tabs>
  )
}

export default TabsLayout