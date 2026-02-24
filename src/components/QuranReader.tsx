import React, { useState, useEffect } from 'react';
import { ChevronLeftIcon, HomeIcon } from '@heroicons/react/24/outline';
import { qiraaService, type QiraaType } from '../services/qiraaService';
import { hafsService, type MushafPage } from '../services/hafsService';

interface QuranReaderProps {
  settings: {
    qiraa: QiraaType;
    language: string;
  };
  onBack: () => void;
}

// Liste des sourates avec leurs numéros de page de début
const surahs = [
  { number: 1, name: "الفاتحة", nameFr: "Al-Fatiha", pages: 1 },
  { number: 2, name: "البقرة", nameFr: "Al-Baqara", pages: 2 },
  { number: 3, name: "آل عمران", nameFr: "Aal-E-Imran", pages: 50 },
  { number: 4, name: "النساء", nameFr: "An-Nisa", pages: 77 },
  { number: 5, name: "المائدة", nameFr: "Al-Ma'idah", pages: 106 },
  { number: 6, name: "الأنعام", nameFr: "Al-An'am", pages: 128 },
  { number: 7, name: "الأعراف", nameFr: "Al-A'raf", pages: 151 },
  { number: 8, name: "الأنفال", nameFr: "Al-Anfal", pages: 177 },
  { number: 9, name: "التوبة", nameFr: "At-Tawbah", pages: 187 },
  { number: 10, name: "يونس", nameFr: "Yunus", pages: 208 },
  { number: 11, name: "هود", nameFr: "Hud", pages: 221 },
  { number: 12, name: "يوسف", nameFr: "Yusuf", pages: 235 },
  { number: 13, name: "الرعد", nameFr: "Ar-Ra'd", pages: 249 },
  { number: 14, name: "إبراهيم", nameFr: "Ibrahim", pages: 255 },
  { number: 15, name: "الحجر", nameFr: "Al-Hijr", pages: 262 },
  { number: 16, name: "النحل", nameFr: "An-Nahl", pages: 267 },
  { number: 17, name: "الإسراء", nameFr: "Al-Isra", pages: 282 },
  { number: 18, name: "الكهف", nameFr: "Al-Kahf", pages: 293 },
  { number: 19, name: "مريم", nameFr: "Maryam", pages: 305 },
  { number: 20, name: "طه", nameFr: "Ta-Ha", pages: 312 },
  { number: 21, name: "الأنبياء", nameFr: "Al-Anbiya", pages: 322 },
  { number: 22, name: "الحج", nameFr: "Al-Hajj", pages: 332 },
  { number: 23, name: "المؤمنون", nameFr: "Al-Mu'minun", pages: 342 },
  { number: 24, name: "النور", nameFr: "An-Nur", pages: 350 },
  { number: 25, name: "الفرقان", nameFr: "Al-Furqan", pages: 357 },
  { number: 26, name: "الشعراء", nameFr: "Ash-Shu'ara", pages: 367 },
  { number: 27, name: "النمل", nameFr: "An-Naml", pages: 377 },
  { number: 28, name: "القصص", nameFr: "Al-Qasas", pages: 385 },
  { number: 29, name: "العنكبوت", nameFr: "Al-Ankabut", pages: 396 },
  { number: 30, name: "الروم", nameFr: "Ar-Rum", pages: 404 },
  { number: 31, name: "لقمان", nameFr: "Luqman", pages: 411 },
  { number: 32, name: "السجدة", nameFr: "As-Sajda", pages: 415 },
  { number: 33, name: "الأحزاب", nameFr: "Al-Ahzab", pages: 418 },
  { number: 34, name: "سبأ", nameFr: "Saba", pages: 428 },
  { number: 35, name: "فاطر", nameFr: "Fatir", pages: 434 },
  { number: 36, name: "يس", nameFr: "Ya-Sin", pages: 440 },
  { number: 37, name: "الصافات", nameFr: "As-Saffat", pages: 446 },
  { number: 38, name: "ص", nameFr: "Sad", pages: 453 },
  { number: 39, name: "الزمر", nameFr: "Az-Zumar", pages: 458 },
  { number: 40, name: "غافر", nameFr: "Ghafir", pages: 467 },
  { number: 41, name: "فصلت", nameFr: "Fussilat", pages: 477 },
  { number: 42, name: "الشورى", nameFr: "Ash-Shura", pages: 483 },
  { number: 43, name: "الزخرف", nameFr: "Az-Zukhruf", pages: 489 },
  { number: 44, name: "الدخان", nameFr: "Ad-Dukhan", pages: 496 },
  { number: 45, name: "الجاثية", nameFr: "Al-Jathiya", pages: 499 },
  { number: 46, name: "الأحقاف", nameFr: "Al-Ahqaf", pages: 502 },
  { number: 47, name: "محمد", nameFr: "Muhammad", pages: 507 },
  { number: 48, name: "الفتح", nameFr: "Al-Fath", pages: 511 },
  { number: 49, name: "الحجرات", nameFr: "Al-Hujurat", pages: 515 },
  { number: 50, name: "ق", nameFr: "Qaf", pages: 518 },
  { number: 51, name: "الذاريات", nameFr: "Adh-Dhariyat", pages: 520 },
  { number: 52, name: "الطور", nameFr: "At-Tur", pages: 523 },
  { number: 53, name: "النجم", nameFr: "An-Najm", pages: 526 },
  { number: 54, name: "القمر", nameFr: "Al-Qamar", pages: 529 },
  { number: 55, name: "الرحمن", nameFr: "Ar-Rahman", pages: 531 },
  { number: 56, name: "الواقعة", nameFr: "Al-Waqi'a", pages: 534 },
  { number: 57, name: "الحديد", nameFr: "Al-Hadid", pages: 537 },
  { number: 58, name: "المجادلة", nameFr: "Al-Mujadila", pages: 542 },
  { number: 59, name: "الحشر", nameFr: "Al-Hashr", pages: 545 },
  { number: 60, name: "الممتحنة", nameFr: "Al-Mumtahina", pages: 549 },
  { number: 61, name: "الصف", nameFr: "As-Saff", pages: 551 },
  { number: 62, name: "الجمعة", nameFr: "Al-Jumu'a", pages: 553 },
  { number: 63, name: "المنافقون", nameFr: "Al-Munafiqun", pages: 554 },
  { number: 64, name: "التغابن", nameFr: "At-Taghabun", pages: 556 },
  { number: 65, name: "الطلاق", nameFr: "At-Talaq", pages: 558 },
  { number: 66, name: "التحريم", nameFr: "At-Tahrim", pages: 560 },
  { number: 67, name: "الملك", nameFr: "Al-Mulk", pages: 562 },
  { number: 68, name: "القلم", nameFr: "Al-Qalam", pages: 564 },
  { number: 69, name: "الحاقة", nameFr: "Al-Haqqah", pages: 566 },
  { number: 70, name: "المعارج", nameFr: "Al-Ma'arij", pages: 568 },
  { number: 71, name: "نوح", nameFr: "Nuh", pages: 570 },
  { number: 72, name: "الجن", nameFr: "Al-Jinn", pages: 572 },
  { number: 73, name: "المزمل", nameFr: "Al-Muzzammil", pages: 574 },
  { number: 74, name: "المدثر", nameFr: "Al-Muddaththir", pages: 576 },
  { number: 75, name: "القيامة", nameFr: "Al-Qiyamah", pages: 578 },
  { number: 76, name: "الإنسان", nameFr: "Al-Insan", pages: 579 },
  { number: 77, name: "المرسلات", nameFr: "Al-Mursalat", pages: 582 },
  { number: 78, name: "النبأ", nameFr: "An-Naba", pages: 583 },
  { number: 79, name: "النازعات", nameFr: "An-Nazi'at", pages: 585 },
  { number: 80, name: "عبس", nameFr: "Abasa", pages: 586 },
  { number: 81, name: "التكوير", nameFr: "At-Takwir", pages: 587 },
  { number: 82, name: "الانفطار", nameFr: "Al-Infitar", pages: 588 },
  { number: 83, name: "المطففين", nameFr: "Al-Mutaffifin", pages: 589 },
  { number: 84, name: "الانشقاق", nameFr: "Al-Inshiqaq", pages: 590 },
  { number: 85, name: "البروج", nameFr: "Al-Buruj", pages: 591 },
  { number: 86, name: "الطارق", nameFr: "At-Tariq", pages: 592 },
  { number: 87, name: "الأعلى", nameFr: "Al-A'la", pages: 593 },
  { number: 88, name: "الغاشية", nameFr: "Al-Ghashiyah", pages: 593 },
  { number: 89, name: "الفجر", nameFr: "Al-Fajr", pages: 594 },
  { number: 90, name: "البلد", nameFr: "Al-Balad", pages: 595 },
  { number: 91, name: "الشمس", nameFr: "Ash-Shams", pages: 595 },
  { number: 92, name: "الليل", nameFr: "Al-Lail", pages: 596 },
  { number: 93, name: "الضحى", nameFr: "Ad-Duha", pages: 597 },
  { number: 94, name: "الشرح", nameFr: "Ash-Sharh", pages: 597 },
  { number: 95, name: "التين", nameFr: "At-Tin", pages: 598 },
  { number: 96, name: "العلق", nameFr: "Al-Alaq", pages: 598 },
  { number: 97, name: "القدر", nameFr: "Al-Qadr", pages: 599 },
  { number: 98, name: "البينة", nameFr: "Al-Bayyinah", pages: 599 },
  { number: 99, name: "الزلزلة", nameFr: "Az-Zalzalah", pages: 600 },
  { number: 100, name: "العاديات", nameFr: "Al-Adiyat", pages: 600 },
  { number: 101, name: "القارعة", nameFr: "Al-Qari'a", pages: 601 },
  { number: 102, name: "التكاثر", nameFr: "At-Takathur", pages: 601 },
  { number: 103, name: "العصر", nameFr: "Al-Asr", pages: 602 },
  { number: 104, name: "الهمزة", nameFr: "Al-Humazah", pages: 602 },
  { number: 105, name: "الفيل", nameFr: "Al-Fil", pages: 603 },
  { number: 106, name: "قريش", nameFr: "Quraysh", pages: 603 },
  { number: 107, name: "الماعون", nameFr: "Al-Ma'un", pages: 603 },
  { number: 108, name: "الكوثر", nameFr: "Al-Kawthar", pages: 603 },
  { number: 109, name: "الكافرون", nameFr: "Al-Kafirun", pages: 604 },
  { number: 110, name: "النصر", nameFr: "An-Nasr", pages: 604 },
  { number: 111, name: "المسد", nameFr: "Al-Masad", pages: 604 },
  { number: 112, name: "الإخلاص", nameFr: "Al-Ikhlas", pages: 604 },
  { number: 113, name: "الفلق", nameFr: "Al-Falaq", pages: 604 },
  { number: 114, name: "الناس", nameFr: "An-Nas", pages: 604 }
];

const QuranReader: React.FC<QuranReaderProps> = ({ settings, onBack }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageData, setPageData] = useState<MushafPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('lg');
  const [qiraaData, setQiraaData] = useState<any[]>([]);
  const [showAdvancedNav, setShowAdvancedNav] = useState(false);

  // Helper function pour obtenir le nombre d'ayahs par sourate
  const getMaxAyahsForSurah = (surahNum: number): number => {
    const ayahCounts: { [key: number]: number } = {
      1: 7, 2: 286, 3: 200, 4: 176, 5: 120, 6: 165, 7: 206, 8: 75, 9: 129, 10: 109,
      11: 123, 12: 111, 13: 43, 14: 52, 15: 99, 16: 128, 17: 111, 18: 110, 19: 98, 20: 135,
      21: 112, 22: 78, 23: 118, 24: 64, 25: 77, 26: 227, 27: 93, 28: 88, 29: 69, 30: 59,
      31: 34, 32: 30, 33: 73, 34: 54, 35: 45, 36: 83, 37: 182, 38: 88, 39: 75, 40: 85,
      41: 54, 42: 53, 43: 89, 44: 59, 45: 37, 46: 35, 47: 38, 48: 29, 49: 18, 50: 45,
      51: 60, 52: 49, 53: 62, 54: 55, 55: 78, 56: 96, 57: 29, 58: 22, 59: 24, 60: 13,
      61: 14, 62: 11, 63: 11, 64: 18, 65: 12, 66: 12, 67: 30, 68: 52, 69: 52, 70: 44,
      71: 28, 72: 28, 73: 20, 74: 56, 75: 40, 76: 31, 77: 50, 78: 40, 79: 46, 80: 42,
      81: 29, 82: 19, 83: 36, 84: 25, 85: 22, 86: 17, 87: 19, 88: 26, 89: 30, 90: 20,
      91: 15, 92: 21, 93: 11, 94: 8, 95: 8, 96: 19, 97: 5, 98: 8, 99: 8, 100: 11,
      101: 11, 102: 8, 103: 3, 104: 9, 105: 5, 106: 4, 107: 7, 108: 3, 109: 6, 110: 3,
      111: 5, 112: 4, 113: 5, 114: 6
    };
    return ayahCounts[surahNum] || 286;
  };

  // Charger les données selon la qirâ'a sélectionnée
  const loadQiraaData = async () => {
    setLoading(true);
    try {
      if (settings.qiraa === 'hafs') {
        const data = await hafsService.getPage(currentPage);
        setPageData(data);
      } else {
        const data = await qiraaService.loadQiraaData(settings.qiraa);
        setQiraaData(data);
        console.log(`Loaded ${settings.qiraa} data:`, data.length, 'ayahs');
      }
    } catch (error) {
      console.error('Error loading qiraa data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Navigation
  const goToNextPage = async () => {
    if (currentPage < 604) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      if (settings.qiraa === 'hafs') {
        const data = await hafsService.getPage(nextPage);
        setPageData(data);
      }
    }
  };

  const goToPreviousPage = async () => {
    if (currentPage > 1) {
      const prevPage = currentPage - 1;
      setCurrentPage(prevPage);
      if (settings.qiraa === 'hafs') {
        const data = await hafsService.getPage(prevPage);
        setPageData(data);
      }
    }
  };

  const goToPage = async (pageNumber: number) => {
    if (pageNumber >= 1 && pageNumber <= 604) {
      setCurrentPage(pageNumber);
      if (settings.qiraa === 'hafs') {
        const data = await hafsService.getPage(pageNumber);
        setPageData(data);
      }
    }
  };

  const goToSurah = async (surahNumber: number, closePanel: boolean = true) => {
    const surah = surahs.find(s => s.number === surahNumber);
    if (surah) {
      await goToPage(surah.pages);
      if (closePanel) {
        setShowAdvancedNav(false);
      }
    }
  };

  // Charger les données au montage et au changement de qirâ'a
  useEffect(() => {
    loadQiraaData();
  }, [settings.qiraa, currentPage]);

  const getQiraaDisplay = () => {
    const info = qiraaService.getQiraaInfo(settings.qiraa);
    return info ? info.nameFr : settings.qiraa;
  };

  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'sm': return 'text-mushaf-sm';
      case 'md': return 'text-mushaf';
      case 'lg': return 'text-mushaf-lg';
      case 'xl': return 'text-mushaf-xl';
      default: return 'text-mushaf-lg';
    }
  };

  // Obtenir la sourate actuelle
  const getCurrentSurah = () => {
    for (let i = surahs.length - 1; i >= 0; i--) {
      if (currentPage >= surahs[i].pages) {
        return surahs[i];
      }
    }
    return surahs[0];
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Chargement de {getQiraaDisplay()}...</p>
        </div>
      </div>
    );
  }

  if (!pageData && settings.qiraa === 'hafs') {
    return (
      <div className="container">
        <div className="error-container">
          <p>Erreur lors du chargement de la page</p>
          <button className="btn btn-primary" onClick={loadQiraaData}>
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  const currentSurah = getCurrentSurah();

  return (
    <div className="container">
      {/* Header */}
      <div className="mushaf-header">
        <div className="header-left">
          <button className="btn btn-secondary" onClick={onBack}>
            <HomeIcon className="icon" />
          </button>
        </div>
        
        <div className="header-center">
          <h2 className="page-title">
            {getQiraaDisplay()} - Page {currentPage} / 604
          </h2>
          <p className="page-info">
            {pageData ? `Juz ${pageData.juz} - ${currentSurah.name}` : ''}
          </p>
        </div>
        
        <div className="header-right">
          <select 
            className="font-size-selector"
            value={fontSize} 
            onChange={(e) => setFontSize(e.target.value as 'sm' | 'md' | 'lg' | 'xl')}
          >
            <option value="sm">صغير متوسط</option>
            <option value="md">متوسط</option>
            <option value="lg">كبير</option>
            <option value="xl">كبير جدا</option>
          </select>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="navigation-buttons" style={{ 
        display: 'flex', 
        gap: '10px', 
        margin: '10px 0', 
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <button 
          className="btn btn-primary"
          onClick={() => setShowAdvancedNav(!showAdvancedNav)}
          style={{ fontSize: '0.9rem' }}
        >
          اذهب
        </button>
      </div>

      {/* Navigation Unifiée - اذهب */}
      {showAdvancedNav && (
        <div className="advanced-navigation" style={{ 
          background: 'white', 
          border: '2px solid #D4AF37', 
          borderRadius: '12px', 
          padding: '15px', 
          margin: '10px 0',
          boxShadow: '0 4px 12px rgba(212, 175, 55, 0.2)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <h3 style={{ color: '#8B4513', fontSize: '1.1rem', margin: 0 }}>
              اذهب الى
            </h3>
            <button className="btn btn-secondary" onClick={() => setShowAdvancedNav(false)}>
              ✕
            </button>
          </div>
          
          {/* Affichage des données actuelles */}
          <div style={{ 
            background: '#FFF9E6', 
            padding: '10px', 
            borderRadius: '8px', 
            marginBottom: '15px',
            border: '1px solid #D4AF37'
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', textAlign: 'center' }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#666', marginBottom: '3px' }}>الصفحة</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#D4AF37' }}>{currentPage}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#666', marginBottom: '3px' }}>السورة</div>
                <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#8B4513' }}>
                  {currentSurah.number}. {currentSurah.name}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#666', marginBottom: '3px' }}>الآية</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#D4AF37' }}>
                  {pageData && pageData.lines.length > 0 && pageData.lines[0].ayahs.length > 0 
                    ? pageData.lines[0].ayahs[0].aya_no 
                    : '-'}
                </div>
              </div>
            </div>
          </div>
          
          {/* Navigation sur une seule ligne */}
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* À gauche : Ayah */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
              <label style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>آية:</label>
              <select
                style={{ 
                  padding: '6px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px',
                  flex: 1,
                  minWidth: '80px'
                }}
                id="ayah-select"
                disabled
                onChange={(e) => {
                  const ayahNum = parseInt(e.target.value);
                  const surahSelect = document.getElementById('surah-select') as HTMLSelectElement;
                  
                  if (ayahNum && surahSelect && surahSelect.value) {
                    const surahNum = parseInt(surahSelect.value);
                    // Navigation vers la sourate (l'ayah sera affichée sur la page)
                    goToSurah(surahNum);
                    setShowAdvancedNav(false);
                  }
                }}
              >
                <option value="">اختر السورة أولا</option>
              </select>
            </div>
            
            {/* Au milieu : Sourate */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 2 }}>
              <label style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>سورة:</label>
              <select
                style={{ 
                  padding: '6px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px',
                  flex: 1,
                  minWidth: '200px'
                }}
                id="surah-select"
                onChange={(e) => {
                  const select = e.target as HTMLSelectElement;
                  const ayahSelect = document.getElementById('ayah-select') as HTMLSelectElement;
                  const surahNum = parseInt(select.value);
                  
                  if (ayahSelect) {
                    if (surahNum) {
                      ayahSelect.disabled = false;
                      // Générer les options d'ayah pour la sourate sélectionnée
                      const maxAyahs = getMaxAyahsForSurah(surahNum);
                      ayahSelect.innerHTML = '<option value="">اختر آية</option>' + 
                        Array.from({length: maxAyahs}, (_, i) => i + 1)
                          .map(num => `<option value="${num}">${num}</option>`)
                          .join('');
                    } else {
                      ayahSelect.disabled = true;
                      ayahSelect.innerHTML = '<option value="">اختر السورة أولا</option>';
                    }
                  }
                  
                  // Navigation automatique vers la sourate sélectionnée SANS fermer le panneau
                  if (surahNum >= 1 && surahNum <= 114) {
                    goToSurah(surahNum, false); // false pour ne pas fermer le panneau
                  }
                }}
              >
                <option value="">اختر سورة</option>
                {surahs.map(surah => (
                  <option key={surah.number} value={surah.number}>
                    {surah.number}. {surah.nameFr}
                  </option>
                ))}
              </select>
            </div>
            
            {/* À droite : Page */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
              <label style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>صفحة:</label>
              <input
                type="number"
                min="1"
                max="604"
                defaultValue={currentPage}
                style={{ 
                  padding: '6px', 
                  border: '1px solid #ddd', 
                  borderRadius: '4px',
                  width: '70px',
                  textAlign: 'center'
                }}
                id="page-input"
                onChange={(e) => {
                  const page = parseInt(e.target.value);
                  if (page >= 1 && page <= 604) {
                    goToPage(page);
                    setShowAdvancedNav(false);
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Contenu */}
      <div className="mushaf-content">
        {settings.qiraa === 'hafs' && pageData ? (
          <div className="page-container" style={{ 
            background: '#FFF9E6', 
            border: '2px solid #D4AF37', 
            borderRadius: '8px', 
            padding: '20px',
            boxShadow: '0 4px 12px rgba(212, 175, 55, 0.2)'
          }}>
            {/* En-tête de page */}
            <div style={{ 
              textAlign: 'center', 
              marginBottom: '20px', 
              borderBottom: '2px solid #D4AF37', 
              paddingBottom: '10px' 
            }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#8B4513' }}>
                {currentSurah.name} - {currentSurah.nameFr}
              </div>
              <div style={{ fontSize: '1rem', color: '#666' }}>
                Page {currentPage} - Juz {pageData.juz}
              </div>
            </div>

            {/* Lignes du Coran */}
            {pageData.lines.map((line, index) => (
              <div key={index} className="quran-line" style={{ 
                marginBottom: '15px', 
                padding: '10px',
                background: 'white',
                borderRadius: '4px',
                border: '1px solid #F0E6D2'
              }}>
                <div className={`font-mushaf ${getFontSizeClass()}`} style={{ 
                  textAlign: 'justify',
                  lineHeight: '2.5',
                  direction: 'rtl',
                  fontSize: fontSize === 'xl' ? '2rem' : fontSize === 'lg' ? '1.8rem' : fontSize === 'md' ? '1.5rem' : '1.3rem'
                }}>
                  {line.text}
                </div>
                
                {/* Plus de badges de numéros d'ayah */}
              </div>
            ))}
          </div>
        ) : (
          <div className="page-container">
            <div className="qiraa-placeholder">
              <h3>{getQiraaDisplay()}</h3>
              <p>Mode de lecture en cours de développement...</p>
              <p>Données chargées: {qiraaData.length} ayahs</p>
              <div className="debug-info">
                <p>Qiraa: {settings.qiraa}</p>
                <p>Page: {currentPage}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="mushaf-navigation">
        <button 
          className="btn btn-secondary"
          onClick={goToPreviousPage}
          disabled={currentPage <= 1}
        >
          <ChevronLeftIcon className="icon" />
          Previous
        </button>
        
        <div className="page-jump">
          <input
            type="number"
            min="1"
            max="604"
            value={currentPage}
            onChange={(e) => {
              const page = parseInt(e.target.value);
              if (page >= 1 && page <= 604) {
                goToPage(page);
              }
            }}
            className="page-input"
          />
        </div>
        
        <button 
          className="btn btn-secondary"
          onClick={goToNextPage}
          disabled={currentPage >= 604}
        >
          Next
          <ChevronLeftIcon className="icon" />
        </button>
      </div>
    </div>
  );
};

export default QuranReader;
