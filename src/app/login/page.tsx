'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('vendor1@truerep.local');
  return (
    <div className="card">
      <h1>Sign in</h1>
      <p>Use magic link when SMTP configured, or dev email login fallback.</p>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <button onClick={() => signIn('credentials', { email, callbackUrl: '/' })}>Continue</button>
    </div>
  );
}
