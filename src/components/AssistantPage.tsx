import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import {
  Loader2,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Square,
  Upload,
} from 'lucide-react';
import {
  AssistantMessage,
  CurrencyCode,
  OrderConfirmation,
  Product,
} from '../types/shop';
import { buildWhatsAppTrackingUrl, formatPrice } from '../utils/format';
import { ProductVisual } from './ProductVisual';
import { BotanicalDecor } from './BotanicalDecor';

interface AssistantPageProps {
  products: Product[];
  currency: CurrencyCode;
  initialLang?: 'fr' | 'wo';
  initialMode?: 'text' | 'audio';
  lastOrder: OrderConfirmation | null;
  onBackToHome: () => void;
  onOpenProduct: (product: Product) => void;
  onOpenGiftCustomizer: () => void;
  onOpenTracking: () => void;
}

interface PageMessage extends AssistantMessage {
  senderLabel?: string;
  durationLabel?: string;
  localAudioUrl?: string;
  showTranscriptLabel?: boolean;
}

const WAVEFORM_BARS = [
  24, 48, 34, 62, 78, 42, 68, 92, 55, 38, 72, 86, 46, 60, 32, 74, 88, 52, 66,
  40, 82, 58, 36, 68, 90, 48, 62, 35, 76, 54, 42, 64, 38, 52,
];

function createStarterMessages(senderFirstName?: string): PageMessage[] {
  const clientLabel = senderFirstName || 'Fatou';
  return [
    {
      id: 'starter-assistant-1',
      role: 'assistant',
      senderLabel: 'Assistant Sandika',
      sourceType: 'audio',
      durationLabel: '0:05',
      showTranscriptLabel: true,
      frenchText:
        'Bonjour Fatou ! Que souhaitez-vous offrir à vos proches à Dakar ?',
      wolofText:
        'Salaamalekum Fatou ! Lan nga bëgg jox sa mbokk yi nekk Ndakaaru ?',
      timestamp: '2026-01-01T09:00:00.000Z',
    },
    {
      id: 'starter-user-1',
      role: 'user',
      senderLabel: clientLabel,
      sourceType: 'audio',
      durationLabel: '0:12',
      showTranscriptLabel: true,
      frenchText:
        'Un panier pour ma famille, avec un budget de 15 000 FCFA, livraison comprise.',
      wolofText:
        'Ab mbagg ngir sama waa kër, sama budget mi ngi ci 15 000 FCFA, ànd ak yóbbu bi.',
      timestamp: '2026-01-01T09:00:20.000Z',
    },
    {
      id: 'starter-assistant-2',
      role: 'assistant',
      senderLabel: 'Assistant Sandika',
      sourceType: 'audio',
      durationLabel: '0:18',
      showTranscriptLabel: true,
      frenchText:
        'Je vous propose le Panier Teranga : environ 5 kg de fruits pour 4 à 6 personnes. Avec la livraison à Mermoz, le total est de 13 500 FCFA.',
      wolofText:
        'Maa ngi lay xelal Panier Teranga bi : lu tollu ci 5 kg meññeef ngir 4 ba 6 nit. Ànd ak yóbbu bi ci Mermoz, lépp di na mat 13 500 FCFA.',
      recommendedProductIds: ['panier-teranga-soleil'],
      timestamp: '2026-01-01T09:00:40.000Z',
    },
  ];
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Lecture audio impossible.'));
    reader.readAsDataURL(blob);
  });
}

function getSupportedRecorderMime(): string | undefined {
  if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) {
    return undefined;
  }
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg;codecs=opus',
    'audio/mp4',
  ];
  return candidates.find((type) => MediaRecorder.isTypeSupported(type));
}

function formatTimer(sec: number): string {
  const safe = Math.max(0, Math.round(sec));
  const mins = Math.floor(safe / 60);
  const rem = (safe % 60).toString().padStart(2, '0');
  return `${mins}:${rem}`;
}

export function AssistantPage({
  products,
  currency,
  initialLang = 'fr',
  initialMode = 'audio',
  lastOrder,
  onBackToHome,
  onOpenProduct,
  onOpenGiftCustomizer,
  onOpenTracking,
}: AssistantPageProps) {
  const senderFirstName = lastOrder?.senderName
    ? lastOrder.senderName.trim().split(/\s+/)[0]
    : undefined;

  const [preferredLang, setPreferredLang] = useState<'fr' | 'wo'>(initialLang);
  const [mode, setMode] = useState<'text' | 'audio'>(initialMode);
  const [messages, setMessages] = useState<PageMessage[]>(() =>
    createStarterMessages(senderFirstName),
  );
  const [hasInteracted, setHasInteracted] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);

  const [playingMessageId, setPlayingMessageId] = useState<string | null>(null);
  const [loadingAudioId, setLoadingAudioId] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const recordStartRef = useRef<number>(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const textInputRef = useRef<HTMLInputElement | null>(null);
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const threadBottomRef = useRef<HTMLDivElement | null>(null);
  const ttsCacheRef = useRef<Map<string, string>>(new Map());

  useEffect(() => {
    setPreferredLang(initialLang);
  }, [initialLang]);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const stopAudioPlayback = () => {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current.currentTime = 0;
      activeAudioRef.current = null;
    }
    setPlayingMessageId(null);
  };

  const stopRecordingCleanup = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== 'inactive'
    ) {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  useEffect(() => {
    return () => {
      stopRecordingCleanup();
      stopAudioPlayback();
    };
  }, []);

  useEffect(() => {
    if (hasInteracted) {
      threadBottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages, isLoading, hasInteracted]);

  const playMessageAudio = async (msg: PageMessage) => {
    if (playingMessageId === msg.id) {
      stopAudioPlayback();
      return;
    }

    stopAudioPlayback();
    setErrorMsg('');

    if (msg.localAudioUrl) {
      const audio = new Audio(msg.localAudioUrl);
      activeAudioRef.current = audio;
      setPlayingMessageId(msg.id);
      audio.onended = () => {
        setPlayingMessageId(null);
        activeAudioRef.current = null;
      };
      audio.onerror = () => {
        setPlayingMessageId(null);
        activeAudioRef.current = null;
        setErrorMsg('Impossible de lire cet enregistrement.');
      };
      try {
        await audio.play();
      } catch {
        setPlayingMessageId(null);
      }
      return;
    }

    const spokenText =
      preferredLang === 'wo' && msg.wolofText ? msg.wolofText : msg.frenchText;
    if (!spokenText.trim()) return;

    const cacheKey = `${preferredLang}:${spokenText.trim()}`;
    const cachedDataUrl = ttsCacheRef.current.get(cacheKey);
    if (cachedDataUrl) {
      const audio = new Audio(cachedDataUrl);
      activeAudioRef.current = audio;
      setPlayingMessageId(msg.id);
      audio.onended = () => {
        setPlayingMessageId(null);
        activeAudioRef.current = null;
      };
      audio.onerror = () => {
        setPlayingMessageId(null);
        activeAudioRef.current = null;
        ttsCacheRef.current.delete(cacheKey);
      };
      try {
        await audio.play();
      } catch {
        setPlayingMessageId(null);
      }
      return;
    }

    setLoadingAudioId(msg.id);
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: spokenText, lang: preferredLang }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Lecture audio indisponible.');
      }

      const dataUrl = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
      ttsCacheRef.current.set(cacheKey, dataUrl);
      const audio = new Audio(dataUrl);
      activeAudioRef.current = audio;
      setPlayingMessageId(msg.id);
      audio.onended = () => {
        setPlayingMessageId(null);
        activeAudioRef.current = null;
      };
      audio.onerror = () => {
        setPlayingMessageId(null);
        activeAudioRef.current = null;
        setErrorMsg('Impossible de lire le fichier audio généré.');
      };
      await audio.play();
    } catch (err) {
      setPlayingMessageId(null);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Impossible de lire la réponse vocale.',
      );
    } finally {
      setLoadingAudioId(null);
    }
  };

  const sendTextMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setHasInteracted(true);
    setErrorMsg('');

    const userMsg: PageMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      senderLabel: senderFirstName || 'Vous',
      sourceType: 'text',
      showTranscriptLabel: false,
      frenchText: trimmed,
      wolofText: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    try {
      const historyPayload = nextHistory.map((m) => ({
        role: m.role,
        text: m.frenchText,
      }));
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
          preferredLang,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Erreur lors de la réponse de l’assistant.');
      }

      const estimatedSeconds = Math.max(
        5,
        Math.min(28, Math.round((data.frenchText?.length ?? 80) / 14)),
      );

      const botMsg: PageMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        senderLabel: 'Assistant Sandika',
        sourceType: 'text',
        durationLabel: formatTimer(estimatedSeconds),
        showTranscriptLabel: mode === 'audio',
        frenchText: data.frenchText,
        wolofText: data.wolofText,
        recommendedProductIds: data.recommendedProductIds ?? [],
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Impossible de joindre l’assistant Sandika.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  const processAudioBlob = async (
    blob: Blob,
    mimeType: string,
    recordedDurationSec?: number,
  ) => {
    setHasInteracted(true);
    setErrorMsg('');
    setIsLoading(true);

    const localAudioUrl = URL.createObjectURL(blob);

    try {
      const audioBase64 = await blobToBase64(blob);
      const cleanMime = (mimeType || 'audio/webm').split(';')[0];
      const res = await fetch('/api/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audioBase64, mimeType: cleanMime }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data.error || 'Échec de la transcription audio Français / Wólof.',
        );
      }

      const userDuration = formatTimer(recordedDurationSec ?? 8);
      const userAudioMsg: PageMessage = {
        id: `audio-user-${Date.now()}`,
        role: 'user',
        senderLabel: senderFirstName || 'Vous',
        sourceType: 'audio',
        durationLabel: userDuration,
        localAudioUrl,
        showTranscriptLabel: true,
        detectedLanguage: data.detectedLanguage,
        originalTranscript: data.originalTranscript,
        frenchText: data.frenchTranscript,
        wolofText: data.wolofTranscript,
        timestamp: new Date().toISOString(),
      };

      const replyLen = (data.assistantReplyFr ?? '').length;
      const botDuration = formatTimer(
        Math.max(6, Math.min(28, Math.round(replyLen / 14))),
      );

      const botReplyMsg: PageMessage = {
        id: `audio-bot-${Date.now() + 1}`,
        role: 'assistant',
        senderLabel: 'Assistant Sandika',
        sourceType: 'audio',
        durationLabel: botDuration,
        showTranscriptLabel: true,
        frenchText: data.assistantReplyFr,
        wolofText: data.assistantReplyWo,
        recommendedProductIds: data.recommendedProductIds ?? [],
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userAudioMsg, botReplyMsg]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Erreur lors de la transcription audio.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  const startRecording = async () => {
    if (isRecording || isLoading) return;
    setErrorMsg('');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMsg(
        'Le microphone n’est pas accessible dans ce navigateur. Vous pouvez écrire votre question ci-dessous ou importer un fichier audio.',
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredMime = getSupportedRecorderMime();
      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        const resolvedMime =
          recorder.mimeType || preferredMime || 'audio/webm';
        const audioBlob = new Blob(audioChunksRef.current, {
          type: resolvedMime,
        });
        const elapsed = Math.max(
          1,
          Math.round((Date.now() - recordStartRef.current) / 1000),
        );
        if (audioBlob.size > 0) {
          await processAudioBlob(audioBlob, resolvedMime, elapsed);
        }
      };

      mediaRecorderRef.current = recorder;
      recordStartRef.current = Date.now();
      recorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);
      timerRef.current = window.setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } catch {
      setErrorMsg(
        'Accès au microphone refusé. Autorisez le micro dans votre navigateur ou écrivez votre message ci-dessous.',
      );
    }
  };

  const handleToggleRecording = async () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }
    await startRecording();
  };

  const handleAudioUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    await processAudioBlob(file, file.type || 'audio/mp3');
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendTextMessage(input);
  };

  const handleSidebarChooseBasket = () => {
    const prompt =
      preferredLang === 'wo'
        ? 'Bëgg naa tànn ab mbagg ci sama budget ak ñoom ñi ma ko bëgg jox.'
        : 'Je souhaite de l’aide pour choisir un panier adapté à mon budget et à mes proches.';
    void sendTextMessage(prompt);
  };

  const handleSidebarMaturity = () => {
    const prompt =
      preferredLang === 'wo'
        ? 'Nan laa mëna tànnee meññeef yu ñor tey walla yu ñor ci 3 fan ?'
        : 'Quels fruits choisir selon la maturité : à manger aujourd’hui ou dans 3 jours ?';
    void sendTextMessage(prompt);
  };

  const handleSidebarTracking = () => {
    if (lastOrder) {
      setHasInteracted(true);
      const trackMsg: PageMessage = {
        id: `track-${Date.now()}`,
        role: 'assistant',
        senderLabel: 'Assistant Sandika',
        sourceType: 'text',
        durationLabel: '0:08',
        showTranscriptLabel: mode === 'audio',
        frenchText: `Votre commande ${lastOrder.orderNumber} pour ${lastOrder.recipientName} (${lastOrder.deliveryZone}) est bien enregistrée. Vous pouvez consulter son avancement en direct dans votre espace de suivi.`,
        wolofText: `Sa komànd ${lastOrder.orderNumber} ngir ${lastOrder.recipientName} (${lastOrder.deliveryZone}) bind nañu ko. Mën nga xool ni muy demee ci suñu suivi bi.`,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, trackMsg]);
      return;
    }
    onOpenTracking();
  };

  const handleResetConversation = () => {
    stopAudioPlayback();
    setMessages(createStarterMessages(senderFirstName));
    setHasInteracted(false);
    setErrorMsg('');
  };

  const handleViewRecommendedProduct = (product: Product) => {
    if (product.id === 'panier-teranga-soleil') {
      onOpenGiftCustomizer();
      return;
    }
    onOpenProduct(product);
  };

  const langLabel = preferredLang === 'wo' ? 'Wólof' : 'Français';

  return (
    <section className="relative min-h-[82vh] overflow-x-clip bg-sandika-page-section pt-8 pb-20 lg:pt-10 lg:pb-24">
      <BotanicalDecor variant="light" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Fil d’Ariane */}
        <nav
          aria-label="Fil d’Ariane"
          className="flex items-center gap-2 text-xs text-[#78716C]"
        >
          <button
            type="button"
            onClick={onBackToHome}
            className="cursor-pointer transition-colors hover:text-[#1C1917]"
          >
            Accueil
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#57524C]">Assistant</span>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#1C1917]">{langLabel}</span>
        </nav>

        {/* Titre éditorial */}
        <div className="mt-5 max-w-2xl">
          <h1 className="font-serif text-[clamp(2.25rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-tight text-[#1C1917]">
            Un conseil, dans votre langue.
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#57524C]">
            Un coup de pouce pour choisir vos fruits ou faire plaisir à vos
            proches.
          </p>
        </div>

        {/* Grille 2 colonnes : panneau latéral vert sauge + assistant Sandika */}
        <div className="mt-9 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Colonne gauche : Votre allié au marché */}
          <aside className="lg:col-span-4">
            <div className="rounded-[22px] border border-[#DCE7D2] bg-[#EEF5E6] p-6 sm:p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#3D7A1C]">
                FRANÇAIS / WÓLOF
              </p>

              <h2 className="mt-2.5 font-serif text-[26px] font-bold leading-tight text-[#1C1917]">
                Votre allié au marché
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#43593B]">
                Je vous aide à choisir un panier selon vos envies, votre budget
                et les besoins de vos proches.
              </p>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  disabled={isLoading || isRecording}
                  onClick={handleSidebarChooseBasket}
                  className="flex h-11 w-full cursor-pointer items-center justify-center rounded-xl border border-[#DCE7D2] bg-white px-4 text-[13px] font-semibold text-[#1C1917] shadow-[0_2px_6px_-4px_rgba(22,52,20,0.1)] transition-all hover:border-[#3D7A1C] hover:bg-[#FAFDF7] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Choisir un panier
                </button>

                <button
                  type="button"
                  disabled={isLoading || isRecording}
                  onClick={handleSidebarMaturity}
                  className="flex h-11 w-full cursor-pointer items-center justify-center rounded-xl border border-[#DCE7D2] bg-white px-4 text-[13px] font-semibold text-[#1C1917] shadow-[0_2px_6px_-4px_rgba(22,52,20,0.1)] transition-all hover:border-[#3D7A1C] hover:bg-[#FAFDF7] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Conseils de maturité
                </button>

                <button
                  type="button"
                  disabled={isLoading || isRecording}
                  onClick={handleSidebarTracking}
                  className="flex h-11 w-full cursor-pointer items-center justify-center rounded-xl border border-[#DCE7D2] bg-white px-4 text-[13px] font-semibold text-[#1C1917] shadow-[0_2px_6px_-4px_rgba(22,52,20,0.1)] transition-all hover:border-[#3D7A1C] hover:bg-[#FAFDF7] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Suivre ma commande
                </button>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-[#52674A]">
                Si besoin, une personne prend le relais sur WhatsApp.
              </p>

              <a
                href={buildWhatsAppTrackingUrl(lastOrder?.orderNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 flex h-11 w-full items-center justify-center rounded-xl border border-[#163414]/25 bg-white px-4 text-[13px] font-semibold text-[#163414] transition-all hover:border-[#163414] hover:bg-[#FAFDF7]"
              >
                Parler à une personne
              </a>
            </div>
          </aside>

          {/* Colonne droite : Assistant Sandika */}
          <div className="lg:col-span-8">
            <div className="rounded-[24px] border border-[#E7E2D6] bg-white p-6 shadow-[0_14px_40px_-28px_rgba(28,25,23,0.16)] sm:p-8">
              {/* En-tête de la carte assistant */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-serif text-[22px] font-bold text-[#1C1917]">
                    Assistant Sandika
                  </h2>
                  <p className="mt-0.5 text-xs text-[#6B655D]">
                    Assistant IA · {langLabel}
                  </p>
                </div>

                {/* Sélecteur de langue Français / Wólof (largeur strictement égale) */}
                <div
                  role="group"
                  aria-label="Choix de la langue de l’assistant"
                  className="grid w-[212px] grid-cols-2 gap-1 rounded-xl border border-[#DCE5D0] bg-[#EEF3E7] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setPreferredLang('fr')}
                    className={`h-9 w-full cursor-pointer rounded-lg px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                      preferredLang === 'fr'
                        ? 'bg-[#163414] text-white shadow-2xs'
                        : 'text-[#1C1917] hover:bg-white/75'
                    }`}
                  >
                    Français
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreferredLang('wo')}
                    className={`h-9 w-full cursor-pointer rounded-lg px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                      preferredLang === 'wo'
                        ? 'bg-[#163414] text-white shadow-2xs'
                        : 'text-[#1C1917] hover:bg-white/75'
                    }`}
                  >
                    Wólof
                  </button>
                </div>
              </div>

              {/* Barre de mode Texte / Audio + métadonnées */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div
                  role="group"
                  aria-label="Mode d’interaction"
                  className="grid w-[212px] grid-cols-2 gap-1 rounded-xl border border-[#DCE5D0] bg-[#EEF3E7] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setMode('text')}
                    className={`h-9 w-full cursor-pointer rounded-lg px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                      mode === 'text'
                        ? 'bg-[#163414] text-white shadow-2xs'
                        : 'text-[#1C1917] hover:bg-white/75'
                    }`}
                  >
                    Texte
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('audio')}
                    className={`inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                      mode === 'audio'
                        ? 'bg-[#163414] text-white shadow-2xs'
                        : 'text-[#1C1917] hover:bg-white/75'
                    }`}
                  >
                    <Mic className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Audio</span>
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-[#2F681B]">
                    {langLabel} ·{' '}
                    {mode === 'audio'
                      ? 'Voix + transcription'
                      : 'Conversation écrite'}
                  </span>

                  {hasInteracted && (
                    <button
                      type="button"
                      onClick={handleResetConversation}
                      title="Réinitialiser la conversation"
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#78716C] transition-colors hover:text-[#1C1917]"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>Réinitialiser</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Fil des messages */}
              <div className="mt-6 space-y-5">
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  const isPlayingThis = playingMessageId === msg.id;
                  const isLoadingThis = loadingAudioId === msg.id;
                  const displayText =
                    preferredLang === 'wo' && msg.wolofText
                      ? msg.wolofText
                      : msg.frenchText;

                  const suggestedProducts = (msg.recommendedProductIds ?? [])
                    .map((id) => products.find((p) => p.id === id))
                    .filter((p): p is Product => Boolean(p));

                  const showPlayerBar =
                    mode === 'audio' &&
                    (!isUser || msg.sourceType === 'audio' || Boolean(msg.localAudioUrl));

                  return (
                    <div key={msg.id} className="space-y-3">
                      <div
                        className={`flex flex-col ${
                          isUser ? 'items-end' : 'items-start'
                        }`}
                      >
                        <div
                          className={`w-full max-w-[94%] rounded-2xl border p-5 sm:max-w-[84%] ${
                            isUser
                              ? 'border-[#DCE7D2] bg-[#EEF5E6]'
                              : 'border-[#EFECE4] bg-[#F7F5EE]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[11px] font-semibold ${
                                isUser ? 'text-[#2F681B]' : 'text-[#57524C]'
                              }`}
                            >
                              {msg.senderLabel ||
                                (isUser
                                  ? senderFirstName || 'Vous'
                                  : 'Assistant Sandika')}
                            </span>

                            {mode === 'text' && !isUser && (
                              <button
                                type="button"
                                onClick={() => void playMessageAudio(msg)}
                                disabled={isLoadingThis}
                                className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-[#2F681B] hover:underline disabled:opacity-50"
                              >
                                {isLoadingThis ? (
                                  <Loader2 className="h-3 w-3 animate-spin" />
                                ) : isPlayingThis ? (
                                  <Pause className="h-3 w-3" />
                                ) : (
                                  <Play className="h-3 w-3" />
                                )}
                                <span>
                                  {isPlayingThis ? 'Arrêter' : 'Écouter'}
                                </span>
                              </button>
                            )}
                          </div>

                          {/* Lecteur audio avec barre de forme d’onde */}
                          {showPlayerBar && (
                            <div
                              className={`mt-2.5 flex items-center gap-3 rounded-xl border bg-white px-3.5 py-2.5 ${
                                isUser
                                  ? 'border-[#DCE7D2]'
                                  : 'border-[#EAE5DA]'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => void playMessageAudio(msg)}
                                disabled={isLoadingThis}
                                aria-label={
                                  isPlayingThis
                                    ? 'Mettre en pause le message vocal'
                                    : 'Écouter le message vocal'
                                }
                                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#EDF4E7] text-[#2F681B] transition-colors hover:bg-[#DCEBD0] disabled:opacity-50"
                              >
                                {isLoadingThis ? (
                                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : isPlayingThis ? (
                                  <Pause className="h-3.5 w-3.5 fill-current" />
                                ) : (
                                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                                )}
                              </button>

                              {/* Onde sonore */}
                              <div
                                aria-hidden="true"
                                className="flex h-7 flex-1 items-center gap-[3px] overflow-hidden"
                              >
                                {WAVEFORM_BARS.map((heightPct, barIdx) => (
                                  <span
                                    key={barIdx}
                                    style={{ height: `${heightPct}%` }}
                                    className={`w-[3px] flex-1 rounded-full transition-colors ${
                                      isPlayingThis
                                        ? 'animate-pulse bg-[#2F681B]'
                                        : 'bg-[#86AE70]'
                                    }`}
                                  />
                                ))}
                              </div>

                              <span className="shrink-0 text-[11px] font-medium tabular-nums text-[#6B655D]">
                                0:00 / {msg.durationLabel || '0:08'}
                              </span>
                            </div>
                          )}

                          {(showPlayerBar || msg.showTranscriptLabel) && (
                            <p
                              className={`mt-3 text-[11px] font-medium ${
                                isUser ? 'text-[#52674A]' : 'text-[#78716C]'
                              }`}
                            >
                              Transcription
                              {msg.detectedLanguage
                                ? ` · ${msg.detectedLanguage}`
                                : ''}
                            </p>
                          )}

                          <p
                            className={`${
                              showPlayerBar || msg.showTranscriptLabel
                                ? 'mt-1'
                                : 'mt-2'
                            } text-[14.5px] leading-relaxed text-[#1C1917]`}
                          >
                            {displayText}
                          </p>
                        </div>
                      </div>

                      {/* Carte produit recommandée directement sous la réponse */}
                      {suggestedProducts.length > 0 && (
                        <div className="space-y-3 sm:max-w-[84%]">
                          {suggestedProducts.map((product) => (
                            <div
                              key={product.id}
                              className="flex flex-col gap-4 rounded-2xl border border-[#ECE8DD] bg-[#FAF8F2] p-3.5 sm:flex-row sm:items-center"
                            >
                              <div className="h-28 w-full shrink-0 overflow-hidden rounded-xl border border-[#E7E2D6] bg-white sm:h-24 sm:w-28">
                                <ProductVisual
                                  product={product}
                                  className="h-full w-full"
                                />
                              </div>

                              <div className="min-w-0 flex-1">
                                <h3 className="font-serif text-[19px] font-bold leading-snug text-[#1C1917]">
                                  {product.name}
                                </h3>
                                <p className="mt-0.5 text-sm font-medium tabular-nums text-[#57524C]">
                                  {formatPrice(product.priceXof, currency)} · ≈{' '}
                                  {formatPrice(
                                    product.priceXof,
                                    currency === 'XOF' ? 'EUR' : 'XOF',
                                  )}
                                </p>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleViewRecommendedProduct(product)
                                  }
                                  className="mt-3 inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-[#C4420E] px-6 text-[13px] font-semibold text-white shadow-[0_8px_18px_-8px_rgba(196,66,14,0.45)] transition-all hover:bg-[#A63509]"
                                >
                                  Voir{' '}
                                  {product.id === 'panier-teranga-soleil'
                                    ? 'le Panier Teranga'
                                    : product.name}
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex items-center gap-2.5 rounded-2xl border border-[#EFECE4] bg-[#F7F5EE] px-5 py-4 text-xs font-medium text-[#57524C] sm:max-w-[84%]">
                    <Loader2 className="h-4 w-4 animate-spin text-[#B8320A]" />
                    <span>
                      {preferredLang === 'wo'
                        ? 'Nafi mi ngi waajal tontu bi ci wólof ak français...'
                        : 'Nafi prépare votre réponse en français et en wólof...'}
                    </span>
                  </div>
                )}

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-[#991B1B]/25 bg-[#FEE2E2]/50 px-5 py-3.5 text-xs font-medium text-[#991B1B]"
                  >
                    {errorMsg}
                  </div>
                )}

                <div ref={threadBottomRef} />
              </div>

              {/* Bloc d’enregistrement vocal : Parlez, je vous accompagne. */}
              <div className="mt-7 flex flex-col justify-between gap-4 rounded-2xl border border-[#DCE7D2] bg-[#EEF5E6] px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-serif text-[19px] font-bold text-[#1C1917]">
                    {isRecording
                      ? 'Enregistrement en cours...'
                      : 'Parlez, je vous accompagne.'}
                  </p>
                  <p
                    className={`mt-0.5 text-xs font-semibold ${
                      isRecording ? 'text-[#B8320A]' : 'text-[#2F681B]'
                    }`}
                  >
                    {isRecording ? (
                      <span className="inline-flex items-center gap-2 tabular-nums">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#B8320A]" />
                        Micro actif · {formatTimer(recordingSeconds)} — parlez
                        en français ou en wólof
                      </span>
                    ) : (
                      'Micro inactif · Appuyez pour enregistrer'
                    )}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[#52674A]">
                    <span>Activation du micro avec votre accord.</span>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      disabled={isLoading || isRecording}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex cursor-pointer items-center gap-1 font-medium underline-offset-2 hover:text-[#1C1917] hover:underline disabled:opacity-50"
                    >
                      <Upload className="h-3 w-3" aria-hidden="true" />
                      <span>Importer un audio</span>
                    </button>
                  </div>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={handleAudioUpload}
                  className="hidden"
                  aria-label="Importer un enregistrement audio"
                />

                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => void handleToggleRecording()}
                  className={`inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 text-[13px] font-semibold text-white shadow-sm whitespace-nowrap transition-all disabled:opacity-60 ${
                    isRecording
                      ? 'bg-[#991B1B] hover:bg-[#7F1D1D]'
                      : 'bg-[#C4420E] hover:bg-[#A63509]'
                  }`}
                >
                  {isRecording ? (
                    <>
                      <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Envoyer le vocal</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4" aria-hidden="true" />
                      <span>Appuyez pour parler</span>
                    </>
                  )}
                </button>
              </div>

              {/* Zone de saisie écrite */}
              <form
                onSubmit={handleFormSubmit}
                className="mt-4 flex items-center gap-2 rounded-2xl border border-[#DFDAD0] bg-white p-2 transition-colors focus-within:border-[#3D7A1C]"
              >
                <input
                  ref={textInputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isLoading || isRecording}
                  placeholder={
                    preferredLang === 'wo'
                      ? 'Bindal sa laaj ci wólof walla français...'
                      : 'Écrivez votre question...'
                  }
                  aria-label="Écrivez votre question pour l’Assistant Sandika"
                  className="h-10 min-w-0 flex-1 bg-transparent px-3 text-sm text-[#1C1917] placeholder:text-[#8E877D] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isLoading || isRecording || !input.trim()}
                  className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#C4420E] px-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#A63509] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Envoyer
                </button>
              </form>

              <p className="mt-3 text-[11px] text-[#78716C]">
                Assistant bilingue Français / Wólof · Voix, transcription et
                conseils personnalisés du marché Sandika.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
