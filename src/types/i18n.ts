export type SupportedLanguage =
  | 'en'
  | 'hi'
  | 'mr'
  | 'ml'
  | 'bn'
  | 'ta'
  | 'te'
  | 'kn'
  | 'gu'
  | 'pa'
  | 'as';

export interface LanguageOption {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  script: string;
  isReady: boolean;
}

export interface TranslationDictionary {
  appTagline: string;
  introSubtitle: string;
  chooseLanguage: string;
  selectPrompt: string;
  continueAction: string;
  navExplore: string;
  navPlaces: string;
  navCompare: string;
  navSaved: string;
  searchLabel: string;
  searchPlaceholder: string;
  curiosityHeader: string;
  citiesInMotion: string;
  livingWithLandscape: string;
  placesShapedByTourism: string;
  beyondCities: string;
  aainaInsightBadge: string;
  sourcesBadge: string;
  dataGapsNotice: string;
  tensionTitle: string;
  opportunitiesTitle: string;
  officialDataNote: string;
  compareHeader: string;
  savedPlacesHeader: string;
  noSavedPlaces: string;
  lookCloser: string;
  backToPlaces: string;
  evidenceFlow: string;
}
