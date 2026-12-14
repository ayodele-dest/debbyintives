import { useState } from 'react';
import { CodeGate } from './components/CodeGate';
import { Invitation } from './components/Invitation';
import { guests, type Guest } from './data/mockData';

export default function App() {
  const queryCode = new URLSearchParams(window.location.search).get('code')?.toUpperCase();
  const linkedGuest = guests.find((guest) => guest.code === queryCode);
  const [guest, setGuest] = useState<Guest | null>(linkedGuest ?? null);

  if (!guest) return <CodeGate guests={guests} onOpen={setGuest} />;
  return <Invitation guest={guest} onClose={() => setGuest(null)} />;
}
