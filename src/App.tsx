import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { Login } from './components/Login';
import { TestsSection } from './components/TestsSection';
import { ResultsSection } from './components/ResultsSection';
import { CoursesSection } from './components/CoursesSection';
import { AboutSection } from './components/AboutSection';
import { AdminSection } from './components/AdminSection';

function AppContent() {
  const { user } = useAuth();
  const [currentSection, setCurrentSection] = useState('tests');

  if (!user) {
    return <Login />;
  }

  const renderSection = () => {
    switch (currentSection) {
      case 'tests':
        return <TestsSection />;
      case 'results':
        return <ResultsSection />;
      case 'courses':
        return <CoursesSection />;
      case 'about':
        return <AboutSection />;
      case 'admin':
        return <AdminSection />;
      default:
        return <TestsSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onNavigate={setCurrentSection} currentSection={currentSection} />
      {renderSection()}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
