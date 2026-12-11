/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp, getApps } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  getDoc, 
  setDoc, 
  getDocs, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  serverTimestamp,
  Timestamp 
} from 'firebase/firestore';
import { sampleTemplates, sampleProjects } from '../config/sampleData';
import { DesignTemplate, DesignProject, User } from '../types';

// Firebase configuration from environment or safe defaults
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDemoKeyForPreview12345",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "ai-infographic-designer.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "ai-infographic-designer",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "ai-infographic-designer.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789012",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789012:web:abcdef"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export const db = getFirestore(app);

// Google Auth Provider
const googleProvider = new GoogleAuthProvider();

export async function loginWithGoogle(): Promise<User> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const firebaseUser = result.user;
    
    // Create or update user document in 'users' collection
    const userRef = doc(db, 'users', firebaseUser.uid);
    const userSnap = await getDoc(userRef);

    const userData: User = {
      user_id: firebaseUser.uid,
      full_name: firebaseUser.displayName || 'Người dùng AI Infographic',
      email: firebaseUser.email || '',
      avatar_url: firebaseUser.photoURL || '',
      role: 'user', // Default role, never allow arbitrary admin promotion
      status: 'active',
      created_at: userSnap.exists() ? userSnap.data().created_at : serverTimestamp(),
      updated_at: serverTimestamp(),
      last_login_at: serverTimestamp(),
    };

    await setDoc(userRef, userData, { merge: true });
    return userData;
  } catch (error: any) {
    console.error('Firebase Google login error:', error);
    throw new Error(error.message || 'Đăng nhập Google thất bại');
  }
}

export async function logoutUser(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error: any) {
    console.error('Logout error:', error);
    throw error;
  }
}

export async function getTemplates(): Promise<DesignTemplate[]> {
  try {
    const q = collection(db, 'design_templates');
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      return sampleTemplates;
    }
    return snapshot.docs.map(doc => doc.data() as DesignTemplate);
  } catch (error) {
    console.warn('Firestore templates fetch fallback to sample data:', error);
    return sampleTemplates;
  }
}

export async function getUserProjects(userId: string): Promise<DesignProject[]> {
  try {
    const q = query(collection(db, 'design_projects'), where('user_id', '==', userId));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      return sampleProjects;
    }
    return snapshot.docs.map(doc => doc.data() as DesignProject);
  } catch (error) {
    console.warn('Firestore projects fetch fallback to sample data:', error);
    return sampleProjects;
  }
}

export async function createProject(userId: string, projectName: string, category: string, description: string): Promise<DesignProject> {
  const newProj: DesignProject = {
    project_id: 'proj_' + Math.random().toString(36).substring(2, 9),
    user_id: userId,
    project_name: projectName,
    category: category,
    description: description,
    status: 'draft',
    cover_image_url: sampleTemplates[0].preview_url,
    created_at: new Date(),
    updated_at: new Date(),
  };

  try {
    await setDoc(doc(db, 'design_projects', newProj.project_id), {
      ...newProj,
      created_at: serverTimestamp(),
      updated_at: serverTimestamp(),
    });
  } catch (error) {
    console.warn('Firestore project create fallback (local only):', error);
  }

  return newProj;
}
