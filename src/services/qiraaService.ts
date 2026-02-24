// Service pour gérer les différentes qirâ'at

export type QiraaType = 'hafs' | 'warsh' | 'qalon' | 'other';

export interface QiraaInfo {
  id: QiraaType;
  name: string;
  nameFr: string;
  description: string;
  dataPath: string;
  fontPath: string;
}

class QiraaService {
  private qiraaData: Map<QiraaType, QiraaInfo> = new Map([
    ['hafs', {
      id: 'hafs',
      name: 'حفص عن عاصم',
      nameFr: 'Hafs an Asim',
      description: 'Lecture la plus répandue',
      dataPath: '/data/quran/hafsligne/UthmanicHafs_v2-0 data/hafsData_v2-0.json',
      fontPath: '/data/quran/hafsligne/UthmanicHafs_v2-0 font/naskh_uthmani.ttf'
    }],
    ['warsh', {
      id: 'warsh',
      name: 'ورش عن نافع',
      nameFr: 'Warsh an Nafi',
      description: 'Principale en Afrique du Nord',
      dataPath: '/data/quran/warshligne/data/warshData_v2-1.json',
      fontPath: '/data/quran/warshligne/font/maghribi_mabsut.ttf'
    }],
    ['qalon', {
      id: 'qalon',
      name: 'قالون عن نافع',
      nameFr: 'Qalun an Nafi',
      description: 'Lecture médinoise',
      dataPath: '/data/quran/qalonligne/UthmanicQaloun_v2-1 data/QalounData_v2-1.json',
      fontPath: '/data/quran/qalonligne/UthmanicQaloun_v2-1 font/qalonFont.ttf'
    }],
    ['other', {
      id: 'other',
      name: 'قراءات أخرى',
      nameFr: 'Autres lectures',
      description: 'Autres variantes de récitation',
      dataPath: '',
      fontPath: ''
    }]
  ]);

  // Obtenir les informations d'une qirâ'a
  getQiraaInfo(qiraa: QiraaType): QiraaInfo | null {
    return this.qiraaData.get(qiraa) || null;
  }

  // Obtenir toutes les qirâ'at disponibles
  getAllQiraat(): QiraaInfo[] {
    return Array.from(this.qiraaData.values());
  }

  // Vérifier si une qirâ'a est disponible
  isQiraaAvailable(qiraa: QiraaType): boolean {
    return this.qiraaData.has(qiraa);
  }

  // Obtenir le chemin des données pour une qirâ'a
  getDataPath(qiraa: QiraaType): string {
    const info = this.getQiraaInfo(qiraa);
    return info ? info.dataPath : '';
  }

  // Obtenir le chemin de la police pour une qirâ'a
  getFontPath(qiraa: QiraaType): string {
    const info = this.getQiraaInfo(qiraa);
    return info ? info.fontPath : '';
  }

  // Charger les données d'une qirâ'a spécifique
  async loadQiraaData(qiraa: QiraaType): Promise<any[]> {
    const info = this.getQiraaInfo(qiraa);
    if (!info || !info.dataPath) {
      throw new Error(`Qiraa ${qiraa} not available`);
    }

    try {
      const response = await fetch(encodeURI(info.dataPath));
      if (!response.ok) {
        throw new Error(`Failed to load ${qiraa} data: ${response.status}`);
      }
      const data = await response.json();
      console.log(`Loaded ${qiraa} data:`, data.length, 'ayahs');
      return data;
    } catch (error) {
      console.error(`Error loading ${qiraa} data:`, error);
      throw error;
    }
  }
}

export const qiraaService = new QiraaService();
