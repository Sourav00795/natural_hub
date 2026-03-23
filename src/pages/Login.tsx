import React, { useState } from 'react';
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Check if user exists in Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (!userDoc.exists()) {
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          role: 'customer',
          createdAt: new Date()
        });
      }
      navigate('/');
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, 'users', result.user.uid), {
          uid: result.user.uid,
          email: result.user.email,
          role: 'customer',
          createdAt: new Date()
        });
      }
      navigate('/');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-10 rounded-3xl shadow-xl border border-forest/5"
      >
        <h1 className="text-3xl mb-2 text-center">{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
        <p className="text-sm text-forest/60 text-center mb-8">
          {isLogin ? 'Enter your details to access your account' : 'Join Natural Hub for a better wellness journey'}
        </p>

        {error && <div className="bg-red-50 text-red-500 p-4 rounded-xl text-xs mb-6">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-forest/60 mb-2 block">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-beige/50 border border-forest/10 rounded-xl py-3 px-4 focus:outline-none focus:border-gold transition-colors"
              required
            />
          </div>
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-forest/60 mb-2 block">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-beige/50 border border-forest/10 rounded-xl py-3 px-4 focus:outline-none focus:border-gold transition-colors"
              required
            />
          </div>
          
          <button className="w-full bg-forest text-beige py-4 rounded-xl font-bold hover:bg-gold transition-colors">
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-8">
          <div className="relative flex items-center justify-center mb-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-forest/10"></div></div>
            <span className="relative bg-white px-4 text-xs text-forest/40 uppercase tracking-widest">Or continue with</span>
          </div>

          <button 
            onClick={handleGoogleLogin}
            className="w-full border border-forest/10 py-4 rounded-xl font-bold flex items-center justify-center hover:bg-beige transition-colors"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5 mr-3" alt="Google" />
            Google
          </button>
        </div>

        <p className="mt-8 text-center text-sm text-forest/60">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
          <button onClick={() => setIsLogin(!isLogin)} className="text-gold font-bold hover:underline">
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
