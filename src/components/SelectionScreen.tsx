import React, { useState } from 'react';
import { ChevronLeftIcon, LanguageIcon, BookOpenIcon } from '@heroicons/react/24/outline';

// Types
type QiraaType = 'hafs' | 'warsh' | 'qalon' | 'all-qiraat';
type LanguageType = 'ar' | 'fr' | 'en' | 'other';

interface AppSettings {
  qiraa: QiraaType;
  language: LanguageType;
}

interface SelectionScreenProps {
  settings: AppSettings;
  onComplete: (settings: AppSettings) => void;
  onBack: () => void;
}

const SelectionScreen: React.FC<SelectionScreenProps> = ({ 
  settings, 
  onComplete, 
  onBack 
}) => {
  const [selectedQiraa, setSelectedQiraa] = useState<QiraaType>(settings.qiraa);
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageType>(settings.language);
  const [showAllQiraat, setShowAllQiraat] = useState(false);
  const [showAllLanguages, setShowAllLanguages] = useState(false);

  // Debug logs
  console.log('SelectionScreen render:', { selectedQiraa, selectedLanguage, showAllQiraat, showAllLanguages });

  // Les 3 qiraat principales qui fonctionnent immédiatement
  const mainQiraaOptions = [
    { 
      id: 'hafs' as QiraaType, 
      name: 'حفص عن عاصم', 
      nameFr: 'Hafs an Asim',
      description: 'Lecture la plus répandue',
      available: true
    },
    { 
      id: 'warsh' as QiraaType, 
      name: 'ورش عن نافع', 
      nameFr: 'Warsh an Nafi',
      description: 'Principale en Afrique du Nord',
      available: true
    },
    { 
      id: 'qalon' as QiraaType, 
      name: 'قالون عن نافع', 
      nameFr: 'Qalun an Nafi',
      description: 'Lecture médinoise',
      available: true
    }
  ];

  // Toutes les 10 qiraat avec leurs 2 riwayas chacune
  const allQiraatOptions = [
    {
      id: 1,
      name: 'نافع',
      nameFr: 'Nafi',
      riwayas: [
        { id: 'warsh', name: 'ورش', nameFr: 'Warsh' },
        { id: 'qalon', name: 'قالون', nameFr: 'Qalun' }
      ]
    },
    {
      id: 2,
      name: 'ابن كثير',
      nameFr: 'Ibn Kathir',
      riwayas: [
        { id: 'al-bazzi', name: 'البزي', nameFr: 'Al-Bazzi' },
        { id: 'qunbul', name: 'قنبل', nameFr: 'Qunbul' }
      ]
    },
    {
      id: 3,
      name: 'أبو عمرو',
      nameFr: 'Abu Amr',
      riwayas: [
        { id: 'ad-duri', name: 'الدوري', nameFr: 'Ad-Duri' },
        { id: 'as-susi', name: 'السوسي', nameFr: 'As-Susi' }
      ]
    },
    {
      id: 4,
      name: 'ابن عامر',
      nameFr: 'Ibn Amir',
      riwayas: [
        { id: 'hisham', name: 'هشام', nameFr: 'Hisham' },
        { id: 'ibn-dhakwan', name: 'ابن ذكوان', nameFr: 'Ibn Dhakwan' }
      ]
    },
    {
      id: 5,
      name: 'عاصم',
      nameFr: 'Asim',
      riwayas: [
        { id: 'hafs', name: 'حفص', nameFr: 'Hafs' },
        { id: 'shuaba', name: 'شعبة', nameFr: 'Shuaba' }
      ]
    },
    {
      id: 6,
      name: 'حمزة',
      nameFr: 'Hamza',
      riwayas: [
        { id: 'khalaf', name: 'خلف', nameFr: 'Khalaf' },
        { id: 'khallad', name: 'خلاد', nameFr: 'Khallad' }
      ]
    },
    {
      id: 7,
      name: 'الكسائي',
      nameFr: 'Al-Kisa\'i',
      riwayas: [
        { id: 'al-layth', name: 'الليث', nameFr: 'Al-Layth' },
        { id: 'ad-duri', name: 'الدوري', nameFr: 'Ad-Duri' }
      ]
    },
    {
      id: 8,
      name: 'أبو جعفر',
      nameFr: 'Abu Ja\'far',
      riwayas: [
        { id: 'ibn-wardan', name: 'ابن وردان', nameFr: 'Ibn Wardan' },
        { id: 'ibn-jammaz', name: 'ابن جماز', nameFr: 'Ibn Jammaz' }
      ]
    },
    {
      id: 9,
      name: 'يعقوب',
      nameFr: 'Ya\'qub',
      riwayas: [
        { id: 'ruways', name: 'رويس', nameFr: 'Ruways' },
        { id: 'rawh', name: 'روح', nameFr: 'Rawh' }
      ]
    },
    {
      id: 10,
      name: 'خلاف',
      nameFr: 'Khalaf',
      riwayas: [
        { id: 'ishaq', name: 'إسحاق', nameFr: 'Ishaq' },
        { id: 'idriss', name: 'إدريس', nameFr: 'Idriss' }
      ]
    }
  ];

  // Langues principales
  const mainLanguageOptions = [
    { 
      id: 'ar' as LanguageType, 
      name: 'العربية', 
      nameFr: 'Arabe',
      flag: '🇸🇦'
    },
    { 
      id: 'fr' as LanguageType, 
      name: 'Français', 
      nameFr: 'Français',
      flag: '🇫🇷'
    },
    { 
      id: 'en' as LanguageType, 
      name: 'English', 
      nameFr: 'Anglais',
      flag: '🇬🇧'
    }
  ];

  // Toutes les autres langues (affichées après clic)
  const allLanguageOptions = [
    { id: 'es', name: 'Español', nameFr: 'Espagnol', flag: '🇪🇸' },
    { id: 'de', name: 'Deutsch', nameFr: 'Allemand', flag: '🇩🇪' },
    { id: 'it', name: 'Italiano', nameFr: 'Italien', flag: '🇮🇹' },
    { id: 'pt', name: 'Português', nameFr: 'Portugais', flag: '🇵🇹' },
    { id: 'tr', name: 'Türkçe', nameFr: 'Turc', flag: '🇹🇷' },
    { id: 'id', name: 'Bahasa Indonesia', nameFr: 'Indonésien', flag: '🇮🇩' },
    { id: 'ur', name: 'اردو', nameFr: 'Ourdou', flag: '🇵🇰' },
    { id: 'fa', name: 'فارسی', nameFr: 'Persan', flag: '🇮🇷' },
    { id: 'ml', name: 'മലയാളം', nameFr: 'Malayalam', flag: '🇮🇳' },
    { id: 'bn', name: 'বাংলা', nameFr: 'Bengali', flag: '🇧🇩' }
  ];

  // Lancement immédiat au clic sur une qirâ'a principale
  const handleMainQiraaSelect = (qiraaId: QiraaType) => {
    console.log('🚀 Main qiraa selected:', qiraaId);
    setSelectedQiraa(qiraaId);
    
    const newSettings = {
      qiraa: qiraaId,
      language: selectedLanguage
    };
    
    console.log('✅ Launching with:', newSettings);
    onComplete(newSettings);
  };

  // Lancement depuis les 10 qiraat (toutes les riwayas)
  const handleAllQiraatSelect = (qiraaName: string, riwayaId: string, riwayaName: string) => {
    console.log('📖 Qiraa from all-qiraat:', qiraaName, '- Riwaya:', riwayaId);
    
    // Pour l'instant, on mappe sur les qiraat principales si disponibles
    // Sinon on pourrait étendre le type QiraaType
    let mappedQiraa: QiraaType = 'hafs';
    if (riwayaId === 'warsh' || riwayaId === 'qalon') {
      mappedQiraa = riwayaId as QiraaType;
    }
    
    const newSettings = {
      qiraa: mappedQiraa,
      language: selectedLanguage
    };
    
    console.log('✅ Launching from all-qiraat:', newSettings);
    onComplete(newSettings);
  };

  // Sélection de langue principale
  const handleMainLanguageSelect = (langId: LanguageType) => {
    console.log('🌐 Language selected:', langId);
    setSelectedLanguage(langId);
  };

  // Sélection depuis toutes les langues
  const handleAllLanguageSelect = (langId: string) => {
    console.log('🌐 Language from all-languages:', langId);
    // Pour l'instant on garde 'other' comme type, mais on pourrait étendre
    setSelectedLanguage('other' as LanguageType);
  };

  return (
    <div className="container">
      {/* Header */}
      <div className="selection-header">
        <button className="btn btn-secondary" onClick={onBack}>
          <ChevronLeftIcon className="icon" />
          Retour
        </button>
        <h1 className="selection-title">Configurer votre lecture</h1>
      </div>

      {/* Qiraa Selection - Principales */}
      {!showAllQiraat && (
        <section className="selection-section">
          <div className="section-header">
            <BookOpenIcon className="section-icon" />
            <h2 className="section-title">Mode de récitation (Qirâ'a)</h2>
            <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '5px' }}>
              Cliquez sur une lecture pour commencer immédiatement
            </p>
          </div>
          
          <div className="selection-grid">
            {mainQiraaOptions.map((option) => (
              <div
                key={option.id}
                className={`selection-card ${selectedQiraa === option.id ? 'active' : ''}`}
                onClick={() => handleMainQiraaSelect(option.id)}
                role="button"
                tabIndex={0}
                style={{ 
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  transform: selectedQiraa === option.id ? 'scale(1.02)' : 'scale(1)',
                  border: selectedQiraa === option.id ? '3px solid #4CAF50' : '2px solid #e0e0e0'
                }}
              >
                <div className="selection-content">
                  <h3 className="selection-title arabic" style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>
                    {option.name}
                  </h3>
                  <p className="selection-subtitle" style={{ fontWeight: '600', color: '#333' }}>
                    {option.nameFr}
                  </p>
                  <p className="selection-description">{option.description}</p>
                  {selectedQiraa === option.id && (
                    <div style={{ 
                      marginTop: '10px', 
                      padding: '8px 12px', 
                      background: '#4CAF50', 
                      color: 'white', 
                      borderRadius: '20px',
                      fontSize: '0.85rem',
                      fontWeight: 'bold',
                      textAlign: 'center'
                    }}>
                      ▶ Cliquez pour lancer
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {/* Carte "Toutes les riwayas" */}
            <div
              className="selection-card"
              onClick={() => {
                console.log('📚 Showing all 10 qiraat');
                setShowAllQiraat(true);
              }}
              role="button"
              tabIndex={0}
              style={{ 
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: '2px solid #667eea'
              }}
            >
              <div className="selection-content">
                <h3 className="selection-title arabic" style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'white' }}>
                  كل الروايات
                </h3>
                <p className="selection-subtitle" style={{ fontWeight: '600', color: '#f0f0f0' }}>
                  Toutes les riwayas
                </p>
                <p className="selection-description" style={{ color: '#e0e0e0' }}>
                  10 qirâ'a × 2 riwayas chacune
                </p>
                <div style={{ 
                  marginTop: '10px', 
                  padding: '8px 12px', 
                  background: 'rgba(255,255,255,0.2)', 
                  color: 'white', 
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: 'bold',
                  textAlign: 'center'
                }}>
                  📖 Voir les 20 riwayas
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Affichage des 10 Qiraat (après clic sur "Toutes les riwayas") */}
      {showAllQiraat && (
        <section className="selection-section">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <BookOpenIcon className="section-icon" />
              <h2 className="section-title">كل الروايات - Toutes les riwayas</h2>
              <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '5px' }}>
                Sélectionnez une riwaya parmi les 10 qirâ'a
              </p>
            </div>
            <button 
              className="btn btn-secondary"
              onClick={() => setShowAllQiraat(false)}
              style={{ fontSize: '0.9rem' }}
            >
              ← Retour
            </button>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '15px' }}>
            {allQiraatOptions.map((qiraa) => (
              <div 
                key={qiraa.id}
                style={{ 
                  background: '#f8f9fa', 
                  borderRadius: '12px', 
                  padding: '15px',
                  border: '2px solid #e9ecef'
                }}
              >
                <h3 style={{ 
                  fontSize: '1.2rem', 
                  fontWeight: 'bold', 
                  color: '#495057',
                  marginBottom: '10px',
                  textAlign: 'center',
                  borderBottom: '2px solid #dee2e6',
                  paddingBottom: '8px'
                }}>
                  {qiraa.name} <span style={{ color: '#6c757d', fontSize: '0.9rem' }}>({qiraa.nameFr})</span>
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {qiraa.riwayas.map((riwaya) => (
                    <button
                      key={riwaya.id}
                      onClick={() => handleAllQiraatSelect(qiraa.name, riwaya.id, riwaya.name)}
                      style={{
                        padding: '10px',
                        background: 'white',
                        border: '2px solid #dee2e6',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        textAlign: 'center'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#e3f2fd';
                        e.currentTarget.style.borderColor = '#2196F3';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'white';
                        e.currentTarget.style.borderColor = '#dee2e6';
                      }}
                    >
                      <div style={{ fontWeight: 'bold', color: '#1976d2' }}>{riwaya.name}</div>
                      <div style={{ fontSize: '0.8rem', color: '#666' }}>{riwaya.nameFr}</div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Language Selection - Principales */}
      {!showAllLanguages && (
        <section className="selection-section">
          <div className="section-header">
            <LanguageIcon className="section-icon" />
            <h2 className="section-title">Langue de l'interface</h2>
          </div>
          <div className="selection-grid">
            {mainLanguageOptions.map((option) => (
              <div
                key={option.id}
                className={`selection-card ${selectedLanguage === option.id ? 'active' : ''}`}
                onClick={() => handleMainLanguageSelect(option.id)}
                role="button"
                tabIndex={0}
                style={{ 
                  cursor: 'pointer',
                  border: selectedLanguage === option.id ? '3px solid #2196F3' : '2px solid #e0e0e0'
                }}
              >
                <div className="selection-content">
                  <div className="language-flag" style={{ fontSize: '2rem' }}>{option.flag}</div>
                  <h3 className="selection-title">{option.name}</h3>
                  <p className="selection-subtitle">{option.nameFr}</p>
                </div>
              </div>
            ))}
            
            {/* Carte "Autres langues" */}
            <div
              className="selection-card"
              onClick={() => {
                console.log('🌍 Showing all languages');
                setShowAllLanguages(true);
              }}
              role="button"
              tabIndex={0}
              style={{ 
                cursor: 'pointer',
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                color: 'white',
                border: '2px solid #f5576c'
              }}
            >
              <div className="selection-content">
                <div className="language-flag" style={{ fontSize: '2rem' }}>🌍</div>
                <h3 className="selection-title" style={{ color: 'white' }}>Autres</h3>
                <p className="selection-subtitle" style={{ color: '#f0f0f0' }}>Autres langues</p>
                <p style={{ fontSize: '0.8rem', color: '#e0e0e0', marginTop: '5px' }}>
                  +10 langues
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Affichage de toutes les langues (après clic sur "Autres") */}
      {showAllLanguages && (
        <section className="selection-section">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <LanguageIcon className="section-icon" />
              <h2 className="section-title">Autres langues</h2>
              <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '5px' }}>
                Sélectionnez une langue parmi les options disponibles
              </p>
            </div>
            <button 
              className="btn btn-secondary"
              onClick={() => setShowAllLanguages(false)}
              style={{ fontSize: '0.9rem' }}
            >
              ← Retour
            </button>
          </div>
          
          <div className="selection-grid">
            {allLanguageOptions.map((option) => (
              <div
                key={option.id}
                className="selection-card"
                onClick={() => handleAllLanguageSelect(option.id)}
                role="button"
                tabIndex={0}
                style={{ 
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div className="selection-content">
                  <div className="language-flag" style={{ fontSize: '2rem' }}>{option.flag}</div>
                  <h3 className="selection-title">{option.name}</h3>
                  <p className="selection-subtitle">{option.nameFr}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Continue Button - Optionnel */}
      {!showAllQiraat && !showAllLanguages && (
        <div className="selection-actions" style={{ 
          borderTop: '2px dashed #ccc', 
          marginTop: '20px',
          paddingTop: '20px'
        }}>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '10px' }}>
            Ou utilisez le bouton ci-dessous pour confirmer votre sélection
          </p>
          <button 
            className="btn btn-primary btn-full" 
            onClick={() => onComplete({ qiraa: selectedQiraa, language: selectedLanguage })}
          >
            Commencer la lecture
          </button>
        </div>
      )}
    </div>
  );
};

export default SelectionScreen;
