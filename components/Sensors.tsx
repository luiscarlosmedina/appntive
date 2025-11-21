import React, { useEffect, useState } from 'react'
import { View, Text, Button, StyleSheet } from 'react-native'
import { Accelerometer, Gyroscope } from 'expo-sensors'

export default function Sensors() {
  type SensorTriple = { x: number; y: number; z: number }
  const [accData, setAccData] = useState<SensorTriple>({ x: 0, y: 0, z: 0 })
  const [gyroData, setGyroData] = useState<SensorTriple>({ x: 0, y: 0, z: 0 })
  const [isAccOn, setIsAccOn] = useState(false)
  const [isGyroOn, setIsGyroOn] = useState(false)
  const [intervalMs, setIntervalMs] = useState<number>(100)

  useEffect(() => {
    Accelerometer.setUpdateInterval(intervalMs)
    Gyroscope.setUpdateInterval(intervalMs)
  }, [intervalMs])

  useEffect(() => {
    let accSub: { remove: () => void } | null = null
    if (isAccOn) {
      accSub = Accelerometer.addListener((data: SensorTriple) => {
        setAccData(data)
      })
    } else {
      setAccData({ x: 0, y: 0, z: 0 })
    }
    return () => {
      if (accSub) accSub.remove()
    }
  }, [isAccOn])

  useEffect(() => {
    let gyroSub: { remove: () => void } | null = null
    if (isGyroOn) {
      gyroSub = Gyroscope.addListener((data: SensorTriple) => {
        setGyroData(data)
      })
    } else {
      setGyroData({ x: 0, y: 0, z: 0 })
    }
    return () => {
      if (gyroSub) gyroSub.remove()
    }
  }, [isGyroOn])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sensores del dispositivo</Text>

      <View style={styles.sensorBox}>
        <Text style={styles.sensorTitle}>Acelerómetro</Text>
        <Text style={styles.sensorText}>x: {accData.x.toFixed(3)}</Text>
        <Text style={styles.sensorText}>y: {accData.y.toFixed(3)}</Text>
        <Text style={styles.sensorText}>z: {accData.z.toFixed(3)}</Text>
        <View style={styles.buttonRow}>
          <Button title={isAccOn ? 'Detener' : 'Iniciar'} onPress={() => setIsAccOn(s => !s)} />
        </View>
      </View>

      <View style={styles.sensorBox}>
        <Text style={styles.sensorTitle}>Giroscopio</Text>
        <Text style={styles.sensorText}>x: {gyroData.x.toFixed(3)}</Text>
        <Text style={styles.sensorText}>y: {gyroData.y.toFixed(3)}</Text>
        <Text style={styles.sensorText}>z: {gyroData.z.toFixed(3)}</Text>
        <View style={styles.buttonRow}>
          <Button title={isGyroOn ? 'Detener' : 'Iniciar'} onPress={() => setIsGyroOn(s => !s)} />
        </View>
      </View>

      <View style={styles.info}>
        <Text>Intervalo (ms): {intervalMs}</Text>
        <View style={styles.buttonRow}>
          <Button title="100 ms" onPress={() => setIntervalMs(100)} />
          <Button title="200 ms" onPress={() => setIntervalMs(200)} />
          <Button title="500 ms" onPress={() => setIntervalMs(500)} />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  sensorBox: { marginBottom: 16, padding: 12, borderRadius: 8, backgroundColor: '#f2f2f2' },
  sensorTitle: { fontSize: 16, fontWeight: '600' },
  sensorText: { fontSize: 14, marginTop: 4 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 8 },
  info: { marginTop: 8 },
})
