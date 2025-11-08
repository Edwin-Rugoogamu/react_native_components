import React from 'react'
import { StyleSheet, View } from 'react-native'

const Home = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}></View>
      {/* Body */}
      <View style={styles.body}>
        <View style={styles.section1}></View>
        <View style={styles.section2}></View>
      </View>
      {/* Footer */}
      <View style={styles.footer}></View>
    </View>
    
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
  backgroundColor: '#f0f0f0',
    flex: 1,
    gap:3,
    
  },
  header: {
  backgroundColor: 'blue',
  flex: 1,

  
  },
  body: {
  flex: 3,
  flexDirection: 'row',
  gap : 4,
  display : 'flex',
  },
  section1: {
    flex: 1,
    backgroundColor: 'lightpink',
    
  },
  section2: {
    flex: 1,
    backgroundColor:"purple",
    
    
  },
  footer: {
    backgroundColor: "green",
  
     flex: 1,
     
  },
})
