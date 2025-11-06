import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Home = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}></View>
      <View style={styles.body}>
        <View style={styles.section1}></View>
        <View style={styles.section2}></View>
        <View style={styles.section3}></View>
      </View>
      <View style={styles.footer}></View>
    </View>
    
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
     flex: 1,
     backgroundColor: '#fff',
  },
  header: {
    backgroundColor:"blue",
    flex: 1,
  },
  body: {
    flex: 4,
    display: 'flex',
    flexDirection: 'row',
  },
  section1: {
    flex: 1,
    backgroundColor: '#e0e0e0',
  },
  section2: {
    flex: 1,
    backgroundColor: '#d0d0d0',
  },
  section3: {
    flex: 1,
    backgroundColor: '#c0c0c0',
  },
  footer: {
    backgroundColor: "green",
    flex: 1,
  },
})
