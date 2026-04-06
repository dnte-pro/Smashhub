import React, { useState } from 'react';
import { AppProvider } from './contexts/AppContext';
import Layout from './components/Layout/Layout';
import HomePage from './components/Home/HomePage';
import CourtsPage from './components/Courts/CourtsPage';
import PlayersPage from './components/Players/PlayersPage';
import MatchesPage from './components/Matches/MatchesPage';
import MarketplacePage from './components/Marketplace/MarketplacePage';
import ChatPage from './components/Chat/ChatPage';
import ProfilePage from './components/Profile/ProfilePage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage />;
      case 'courts':
        return <CourtsPage />;
      case 'players':
        return <PlayersPage />;
      case 'matches':
        return <MatchesPage />;
      case 'marketplace':
        return <MarketplacePage />;
      case 'chat':
        return <ChatPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <AppProvider>
      <Layout currentPage={currentPage} setCurrentPage={setCurrentPage}>
        {renderPage()}
      </Layout>
    </AppProvider>
  );
}

export default App;