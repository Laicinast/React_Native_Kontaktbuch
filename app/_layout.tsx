import { Stack } from 'expo-router'
import React from 'react'

//Layout von allen Seiten

const RootLayout = () => {
  return (
    <Stack> 
        <Stack.Screen name="index" options={{headerShown:false}}></Stack.Screen>
        <Stack.Screen name="(tabs)" options={{headerShown:false}}></Stack.Screen>
    </Stack>
  )
}

export default RootLayout
