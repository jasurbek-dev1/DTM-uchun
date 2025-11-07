import { useState } from 'react';
import { Menu, X, Send, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  onNavigate: (section: string) => void;
  currentSection: string;
}

export const Navbar = ({ onNavigate, currentSection }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const menuItems = [
    { id: 'tests', label: 'DTM Testlari' },
    { id: 'results', label: 'Natijalar' },
    { id: 'courses', label: 'Kurslar' },
    { id: 'about', label: 'Biz Haqimizda' },
    { id: 'admin', label: 'Admin', icon: Shield },
  ];

  const handleNavigate = (section: string) => {
    onNavigate(section);
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo + MS */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => handleNavigate('tests')}
          >
            <img
              src="/photo_2025-07-26_16-51-19.jpg" // logoning yo'lini shu yerga qo'y
              alt="Logo"
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="text-xl font-bold text-gray-800">Sobirjonov Muhammaddiyor</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentSection === item.id
                      ? 'text-green-600 bg-green-50'
                      : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                  }`}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Telegram Button */}
            <a
              href="https://t.me/olympiad_uz"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              <Send className="h-4 w-4" />
              <span>Telegram</span>
            </a>

            {/* Logout */}
            {user && (
              <button
                onClick={logout}
                className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800"
              >
                Chiqish
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* User Info / Unique Code */}
        {user && (
          <div className="py-2 px-4 bg-green-50 border-t border-green-100">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm">
              <span className="text-gray-700">
                Xush kelibsiz, <span className="font-semibold">{user.firstName} {user.lastName}</span>
              </span>
              <span className="text-green-700 font-mono font-bold">
                Kod: {user.uniqueCode}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center space-x-2 w-full text-left px-3 py-3 rounded-md text-base font-medium ${
                    currentSection === item.id
                      ? 'text-green-600 bg-green-50'
                      : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                  }`}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Telegram Button Mobile */}
            <a
              href="https://t.me/olympiad_uz"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 w-full px-3 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              <Send className="h-4 w-4" />
              <span>Telegramga Qo‘shiling</span>
            </a>

            {/* Logout Mobile */}
            {user && (
              <button
                onClick={() => {
                  logout();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-3 text-base text-gray-600 hover:text-gray-800"
              >
                Chiqish
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
