import { createContext, useEffect, useState } from 'react';
import { auth, hasFirebaseConfig } from '../firebase';
import { onAuthStateChanged, signOut, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword, updateProfile, sendPasswordResetEmail } from 'firebase/auth';
import Swal from 'sweetalert2';
export const AuthContext = createContext(null);
const provider = new GoogleAuthProvider();
export default function AuthProvider({ children }){
  const [user,setUser]=useState(null);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{
    if(!hasFirebaseConfig || !auth){ setLoading(false); return; }
    const unsub = onAuthStateChanged(auth,(current)=>{ setUser(current); setLoading(false); });
    return ()=>unsub();
  },[]);
  const needConfig = ()=>{
    if(!hasFirebaseConfig || !auth){ Swal.fire({icon:'warning',title:'Firebase not configured',text:'Create .env.local with Firebase keys to use authentication.'}); throw new Error('Firebase not configured'); }
  };
  const loginEmail=(email,pw)=>{ needConfig(); return signInWithEmailAndPassword(auth,email,pw); };
  const loginGoogle=()=>{ needConfig(); return signInWithPopup(auth,provider); };
  const registerEmail=(email,pw)=>{ needConfig(); return createUserWithEmailAndPassword(auth,email,pw); };
  const updateUser=(data)=>{ needConfig(); return updateProfile(auth.currentUser,data); };
  const resetPassword=(email)=>{ needConfig(); return sendPasswordResetEmail(auth,email); };
  const logout=()=>{ needConfig(); return signOut(auth); };
  return <AuthContext.Provider value={{user,loading,loginEmail,loginGoogle,registerEmail,updateUser,resetPassword,logout}}>{children}</AuthContext.Provider>
}
