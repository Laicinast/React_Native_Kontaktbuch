import { Link } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const Index = () => {
  return (
    <View style={styles.container}>
        <Text style={styles.headline}>Mein Kontaktbuch</Text>
        <Link href="/(tabs)/home" style={styles.link}>Öffnen</Link>
    </View>
  )
}

export default Index

const styles = StyleSheet.create({
      container: {
        flex: 1, //ganzen Bildschirm ausfüllend
        backgroundColor: '#d65157ff',
        alignItems: 'center', //X-Achse
        justifyContent: 'center', //Y-Achse
    },

    headline: {
        fontSize: 35, 
        fontWeight: 'bold',
        color: 'white',
    },

    link: {
        fontSize: 20,
        textDecorationLine: 'underline',
        color: 'white',
        marginTop: 20,
        backgroundColor: 'black',
        borderRadius: 15,
        padding: 30,
    }
})