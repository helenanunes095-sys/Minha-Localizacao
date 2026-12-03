import { View, Text, Button } from 'react-native';

export default function Local({ coords, voltar }) {
  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      <Text>Minha localização atual</Text>

      <Text>Latitude: {coords.latitude}</Text>
      <Text>Longitude: {coords.longitude}</Text>

      <Button title="Voltar" onPress={voltar} />
    </View>
  );
}
