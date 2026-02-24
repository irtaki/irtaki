// Service pour les données Hafs avec indexation occidentale

export interface HafsAyah {
  id: number;
  jozz: number;
  page: number;
  sura_no: number;
  sura_name_en: string;
  sura_name_ar: string;
  line_start: number;
  line_end: number;
  aya_no: number;
  aya_text: string;
  aya_text_emlaey: string;
}

export type MushafPage = {
  pageNumber: number;
  lines: Array<{
    lineNumber: number;
    ayahs: HafsAyah[];
    text: string;
  }>;
  surahs: number[];
  juz: number;
};

class HafsService {
  private data: HafsAyah[] = [];
  private loaded = false;

  // Charger toutes les données Hafs
  async loadHafsData(): Promise<void> {
    if (this.loaded) return;

    try {
      const response = await fetch(encodeURI("/data/quran/hafsligne/UthmanicHafs_v2-0 data/hafsData_v2-0.json"));
      if (!response.ok) {
        throw new Error('Failed to load Hafs data');
      }
      this.data = await response.json();
      this.loaded = true;
      console.log(`Loaded ${this.data.length} Hafs ayahs`);
    } catch (error) {
      console.error('Error loading Hafs data:', error);
      throw error;
    }
  }

  // Obtenir une page spécifique avec 15 lignes
  async getPage(pageNumber: number): Promise<MushafPage | null> {
    await this.loadHafsData();

    if (pageNumber < 1 || pageNumber > 604) {
      return null;
    }

    // Filtrer les ayahs pour cette page
    const pageAyahs = this.data.filter(ayah => ayah.page === pageNumber);
    
    // Gérer les 2 premières pages spéciales
    const maxLines = pageNumber <= 2 ? 13 : 15;
    
    // Organiser par lignes
    const lines: MushafPage['lines'] = [];
    
    for (let lineNum = 1; lineNum <= maxLines; lineNum++) {
      const lineAyahs = pageAyahs.filter(ayah => 
        ayah.line_start <= lineNum && ayah.line_end >= lineNum
      );
      
      if (lineAyahs.length > 0) {
        lines.push({
          lineNumber: lineNum,
          ayahs: lineAyahs,
          text: this.combineLineText(lineAyahs, lineNum)
        });
      }
    }

    // Obtenir les sourates de cette page
    const surahs = [...new Set(pageAyahs.map(ayah => ayah.sura_no))];
    
    // Obtenir le juz
    const juz = pageAyahs.length > 0 ? pageAyahs[0].jozz : 1;

    return {
      pageNumber,
      lines,
      surahs,
      juz
    };
  }

  // Combiner le texte d'une ligne
  private combineLineText(ayahs: HafsAyah[], lineNumber: number): string {
    return ayahs
      .filter(ayah => ayah.line_start <= lineNumber && ayah.line_end >= lineNumber)
      .map(ayah => {
        // Convertir les chiffres arabo-indo en chiffres occidentaux DANS LE TEXTE ORIGINAL
        let cleanText = this.convertArabicNumbers(ayah.aya_text);
        
        // Supprimer TOUT ce qui est entre parenthèses: (1), (abc), (1 2), etc.
        cleanText = cleanText.replace(/\s*\([^)]*\)\s*$/g, '');
        
        // Supprimer les numéros standards multiples: 1, 1 2, etc.
        cleanText = cleanText.replace(/\s*\d+(?:\s+\d+)*\s*$/g, '');
        
        // Supprimer les numéros arabes multiples: ١, ١ ٢, etc.
        cleanText = cleanText.replace(/\s*[٠١٢٣٤٥٦٧٨٩]+(?:\s+[٠١٢٣٤٥٦٧٨٩]+)*\s*$/g, '');
        
        // Garder uniquement les symboles de fin d'ayah comme ۝
        cleanText = cleanText.replace(/\s*([۝۞۩]+)\s*$/g, '$1');
        
        // Nettoyer les espaces en trop
        cleanText = cleanText.trim();
        
        // Conversion finale pour être certain
        cleanText = this.convertArabicNumbers(cleanText);
        
        return cleanText;
      })
      .join(' ');
  }

  // Convertir les chiffres arabo-indo en chiffres occidentaux
  private convertArabicNumbers(text: string): string {
    console.log('Texte avant conversion:', text);
    
    const arabicToWestern: { [key: string]: string } = {
      '٠': '0',
      '١': '1', 
      '٢': '2',
      '٣': '3',
      '٤': '4',
      '٥': '5',
      '٦': '6',
      '٧': '7',
      '٨': '8',
      '٩': '9'
    };
    
    let convertedText = text;
    
    // Conversion plus agressive avec remplacement global
    Object.entries(arabicToWestern).forEach(([arabic, western]) => {
      const regex = new RegExp(arabic, 'g');
      convertedText = convertedText.replace(regex, western);
      console.log(`Remplacement ${arabic} → ${western}:`, convertedText.includes(arabic) ? 'NON' : 'OK');
    });
    
    console.log('Texte après conversion:', convertedText);
    return convertedText;
  }

  // Navigation entre pages
  async getFirstPage(): Promise<MushafPage | null> {
    return this.getPage(1);
  }

  async getLastPage(): Promise<MushafPage | null> {
    return this.getPage(604);
  }

  async getNextPage(currentPage: number): Promise<MushafPage | null> {
    return this.getPage(currentPage + 1);
  }

  async getPreviousPage(currentPage: number): Promise<MushafPage | null> {
    return this.getPage(currentPage - 1);
  }

  // Obtenir une ayah spécifique
  async getAyah(surahNumber: number, ayahNumber: number): Promise<HafsAyah | null> {
    await this.loadHafsData();
    
    return this.data.find(ayah => 
      ayah.sura_no === surahNumber && ayah.aya_no === ayahNumber
    ) || null;
  }

  // Obtenir la page d'une ayah
  async getAyahPage(surahNumber: number, ayahNumber: number): Promise<number | null> {
    const ayah = await this.getAyah(surahNumber, ayahNumber);
    return ayah ? ayah.page : null;
  }

  // Obtenir les informations d'une sourate
  getSurahInfo(surahNumber: number): {
    id: number;
    name: string;
    englishName: string;
    startPage: number;
    endPage: number;
    totalAyahs: number;
  } | null {
    const surahAyahs = this.data.filter(ayah => ayah.sura_no === surahNumber);
    
    if (surahAyahs.length === 0) return null;
    
    const startPage = Math.min(...surahAyahs.map(ayah => ayah.page));
    const endPage = Math.max(...surahAyahs.map(ayah => ayah.page));
    const totalAyahs = Math.max(...surahAyahs.map(ayah => ayah.aya_no));
    
    return {
      id: surahNumber,
      name: surahAyahs[0].sura_name_ar,
      englishName: surahAyahs[0].sura_name_en,
      startPage,
      endPage,
      totalAyahs
    };
  }

  // Obtenir tous les noms des sourates
  getAllSurahs(): Array<{
    id: number;
    name: string;
    englishName: string;
  }> {
    const uniqueSurahs = new Map();
    
    this.data.forEach(ayah => {
      if (!uniqueSurahs.has(ayah.sura_no)) {
        uniqueSurahs.set(ayah.sura_no, {
          id: ayah.sura_no,
          name: ayah.sura_name_ar,
          englishName: ayah.sura_name_en
        });
      }
    });
    
    return Array.from(uniqueSurahs.values()).sort((a, b) => a.id - b.id);
  }
}

export const hafsService = new HafsService();
