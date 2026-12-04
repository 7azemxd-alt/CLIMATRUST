import React, { createContext, useContext, useState } from 'react';
import {
  getStoredSession,
  loadApplications,
  saveApplications,
  loadInstitutionalUsers,
  saveInstitutionalUsers,
  loginDemoAccount,
  logoutDemoSession,
  ROLE_PERMISSIONS,
} from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredSession());
  const [applications, setApplications] = useState(() => loadApplications());
  const [institutionalUsers, setInstitutionalUsers] = useState(() => loadInstitutionalUsers());

  const role = user?.role || 'visitor';
  const permissions = ROLE_PERMISSIONS[role] || ROLE_PERMISSIONS.visitor;

  const login = (credentials) => {
    const res = loginDemoAccount(credentials, institutionalUsers);
    if (res.ok) {
      setUser(res.session);
    }
    return res;
  };

  const logout = () => {
    logoutDemoSession();
    setUser(null);
  };

  const submitApplication = (form) => {
    const id = `APP-2026-${Math.floor(1050 + Math.random() * 8900)}`;
    const newApp = {
      id,
      requestedRole: form.requestedRole,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      institutionName: form.institutionName.trim(),
      institutionType: form.institutionType,
      website: form.website.trim(),
      country: form.country.trim(),
      department: form.department.trim(),
      reason: form.reason.trim(),
      status: 'Pending Review',
      reviewNote: 'Application received. Pending institutional verification by an administrator.',
      submittedAt: new Date().toISOString(),
    };
    const nextApps = [newApp, ...applications];
    setApplications(nextApps);
    saveApplications(nextApps);
    return newApp;
  };

  const updateApplicationStatus = (appId, nextStatus, reviewNote = '') => {
    let targetApp = null;
    const nextApps = applications.map((a) => {
      if (a.id !== appId) return a;
      targetApp = {
        ...a,
        status: nextStatus,
        reviewNote: reviewNote || a.reviewNote,
        updatedAt: new Date().toISOString(),
      };
      return targetApp;
    });
    setApplications(nextApps);
    saveApplications(nextApps);

    // If approved, ensure user exists in institutionalUsers
    if (nextStatus === 'Approved' && targetApp) {
      const exists = institutionalUsers.some(
        (u) => u.email.toLowerCase() === targetApp.email.toLowerCase()
      );
      if (!exists) {
        const newUser = {
          id: `usr-${Date.now()}`,
          fullName: targetApp.fullName,
          email: targetApp.email,
          role: targetApp.requestedRole,
          institutionName: targetApp.institutionName,
          institutionType: targetApp.institutionType,
          website: targetApp.website,
          country: targetApp.country,
          department: targetApp.department,
          status: 'Active',
          approvedAt: new Date().toISOString(),
        };
        const nextUsers = [newUser, ...institutionalUsers];
        setInstitutionalUsers(nextUsers);
        saveInstitutionalUsers(nextUsers);
      }
    }
  };

  const updateUserAccount = (userId, patch) => {
    // Prevent non-admin session escalation of role/status from self-profile edits
    const nextUsers = institutionalUsers.map((u) => (u.id === userId ? { ...u, ...patch } : u));
    setInstitutionalUsers(nextUsers);
    saveInstitutionalUsers(nextUsers);
    if (user && user.id === userId) {
      const updatedSession = {
        ...user,
        name: patch.fullName ?? user.name,
        department: patch.department ?? user.department,
        country: patch.country ?? user.country,
        website: patch.website ?? user.website,
        avatar: patch.avatar ?? user.avatar,
      };
      setUser(updatedSession);
      try {
        if (localStorage.getItem('climatrust_demo_session_v2')) {
          localStorage.setItem('climatrust_demo_session_v2', JSON.stringify(updatedSession));
        } else if (sessionStorage.getItem('climatrust_demo_session_v2')) {
          sessionStorage.setItem('climatrust_demo_session_v2', JSON.stringify(updatedSession));
        }
      } catch {
        // ignore
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        adminUser: user,
        user,
        role,
        permissions,
        isAuthenticated: Boolean(user),
        applications,
        institutionalUsers,
        login,
        logout,
        submitApplication,
        updateApplicationStatus,
        updateUserAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
