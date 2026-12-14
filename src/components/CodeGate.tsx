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
      setError('That code does not look quite right. Try one of the sample codes below.');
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
            <input id="invite-code" value={code} onChange={(event) => setCode(event.target.value)} placeholder="e.g. DEBBY01" autoComplete="off" aria-describedby="code-help code-error" />
            <button type="submit">Open invitation</button>
          </div>
          <p id="code-error" className="form-error" aria-live="polite">{error}</p>
        </form>
        <p id="code-help" className="sample-codes">Preview codes: <button onClick={() => setCode('DEBBY01')}>DEBBY01</button> · <button onClick={() => setCode('DEBBY02')}>DEBBY02</button> · <button onClick={() => setCode('DEBBY03')}>DEBBY03</button></p>
      </div>
      <div className="gate-art" aria-hidden="true">
        <div className="monogram">D</div>
        <svg className="botanical" viewBox="0 0 500 700"><path d="M251 663C232 495 261 320 377 91M274 460c-79-18-127-77-137-162 81 20 124 74 137 162Zm45-189c-42-65-33-138 18-201 43 72 32 139-18 201Zm-56 249c65-34 134-25 197 28-70 39-137 28-197-28Z"/><path d="M240 650C191 520 116 437 45 383M164 498c-3-61-40-106-101-132 6 66 42 108 101 132Z"/></svg>
      </div>
    </main>
  );
}
