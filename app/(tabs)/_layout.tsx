import { StyleSheet, Text, View } from 'react-native'
import { Tabs } from 'expo-router'
import React from 'react'

const _layout = () => {
  return (
    <Tabs>
        <Tabs.Screen name="index" options={{ title: "Home", headerShown: false }} />
        <Tabs.Screen name="profile" options={{ title: "Profile", headerShown: false }} />
        <Tabs.Screen name="items" options={{ title: "Items", headerShown: false }} />
    </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})