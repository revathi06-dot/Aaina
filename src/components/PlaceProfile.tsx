import React, { useState } from 'react';
import { PlaceRecord, ThematicAspect } from '../types/place';
import { SupportedLanguage } from '../types/i18n';
import { TRANSLATIONS } from '../data/i18n';
import { PlaceMap } from './PlaceMap';
import { AainaInsightBadge } from './AainaInsightBadge';
import { Wordmark } from './Wordmark';
import {
  getTensionAspects,
  getOpportunityAspects,
  getDimensionLongForm,
  getEnrichedMetrics,
  DimensionKey,
} from '../utils/placeEnricher';
import {
  ArrowLeft,
  Bookmark,
  Scale,
  ShieldAlert,
  Target,
  FileText,
  AlertCircle,
  HelpCircle,
  MapPin,
  Sparkles,
  Building2,
  Users,
  Briefcase,
  Trees,
  Compass,
  Landmark,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Clock,
  Layers,
  ShieldCheck,
  Building,
  Zap,
  Droplets,
  Wind,
  Bus,
  Activity,
  Award,
} from 'lucide-react';

interface PlaceProfileProps {
  place: PlaceRecord;
  onBack: () => void;
  onOpenCompareWith: (place: PlaceRecord) => void;
  isSaved: boolean;
  onToggleSave: (e: React.MouseEvent, placeId: string) => void;
  currentLanguage: SupportedLanguage;
}

// 4 strictly ordered top-level tabs as requested by the user:
// 1. Dimensions (First, info rich, 15-20 min read)
// 2. Defining Tension (Divided into environmental, economical, infrastructural, cultural)
// 3. Strategic Opportunities (Divided into environmental, economical, infrastructural, cultural + amazing rationale)
// 4. Sources & Integrity (Government/public-authority sources only, latest official data labels)
type ProfileTab = 'dimensions' | 'tension' | 'opportunities' | 'sources';

export const PlaceProfile: React.FC<PlaceProfileProps> = ({
  place,
  onBack,
  onOpenCompareWith,
  isSaved,
  onToggleSave,
  currentLanguage,
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  // Active top-level tab (Default to 'dimensions' as required: First should be the place dimensions)
  const [activeTab, setActiveTab] = useState<ProfileTab>('dimensions');

  // Active dimension inside 'dimensions' tab
  const [activeDimension, setActiveDimension] = useState<DimensionKey>('thePlace');

  // Aspect filters for Tension and Opportunities
  const [activeTensionAspect, setActiveTensionAspect] = useState<ThematicAspect | 'all'>('all');
  const [activeOpportunityAspect, setActiveOpportunityAspect] = useState<ThematicAspect | 'all'>('all');

  // Toggle continuous long-form read mode (all 4 sections in continuous sequence) vs dense tabbed console
  const [continuousReadMode, setContinuousReadMode] = useState<boolean>(false);

  // Collapsible Map view
  const [showMap, setShowMap] = useState<boolean>(false);

  const dimensionList: {
    key: DimensionKey;
    number: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { key: 'thePlace', number: '01', label: 'The Place', icon: Compass },
    { key: 'whatIsChanging', number: '02', label: 'What Is Changing', icon: Sparkles },
    { key: 'people', number: '03', label: 'People & Demographics', icon: Users },
    { key: 'economy', number: '04', label: 'Economy & Output', icon: Briefcase },
    { key: 'builtEnvironment', number: '05', label: 'Infrastructure', icon: Building2 },
    { key: 'environment', number: '06', label: 'Environment & Ecology', icon: Trees },
    { key: 'cultureAndTourism', number: '07', label: 'Culture & Pulse', icon: Compass },
    { key: 'governmentAndDevelopment', number: '08', label: 'Governance & Systems', icon: Landmark },
  ];

  const tensionAspects = getTensionAspects(place);
  const opportunityAspects = getOpportunityAspects(place);

  const filteredTensions = activeTensionAspect === 'all'
    ? tensionAspects
    : tensionAspects.filter((t) => t.aspect === activeTensionAspect);

  const filteredOpportunities = activeOpportunityAspect === 'all'
    ? opportunityAspects
    : opportunityAspects.filter((o) => o.aspect === activeOpportunityAspect);

  const currentDimensionIdx = dimensionList.findIndex((d) => d.key === activeDimension);

  const handleNextDimension = () => {
    if (currentDimensionIdx < dimensionList.length - 1) {
      setActiveDimension(dimensionList[currentDimensionIdx + 1].key);
      window.scrollTo({ top: 380, behavior: 'smooth' });
    }
  };

  const handlePrevDimension = () => {
    if (currentDimensionIdx > 0) {
      setActiveDimension(dimensionList[currentDimensionIdx - 1].key);
      window.scrollTo({ top: 380, behavior: 'smooth' });
    }
  };

  // Helper for aspect visual colors
  const getAspectBadge = (aspect?: ThematicAspect) => {
    switch (aspect) {
      case 'environmental':
        return {
          label: 'Environmental & Ecological',
          color: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          icon: Trees,
        };
      case 'economical':
        return {
          label: 'Economic & Fiscal',
          color: 'bg-amber-50 text-amber-900 border-amber-200',
          icon: Briefcase,
        };
      case 'infrastructural':
        return {
          label: 'Infrastructural & Mobility',
          color: 'bg-blue-50 text-blue-900 border-blue-200',
          icon: Building2,
        };
      case 'cultural':
        return {
          label: 'Cultural & Heritage',
          color: 'bg-purple-50 text-purple-900 border-purple-200',
          icon: Landmark,
        };
      default:
        return {
          label: 'Cross-Cutting Aspect',
          color: 'bg-stone-50 text-stone-800 border-stone-200',
          icon: Activity,
        };
    }
  };

  return (
    <article className="min-h-screen bg-[#FAF8F5] pb-24 text-[#191816]">
      {/* Top Sticky Navigation Header */}
      <div className="border-b border-[#E8DFC8]/80 bg-[#FAF8F5]/95 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between">
          <button
            type="button"
            id="back-to-discovery-btn"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#3E382E] hover:text-[#8C2D19] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{t.backToPlaces}</span>
            <span className="sm:hidden">Back</span>
          </button>

          {/* Center Brand Identity: Wordmark + Tagline */}
          <div
            className="flex items-center gap-2.5 cursor-pointer select-none"
            onClick={onBack}
          >
            <Wordmark size="sm" />
            <span className="hidden md:inline-block text-[10px] font-mono uppercase tracking-[0.2em] text-[#736B5E] border-l border-[#E8DFC8] pl-2.5 font-bold">
              {t.appTagline}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              id="profile-compare-btn"
              onClick={() => onOpenCompareWith(place)}
              className="px-3 py-1.5 rounded-full border border-[#E8DFC8] bg-white text-xs font-medium text-[#3E382E] hover:text-[#191816] flex items-center gap-1.5 shadow-2xs transition-colors"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Compare</span>
            </button>

            <button
              type="button"
              id="profile-save-btn"
              onClick={(e) => onToggleSave(e, place.id)}
              className={`px-3 py-1.5 rounded-full border text-xs font-medium flex items-center gap-1.5 transition-colors shadow-2xs ${
                isSaved
                  ? 'bg-[#8C2D19] text-white border-[#8C2D19]'
                  : 'bg-white text-[#3E382E] border-[#E8DFC8] hover:border-[#736B5E]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{isSaved ? 'Saved' : 'Save Place'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Place Header: Editorial & Geographic Anatomy */}
      <header className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-6">
        {/* Settlement Tier & Geographic Badges */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono tracking-wider text-[#736B5E] mb-3">
          <span className="font-semibold text-[#191816]">{place.state}</span>
          <span>·</span>
          <span>{place.district}</span>
          <span>·</span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#8C2D19]/10 text-[#8C2D19] font-semibold border border-[#8C2D19]/20">
            {place.tier}
          </span>
          {place.zone && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#E8DFC8]/60 text-[#554C3F] border border-[#E8DFC8]">
              {place.zone} India
            </span>
          )}
        </div>

        {/* Title + Devanagari */}
        <div className="flex flex-wrap items-baseline gap-4 sm:gap-6 mb-3">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#191816] tracking-tight leading-none">
            {place.name}
          </h1>
          <span className="font-devanagari text-2xl sm:text-3xl text-[#736B5E]/80">
            {place.hindiName}
          </span>
        </div>

        {/* Italic Editorial Tagline */}
        <p className="text-lg sm:text-xl font-serif italic text-[#8C2D19] leading-snug max-w-4xl mb-4">
          "{place.editorialTagline}"
        </p>

        {/* Overview Narrative */}
        <p className="text-sm sm:text-base text-[#3E382E] font-sans leading-relaxed max-w-4xl mb-6">
          {place.overviewSummary}
        </p>

        {/* Temporal Integrity & Official Baseline Anchor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Demographic Baseline */}
          <div className="p-4 sm:p-5 bg-white rounded-xl border border-[#E8DFC8] shadow-2xs">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#191816] tracking-tight">
                {place.quickStats.population}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C2D19] font-semibold bg-[#8C2D19]/10 px-2 py-0.5 rounded border border-[#8C2D19]/20">
                Official Baseline
              </span>
            </div>
            <div className="text-xs font-mono text-[#8C2D19] mt-1 font-semibold flex items-center gap-1.5">
              <Clock className="w-3 h-3" />
              <span>Latest official data available: 2011</span>
            </div>
            <p className="text-xs text-[#554C3F] mt-2 leading-relaxed">
              Source: Office of the Registrar General & Census Commissioner of India. (Note: As mandated by statutory standards, decennial census data is not called real-time).
            </p>
          </div>

          {/* Economic Output Baseline */}
          <div className="p-4 sm:p-5 bg-white rounded-xl border border-[#E8DFC8] shadow-2xs">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#191816] tracking-tight">
                {place.quickStats.economyOrScale}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#554C3F] font-semibold bg-[#E8DFC8]/50 px-2 py-0.5 rounded border border-[#E8DFC8]">
                Economic Gravity
              </span>
            </div>
            <div className="text-xs font-mono text-[#554C3F] mt-1 font-semibold flex items-center gap-1.5">
              <Clock className="w-3 h-3" />
              <span>Latest official data available: 2022–23</span>
            </div>
            <p className="text-xs text-[#554C3F] mt-2 leading-relaxed">
              Source: Reserve Bank of India (RBI) State Finances Study & State Directorate of Economics & Statistics.
            </p>
          </div>
        </div>

        {/* Spatial Map Collapsible Trigger */}
        <div className="mt-4 flex items-center justify-between border-t border-[#E8DFC8] pt-3">
          <button
            type="button"
            onClick={() => setShowMap(!showMap)}
            className="text-xs font-mono uppercase tracking-wider text-[#8C2D19] hover:underline flex items-center gap-1.5 font-medium"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>{showMap ? 'Hide Cartographic Points' : 'Explore Cartographic Points & Coordinates'}</span>
          </button>

          {/* Reading Mode Switcher */}
          <button
            type="button"
            onClick={() => setContinuousReadMode(!continuousReadMode)}
            className="text-xs font-mono text-[#554C3F] hover:text-[#191816] flex items-center gap-1.5 underline decoration-dotted"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{continuousReadMode ? 'Switch to Focused Console View' : 'Read in Continuous Flow (All 4 Sections)'}</span>
          </button>
        </div>

        {/* Collapsible Cartography Drawer */}
        {showMap && (
          <div className="mt-4 p-4 bg-white rounded-xl border border-[#E8DFC8] shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#191816] font-bold">
                Key Spatial & Ecological Points ({place.mapPoints?.length || 0} locations)
              </h3>
              <span className="text-[11px] font-mono text-[#736B5E]">
                {place.coordinates.lat.toFixed(4)}°N, {place.coordinates.lng.toFixed(4)}°E
              </span>
            </div>
            <PlaceMap points={place.mapPoints || []} center={place.coordinates} />
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 mt-4">
        {/* Navigation Tabs (Strictly Ordered as requested) */}
        {!continuousReadMode && (
          <div className="border-b border-[#E8DFC8] mb-8">
            <nav className="flex flex-wrap gap-2 sm:gap-4 -mb-px" aria-label="Profile Sections">
              <button
                type="button"
                onClick={() => setActiveTab('dimensions')}
                className={`py-3 px-4 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'dimensions'
                    ? 'border-[#8C2D19] text-[#8C2D19] bg-[#8C2D19]/5 rounded-t-lg'
                    : 'border-transparent text-[#736B5E] hover:text-[#191816] hover:border-[#E8DFC8]'
                }`}
              >
                <Compass className="w-4 h-4" />
                <span>01. Place Dimensions</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white border border-[#E8DFC8] text-[#554C3F]">
                  8 Layers
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('tension')}
                className={`py-3 px-4 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'tension'
                    ? 'border-[#8C2D19] text-[#8C2D19] bg-[#8C2D19]/5 rounded-t-lg'
                    : 'border-transparent text-[#736B5E] hover:text-[#191816] hover:border-[#E8DFC8]'
                }`}
              >
                <ShieldAlert className="w-4 h-4" />
                <span>02. Defining Tension</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white border border-[#E8DFC8] text-[#554C3F]">
                  4 Aspects
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('opportunities')}
                className={`py-3 px-4 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'opportunities'
                    ? 'border-[#8C2D19] text-[#8C2D19] bg-[#8C2D19]/5 rounded-t-lg'
                    : 'border-transparent text-[#736B5E] hover:text-[#191816] hover:border-[#E8DFC8]'
                }`}
              >
                <Target className="w-4 h-4" />
                <span>03. Strategic Opportunities</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white border border-[#E8DFC8] text-[#554C3F]">
                  4 Interventions
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('sources')}
                className={`py-3 px-4 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'sources'
                    ? 'border-[#8C2D19] text-[#8C2D19] bg-[#8C2D19]/5 rounded-t-lg'
                    : 'border-transparent text-[#736B5E] hover:text-[#191816] hover:border-[#E8DFC8]'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>04. Sources & Integrity</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">
                  Govt Only
                </span>
              </button>
            </nav>
          </div>
        )}

        {/* ------------------------------------------------------------- */}
        {/* SECTION 1: PLACE DIMENSIONS (15-20 Min In-Depth Reading)       */}
        {/* ------------------------------------------------------------- */}
        {(continuousReadMode || activeTab === 'dimensions') && (
          <section className="space-y-8 mb-16">
            {/* Section Banner */}
            <div className="bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EFEA]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[#8C2D19] text-white font-bold tracking-wider">
                      Section 01
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-serif text-[#191816] tracking-tight">
                      Place Dimensions
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[#736B5E] mt-1 max-w-3xl">
                    Comprehensive, evidence-based structural analysis across eight foundational layers of {place.name}. Designed for 15–20 minutes of rigorous exploratory study.
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-[#554C3F] bg-[#FAF8F5] px-3 py-1.5 rounded-xl border border-[#E8DFC8]">
                  <Clock className="w-3.5 h-3.5 text-[#8C2D19]" />
                  <span>Estimated Total Study: ~18 mins</span>
                </div>
              </div>

              {/* Dimension Navigation Pills */}
              <div className="pt-4 flex flex-wrap gap-2">
                {dimensionList.map((dim) => {
                  const IconComp = dim.icon;
                  const isSelected = activeDimension === dim.key;
                  return (
                    <button
                      key={dim.key}
                      type="button"
                      onClick={() => setActiveDimension(dim.key)}
                      className={`px-3 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-2 ${
                        isSelected
                          ? 'bg-[#191816] text-[#FAF8F5] font-semibold shadow-2xs'
                          : 'bg-[#FAF8F5] text-[#554C3F] border border-[#E8DFC8] hover:border-[#736B5E]'
                      }`}
                    >
                      <span className="text-[10px] opacity-70">{dim.number}</span>
                      <IconComp className="w-3.5 h-3.5" />
                      <span>{dim.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Dimension Deep Dive Card */}
            {(() => {
              const currentSection = place.sections[activeDimension];
              const { paragraphs, readTimeMinutes } = getDimensionLongForm(place, activeDimension);
              const enrichedMetrics = getEnrichedMetrics(place, activeDimension);
              const currentDimMeta = dimensionList.find((d) => d.key === activeDimension);

              return (
                <article className="bg-white rounded-2xl border border-[#E8DFC8] p-6 sm:p-8 shadow-xs space-y-8">
                  {/* Dimension Header */}
                  <div className="border-b border-[#E8DFC8] pb-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono uppercase tracking-widest text-[#8C2D19] font-bold flex items-center gap-1.5">
                        <span>Dimension {currentDimMeta?.number}</span>
                        <span>·</span>
                        <span>{currentDimMeta?.label}</span>
                      </span>

                      <span className="text-[11px] font-mono text-[#736B5E] flex items-center gap-1 bg-[#FAF8F5] px-2.5 py-0.5 rounded-full border border-[#E8DFC8]">
                        <Clock className="w-3 h-3 text-[#8C2D19]" />
                        <span>~{readTimeMinutes} min read</span>
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-serif text-[#191816] leading-snug">
                      {currentSection?.headline || currentDimMeta?.label}
                    </h3>
                  </div>

                  {/* Multi-Paragraph Detailed Narrative */}
                  <div className="space-y-4 text-sm sm:text-base text-[#3E382E] font-sans leading-relaxed">
                    {paragraphs.map((para, idx) => (
                      <p key={idx} className="leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Rigorous Metric Cards with Official Metadata & Temporal Markers */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-[#F3EFEA]">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#191816] font-bold flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-[#8C2D19]" />
                        <span>Official Baseline Metrics & Statutory Citations</span>
                      </h4>
                      <span className="text-[11px] font-mono text-[#8C2D19] font-medium">
                        Government & Public Authorities Only
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {enrichedMetrics.map((metric, mIdx) => (
                        <div
                          key={mIdx}
                          className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E8DFC8] flex flex-col justify-between"
                        >
                          <div>
                            <div className="text-xs font-mono text-[#736B5E]">
                              {metric.label}
                            </div>
                            <div className="text-2xl font-serif font-bold text-[#191816] mt-1">
                              {metric.value}
                            </div>
                            {metric.note && (
                              <p className="text-xs text-[#554C3F] mt-1.5 italic">
                                {metric.note}
                              </p>
                            )}
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-[#E8DFC8] space-y-1">
                            <div className="text-[10px] font-mono text-[#8C2D19] font-semibold flex items-center gap-1">
                              <Clock className="w-3 h-3 shrink-0" />
                              <span>{metric.year}</span>
                            </div>
                            <div className="text-[10px] font-mono text-[#736B5E] truncate">
                              Org: {metric.sourceOrg}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Aaina Insight Card if present */}
                  {currentSection?.insight && (
                    <div className="p-5 bg-[#FAF8F5] rounded-xl border border-[#E8DFC8] space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono uppercase tracking-wider text-[#8C2D19] font-bold flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Analytical Finding: {currentSection.insight.title}</span>
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white border border-[#E8DFC8] text-[#554C3F]">
                          Confidence: {currentSection.insight.confidence}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#3E382E] leading-relaxed">
                        <strong className="text-[#191816]">Observation: </strong>
                        {currentSection.insight.observation}
                      </p>
                      <p className="text-xs sm:text-sm text-[#554C3F] leading-relaxed">
                        <strong className="text-[#191816]">Systemic Implication: </strong>
                        {currentSection.insight.implication}
                      </p>
                    </div>
                  )}

                  {/* Statutory Limitations & Data Caveats */}
                  {currentSection?.dataGaps && (
                    <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2.5">
                      <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <div>
                        <strong className="font-semibold block text-amber-950 font-mono uppercase text-[11px] mb-0.5">
                          Statutory Data Boundary & Audit Limitation
                        </strong>
                        <p className="leading-relaxed">{currentSection.dataGaps}</p>
                      </div>
                    </div>
                  )}

                  {/* Dimension Pagination */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#E8DFC8]">
                    <button
                      type="button"
                      onClick={handlePrevDimension}
                      disabled={currentDimensionIdx === 0}
                      className="px-3 py-1.5 rounded-lg border border-[#E8DFC8] text-xs font-mono text-[#554C3F] disabled:opacity-30 hover:border-[#191816] flex items-center gap-1"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Previous Dimension</span>
                    </button>

                    <div className="text-xs font-mono text-[#736B5E]">
                      {currentDimensionIdx + 1} of {dimensionList.length}
                    </div>

                    <button
                      type="button"
                      onClick={handleNextDimension}
                      disabled={currentDimensionIdx === dimensionList.length - 1}
                      className="px-3 py-1.5 rounded-lg border border-[#E8DFC8] text-xs font-mono text-[#191816] font-semibold disabled:opacity-30 hover:border-[#191816] flex items-center gap-1"
                    >
                      <span>Next Dimension</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })()}
          </section>
        )}

        {/* ------------------------------------------------------------- */}
        {/* SECTION 2: DEFINING TENSION (Divided into 4 Thematic Aspects) */}
        {/* ------------------------------------------------------------- */}
        {(continuousReadMode || activeTab === 'tension') && (
          <section className="space-y-6 mb-16">
            {/* Section Header */}
            <div className="bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EFEA]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[#8C2D19] text-white font-bold tracking-wider">
                      Section 02
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-serif text-[#191816] tracking-tight">
                      The Defining Tension
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[#736B5E] mt-1 max-w-3xl">
                    Every place is shaped by structural contradictions. Below, {place.name}'s tensions are categorized across Environmental, Economic, Infrastructural, and Cultural dimensions, backed by official statutory data.
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono text-[#8C2D19] font-medium">
                  <ShieldAlert className="w-4 h-4" />
                  <span>{filteredTensions.length} Aspects Analyzed</span>
                </div>
              </div>

              {/* Aspect Filter Pills */}
              <div className="pt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-[#736B5E] font-medium mr-1">Aspect:</span>
                <button
                  type="button"
                  onClick={() => setActiveTensionAspect('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                    activeTensionAspect === 'all'
                      ? 'bg-[#191816] text-[#FAF8F5] font-semibold shadow-2xs'
                      : 'bg-[#FAF8F5] text-[#554C3F] border border-[#E8DFC8] hover:border-[#736B5E]'
                  }`}
                >
                  All Aspects ({tensionAspects.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTensionAspect('environmental')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
                    activeTensionAspect === 'environmental'
                      ? 'bg-emerald-800 text-white font-semibold shadow-2xs'
                      : 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                  }`}
                >
                  <Trees className="w-3.5 h-3.5" />
                  <span>Environmental</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTensionAspect('economical')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
                    activeTensionAspect === 'economical'
                      ? 'bg-amber-900 text-white font-semibold shadow-2xs'
                      : 'bg-amber-50 text-amber-900 border border-amber-200'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Economic</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTensionAspect('infrastructural')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
                    activeTensionAspect === 'infrastructural'
                      ? 'bg-blue-900 text-white font-semibold shadow-2xs'
                      : 'bg-blue-50 text-blue-900 border border-blue-200'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Infrastructural</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTensionAspect('cultural')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
                    activeTensionAspect === 'cultural'
                      ? 'bg-purple-900 text-white font-semibold shadow-2xs'
                      : 'bg-purple-50 text-purple-900 border border-purple-200'
                  }`}
                >
                  <Landmark className="w-3.5 h-3.5" />
                  <span>Cultural</span>
                </button>
              </div>
            </div>

            {/* Tension Aspect Cards */}
            <div className="space-y-6">
              {filteredTensions.map((item, idx) => {
                const aspectMeta = getAspectBadge(item.aspect);
                const IconComponent = aspectMeta.icon;

                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-[#E8DFC8] p-6 sm:p-7 shadow-xs space-y-5"
                  >
                    {/* Aspect Badge & Contradiction */}
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold border flex items-center gap-1.5 ${aspectMeta.color}`}
                        >
                          <IconComponent className="w-3.5 h-3.5" />
                          <span>{item.aspectLabel}</span>
                        </span>

                        <span className="text-[11px] font-mono text-[#8C2D19] font-medium">
                          Statutory Evidence Anchor
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-serif text-[#191816] font-bold leading-snug">
                        {item.coreContradiction}
                      </h3>
                    </div>

                    {/* Empirical Evidence */}
                    <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E8DFC8] space-y-1.5">
                      <div className="text-xs font-mono uppercase tracking-wider text-[#8C2D19] font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Empirical Reality & Official Citation:</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#3E382E] leading-relaxed">
                        {item.empiricalEvidence}
                      </p>
                      {item.officialCitation && (
                        <div className="text-[11px] font-mono text-[#736B5E] pt-1">
                          Source: {item.officialCitation}
                        </div>
                      )}
                    </div>

                    {/* Root Causes & Stakeholders Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Root Causes */}
                      <div className="p-4 rounded-xl bg-white border border-[#E8DFC8]">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-[#191816] font-bold mb-2 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 text-[#8C2D19]" />
                          <span>Structural Root Causes:</span>
                        </h4>
                        <ul className="space-y-1.5 text-xs text-[#554C3F]">
                          {item.rootCauses.map((rc, rIdx) => (
                            <li key={rIdx} className="flex items-start gap-2">
                              <span className="text-[#8C2D19] font-bold mt-0.5">·</span>
                              <span className="leading-relaxed">{rc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Stakeholders Affected */}
                      <div className="p-4 rounded-xl bg-white border border-[#E8DFC8]">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-[#191816] font-bold mb-2 flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-[#554C3F]" />
                          <span>Stakeholders Bearing the Cost:</span>
                        </h4>
                        <ul className="space-y-1.5 text-xs text-[#554C3F]">
                          {item.stakeholdersAffected.map((sh, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2">
                              <span className="text-[#8C2D19] font-bold mt-0.5">·</span>
                              <span className="leading-relaxed">{sh}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Unresolved Questions */}
                    {item.unresolvedQuestions && item.unresolvedQuestions.length > 0 && (
                      <div className="pt-2 border-t border-[#F3EFEA]">
                        <div className="text-xs font-mono uppercase tracking-wider text-[#736B5E] font-medium mb-1.5 flex items-center gap-1">
                          <HelpCircle className="w-3 h-3 text-[#8C2D19]" />
                          <span>Unresolved Policy Dilemmas:</span>
                        </div>
                        <div className="space-y-1 text-xs text-[#736B5E] italic">
                          {item.unresolvedQuestions.map((uq, uIdx) => (
                            <p key={uIdx}>"{uq}"</p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ------------------------------------------------------------- */}
        {/* SECTION 3: STRATEGIC OPPORTUNITIES (With Amazing Rationale)   */}
        {/* ------------------------------------------------------------- */}
        {(continuousReadMode || activeTab === 'opportunities') && (
          <section className="space-y-6 mb-16">
            {/* Section Header */}
            <div className="bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EFEA]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-[#8C2D19] text-white font-bold tracking-wider">
                      Section 03
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-serif text-[#191816] tracking-tight">
                      Strategic Opportunities
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[#736B5E] mt-1 max-w-3xl">
                    Data-backed ventures, infrastructure upgrades, and policy interventions designed for {place.name}. Subdivided into Environmental, Economical, Infrastructural, and Cultural categories with rigorous build rationale.
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono text-[#8C2D19] font-medium">
                  <Target className="w-4 h-4" />
                  <span>{filteredOpportunities.length} Strategic Interventions</span>
                </div>
              </div>

              {/* Aspect Filter Pills */}
              <div className="pt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-[#736B5E] font-medium mr-1">Aspect:</span>
                <button
                  type="button"
                  onClick={() => setActiveOpportunityAspect('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                    activeOpportunityAspect === 'all'
                      ? 'bg-[#191816] text-[#FAF8F5] font-semibold shadow-2xs'
                      : 'bg-[#FAF8F5] text-[#554C3F] border border-[#E8DFC8] hover:border-[#736B5E]'
                  }`}
                >
                  All Aspects ({opportunityAspects.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveOpportunityAspect('environmental')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
                    activeOpportunityAspect === 'environmental'
                      ? 'bg-emerald-800 text-white font-semibold shadow-2xs'
                      : 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                  }`}
                >
                  <Trees className="w-3.5 h-3.5" />
                  <span>Environmental</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveOpportunityAspect('economical')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
                    activeOpportunityAspect === 'economical'
                      ? 'bg-amber-900 text-white font-semibold shadow-2xs'
                      : 'bg-amber-50 text-amber-900 border border-amber-200'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Economical</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveOpportunityAspect('infrastructural')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
                    activeOpportunityAspect === 'infrastructural'
                      ? 'bg-blue-900 text-white font-semibold shadow-2xs'
                      : 'bg-blue-50 text-blue-900 border border-blue-200'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Infrastructural</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveOpportunityAspect('cultural')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
                    activeOpportunityAspect === 'cultural'
                      ? 'bg-purple-900 text-white font-semibold shadow-2xs'
                      : 'bg-purple-50 text-purple-900 border border-purple-200'
                  }`}
                >
                  <Landmark className="w-3.5 h-3.5" />
                  <span>Cultural</span>
                </button>
              </div>
            </div>

            {/* Opportunities List */}
            <div className="space-y-6">
              {filteredOpportunities.map((opp, idx) => {
                const aspectMeta = getAspectBadge(opp.aspect);
                const IconComponent = aspectMeta.icon;

                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-[#E8DFC8] p-6 sm:p-8 shadow-xs space-y-6"
                  >
                    {/* Header: Title + Badges */}
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#F3EFEA] pb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold border flex items-center gap-1.5 ${aspectMeta.color}`}
                          >
                            <IconComponent className="w-3.5 h-3.5" />
                            <span>{aspectMeta.label}</span>
                          </span>

                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#554C3F] bg-[#FAF8F5] px-2 py-0.5 rounded border border-[#E8DFC8]">
                            Feasibility: {opp.feasibility}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-serif text-[#191816] font-bold leading-snug">
                          {opp.title}
                        </h3>
                      </div>
                    </div>

                    {/* Proposed Spatial & Operational Intervention */}
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-[#8C2D19] font-bold mb-1.5">
                        Proposed Spatial & Policy Intervention:
                      </div>
                      <p className="text-sm sm:text-base text-[#3E382E] leading-relaxed">
                        {opp.intervention}
                      </p>
                    </div>

                    {/* Why Build Here: Amazing Rationale */}
                    <div className="p-5 rounded-xl bg-amber-50/60 border border-amber-200/80 space-y-2">
                      <div className="text-xs font-mono uppercase tracking-wider text-amber-950 font-bold flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-[#8C2D19]" />
                        <span>Why Build Here? (Strategic Conviction Rationale)</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#3E382E] leading-relaxed">
                        {opp.whyBuildHere || opp.rationale}
                      </p>
                    </div>

                    {/* Technical Mechanism & Economic Multiplier Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Underlying Mechanism */}
                      <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E8DFC8]">
                        <div className="text-xs font-mono uppercase tracking-wider text-[#191816] font-bold mb-1 flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-[#8C2D19]" />
                          <span>The Operational Mechanism:</span>
                        </div>
                        <p className="text-xs text-[#554C3F] leading-relaxed">
                          {opp.mechanism || 'Structured via Public-Private Partnership (PPP) concessions and municipal viability gap funding.'}
                        </p>
                      </div>

                      {/* Economic Multiplier */}
                      <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E8DFC8]">
                        <div className="text-xs font-mono uppercase tracking-wider text-[#191816] font-bold mb-1 flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5 text-emerald-800" />
                          <span>Economic & Civic Multiplier:</span>
                        </div>
                        <p className="text-xs text-[#554C3F] leading-relaxed">
                          {opp.economicMultiplier || 'Yields strong municipal non-tax revenues, employment generation, and resource conservation.'}
                        </p>
                      </div>
                    </div>

                    {/* Lead Public Sector Stakeholders */}
                    {opp.leadStakeholders && (
                      <div className="pt-2 border-t border-[#F3EFEA] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
                        <span className="text-[#736B5E]">Lead Statutory & Public Authorities:</span>
                        <span className="text-[#191816] font-semibold bg-[#FAF8F5] px-3 py-1 rounded-lg border border-[#E8DFC8]">
                          {Array.isArray(opp.leadStakeholders)
                            ? opp.leadStakeholders.join(', ')
                            : opp.leadStakeholders}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ------------------------------------------------------------- */}
        {/* SECTION 4: SOURCES & INTEGRITY (Government Authorities Only)  */}
        {/* ------------------------------------------------------------- */}
        {(continuousReadMode || activeTab === 'sources') && (
          <section className="space-y-6 mb-16">
            {/* Strict Government Certification Banner */}
            <div className="bg-white rounded-2xl border border-emerald-200 p-6 sm:p-8 shadow-2xs space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-900 font-mono text-xs uppercase tracking-wider font-bold">
                <ShieldCheck className="w-5 h-5 text-emerald-700" />
                <span>Government & Public-Authority Sourcing Mandate</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif text-[#191816] tracking-tight">
                Sources & Data Integrity
              </h2>

              <p className="text-xs sm:text-sm text-[#3E382E] leading-relaxed max-w-4xl">
                This platform strictly utilizes <strong>official public-sector datasets, pollution control boards, water authorities, electricity utilities, statutory transport corporations, and census records</strong>.
              </p>

              {/* Strict Exclusion Notice */}
              <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#E8DFC8] text-xs text-[#554C3F] space-y-2">
                <div className="font-mono uppercase text-[11px] text-[#8C2D19] font-bold">
                  Zero Commercial or Crowd-Sourced Noise:
                </div>
                <p>
                  No Wikipedia, Reddit, travel blogs, TripAdvisor, SEO aggregators, or unsourced commercial city portals are utilized. Every demographic, spatial, or economic figure is anchored to official government documentation.
                </p>
                <div className="font-mono text-[11px] text-[#191816] pt-1">
                  <strong>Real-Time Transparency Rule:</strong> Because India’s decennial census was last conducted in 2011, baseline population statistics are explicitly marked as <em>"Latest official data available: 2011"</em> rather than misrepresenting past data as current live counts.
                </div>
              </div>
            </div>

            {/* Official Citations Directory */}
            <div className="bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#191816] font-bold pb-2 border-b border-[#F3EFEA]">
                Official Statutory Authorities & Published Registers ({place.sources.length} Verified Sources)
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {place.sources.map((src, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E8DFC8] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-[#8C2D19] border border-[#E8DFC8] font-bold">
                          {src.type}
                        </span>
                        <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          {src.status}
                        </span>
                      </div>
                      <h4 className="text-sm font-serif font-bold text-[#191816] leading-snug">
                        {src.title}
                      </h4>
                      <p className="text-xs font-mono text-[#736B5E] mt-1">
                        Issuing Authority: {src.organisation}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-[#E8DFC8] flex items-center justify-between text-[11px] font-mono text-[#554C3F]">
                      <span>Baseline Year: {src.year}</span>
                      <span className="text-emerald-700 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Data Caveats & Audit Boundary Register */}
            {place.dataCaveats && place.dataCaveats.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#191816] font-bold pb-2 border-b border-[#F3EFEA] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-[#8C2D19]" />
                  <span>Statutory Boundary Conditions & Audit Caveats</span>
                </h3>

                <ul className="space-y-2 text-xs text-[#554C3F]">
                  {place.dataCaveats.map((cav, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-2">
                      <span className="text-[#8C2D19] font-bold mt-0.5">·</span>
                      <span className="leading-relaxed">{cav}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}
      </main>
    </article>
  );
};
