import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Client principal Interactions API (text / JSON rapide)
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// SDK 3.x nécessite apiVersion: 'v1beta' pour gemini-3.5-transcribe et gemini-3.8-flash-lite-tts
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Priorité orientée vitesse : gemini-helium en réflexion minimale (ultra-rapide)
const TEXT_MODELS_PRIORITY: Array<{
  model: string;
  thinkingLevel: 'minimal' | 'low';
}> = [
  { model: 'gemini-helium', thinkingLevel: 'minimal' },
  { model: 'gemini-3.5-flash-lite', thinkingLevel: 'minimal' },
  { model: 'gemini-4-hydrogen', thinkingLevel: 'low' },
];

// Cache mémoire léger pour rendre la relecture TTS quasi instantanée
const TTS_CACHE_MAX = 50;
const ttsCache = new Map<string, { audioBase64: string; mimeType: string }>();

function getCachedTts(key: string) {
  const hit = ttsCache.get(key);
  if (!hit) return undefined;
  ttsCache.delete(key);
  ttsCache.set(key, hit);
  return hit;
}

function setCachedTts(key: string, value: { audioBase64: string; mimeType: string }) {
  if (ttsCache.size >= TTS_CACHE_MAX) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, value);
}

const SANDIKA_CATALOG_CONTEXT = `SANDIKA délices — Marché Sandika, Stand N° 18, Pikine (Dakar). Diaspora (photo WhatsApp + coffrets export) & clients locaux (livraison 2h).
Produits (id | nom | FCFA / EUR) :
- mangue-kent-senegal | Mangues Kent 2kg (5kg: 6500) | 3500 / 5,35€
- corossol-thies | Corossol de Thiès 1kg | 3000 / 4,60€
- madd-casamance | Madd Casamance 1kg (2,5kg: 6000) | 2500 / 3,80€
- ditakh-frais-cayor | Ditakh du Cayor 1kg (3kg: 5500) | 2000 / 3,05€
- solom-senegal | Solom 1,2kg (2,5kg: 4000) | 1500 / 2,29€
- sideme-senegal | Sidème 500g (2,5kg: 3500) | 1000 / 1,52€
- orange-senegal | Orange fraîche 1kg (3kg: 4000) | 1500 / 2,29€
- sideme-mali-senegal | Sidème Mali 500g (1,5kg: 4000) | 1500 / 2,29€
- soumpou-senegal | Soumpou (Sump) 500g (1,5kg: 4000) | 1500 / 2,29€
- papaye-locale-niayes | Papaye locale 1,5kg | 2000 / 3,05€
- goyave-rose-niayes | Goyave rose 1kg | 2000 / 3,05€
- ananas-victoria-casamance | Toll (fruit sauvage) 1,2kg | 1500 / 2,30€
- darkasse-cajou-senegal | Darkassé 1kg | 2000 / 3,05€
- cerise-senegal | Cérise 1kg | 2000 / 3,05€
- dank-senegal | Dank 500g | 500 / 0,76€
- ndiir-senegal | Ndiir 500g | 1000 / 1,52€
- coco-frais-sandika | Coco pièce | 1000 / 1,52€
- baobab-pain-singe | Melon (Pastèque) la pièce | 2000 / 3,05€
- bouye-pulpe-senegal | Coffret Douceurs du Terroir (prêt à manger) | 1500 / 2,29€
- bissap-rouge-sandika | Coffret Bissap, Dattes & Gâteaux (prêt à manger) | 2000 / 3,05€
- bissap-baobab-bouye | Coffret Saveurs & Noix (prêt à manger) | 2500 / 3,80€
- gingembre-frais-sandika | Gingembre frais 1kg | 2500 / 3,81€
- gingembre-citron-sandika | Coffret Croquant Gingembre & Fruits (prêt à manger) | 2500 / 3,80€
- amande-senegal | Coffret Amandes & Fruits Séchés (prêt à manger) | 2000 / 3,05€
- arachide-guerte-senegal | Arachide 1kg | 700 / 1,07€
- gateau-coco-sandika | Coffret Gâteau Coco & Guerté (prêt à manger) | 500 / 0,76€
- coco-trio-senegal | Trio Coco Lait/Gingembre/Menthe | 3000 / 4,60€
- panier-teranga-soleil | Panier Teranga 5kg (4-6 pers.) | 12000 / 18,29€
- panier-vitamines-soleil | Panier Vitamines 3kg (2-3 pers.) | 8500 / 12,96€
- panier-famille-genereux | Panier Famille 8kg (6-8 pers.) | 18000 / 27,44€
- panier-teranga-hibiscus | Panier Teranga Prestige 5kg | 12000 / 18,29€
- panier-teranga-diaspora | Panier Teranga Diaspora 8kg | 14500 / 22,10€
- panier-vitamines-dakar | Panier Vitamines Pikine 5kg | 9500 / 14,50€
- panier-ndiambour-decouverte | Panier Découverte 4kg | 7500 / 11,45€
- panier-prestige-maman | Panier Prestige Spécial Yaay 12kg (livraison incluse) | 22000 / 33,55€
- panier-saveurs-sauvages | Panier Saveurs Sauvages 4,5kg | 8500 / 12,95€
- panier-jus-vitalite | Panier Jus & Vitalité 6kg | 11000 / 16,75€
- coffret-terroir-ndir | Coffret Ruban Rouge Sandika | 8500 / 12,96€
- coffret-gourmand-noix | Coffret Royal Bois & Miel | 18000 / 27,44€
- panier-royal-sandika | Panier Royal Teranga 10kg | 19500 / 29,73€
- panier-gourmand-duos | Panier Duo Fruits & Coffret | 21500 / 32,78€
- panier-trio-abondance-sandika | Panier Trio Abondance Sandika 15kg (3 paniers, livraison offerte) | 24500 / 37,35€
- panier-ndiggel-terroir-sandika | Panier Ndiggel Terroir & Noix 7,5kg (11kg: 22000) | 16500 / 25,15€
- coffret-dakhar-sidem-noix | Coffret Dakhar, Sidèm & Noix (prêt à manger) | 3500 / 5,34€
- coffret-pause-ataya-coco | Coffret Pause Ataya & Coco (prêt à manger) | 3000 / 4,57€
- coffret-prestige-cajou-fruits | Coffret Prestige Émeraude & Or | 5500 / 8,38€
- coffret-plateau-sandika | Plateau Signature SANDIKA délices (7 spécialités) | 6500 / 9,91€
- coffret-trio-marbre-sandika | Coffret Trio Marbre & Sauge (3 boîtes) | 9500 / 14,48€
- coffret-tour-noire-sandika | Coffret Tour Ébène 4 Étages | 12500 / 19,06€
- coffret-kraft-duo-sandika | Coffret Ruban Satin Sandika (lot 4: 22000) | 6000 / 9,15€
Livraison : Retrait gratuit Stand N° 18 (Pikine). Express Dakar 2h : 1500 FCFA (offerte dès 20000 FCFA).
Paiement : Wave, Orange Money, Carte (Visa/Mastercard), espèces. WhatsApp suivi : +221 77 450 82 10. Lun-Sam 10h-20h.
Conseils bien-être (tradition culinaire, non médical) : Bouye/ditakh à froid pour préserver vitamine C ; bissap infusion courte ; mangue/papaye mûres hors frigo.`;

const ASSISTANT_SYSTEM_INSTRUCTION = `Tu es Nafi, assistante bilingue (Français/Wolof) de SANDIKA délices (Marché Sandika, Stand N° 18, Pikine).
Règles :
1. Réponds de manière chaleureuse et très concise (1 à 2 phrases max) en français naturel (frenchText) ET en wolof courant de Dakar (wolofText).
2. Adapte selon client diaspora (photo WhatsApp, coffret export) ou local à Dakar.
3. Utilise uniquement les produits, prix et règles du catalogue ci-dessous.
4. Mets uniquement des IDs exacts du catalogue dans recommendedProductIds (1 à 2 max si pertinent, sinon []).

${SANDIKA_CATALOG_CONTEXT}`;

function extractGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (
    raw.includes('PERMISSION_DENIED') ||
    raw.includes('API_KEY_INVALID') ||
    raw.includes('403')
  ) {
    return {
      status: 403,
      message:
        'Clé API Gemini invalide ou non configurée. Veuillez vérifier GEMINI_API_KEY dans Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message:
        'Quota Gemini temporairement atteint. Veuillez réessayer dans quelques instants.',
    };
  }
  if (raw.includes('UNAVAILABLE') || raw.includes('503')) {
    return {
      status: 503,
      message:
        'Le service IA est momentanément saturé. Veuillez réessayer dans quelques secondes.',
    };
  }
  return {
    status: 500,
    message: `Erreur du service IA : ${raw}`,
  };
}

function isRetryableError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err);
  return (
    raw.includes('503') ||
    raw.includes('UNAVAILABLE') ||
    raw.includes('429') ||
    raw.includes('RESOURCE_EXHAUSTED') ||
    raw.includes('404') ||
    raw.includes('NOT_FOUND')
  );
}

async function generateInteractionWithFallback(
  params: Omit<
    Parameters<typeof ai.interactions.create>[0],
    'model' | 'generation_config' | 'store'
  > & { stream?: false },
) {
  let lastError: unknown;
  for (const candidate of TEXT_MODELS_PRIORITY) {
    try {
      return await ai.interactions.create({
        ...params,
        model: candidate.model,
        generation_config: {
          thinking_level: candidate.thinkingLevel,
        },
        store: false,
      });
    } catch (err) {
      lastError = err;
      if (!isRetryableError(err)) {
        throw err;
      }
      console.warn(
        `[SANDIKA IA] Modèle ${candidate.model} indisponible, bascule vers le suivant.`,
      );
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '18mb' }));

  app.post('/api/assistant', async (req, res) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error:
          'Clé GEMINI_API_KEY manquante côté serveur. Configurez-la dans Settings > Secrets.',
      });
      return;
    }

    const {
      message,
      history = [],
      preferredLang = 'fr',
    } = req.body as {
      message?: string;
      history?: Array<{ role: string; text: string }>;
      preferredLang?: 'fr' | 'wo';
    };

    if (!message || !message.trim()) {
      res.status(400).json({ error: 'Le message ne peut pas être vide.' });
      return;
    }

    try {
      const formattedHistory = history
        .slice(-6)
        .map((item) => `${item.role === 'user' ? 'Client' : 'Nafi'}: ${item.text}`)
        .join('\n');

      const langHint =
        preferredLang === 'wo'
          ? '(Le client souhaite particulièrement échanger en wolof — soigne tout particulièrement la version wolof.)\n'
          : '';

      const prompt = formattedHistory
        ? `${langHint}Historique récent :\n${formattedHistory}\n\nNouveau message du client :\n${message.trim()}`
        : `${langHint}${message.trim()}`;

      const interaction = await generateInteractionWithFallback({
        input: prompt,
        system_instruction: ASSISTANT_SYSTEM_INSTRUCTION,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              frenchText: {
                type: 'string',
                description: 'Réponse naturelle et concise en français (1-2 phrases).',
              },
              wolofText: {
                type: 'string',
                description: 'Même réponse en wolof sénégalais naturel.',
              },
              recommendedProductIds: {
                type: 'array',
                items: { type: 'string' },
              },
            },
            required: ['frenchText', 'wolofText', 'recommendedProductIds'],
          },
        },
      });

      const parsed = JSON.parse((interaction.output_text ?? '{}').trim() || '{}');
      res.json({
        frenchText:
          parsed.frenchText ??
          'Bonjour, comment puis-je vous aider chez SANDIKA délices ?',
        wolofText:
          parsed.wolofText ??
          'Dalal ak jàmm ci SANDIKA délices, nan laa la mëna dimbali ?',
        recommendedProductIds: Array.isArray(parsed.recommendedProductIds)
          ? parsed.recommendedProductIds
          : [],
      });
    } catch (err) {
      const { status, message: errMsg } = extractGeminiError(err);
      res.status(status).json({ error: errMsg });
    }
  });

  app.post('/api/transcribe', async (req, res) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error:
          'Clé GEMINI_API_KEY manquante côté serveur. Configurez-la dans Settings > Secrets.',
      });
      return;
    }

    const { audioBase64, mimeType } = req.body as {
      audioBase64?: string;
      mimeType?: string;
    };

    if (!audioBase64 || !mimeType) {
      res.status(400).json({ error: 'Données audio ou type MIME manquant.' });
      return;
    }

    try {
      // Étape 1 : Transcription audio rapide via gemini-3.5-transcribe (endpoint v1beta)
      const audioInput = [
        {
          type: 'audio' as const,
          mime_type: mimeType,
          data: audioBase64,
        },
        {
          type: 'text' as const,
          text: 'Transcris exactement cet audio (français, wolof ou mélange des deux). Donne uniquement la transcription fidèle.',
        },
      ];

      let rawTranscript = '';
      try {
        const transcribeResult = await audioAi.interactions.create({
          model: 'gemini-3.5-transcribe',
          input: audioInput,
          store: false,
        });
        rawTranscript = (transcribeResult.output_text ?? '').trim();
      } catch (transcribeErr) {
        if (!isRetryableError(transcribeErr)) {
          throw transcribeErr;
        }
        const fallbackTranscribe = await generateInteractionWithFallback({
          input: audioInput,
        });
        rawTranscript = (fallbackTranscribe.output_text ?? '').trim();
      }

      if (!rawTranscript) {
        res.status(422).json({
          error:
            'Aucune parole distincte n’a pu être détectée dans l’enregistrement. Veuillez réessayer.',
        });
        return;
      }

      // Étape 2 : Alignement bilingue + réponse rapide via gemini-helium (thinking_level: minimal)
      const bilingualResult = await generateInteractionWithFallback({
        input: `Transcription brute d'un vocal client : "${rawTranscript}".
1. detectedLanguage : "Français", "Wolof" ou "Français & Wolof".
2. frenchTranscript et wolofTranscript : versions propres.
3. assistantReplyFr et assistantReplyWo : réponse concise (1-2 phrases) de Nafi.
4. recommendedProductIds : 1 à 2 IDs exacts du catalogue si pertinent.`,
        system_instruction: ASSISTANT_SYSTEM_INSTRUCTION,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              detectedLanguage: { type: 'string' },
              frenchTranscript: { type: 'string' },
              wolofTranscript: { type: 'string' },
              assistantReplyFr: { type: 'string' },
              assistantReplyWo: { type: 'string' },
              recommendedProductIds: {
                type: 'array',
                items: { type: 'string' },
              },
            },
            required: [
              'detectedLanguage',
              'frenchTranscript',
              'wolofTranscript',
              'assistantReplyFr',
              'assistantReplyWo',
              'recommendedProductIds',
            ],
          },
        },
      });

      const parsed = JSON.parse((bilingualResult.output_text ?? '{}').trim() || '{}');
      res.json({
        originalTranscript: rawTranscript,
        detectedLanguage: parsed.detectedLanguage ?? 'Français & Wolof',
        frenchTranscript: parsed.frenchTranscript ?? rawTranscript,
        wolofTranscript: parsed.wolofTranscript ?? rawTranscript,
        assistantReplyFr: parsed.assistantReplyFr ?? '',
        assistantReplyWo: parsed.assistantReplyWo ?? '',
        recommendedProductIds: Array.isArray(parsed.recommendedProductIds)
          ? parsed.recommendedProductIds
          : [],
      });
    } catch (err) {
      const { status, message: errMsg } = extractGeminiError(err);
      res.status(status).json({ error: errMsg });
    }
  });

  app.post('/api/tts', async (req, res) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error:
          'Clé GEMINI_API_KEY manquante côté serveur. Configurez-la dans Settings > Secrets.',
      });
      return;
    }

    const { text, lang = 'fr' } = req.body as {
      text?: string;
      lang?: 'fr' | 'wo';
    };

    if (!text || !text.trim()) {
      res.status(400).json({ error: 'Le texte à lire est vide.' });
      return;
    }

    try {
      const normalizedText = text.trim().slice(0, 600);
      const cacheKey = `${lang}:${normalizedText}`;
      const cached = getCachedTts(cacheKey);
      if (cached) {
        res.json(cached);
        return;
      }

      const styleInstruction =
        lang === 'wo'
          ? 'Warm, welcoming Senegalese merchant speaking Wolof clearly and naturally'
          : 'Warm, friendly French-speaking Senegalese fruit merchant at Marché Sandika';

      const ttsInteraction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: normalizedText,
            annotations: [
              {
                type: 'speech_metadata',
                style: styleInstruction,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              voice: 'Kore',
            },
          ],
        },
        store: false,
      });

      const audioBase64 = ttsInteraction.output_audio?.data;

      if (!audioBase64) {
        res.status(502).json({
          error: 'Impossible de générer la synthèse vocale pour ce message.',
        });
        return;
      }

      const payload = {
        audioBase64,
        mimeType: ttsInteraction.output_audio?.mime_type || 'audio/wav',
      };
      setCachedTts(cacheKey, payload);
      res.json(payload);
    } catch (err) {
      const { status, message: errMsg } = extractGeminiError(err);
      res.status(status).json({ error: errMsg });
    }
  });

const AUTHORITATIVE_CATALOG_PRICES: Record<
  string,
  { name: string; baseXof: number; variants: Record<string, { label: string; deltaXof: number }> }
> = {
  'mangue-kent-senegal': {
    name: 'Mangues Kent de Casamance · 2kg',
    baseXof: 3500,
    variants: {
      'lot-2kg': { label: 'Lot Dégustation', deltaXof: 0 },
      'caisse-5kg': { label: 'Caisse Famille', deltaXof: 3000 },
    },
  },
  'corossol-thies': {
    name: 'Corossol de Thiès',
    baseXof: 3000,
    variants: {
      'piece-1kg': { label: 'La pièce', deltaXof: 0 },
      'lot-2-pieces': { label: 'Lot 2 pièces', deltaXof: 2500 },
    },
  },
  'madd-casamance': {
    name: 'Madd de Casamance',
    baseXof: 2500,
    variants: {
      'sachet-1kg': { label: 'Le sachet 1 kg', deltaXof: 0 },
      'seau-2-5kg': { label: 'Seau Famille', deltaXof: 3500 },
    },
  },
  'ditakh-frais-cayor': {
    name: 'Ditakh frais du Cayor',
    baseXof: 2000,
    variants: {
      'panier-1kg': { label: 'Panier 1 kg', deltaXof: 0 },
      'panier-3kg': { label: 'Grand Panier 3 kg', deltaXof: 3500 },
    },
  },
  'panier-teranga-diaspora': {
    name: 'Panier Teranga Diaspora',
    baseXof: 14500,
    variants: {
      'teranga-8kg': { label: 'Panier Teranga 8 kg', deltaXof: 0 },
      'teranga-14kg': { label: 'Grand Panier Keur Gui', deltaXof: 8500 },
    },
  },
  'solom-senegal': {
    name: 'Solom',
    baseXof: 1500,
    variants: {
      'sachet-1kg-solom': { label: 'Le sachet 1,2 kg', deltaXof: 0 },
      'lot-2-5kg-solom': { label: 'Grand Format 2,5 kg', deltaXof: 2500 },
    },
  },
  'bissap-baobab-bouye': {
    name: 'Coffret Saveurs & Noix',
    baseXof: 2500,
    variants: {
      'duo-750g': { label: '6 douceurs prêtes à manger', deltaXof: 0 },
      'coffret-export-2kg': { label: 'Coffret Export 2 kg', deltaXof: 4000 },
    },
  },
  'panier-vitamines-dakar': {
    name: 'Panier Vitamines de Pikine',
    baseXof: 9500,
    variants: {
      'panier-5kg': { label: 'Panier 5 kg', deltaXof: 0 },
      'panier-9kg': { label: 'Panier 9 kg', deltaXof: 6500 },
    },
  },
  'ananas-victoria-casamance': {
    name: 'Toll (fruit sauvage)',
    baseXof: 1500,
    variants: {
      'piece-1-2kg': { label: 'Le lot', deltaXof: 0 },
      'lot-3-ananas': { label: 'Lot 3 sachets', deltaXof: 2500 },
    },
  },
  'goyave-rose-niayes': {
    name: 'Goyave rose des Niayes',
    baseXof: 2000,
    variants: {
      'panier-1kg-goyave': { label: 'Panier 1 kg', deltaXof: 0 },
      'panier-2kg-goyave': { label: 'Panier 2 kg', deltaXof: 1800 },
    },
  },
  'coco-trio-senegal': {
    name: 'Coco Lait, Coco Gingembre & Coco Menthe',
    baseXof: 3000,
    variants: {
      'trio-3-sachets': { label: 'Trio 3 saveurs', deltaXof: 0 },
      'lot-6-sachets-export': { label: 'Lot Export 6 sachets', deltaXof: 2500 },
    },
  },
  'gingembre-citron-sandika': {
    name: 'Coffret Croquant Gingembre & Fruits',
    baseXof: 2500,
    variants: {
      'duo-1-5kg': { label: '6 assortiments prêts à croquer', deltaXof: 0 },
      'duo-3kg': { label: 'Format Famille 3 kg', deltaXof: 2200 },
    },
  },
  'panier-ndiambour-decouverte': {
    name: 'Panier Découverte du Marché',
    baseXof: 7500,
    variants: {
      'decouverte-4kg': { label: 'Panier 4 kg', deltaXof: 0 },
      'decouverte-8kg': { label: 'Double Panier 8 kg', deltaXof: 6000 },
    },
  },
  'panier-prestige-maman': {
    name: 'Panier Prestige « Spécial Yaay »',
    baseXof: 22000,
    variants: {
      'prestige-12kg': { label: 'Panier Prestige 12 kg', deltaXof: 0 },
      'prestige-royal-18kg': { label: 'Corbeille Royale 18 kg', deltaXof: 9000 },
    },
  },
  'panier-saveurs-sauvages': {
    name: 'Panier Saveurs Sauvages du Terroir',
    baseXof: 8500,
    variants: {
      'sauvage-4-5kg': { label: 'Panier Terroir 4,5 kg', deltaXof: 0 },
      'sauvage-8kg': { label: 'Grand Panier Terroir 8 kg', deltaXof: 6500 },
    },
  },
  'panier-jus-vitalite': {
    name: 'Panier Jus & Vitalité Maison',
    baseXof: 11000,
    variants: {
      'vitalite-6kg': { label: 'Panier Jus 6 kg', deltaXof: 0 },
      'vitalite-11kg': { label: 'Format Réception 11 kg', deltaXof: 8000 },
    },
  },
  'sideme-senegal': {
    name: 'Sidème',
    baseXof: 1000,
    variants: {
      'sachet-1kg-sideme': { label: 'Sachet de 500 g', deltaXof: 0 },
      'lot-2-5kg-sideme': { label: 'Lot Famille 2,5 kg', deltaXof: 2500 },
    },
  },
  'orange-senegal': {
    name: 'Orange fraîche',
    baseXof: 1500,
    variants: {
      'orange-1kg': { label: 'Le kg', deltaXof: 0 },
      'orange-3kg': { label: 'Lot Famille 3 kg', deltaXof: 2500 },
    },
  },
  'sideme-mali-senegal': {
    name: 'Sidème Mali',
    baseXof: 1500,
    variants: {
      'sideme-mali-500g': { label: 'Sachet de 500 g', deltaXof: 0 },
      'sideme-mali-1-5kg': { label: 'Lot Famille 1,5 kg', deltaXof: 2500 },
    },
  },
  'soumpou-senegal': {
    name: 'Soumpou (Sump)',
    baseXof: 1500,
    variants: {
      'soumpou-500g': { label: 'Sachet de 500 g', deltaXof: 0 },
      'soumpou-1-5kg': { label: 'Lot Famille 1,5 kg', deltaXof: 2500 },
    },
  },
  'papaye-locale-niayes': {
    name: 'Papaye locale',
    baseXof: 2000,
    variants: {
      'papaye-1-5kg': { label: 'La pièce', deltaXof: 0 },
      'papaye-lot-2': { label: 'Lot 2 pièces', deltaXof: 1800 },
    },
  },
  'panier-teranga-soleil': {
    name: 'Panier Teranga',
    baseXof: 12000,
    variants: {
      'teranga-5kg': { label: '5 kg environ · 4 à 6 personnes', deltaXof: 0 },
    },
  },
  'panier-vitamines-soleil': {
    name: 'Panier Vitamines',
    baseXof: 8500,
    variants: {
      'vitamines-3kg': { label: '3 kg environ · 2 à 3 personnes', deltaXof: 0 },
    },
  },
  'panier-famille-genereux': {
    name: 'Panier Famille',
    baseXof: 18000,
    variants: {
      'famille-8kg': { label: '8 kg environ · 6 à 8 personnes', deltaXof: 0 },
    },
  },
  'panier-teranga-hibiscus': {
    name: 'Panier Teranga Prestige',
    baseXof: 12000,
    variants: {
      'teranga-hibiscus-5kg': { label: '5 kg environ · 4 à 6 personnes', deltaXof: 0 },
    },
  },
  'coffret-terroir-ndir': {
    name: 'Coffret Ruban Rouge Sandika',
    baseXof: 8500,
    variants: {
      'coffret-3kg': { label: '3 kg environ · 2 à 3 personnes', deltaXof: 0 },
    },
  },
  'coffret-gourmand-noix': {
    name: 'Coffret Royal Bois & Miel',
    baseXof: 18000,
    variants: {
      'coffret-8kg': { label: '8 kg environ · 6 à 8 personnes', deltaXof: 0 },
    },
  },
  'dank-senegal': {
    name: 'Dank',
    baseXof: 500,
    variants: {
      'dank-500g': { label: 'Le sachet de 500g', deltaXof: 0 },
    },
  },
  'coco-frais-sandika': {
    name: 'Coco',
    baseXof: 1000,
    variants: {
      'coco-piece': { label: 'La pièce', deltaXof: 0 },
    },
  },
  'baobab-pain-singe': {
    name: 'Melon (Pastèque)',
    baseXof: 2000,
    variants: {
      'baobab-1kg': { label: 'La pièce', deltaXof: 0 },
    },
  },
  'amande-senegal': {
    name: 'Coffret Amandes & Fruits Séchés',
    baseXof: 2000,
    variants: {
      'amande-1kg': { label: 'Coffret Dégustation', deltaXof: 0 },
    },
  },
  'arachide-guerte-senegal': {
    name: 'Arachide',
    baseXof: 700,
    variants: {
      'arachide-1kg': { label: '1 kg', deltaXof: 0 },
    },
  },
  'gateau-coco-sandika': {
    name: 'Coffret Gâteau Coco & Guerté',
    baseXof: 500,
    variants: {
      'gateau-coco-sachet': { label: 'Coffret Dégustation', deltaXof: 0 },
    },
  },
  'gingembre-frais-sandika': {
    name: 'Gingembre',
    baseXof: 2500,
    variants: {
      'gingembre-1kg': { label: 'Le sachet · 1kg', deltaXof: 0 },
    },
  },
  'bissap-rouge-sandika': {
    name: 'Coffret Bissap, Dattes & Gâteaux',
    baseXof: 2000,
    variants: {
      'bissap-1kg': { label: '6 douceurs prêtes à manger', deltaXof: 0 },
    },
  },
  'bouye-pulpe-senegal': {
    name: 'Coffret Douceurs du Terroir',
    baseXof: 1500,
    variants: {
      'bouye-500g': { label: '6 douceurs prêtes à manger', deltaXof: 0 },
    },
  },
  'coffret-dakhar-sidem-noix': {
    name: 'Coffret Dakhar, Sidèm & Noix',
    baseXof: 3500,
    variants: {
      'dakhar-sidem-degustation': { label: '6 douceurs prêtes à manger', deltaXof: 0 },
    },
  },
  'coffret-pause-ataya-coco': {
    name: 'Coffret Pause Ataya & Coco',
    baseXof: 3000,
    variants: {
      'ataya-coco-partage': { label: '6 douceurs prêtes à manger', deltaXof: 0 },
    },
  },
  'coffret-prestige-cajou-fruits': {
    name: 'Coffret Prestige Émeraude & Or',
    baseXof: 5500,
    variants: {
      'prestige-cajou-cadeau': { label: '6 sélections prêtes à offrir', deltaXof: 0 },
    },
  },
  'coffret-plateau-sandika': {
    name: 'Plateau Signature SANDIKA délices',
    baseXof: 6500,
    variants: {
      'plateau-signature-7': { label: '7 spécialités prêtes à offrir', deltaXof: 0 },
    },
  },
  'coffret-trio-marbre-sandika': {
    name: 'Coffret Trio Marbre & Sauge',
    baseXof: 9500,
    variants: {
      'trio-marbre-sauge': { label: '3 spécialités du marché Sandika', deltaXof: 0 },
    },
  },
  'coffret-tour-noire-sandika': {
    name: 'Coffret Tour Ébène 4 Étages',
    baseXof: 12500,
    variants: {
      'tour-ebene-4': { label: '4 spécialités prêtes à offrir', deltaXof: 0 },
    },
  },
  'coffret-kraft-duo-sandika': {
    name: 'Coffret Ruban Satin Sandika',
    baseXof: 6000,
    variants: {
      'ruban-satin-unite': { label: '5 spécialités prêtes à offrir', deltaXof: 0 },
      'ruban-satin-lot-4': { label: 'Lot 4 coffrets', deltaXof: 16000 },
    },
  },
  'ndiir-senegal': {
    name: 'Ndiir',
    baseXof: 1000,
    variants: {
      'ndiir-500g': { label: 'Le sachet de 500g', deltaXof: 0 },
    },
  },
  'darkasse-cajou-senegal': {
    name: 'Darkassé',
    baseXof: 2000,
    variants: {
      'darkasse-1kg': { label: '1kg', deltaXof: 0 },
    },
  },
  'cerise-senegal': {
    name: 'Cérise',
    baseXof: 2000,
    variants: {
      'cerise-1kg': { label: 'Le panier · env. 1kg', deltaXof: 0 },
    },
  },
  'panier-royal-sandika': {
    name: 'Panier Royal Teranga',
    baseXof: 19500,
    variants: {
      'royal-10kg': { label: '10 kg environ · 6 à 8 personnes', deltaXof: 0 },
    },
  },
  'panier-gourmand-duos': {
    name: 'Panier Duo Fruits & Coffret',
    baseXof: 21500,
    variants: {
      'duo-panier-coffret': { label: 'Fruits frais + coffret gourmand', deltaXof: 0 },
    },
  },
  'panier-trio-abondance-sandika': {
    name: 'Panier Trio Abondance Sandika',
    baseXof: 24500,
    variants: {
      'trio-15kg': { label: 'Trio 3 paniers (~15 kg)', deltaXof: 0 },
      'trio-prestige-18kg': { label: 'Grand Trio Prestige (~18 kg)', deltaXof: 4500 },
    },
  },
  'panier-ndiggel-terroir-sandika': {
    name: 'Panier Ndiggel Terroir & Noix',
    baseXof: 16500,
    variants: {
      'ndiggel-7-5kg': { label: 'Grand Panier (~7,5 kg)', deltaXof: 0 },
      'ndiggel-11kg': { label: 'Format Réception (~11 kg)', deltaXof: 5500 },
    },
  },
};

  app.post('/api/checkout/session', async (req, res) => {
    const { items, deliveryZone, paymentMethod, orderNumber } = req.body as {
      items?: Array<{
        productId?: string;
        variantId?: string;
        quantity?: number;
        maturityLabel?: string;
      }>;
      deliveryZone?: string;
      paymentMethod?: 'wave' | 'orange-money' | 'card' | 'cod';
      orderNumber?: string;
    };

    if (!Array.isArray(items) || items.length === 0 || items.length > 20) {
      res.status(400).json({ error: 'Panier invalide.' });
      return;
    }

    if (
      typeof paymentMethod !== 'string' ||
      !['wave', 'orange-money', 'card', 'cod'].includes(paymentMethod)
    ) {
      res.status(400).json({ error: 'Moyen de paiement non pris en charge.' });
      return;
    }

    const resolvedItems: Array<{
      name: string;
      variantLabel: string;
      quantity: number;
      unitPriceXof: number;
    }> = [];

    for (const rawItem of items) {
      if (!rawItem.productId || typeof rawItem.productId !== 'string') {
        res.status(400).json({ error: 'Produit invalide dans le panier.' });
        return;
      }
      const productEntry = AUTHORITATIVE_CATALOG_PRICES[rawItem.productId];
      if (!productEntry) {
        res.status(400).json({ error: `Produit inconnu : ${rawItem.productId}` });
        return;
      }
      const variantId =
        typeof rawItem.variantId === 'string' &&
        productEntry.variants[rawItem.variantId]
          ? rawItem.variantId
          : Object.keys(productEntry.variants)[0];
      const variantEntry = productEntry.variants[variantId];
      const qty = Number(rawItem.quantity ?? 1);
      if (!Number.isInteger(qty) || qty < 1 || qty > 10) {
        res.status(400).json({ error: 'Quantité invalide (1 à 10 max).' });
        return;
      }
      const COFFRET_IDS = new Set([
        'bissap-baobab-bouye',
        'coco-trio-senegal',
        'gingembre-citron-sandika',
        'coffret-terroir-ndir',
        'coffret-gourmand-noix',
        'amande-senegal',
        'gateau-coco-sandika',
        'bissap-rouge-sandika',
        'bouye-pulpe-senegal',
        'coffret-dakhar-sidem-noix',
        'coffret-pause-ataya-coco',
        'coffret-prestige-cajou-fruits',
        'coffret-plateau-sandika',
        'coffret-trio-marbre-sandika',
        'coffret-tour-noire-sandika',
        'coffret-kraft-duo-sandika',
      ]);
      const maturitySuffix =
        !COFFRET_IDS.has(rawItem.productId) &&
        typeof rawItem.maturityLabel === 'string' &&
        rawItem.maturityLabel.trim()
          ? ` · ${rawItem.maturityLabel.trim().slice(0, 32)}`
          : '';
      resolvedItems.push({
        name: productEntry.name,
        variantLabel: `${variantEntry.label}${maturitySuffix}`,
        quantity: qty,
        unitPriceXof: productEntry.baseXof + variantEntry.deltaXof,
      });
    }

    const subtotalXof = resolvedItems.reduce(
      (sum, item) => sum + item.unitPriceXof * item.quantity,
      0,
    );
    const isStandPickup =
      typeof deliveryZone === 'string' && deliveryZone.startsWith('Retrait');
    const shippingXof = isStandPickup || subtotalXof >= 20000 ? 0 : 1500;
    const totalXof = subtotalXof + shippingXof;

    const appBaseUrl =
      (process.env.APP_URL || '').trim().replace(/\/$/, '') ||
      'http://localhost:3000';
    const cleanRef =
      typeof orderNumber === 'string' && /^SD-[0-9]{4}-[A-Z0-9]{4}$/.test(orderNumber)
        ? orderNumber
        : `SD-${Math.floor(1000 + Math.random() * 9000)}`;

    // Espèces à la livraison : pas de passerelle externe requise
    if (paymentMethod === 'cod') {
      res.json({
        mode: 'manual_whatsapp',
        paymentStatus: 'cod',
        subtotalXof,
        shippingXof,
        totalXof,
        items: resolvedItems,
      });
      return;
    }

    // Carte bancaire Diaspora via Stripe Checkout si STRIPE_SECRET_KEY est configurée
    if (paymentMethod === 'card' && process.env.STRIPE_SECRET_KEY) {
      try {
        const params = new URLSearchParams();
        params.append('mode', 'payment');
        params.append('success_url', `${appBaseUrl}/?order=${cleanRef}&paid=1`);
        params.append('cancel_url', `${appBaseUrl}/?order=${cleanRef}&cancelled=1`);
        params.append('line_items[0][price_data][currency]', 'xof');
        params.append('line_items[0][price_data][unit_amount]', String(totalXof));
        params.append(
          'line_items[0][price_data][product_data][name]',
          `Commande SANDIKA délices ${cleanRef}`,
        );
        params.append('line_items[0][quantity]', '1');
        params.append('metadata[orderNumber]', cleanRef);

        const stripeRes = await fetch(
          'https://api.stripe.com/v1/checkout/sessions',
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: params.toString(),
          },
        );
        const stripeJson = (await stripeRes.json()) as {
          url?: string;
          error?: { message?: string };
        };
        if (stripeRes.ok && stripeJson.url) {
          res.json({
            mode: 'gateway',
            paymentStatus: 'awaiting_payment',
            checkoutUrl: stripeJson.url,
            subtotalXof,
            shippingXof,
            totalXof,
            items: resolvedItems,
          });
          return;
        }
        console.warn('[SANDIKA Stripe] Fallback manuel :', stripeJson.error?.message);
      } catch (err) {
        console.warn('[SANDIKA Stripe] Erreur réseau passerelle :', err);
      }
    }

    // Wave / Orange Money via PayTech Sénégal si PAYTECH_API_KEY + PAYTECH_API_SECRET sont configurées
    if (
      (paymentMethod === 'wave' || paymentMethod === 'orange-money') &&
      process.env.PAYTECH_API_KEY &&
      process.env.PAYTECH_API_SECRET
    ) {
      try {
        const paytechRes = await fetch(
          'https://paytech.sn/api/payment/request-payment',
          {
            method: 'POST',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
              API_KEY: process.env.PAYTECH_API_KEY,
              API_SECRET: process.env.PAYTECH_API_SECRET,
            },
            body: JSON.stringify({
              item_name: `Commande SANDIKA délices ${cleanRef}`,
              item_price: totalXof,
              currency: 'XOF',
              ref_command: cleanRef,
              command_name: `Panier SANDIKA ${cleanRef}`,
              env: 'prod',
              success_url: `${appBaseUrl}/?order=${cleanRef}&paid=1`,
              cancel_url: `${appBaseUrl}/?order=${cleanRef}&cancelled=1`,
            }),
          },
        );
        const paytechJson = (await paytechRes.json()) as {
          success?: number;
          redirect_url?: string;
        };
        if (paytechRes.ok && paytechJson.redirect_url) {
          res.json({
            mode: 'gateway',
            paymentStatus: 'awaiting_payment',
            checkoutUrl: paytechJson.redirect_url,
            subtotalXof,
            shippingXof,
            totalXof,
            items: resolvedItems,
          });
          return;
        }
      } catch (err) {
        console.warn('[SANDIKA PayTech] Erreur réseau passerelle :', err);
      }
    }

    // Fallback propre lorsque les clés marchandes Wave / OM / Stripe ne sont pas encore configurées
    res.json({
      mode: 'manual_whatsapp',
      paymentStatus: 'awaiting_payment',
      subtotalXof,
      shippingXof,
      totalXof,
      items: resolvedItems,
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const publicDir = path.resolve(__dirname, 'public');
    if (fs.existsSync(publicDir)) {
      app.use(express.static(publicDir));
    }
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('/{*path}', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SANDIKA délices server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
