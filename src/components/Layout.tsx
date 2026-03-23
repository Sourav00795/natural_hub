import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useDispatch } from 'react-redux';
import { auth, db } from '../firebase';
import { setUser } from '../store';
import Navbar from './Navbar';

export default function Layout() {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        const userData = userDoc.data();
        dispatch(setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          role: userData?.role || 'customer'
        }));
      } else {
        dispatch(setUser(null));
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <footer className="bg-forest text-beige py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="font-serif text-2xl mb-4">NATURAL HUB</h3>
            <p className="text-sm opacity-60">Premium natural wellness for the modern lifestyle.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Shop</h4>
            <ul className="text-sm space-y-2 opacity-60">
              <li>Adaptogens</li>
              <li>Superfoods</li>
              <li>Teas</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="text-sm space-y-2 opacity-60">
              <li>Our Story</li>
              <li>Science</li>
              <li>Sustainability</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Newsletter</h4>
            <div className="flex">
              <input type="email" placeholder="Email" className="bg-white/10 border border-white/20 px-4 py-2 rounded-l-full w-full" />
              <button className="bg-gold px-4 py-2 rounded-r-full">Join</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
