import { useEffect, useState } from 'react';
import { Download, CheckCircle2 } from 'lucide-react';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
};

type NavigatorWithStandalone = Navigator & {
  standalone?: boolean;
};

function isOpenedFromHomeScreen() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as NavigatorWithStandalone).standalone === true
  );
}

export function HomeScreenGuide() {
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showManualSteps, setShowManualSteps] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    setIsInstalled(isOpenedFromHomeScreen());

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
      setShowManualSteps(false);
    };

    const handleAppInstalled = () => {
      setInstallPrompt(null);
      setShowManualSteps(false);
      setIsInstalled(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  async function handleInstallClick() {
    if (isInstalled) {
      return;
    }

    if (!installPrompt) {
      setShowManualSteps(true);
      return;
    }

    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    setInstallPrompt(null);

    if (choice.outcome === 'accepted') {
      setIsInstalled(true);
    } else {
      setShowManualSteps(true);
    }
  }

  return (
    <section className="home-screen-guide" aria-label="ホーム画面追加">
      <div className="home-guide-copy">
        <h2>アプリみたいに使う</h2>
        <p>{isInstalled ? 'ホーム画面から開ける状態です。' : 'スマホなら、ホーム画面に追加してすぐ開けます。'}</p>
      </div>

      <button className="home-install-button" type="button" onClick={handleInstallClick} disabled={isInstalled}>
        {isInstalled ? <CheckCircle2 size={20} aria-hidden="true" /> : <Download size={20} aria-hidden="true" />}
        {isInstalled ? '追加済み' : 'ホーム画面に追加'}
      </button>

      {showManualSteps ? (
        <div className="home-guide-steps" role="status">
          <span>iPhone: 共有 → ホーム画面に追加</span>
          <span>Android: メニュー → ホーム画面に追加</span>
        </div>
      ) : null}
    </section>
  );
}
