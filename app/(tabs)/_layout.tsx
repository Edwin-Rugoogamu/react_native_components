import { StyleSheet, Text, View } from 'react-native'
import { Tabs } from 'expo-router'
import React from 'react'
import { Ionicons, FontAwesome5, MaterialIcons } from "@expo/vector-icons";

const _layout = () => {
  return (
    <Tabs>
        <Tabs.Screen name="index" options={{ title: "Home",  tabBarIcon: ({ color, size }) => (
           <Ionicons name="home" color={color} size={size} />),headerShown: false }} />
        <Tabs.Screen name="profile" options={{ title: "Profile", tabBarIcon: ({ color, size }) => (
           <FontAwesome5 name="user" color={color} size={size} />),headerShown: false }} />
        <Tabs.Screen name="items" options={{ title: "Items", tabBarIcon: ({ color, size }) => (
           <MaterialIcons name="list" color={color} size={size} />),headerShown: false }} />
    </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})