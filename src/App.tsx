/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { CreateDesignPage } from './pages/CreateDesignPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { LibraryPage } from './pages/LibraryPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { HistoryPage } from './pages/HistoryPage';
import { SettingsPage } from './pages/SettingsPage';
import { AdminPage } from './pages/AdminPage';
import { LoginPage } from './pages/LoginPage';
import { auth, logoutUser } from './services/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { User } from './types';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentTab, setCurrentTab] = useState('home');
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setCurrentUser({
          user_id: firebaseUser.uid,
          full_name: firebaseUser.displayName || 'Nhà sáng tạo',
          email: firebaseUser.email || '',
          avatar_url: firebaseUser.photoURL || '',
          role: 'user',
          status: 'active',
          created_at: new Date(),
          updated_at: new Date(),
          last_login_at: new Date(),
        });
      } else {
        // Keep demo user active if in preview or if user was previously logged in
        if (!currentUser) {
          setCurrentUser({
            user_id: 'user_demo_1',
            full_name: 'Người dùng Trải nghiệm',
            email: 'demo@aiinfographic.vn',
            avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
            role: 'user',
            status: 'active',
            created_at: new Date(),
            updated_at: new Date(),
            last_login_at: new Date(),
          });
        }
      }
      setAuthChecked(true);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
      setCurrentUser(null);
    } catch (e) {
      setCurrentUser(null);
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#FFF7F8] flex items-center justify-center">
        <div className="text-sm font-semibold text-[#E85D75]">Đang kiểm tra phiên đăng nhập...</div>
      </div>
    );
  }

  if (!currentUser) {
    return <LoginPage onLoginSuccess={(user) => setCurrentUser(user)} />;
  }

  return (
    <MainLayout
      user={currentUser}
      currentTab={currentTab}
      onNavigate={(tab) => setCurrentTab(tab)}
      onLogout={handleLogout}
    >
      {currentTab === 'home' && <HomePage user={currentUser} onNavigate={setCurrentTab} />}
      {currentTab === 'create' && <CreateDesignPage user={currentUser} />}
      {currentTab === 'projects' && <ProjectsPage onNavigate={setCurrentTab} />}
      {currentTab === 'library' && <LibraryPage />}
      {currentTab === 'templates' && <TemplatesPage onNavigate={setCurrentTab} />}
      {currentTab === 'history' && <HistoryPage />}
      {currentTab === 'settings' && <SettingsPage />}
      {currentTab === 'admin' && <AdminPage />}
    </MainLayout>
  );
}
