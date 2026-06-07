import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import {
  ADS_CSV_URL,
  AREA_FILTERS,
  PURPOSE_FILTERS,
  SAMPLE_ADS,
  SAMPLE_SHOPS,
  SHOPS_CSV_URL,
} from './config';
import { AdBanner } from './components/AdBanner';
import { ErrorMessage } from './components/ErrorMessage';
import { FilterPanel } from './components/FilterPanel';
import { Header } from './components/Header';
import { HomeScreenGuide } from './components/HomeScreenGuide';
import { Loading } from './components/Loading';
import { PrivacyNote } from './components/PrivacyNote';
import { ResultCard } from './components/ResultCard';
import { RouletteWheel } from './components/RouletteWheel';
import { ShopList } from './components/ShopList';
import { useCsvData } from './hooks/useCsvData';
import type { Shop } from './types';
import { initAnalytics, trackPageView, trackRouletteResult, trackRouletteSpin } from './utils/analytics';
import { parseAdsCsv, parseShopsCsv } from './utils/csv';
import { filterShops, pickRandomShop, pickWeightedShop } from './utils/roulette';

const SPIN_DURATION_MS = 2300;
const MIN_NAME_TICK_MS = 45;
const MAX_NAME_TICK_MS = 420;

function App() {
  const shopsState = useCsvData({
    url: SHOPS_CSV_URL,
    sampleData: SAMPLE_SHOPS,
    parseCsv: parseShopsCsv,
    label: '店舗',
  });
  const adsState = useCsvData({
    url: ADS_CSV_URL,
    sampleData: SAMPLE_ADS,
    parseCsv: parseAdsCsv,
    label: '広告',
  });

  const [areaFilter, setAreaFilter] = useState('all');
  const [purposeFilter, setPurposeFilter] = useState('all');
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [displayName, setDisplayName] = useState(SAMPLE_SHOPS[0]?.name ?? '候補なし');
  const [isSpinning, setIsSpinning] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);
  const nameTickTimeoutRef = useRef<number | null>(null);
  const resultTimeoutRef = useRef<number | null>(null);

  const candidateShops = useMemo(
    () => filterShops(shopsState.data, areaFilter, purposeFilter),
    [areaFilter, purposeFilter, shopsState.data],
  );

  useEffect(() => {
    initAnalytics();
    trackPageView();
  }, []);

  useEffect(() => {
    setSelectedShop(null);
    setDisplayName(candidateShops[0]?.name ?? '候補なし');
  }, [areaFilter, purposeFilter, shopsState.data]);

  useEffect(() => {
    return () => {
      clearSpinTimers();
    };
  }, []);

  function handleSpin() {
    if (isSpinning || candidateShops.length === 0) {
      return;
    }

    const result = pickWeightedShop(candidateShops);
    if (!result) {
      return;
    }

    trackRouletteSpin(areaFilter, purposeFilter, candidateShops.length);
    setSelectedShop(null);
    setIsSpinning(true);
    setWheelRotation((currentRotation) => currentRotation + 1800 + Math.floor(Math.random() * 360));

    const startedAt = window.performance.now();
    const updateDisplayName = () => {
      const elapsed = window.performance.now() - startedAt;
      const progress = Math.min(elapsed / SPIN_DURATION_MS, 1);
      const randomShop = pickRandomShop(candidateShops);
      setDisplayName(randomShop?.name ?? '候補なし');

      if (progress < 1) {
        const nextDelay = MIN_NAME_TICK_MS + Math.round((MAX_NAME_TICK_MS - MIN_NAME_TICK_MS) * progress ** 2);
        nameTickTimeoutRef.current = window.setTimeout(updateDisplayName, nextDelay);
      }
    };

    updateDisplayName();

    resultTimeoutRef.current = window.setTimeout(() => {
      clearSpinTimers();
      setDisplayName(result.name);
      setSelectedShop(result);
      setIsSpinning(false);
      trackRouletteResult(result);
    }, SPIN_DURATION_MS);
  }

  function clearSpinTimers() {
    if (nameTickTimeoutRef.current !== null) {
      window.clearTimeout(nameTickTimeoutRef.current);
      nameTickTimeoutRef.current = null;
    }

    if (resultTimeoutRef.current !== null) {
      window.clearTimeout(resultTimeoutRef.current);
      resultTimeoutRef.current = null;
    }
  }

  const isLoading = shopsState.loading || adsState.loading;
  const activeAds = adsState.data.filter((ad) => ad.isActive);

  return (
    <div className="app-shell">
      <Header />

      <main className="app-main">
        {isLoading ? <Loading /> : null}
        {shopsState.error ? <ErrorMessage message={shopsState.error} /> : null}
        {adsState.error ? <ErrorMessage message={adsState.error} /> : null}
        {shopsState.usingSample || adsState.usingSample ? (
          <p className="sample-note">CSV URLが未設定の項目はサンプルデータで表示しています。</p>
        ) : null}

        <AdBanner ads={activeAds} position="top" />

        <FilterPanel
          areaFilter={areaFilter}
          purposeFilter={purposeFilter}
          areaOptions={AREA_FILTERS}
          purposeOptions={PURPOSE_FILTERS}
          disabled={isSpinning}
          onAreaChange={setAreaFilter}
          onPurposeChange={setPurposeFilter}
        />

        <section className="roulette-section" aria-label="ルーレット">
          <RouletteWheel
            displayName={displayName}
            candidateCount={candidateShops.length}
            isSpinning={isSpinning}
            rotation={wheelRotation}
          />

          <button
            className="primary-spin-button"
            type="button"
            onClick={handleSpin}
            disabled={isSpinning || candidateShops.length === 0}
          >
            <RotateCw size={24} aria-hidden="true" />
            {isSpinning ? 'まわし中' : 'まわす'}
          </button>
        </section>

        <ResultCard shop={selectedShop} isSpinning={isSpinning} onSpinAgain={handleSpin} />

        <ShopList shops={candidateShops} />

        <AdBanner ads={activeAds} position="bottom" />

        <HomeScreenGuide />

        <PrivacyNote />
      </main>
    </div>
  );
}

export default App;
