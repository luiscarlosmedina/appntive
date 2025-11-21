import { Stack } from 'expo-router'
import React from 'react'
import { View } from 'react-native'
import Sensors from '../components/Sensors'

export default function SensorsScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Sensores' }} />
      <View style={{ flex: 1 }}>
        <Sensors />
      </View>
    </>
  )
}
