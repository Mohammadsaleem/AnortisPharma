import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

export default function ProtectedRoute({ children }) {
  const [auth, setAuth] = useState(null); // null = checking, false = not auth, true = auth

  useEffect(() => {
    let mounted = true;
    axios.get('http://localhost:5000/profile', { withCredentials: true })
      .then(() => { if (mounted) setAuth(true); })
      .catch(() => { if (mounted) setAuth(false); });
    return () => { mounted = false; };
  }, []);

  if (auth === null) return <div>Checking auth...</div>;
  return auth ? children : <Navigate to="/" replace />;
}
