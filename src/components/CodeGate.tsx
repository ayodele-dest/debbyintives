import { useState, type FormEvent } from 'react';
import type { Guest } from '../data/mockData';

interface CodeGateProps {
  readonly guests: readonly Guest[];
  readonly onOpen: (guest: Guest) => void;
}

export function CodeGate({ guests, onOpen }: CodeGateProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  function submit(event: FormEvent) {
    event.preventDefault();
    const guest = guests.find((item) => item.code === code.trim().toUpperCase());
    if (!guest) {
      setError('That code does not look quite right. Please check your invitation and try again.');
      return;
    }
    setError('');
    onOpen(guest);
  }

  return (
    <main className="gate-shell">
      <div className="gate-copy">
        <h1>There’s a beautiful question waiting for you.</h1>
        <p>Enter the code from your invitation to open your personal note.</p>
        <form onSubmit={submit} noValidate>
          <label htmlFor="invite-code">Your invitation code</label>
          <div className="code-row">
            <input id="invite-code" value={code} onChange={(event) => setCode(event.target.value)} placeholder="Enter your code" autoComplete="off" aria-describedby="code-error" />
            <button type="submit">Open invitation</button>
          </div>
          <p id="code-error" className="form-error" aria-live="polite">{error}</p>
        </form>
      </div>
      <div className="gate-art" aria-hidden="true">
        <img src="/bride/WhatsApp Image 2026-12-15 at 9.04.03 AM.jpeg" alt="" />
        <div className="gate-seal">D</div>
      </div>
    </main>
  );
}
