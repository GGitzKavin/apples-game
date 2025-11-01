import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isNew, setIsNew] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      if (!email || !password) return alert('Enter email & password');
      if (isNew) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      localStorage.setItem('username', email.split('@')[0]);
      navigate('/game');
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-blue-100">
      <h2 className="text-3xl font-bold mb-4">Sign {isNew ? 'Up' : 'In'}</h2>
      <input className="mb-3 p-2 rounded border" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="mb-3 p-2 rounded border" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <div className="flex gap-3">
        <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 rounded">
          {isNew ? 'Create account' : 'Login'}
        </button>
        <button onClick={()=>setIsNew(!isNew)} className="px-4 py-2 border rounded">
          {isNew ? 'Have account? Login' : 'New user? Sign up'}
        </button>
      </div>
      <button onClick={()=>navigate('/')} className="mt-4 text-sm underline">Back</button>
    </div>
  );
}
