import { useCallback, useState } from 'react';
import { DestinationExplorer } from './components/DestinationExplorer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ItineraryPlanner } from './components/ItineraryPlanner';
import { KnowledgeHub } from './components/KnowledgeHub';
import { OverviewSection } from './components/OverviewSection';
import { RegionalMapView } from './components/RegionalMapView';
import type {
  AppView,
  ClusterId,
  ItineraryRequest,
  KnowledgeCategory,
  SampleItinerary,
} from './types/phuyen';

export function App() {
  const [activeView, setActiveView] = useState<AppView>('overview');
  const [knowledgeCategory, setKnowledgeCategory] = useState<KnowledgeCategory | 'all'>('all');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const [explorerCluster, setExplorerCluster] = useState<ClusterId | 'all'>('all');
  const [selectedDestinationId, setSelectedDestinationId] = useState<string | null>(null);
  const [savedDestinationIds, setSavedDestinationIds] = useState<string[]>([]);

  const [pendingPlanRequest, setPendingPlanRequest] = useState<ItineraryRequest | null>(null);

  const handleToggleSave = useCallback((id: string) => {
    setSavedDestinationIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleClearSaved = useCallback(() => {
    setSavedDestinationIds([]);
  }, []);

  const handleOpenArticle = useCallback((articleId: string) => {
    setActiveView('knowledge');
    setSelectedArticleId(articleId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenKnowledgeCategory = useCallback((cat: KnowledgeCategory) => {
    setKnowledgeCategory(cat);
    setSelectedArticleId(null);
    setActiveView('knowledge');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenDestination = useCallback((destId: string) => {
    setActiveView('destinations');
    setSelectedDestinationId(destId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExploreCluster = useCallback((clusterId: ClusterId) => {
    setExplorerCluster(clusterId);
    setSelectedDestinationId(null);
    setActiveView('destinations');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleApplySample = useCallback((sample: SampleItinerary) => {
    setPendingPlanRequest({ ...sample.request });
    setActiveView('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePlanForCluster = useCallback((clusterId: ClusterId) => {
    setPendingPlanRequest({
      days: 2,
      budgetTier: 'tieu-chuan',
      customBudgetVnd: null,
      interests: ['bien-dao', 'van-hoa-lich-su', 'am-thuc', 'nghi-duong'],
      pace: 'can-bang',
      travelMonth: 5,
      preferredClusters: [clusterId],
      pinnedDestinationIds: [],
    });
    setActiveView('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePlanWithSaved = useCallback(() => {
    const suggestedDays = Math.min(7, Math.max(1, Math.ceil(savedDestinationIds.length / 2.5)));
    setPendingPlanRequest({
      days: suggestedDays,
      budgetTier: 'tieu-chuan',
      customBudgetVnd: null,
      interests: ['bien-dao', 'van-hoa-lich-su', 'am-thuc', 'nghi-duong'],
      pace: 'can-bang',
      travelMonth: 5,
      pinnedDestinationIds: savedDestinationIds,
    });
    setActiveView('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [savedDestinationIds]);

  const handleConsumePendingRequest = useCallback(() => {
    setPendingPlanRequest(null);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#11161D]">
      <Header
        activeView={activeView}
        onNavigate={setActiveView}
        savedCount={savedDestinationIds.length}
      />

      <main className="flex-1">
        {activeView === 'overview' && (
          <OverviewSection
            onNavigate={setActiveView}
            onOpenArticle={handleOpenArticle}
            onOpenDestination={handleOpenDestination}
            onOpenKnowledgeCategory={handleOpenKnowledgeCategory}
            onApplySample={handleApplySample}
          />
        )}

        {activeView === 'knowledge' && (
          <KnowledgeHub
            initialCategory={knowledgeCategory}
            selectedArticleId={selectedArticleId}
            onSelectArticle={setSelectedArticleId}
            onOpenDestination={handleOpenDestination}
          />
        )}

        {activeView === 'destinations' && (
          <DestinationExplorer
            initialCluster={explorerCluster}
            selectedDestinationId={selectedDestinationId}
            onSelectDestination={setSelectedDestinationId}
            savedIds={savedDestinationIds}
            onToggleSave={handleToggleSave}
            onClearSaved={handleClearSaved}
            onPlanWithSaved={handlePlanWithSaved}
          />
        )}

        {activeView === 'map' && (
          <RegionalMapView
            onOpenDestination={handleOpenDestination}
            onExploreCluster={handleExploreCluster}
            onPlanForCluster={handlePlanForCluster}
          />
        )}

        {activeView === 'planner' && (
          <ItineraryPlanner
            savedIds={savedDestinationIds}
            onToggleSave={handleToggleSave}
            onClearSaved={handleClearSaved}
            onOpenDestination={handleOpenDestination}
            pendingRequest={pendingPlanRequest}
            onConsumePendingRequest={handleConsumePendingRequest}
          />
        )}
      </main>

      <Footer onNavigate={setActiveView} />
    </div>
  );
}

export default App;
