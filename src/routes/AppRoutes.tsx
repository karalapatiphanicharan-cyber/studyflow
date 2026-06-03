import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

// Lazy load pages for better performance
const Dashboard = React.lazy(() => import('../pages/Dashboard/Dashboard'));
const Subjects = React.lazy(() => import('../pages/Subjects/Subjects'));
const Planner = React.lazy(() => import('../pages/Planner/Planner'));
const Progress = React.lazy(() => import('../pages/Progress/Progress'));
const Revisions = React.lazy(() => import('../pages/Revisions/Revisions'));
const Readiness = React.lazy(() => import('../pages/Readiness/Readiness'));
const Analytics = React.lazy(() => import('../pages/Analytics/Analytics'));
const Achievements = React.lazy(() => import('../pages/Achievements/Achievements'));
const Settings = React.lazy(() => import('../pages/Settings/Settings'));

const Loading = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="w-12 h-12 border-2 border-white/20 border-t-white rounded-full animate-spin" />
  </div>
);

export const AppRoutes = () => {
  return (
    <ErrorBoundary>
      <React.Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="subjects" element={<Subjects />} />
            <Route path="planner" element={<Planner />} />
            <Route path="revisions" element={<Revisions />} />
            <Route path="progress" element={<Progress />} />
            <Route path="readiness" element={<Readiness />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="achievements" element={<Achievements />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </React.Suspense>
    </ErrorBoundary>
  );
};
