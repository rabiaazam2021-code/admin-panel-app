// App.js
import React, { useState } from 'react';
import LoginScreen from './src/screens/loginscreen';
import DashboardScreen from './src/screens/dashboardscreen';
import FloorPlanScreen from './src/screens/FloorPlanScreen';
import PayoutsScreen from './src/screens/payoutsscreen';
import ProfileScreen from './src/screens/profilescreen'; // <-- Added new screen file

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('Dashboard'); // 'Dashboard', 'FloorPlan', 'Payouts', 'Profile'

  if (!isAuthenticated) {
    return <LoginScreen onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  switch (currentScreen) {
    case 'Dashboard':
      return (
        <DashboardScreen 
          onNavigateToFloorPlan={() => setCurrentScreen('FloorPlan')} 
          onNavigateToPayouts={() => setCurrentScreen('Payouts')} 
          onNavigateToProfile={() => setCurrentScreen('Profile')} // <-- Link profile screen
        />
      );
    case 'FloorPlan':
      return <FloorPlanScreen onNavigateBack={() => setCurrentScreen('Dashboard')} />;
    case 'Payouts':
      return <PayoutsScreen onNavigateBack={() => setCurrentScreen('Dashboard')} />;
    case 'Profile':
      return <ProfileScreen onNavigateBack={() => setCurrentScreen('Dashboard')} />;
    default:
      return <DashboardScreen onNavigateToFloorPlan={() => setCurrentScreen('FloorPlan')} />;
  }
}