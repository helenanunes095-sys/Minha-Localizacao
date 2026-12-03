import { useState } from 'react';
import Inicio from './Inicio';
import Local from './Local';

export default function App() {
  const [coords, setCoords] = useState(null);

  if (coords) {
    return (
      <Local
        coords={coords}
        voltar={() => setCoords(null)}
      />
    );
  }

  return <Inicio onLocalizar={setCoords} />;
}
