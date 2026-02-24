import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/globals.css';

// Components
import MushafCover from './components/MushafCover';
import SelectionScreen from './components/SelectionScreen';
import QuranReader from './components/QuranReader';

// Types
type QiraaType = 'hafs' | 'warsh' | 'qalon' | 'other';
type LanguageType = 'ar' | 'fr' | 'en' | 'other';

interface AppSettings {
  qiraa: QiraaType;
  language: LanguageType;
}

function App() {
  const [showSelection, setShowSelection] = useState(false);
  const [showMushaf, setShowMushaf] = useState(false);
  const [settings, setSettings] = useState<AppSettings>({
    qiraa: 'hafs',
    language: 'ar'
  });

  console.log('App render - showSelection:', showSelection, 'showMushaf:', showMushaf);

  const handleMushafClick = () => {
    console.log('Mushaf cover clicked');
    setShowSelection(true);
  };

  const handleSelectionComplete = (newSettings: AppSettings) => {
    console.log('Selection complete:', newSettings);
    setSettings(newSettings);
    setShowSelection(false);
    setShowMushaf(true);
  };

  const handleBackToCover = () => {
    console.log('Back to cover');
    setShowSelection(false);
  };

  const handleBackToSelection = () => {
    console.log('Back to selection');
    setShowMushaf(false);
    setShowSelection(true);
  };

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route 
            path="/" 
            element={
              !showSelection && !showMushaf ? (
                <MushafCover onClick={handleMushafClick} />
              ) : showSelection ? (
                <SelectionScreen 
                  settings={settings}
                  onComplete={handleSelectionComplete}
                  onBack={handleBackToCover}
                />
              ) : (
                <QuranReader settings={settings} onBack={handleBackToSelection} />
              )
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
