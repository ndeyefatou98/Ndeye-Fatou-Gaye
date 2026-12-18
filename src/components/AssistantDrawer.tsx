import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import {
  Languages,
  Loader2,
  MessageCircle,
  Mic,
  Plus,
  Send,
  Square,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { AssistantMessage, CurrencyCode, Product } from '../types/shop';
import { buildWhatsAppTrackingUrl, formatPrice } from '../utils/format';

interface AssistantDrawerProps {
  isOpen: boolean;
  initialLang?: 'fr' | 'wo';
  initialMode?: 'text' | 'audio';
  currency: CurrencyCode;
  onClose: () => void;
  onQuickAddProduct: (product: Product) => void;
}

const INITIAL_MESSAGE: AssistantMessage = {
  id: 'welcome-nafi',
  role: 'assistant',
  frenchText:
    'Bonjour ! Je suis Nafi, votre assistante SANDIKA délices au marché de Pikine. Écrivez ou enregistrez un message vocal en français ou en wolof : je transcris dans les deux langues, je réponds à l’écrit et à l’oral, et je vous conseille les meilleurs fruits du jour.',
  wolofText:
    'Dalal ak jàmm ! Man Nafi laa, sa dimbalikat ci SANDIKA délices ca marse Sandika bu Pikine. Mën nga bind walla jël sa baat ci français walla ci wolof : dinaa ko tekki ci ñaari làkk yi te tànnal la meññeef yi gën tey.',
  recommendedProductIds: ['panier-teranga-diaspora', 'mangue-kent-senegal'],
  timestamp: new Date().toISOString(),
};

const QUICK_PROMPTS_FR = [
  'Panier pour ma famille à Pikine (15 000 FCFA)',
  'Quels fruits pour la diaspora en Europe ?',
  'Livraison en 2h à Dakar disponible ?',
];

const QUICK_PROMPTS_WO = [
  'Naka nga def, lan mo am tey ci Sandika ?',
  'Bëgg naa jël mangue ak ditax ngir sama wa kër',
  'Ñaata lay jëlee livraison ci Pikine ?',
];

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

export function AssistantDrawer({
  isOpen,
  initialLang = 'fr',
  initialMode = 'text',
  currency,
  onClose,
  onQuickAddProduct,
}: AssistantDrawerProps) {
  const [messages, setMessages] = useState<AssistantMessage[]>([
    INITIAL_MESSAGE,
  ]);
  const [preferredLang, setPreferredLang] = useState<'fr' | 'wo'>(initialLang);
  const [autoSpeakReply, setAutoSpeakReply] = useState(true);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(
    null,
  );
  const [isTtsLoadingId, setIsTtsLoadingId] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const textInputRef = useRef<HTMLInputElement | null>(null);
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);

  const stopAudioPlayback = () => {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current.currentTime = 0;
      activeAudioRef.current = null;
    }
    setSpeakingMessageId(null);
  };

  const playMessageAudio = async (
    messageId: string,
    text: string,
    lang: 'fr' | 'wo',
  ) => {
    if (speakingMessageId === messageId) {
      stopAudioPlayback();
      return;
    }

    stopAudioPlayback();
    setIsTtsLoadingId(messageId);
    setErrorMsg('');

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, lang }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Lecture audio indisponible.');
      }

      const audio = new Audio(
        `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`,
      );
      activeAudioRef.current = audio;
      setSpeakingMessageId(messageId);

      audio.onended = () => {
        setSpeakingMessageId(null);
        activeAudioRef.current = null;
      };
      audio.onerror = () => {
        setSpeakingMessageId(null);
        activeAudioRef.current = null;
        setErrorMsg('Impossible de lire le fichier audio généré.');
      };

      await audio.play();
    } catch (err) {
      setSpeakingMessageId(null);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Impossible de lire la réponse vocale.',
      );
    } finally {
      setIsTtsLoadingId(null);
    }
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
    setPreferredLang(initialLang);
  }, [initialLang]);

  useEffect(() => {
    if (!isOpen) {
      stopRecordingCleanup();
      stopAudioPlayback();
      return;
    }

    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });

    if (initialMode === 'text') {
      const id = window.setTimeout(() => textInputRef.current?.focus(), 120);
      return () => window.clearTimeout(id);
    }

    if (initialMode === 'audio') {
      const id = window.setTimeout(() => {
        void startRecording();
      }, 180);
      return () => window.clearTimeout(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      stopRecordingCleanup();
      stopAudioPlayback();
    };
  }, []);

  if (!isOpen) return null;

  const sendTextMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg('');
    const userMsg: AssistantMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      sourceType: 'text',
      frenchText: trimmed,
      wolofText: trimmed,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const historyPayload = messages.map((m) => ({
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
        throw new Error(data.error || 'Erreur lors de la réponse IA.');
      }

      const botMsg: AssistantMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        frenchText: data.frenchText,
        wolofText: data.wolofText,
        recommendedProductIds: data.recommendedProductIds ?? [],
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Impossible de joindre l’assistant.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  const processAudioBlob = async (blob: Blob, mimeType: string) => {
    setErrorMsg('');
    setIsLoading(true);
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
          data.error || 'Échec de la transcription audio Français / Wolof.',
        );
      }

      const userAudioMsg: AssistantMessage = {
        id: `audio-user-${Date.now()}`,
        role: 'user',
        sourceType: 'audio',
        detectedLanguage: data.detectedLanguage,
        originalTranscript: data.originalTranscript,
        frenchText: data.frenchTranscript,
        wolofText: data.wolofTranscript,
        timestamp: new Date().toISOString(),
      };

      const botId = `audio-bot-${Date.now() + 1}`;
      const botReplyMsg: AssistantMessage = {
        id: botId,
        role: 'assistant',
        frenchText: data.assistantReplyFr,
        wolofText: data.assistantReplyWo,
        recommendedProductIds: data.recommendedProductIds ?? [],
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userAudioMsg, botReplyMsg]);

      if (autoSpeakReply && data.assistantReplyFr) {
        const spokenText =
          preferredLang === 'wo' && data.assistantReplyWo
            ? data.assistantReplyWo
            : data.assistantReplyFr;
        void playMessageAudio(botId, spokenText, preferredLang);
      }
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
        'Le microphone n’est pas accessible dans ce navigateur. Vous pouvez écrire ou importer un fichier audio.',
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
        if (audioBlob.size > 0) {
          await processAudioBlob(audioBlob, resolvedMime);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);
      timerRef.current = window.setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } catch {
      setErrorMsg(
        'Accès au microphone refusé ou indisponible. Autorisez le micro dans votre navigateur ou importez un fichier audio.',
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

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const rem = (sec % 60).toString().padStart(2, '0');
    return `${mins}:${rem}`;
  };

  const quickPrompts =
    preferredLang === 'wo' ? QUICK_PROMPTS_WO : QUICK_PROMPTS_FR;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Assistant IA Bilingue Français et Wolof"
      onClick={onClose}
    >
      <aside
        className="animate-sandika-drawer flex h-full w-full max-w-lg flex-col bg-[#FCFBF8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* En-tête */}
        <div className="border-b border-[#E6E0D4] px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E64815] text-white">
                <Languages className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-medium text-[#1C1917]">
                  Nafi · Assistant IA Sandika
                </h2>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#3D7A1C]">
                  Écrit &amp; Audio · Français / Wolof
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l’assistant IA"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#1C1917] transition-colors hover:bg-[#F4F1EA]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Choix de la langue prioritaire + lecture vocale auto */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-[#E6E0D4] bg-[#F4F1EA] p-0.5">
              <button
                type="button"
                onClick={() => setPreferredLang('fr')}
                className={`h-7 cursor-pointer rounded-md px-3 text-[11px] font-semibold transition-colors ${
                  preferredLang === 'fr'
                    ? 'bg-[#193B17] text-white'
                    : 'text-[#57524C] hover:text-[#1C1917]'
                }`}
              >
                Français
              </button>
              <button
                type="button"
                onClick={() => setPreferredLang('wo')}
                className={`h-7 cursor-pointer rounded-md px-3 text-[11px] font-semibold transition-colors ${
                  preferredLang === 'wo'
                    ? 'bg-[#193B17] text-white'
                    : 'text-[#57524C] hover:text-[#1C1917]'
                }`}
              >
                Wolof
              </button>
            </div>

            <button
              type="button"
              onClick={() => setAutoSpeakReply((v) => !v)}
              className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-medium transition-colors ${
                autoSpeakReply
                  ? 'border-[#3D7A1C] bg-[#EDF4E7] text-[#2F681B]'
                  : 'border-[#E6E0D4] bg-white text-[#6B655D]'
              }`}
            >
              {autoSpeakReply ? (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>Réponse vocale {autoSpeakReply ? 'activée' : 'coupée'}</span>
            </button>
          </div>
        </div>

        {/* Fil de conversation bilingue */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {messages.map((msg) => {
            if (msg.role === 'user') {
              return (
                <div key={msg.id} className="flex flex-col items-end">
                  <div className="max-w-[88%] rounded-xl border border-[#E6E0D4] bg-[#1C1917] px-4 py-3 text-white">
                    {msg.sourceType === 'audio' ? (
                      <div className="space-y-2">
                        <p className="text-[11px] uppercase tracking-[0.14em] text-[#F4A918]">
                          Note vocale transcrite · {msg.detectedLanguage}
                        </p>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.12em] text-white/60">
                            Français
                          </p>
                          <p className="text-sm leading-relaxed">
                            {msg.frenchText}
                          </p>
                        </div>
                        <div className="border-t border-white/15 pt-2">
                          <p className="text-[10px] uppercase tracking-[0.12em] text-white/60">
                            Wolof
                          </p>
                          <p className="text-sm italic leading-relaxed text-[#FDE5A2]">
                            {msg.wolofText}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm leading-relaxed">{msg.frenchText}</p>
                    )}
                  </div>
                </div>
              );
            }

            const suggestedProducts = (msg.recommendedProductIds ?? [])
              .map((id) => PRODUCTS.find((p) => p.id === id))
              .filter((p): p is Product => Boolean(p));

            const isPlayingThis = speakingMessageId === msg.id;
            const isLoadingThis = isTtsLoadingId === msg.id;

            return (
              <div key={msg.id} className="space-y-3">
                <div className="rounded-xl border border-[#E6E0D4] bg-[#F4F1EA] p-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E64815]">
                          Français
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            void playMessageAudio(
                              msg.id,
                              preferredLang === 'wo' && msg.wolofText
                                ? msg.wolofText
                                : msg.frenchText,
                              preferredLang,
                            )
                          }
                          disabled={isLoadingThis}
                          className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border border-[#DED7C8] bg-white px-2 text-[11px] font-medium text-[#1C1917] transition-colors hover:border-[#E64815] disabled:opacity-50"
                        >
                          {isLoadingThis ? (
                            <Loader2 className="h-3 w-3 animate-spin text-[#E64815]" />
                          ) : isPlayingThis ? (
                            <Square className="h-3 w-3 fill-current text-[#E64815]" />
                          ) : (
                            <Volume2 className="h-3 w-3 text-[#E64815]" />
                          )}
                          <span>{isPlayingThis ? 'Arrêter' : 'Écouter'}</span>
                        </button>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[#1C1917]">
                        {msg.frenchText}
                      </p>
                    </div>

                    <div className="border-t border-[#E6E0D4] pt-3">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3D7A1C]">
                        Wolof
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#3B3630]">
                        {msg.wolofText}
                      </p>
                    </div>
                  </div>
                </div>

                {suggestedProducts.length > 0 && (
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {suggestedProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between gap-2 rounded-lg border border-[#E6E0D4] bg-white px-3 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[#1C1917]">
                            {product.name}
                          </p>
                          <p className="text-[11px] tabular-nums text-[#6B655D]">
                            {formatPrice(product.priceXof, currency)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onQuickAddProduct(product)}
                          aria-label={`Ajouter ${product.name} au panier`}
                          className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-md bg-[#E64815] px-2.5 text-[11px] font-semibold text-white hover:bg-[#CC3B0D]"
                        >
                          <Plus className="h-3 w-3" />
                          <span>Ajouter</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {isRecording && (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[#991B1B]/30 bg-[#FEE2E2]/50 px-4 py-3 text-xs text-[#991B1B]">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#991B1B]" />
                <span className="font-semibold">
                  Enregistrement en cours ({formatTimer(recordingSeconds)}) — parlez en français ou en wolof
                </span>
              </div>
              <button
                type="button"
                onClick={() => void handleToggleRecording()}
                className="shrink-0 cursor-pointer rounded-md bg-[#991B1B] px-3 py-1.5 text-[11px] font-semibold text-white"
              >
                Envoyer
              </button>
            </div>
          )}

          {isLoading && (
            <div className="flex items-center gap-2.5 rounded-xl border border-[#E6E0D4] bg-[#F4F1EA] px-4 py-3 text-xs text-[#57524C]">
              <Loader2 className="h-4 w-4 animate-spin text-[#E64815]" />
              <span>Analyse et réponse Français / Wolof en cours...</span>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl border border-[#991B1B]/30 bg-[#FEE2E2]/40 px-4 py-3 text-xs text-[#991B1B]"
            >
              {errorMsg}
            </div>
          )}

          <div ref={listEndRef} />
        </div>

        {/* Suggestions rapides */}
        <div className="border-t border-[#E6E0D4] bg-[#F4F1EA]/60 px-6 py-2.5">
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((q) => (
              <button
                key={q}
                type="button"
                disabled={isLoading || isRecording}
                onClick={() => void sendTextMessage(q)}
                className="cursor-pointer rounded-md border border-[#E6E0D4] bg-white px-2.5 py-1 text-[11px] text-[#57524C] transition-colors hover:border-[#E64815] hover:text-[#1C1917] disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Barre de saisie texte + enregistrement vocal + import audio */}
        <div className="border-t border-[#E6E0D4] bg-white px-6 py-4">
          <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              onChange={handleAudioUpload}
              className="hidden"
              aria-label="Importer un message vocal"
            />

            <button
              type="button"
              onClick={() => void handleToggleRecording()}
              disabled={isLoading}
              aria-label={
                isRecording
                  ? 'Arrêter l’enregistrement vocal'
                  : 'Enregistrer un vocal en français ou wolof'
              }
              className={`flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors ${
                isRecording
                  ? 'bg-[#991B1B] text-white'
                  : 'border border-[#E6E0D4] bg-[#F4F1EA] text-[#1C1917] hover:border-[#E64815]'
              }`}
            >
              {isRecording ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" />
                  <span className="tabular-nums">
                    {formatTimer(recordingSeconds)}
                  </span>
                </>
              ) : (
                <>
                  <Mic className="h-4 w-4 text-[#E64815]" />
                  <span className="hidden sm:inline">Vocal</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading || isRecording}
              title="Importer un fichier audio (MP3, WAV, M4A, WebM)"
              aria-label="Importer un fichier audio pour transcription"
              className="flex h-11 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E6E0D4] bg-[#FCFBF8] text-[#57524C] transition-colors hover:border-[#1C1917] hover:text-[#1C1917] disabled:opacity-50"
            >
              <Upload className="h-4 w-4" />
            </button>

            <input
              ref={textInputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading || isRecording}
              placeholder={
                preferredLang === 'wo'
                  ? 'Bindal ci wolof walla français...'
                  : 'Écrire en français ou wolof...'
              }
              aria-label="Message pour l’assistant SANDIKA délices"
              className="h-11 min-w-0 flex-1 rounded-lg border border-[#E6E0D4] bg-[#FCFBF8] px-3.5 text-sm text-[#1C1917] placeholder:text-[#8E877D] focus:border-[#E64815] focus:outline-none"
            />

            <button
              type="submit"
              disabled={isLoading || isRecording || !input.trim()}
              aria-label="Envoyer le message"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#E64815] text-white transition-colors hover:bg-[#CC3B0D] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-3 flex items-center justify-between text-[11px] text-[#6B655D]">
            <span>Audio &amp; écrit bilingues Français / Wolof</span>
            <a
              href={buildWhatsAppTrackingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#3D7A1C] hover:underline"
            >
              <MessageCircle className="h-3 w-3" />
              <span>Parler sur WhatsApp</span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
