import React, { useState } from 'react';
import { View, Button, Text } from 'react-native';
import * as Location from 'expo-location';

export default function Inicio({ onLocalizar }) {
  const [msg, setMsg] = useState('');

  async function buscar() {
    try {
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setMsg('Permissão negada.');
        return;
      }

      const pos = await Location.getCurrentPositionAsync({});
      onLocalizar(pos.coords);
    } catch (error) {
      setMsg('Erro ao buscar localização.');
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Button title="Onde estou?" onPress={buscar} />
      <Text>{msg}</Text>
    </View>
  );
}
