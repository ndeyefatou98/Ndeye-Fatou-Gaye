import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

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

const TEXT_MODELS_PRIORITY = [
  'gemini-4-hydrogen',
  'gemini-3-flash-preview',
  'gemini-3.1-flash-lite-preview',
];

const SANDIKA_CATALOG_CONTEXT = `
Boutique : SANDIKA délices — Marché Sandika, Stand N° 18, Commune de Pikine, Dakar, Sénégal.
Cibles :
1. Principale : Sénégalais de la diaspora (France, Europe, USA, Canada) souhaitant envoyer des paniers de fruits frais de saison à leurs proches à Dakar/Pikine/Banlieue avec preuve photo et suivi WhatsApp en direct, ou commander des coffrets export (bouye, bissap).
2. Secondaire : Consommateurs locaux à Dakar, Pikine, Guédiawaye, Thiaroye, Keur Massar, Parcelles Assainies, Plateau, Almadies (livraison en 2h le jour même ou retrait au Marché Sandika).

Catalogue actuel et prix :
- id: "mangue-kent-senegal" | Mangues Kent de Casamance · 2kg (Mango Kent bu neex) : 3 500 FCFA (≈ 5,35 €) / Caisse Famille 5 kg : 6 500 FCFA (≈ 9,90 €).
- id: "corossol-thies" | Corossol de Thiès (Corossol bu tooy) : 3 000 FCFA (≈ 4,60 €) / Lot 2 pièces : 5 500 FCFA (≈ 8,40 €).
- id: "madd-casamance" | Madd de Casamance (Màdd bu Casamance, 1 kg) : 2 500 FCFA (≈ 3,80 €) / Seau Famille 2,5 kg : 6 000 FCFA (≈ 9,15 €).
- id: "ditakh-frais-cayor" | Ditakh frais du Cayor (Ditax bu neex, 1 kg) : 2 000 FCFA (≈ 3,05 €) / Grand Panier 3 kg : 5 500 FCFA (≈ 8,40 €).
- id: "panier-teranga-diaspora" | Panier Teranga Diaspora (Mbagg u Teranga, 8 kg assortiment famille avec photo WhatsApp) : 14 500 FCFA (≈ 22,10 €) / Grand Panier Keur Gui 14 kg : 23 000 FCFA (≈ 35,05 €).
- id: "solom-senegal" | Solom (Solom bu neex, 1,2 kg) : 1 500 FCFA (≈ 2,29 €) / Grand Format 2,5 kg : 4 000 FCFA (≈ 6,10 €).
- id: "bissap-baobab-bouye" | Baobab (Bouye) & Bissap rouge (Buy ak Bisaab bu xonq, 750 g) : 2 500 FCFA (≈ 3,80 €) / Coffret Export 2 kg : 6 500 FCFA (≈ 9,90 €).
- id: "panier-vitamines-dakar" | Panier Vitamines de Pikine (Mbagg u Pikine tey, 5 kg fruits frais mélangés) : 9 500 FCFA (≈ 14,50 €) / Panier 9 kg : 16 000 FCFA (≈ 24,40 €).
- id: "ananas-victoria-casamance" | Ananas Victoria parfumé (Ananaas bu neex, env. 1,2 kg) : 1 500 FCFA (≈ 2,30 €) / Lot 3 pièces : 4 000 FCFA (≈ 6,10 €).
- id: "goyave-rose-niayes" | Goyave rose des Niayes (Guyaab bu xonq, 1 kg) : 2 000 FCFA (≈ 3,05 €) / Panier 2 kg : 3 800 FCFA (≈ 5,80 €).
- id: "coco-trio-senegal" | Coco Lait, Coco Gingembre & Coco Menthe (Koko Lait, Jinjer ak Naanaa, Trio 3 sachets) : 3 000 FCFA (≈ 4,60 €) / Lot Export 6 sachets : 5 500 FCFA (≈ 8,40 €).
- id: "gingembre-citron-sandika" | Duo Gingembre & Citrons verts (Jinjer ak Limoŋ bu vert, 1,5 kg) : 2 500 FCFA (≈ 3,80 €) / Format Famille 3 kg : 4 700 FCFA (≈ 7,15 €).
- id: "panier-ndiambour-decouverte" | Panier Découverte du Marché (Mbagg u Découverte, 4 kg) : 7 500 FCFA (≈ 11,45 €) / Double Panier 8 kg : 13 500 FCFA (≈ 20,60 €).
- id: "panier-prestige-maman" | Panier Prestige « Spécial Yaay » (Mbagg u Yaay ak Teranga, 12 kg avec ruban et photo WhatsApp, livraison Dakar incluse) : 22 000 FCFA (≈ 33,55 €) / Corbeille Royale 18 kg : 31 000 FCFA (≈ 47,25 €).
- id: "panier-saveurs-sauvages" | Panier Saveurs Sauvages du Terroir (Mbagg u Áll bi, 4,5 kg Ditakh, Madd, Dakhar & Bouye) : 8 500 FCFA (≈ 12,95 €) / Grand Panier Terroir 8 kg : 15 000 FCFA (≈ 22,85 €).
- id: "panier-jus-vitalite" | Panier Jus & Vitalité Maison (Mbagg u Ndox mi neex, 6 kg Corossol, Bissap, Gingembre, Citrons & Ananas) : 11 000 FCFA (≈ 16,75 €) / Format Réception 11 kg : 19 000 FCFA (≈ 28,95 €).
- id: "sideme-senegal" | Sidème (Sidém bu neex, 500 g) : 1 000 FCFA (≈ 1,52 €) / Lot Famille 2,5 kg : 3 500 FCFA (≈ 5,34 €).
- id: "papaye-locale-niayes" | Papaye locale (Papaye bu neex, env. 1,5 kg) : 2 000 FCFA (≈ 3,05 €) / Lot 2 pièces : 3 800 FCFA (≈ 5,80 €).
- id: "panier-teranga-soleil" | Panier Teranga (5 kg environ · 4 à 6 personnes) : 12 000 FCFA (≈ 18,29 €).
- id: "panier-vitamines-soleil" | Panier Vitamines (3 kg environ · 2 à 3 personnes) : 8 500 FCFA (≈ 12,96 €).
- id: "panier-famille-genereux" | Panier Famille (8 kg environ · 6 à 8 personnes) : 18 000 FCFA (≈ 27,44 €).
- id: "panier-teranga-hibiscus" | Panier Teranga Prestige (5 kg environ · 4 à 6 personnes) : 12 000 FCFA (≈ 18,29 €).
- id: "coffret-terroir-ndir" | Coffret Terroir (Ndir, Soumpou et Dégué · 3 kg environ) : 8 500 FCFA (≈ 12,96 €).
- id: "coffret-gourmand-noix" | Coffret Gourmand (Mangues, noix, gâteau coco et gâteau guerté · 8 kg environ) : 18 000 FCFA (≈ 27,44 €).
- id: "dank-senegal" | Dank (Le sachet de 500g) : 500 FCFA (≈ 0,76 €).
- id: "coco-frais-sandika" | Coco (La pièce) : 1 000 FCFA (≈ 1,52 €).
- id: "baobab-pain-singe" | Baobab (pain de singe, 1 kg) : 2 000 FCFA (≈ 3,05 €).
- id: "amande-senegal" | Amande (1 kg) : 2 000 FCFA (≈ 3,05 €).
- id: "arachide-guerte-senegal" | Arachide (1 kg) : 700 FCFA (≈ 1,07 €).
- id: "gateau-coco-sandika" | Gateau coco (Le sachet) : 500 FCFA (≈ 0,76 €).
- id: "gingembre-frais-sandika" | Gingembre (Le sachet · 1kg) : 2 500 FCFA (≈ 3,81 €).
- id: "bissap-rouge-sandika" | Bissap (Le sachet de 1kg) : 2 000 FCFA (≈ 3,05 €).
- id: "bouye-pulpe-senegal" | Bouye (500g) : 1 500 FCFA (≈ 2,29 €).
- id: "ndiir-senegal" | Ndiir (Le sachet de 500g) : 1 000 FCFA (≈ 1,52 €).
- id: "darkasse-cajou-senegal" | Darkassé (1kg) : 2 000 FCFA (≈ 3,05 €).
- id: "cerise-senegal" | Cérise (Le panier · env. 1kg) : 2 000 FCFA (≈ 3,05 €).

Livraison & Paiement :
- Retrait gratuit au stand N° 18 SANDIKA délices (Marché Sandika, Pikine).
- Livraison express Dakar & Pikine en 2h le jour même : 1 500 FCFA (≈ 2,30 €), offerte dès 20 000 FCFA (≈ 30,50 €).
- Paiement accepté : Wave, Orange Money, Carte bancaire (Visa / Mastercard) ou espèces à la livraison.
- Suivi de commande en temps réel sur WhatsApp (+221 77 450 82 10).
- Horaires d'ouverture : du lundi au samedi, de 10h à 20h.
`;

const ASSISTANT_SYSTEM_INSTRUCTION = `Tu es Nafi, l'assistante commerciale bilingue (Français et Wolof) de "SANDIKA délices", située au Marché Sandika, Stand N° 18 à Pikine (Dakar, Sénégal).
Règles strictes :
1. Réponds TOUJOURS de façon chaleureuse, authentique et concise avec à la fois une version française naturelle (frenchText) ET une traduction/transcription fidèle en wolof courant de Dakar (wolofText).
2. Adapte tes recommandations selon que le client est de la diaspora (envoi à sa famille à Dakar/Pikine avec photo WhatsApp, ou coffret export) ou résident local à Dakar/Pikine.
3. Utilise exclusivement les produits, tarifs (en FCFA et EUR) et modalités de livraison du contexte ci-dessous.
4. Ne mets dans "recommendedProductIds" que des identifiants exacts présents dans le catalogue si pertinent (sinon tableau vide).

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

async function generateTextWithFallback(
  params: Omit<Parameters<typeof audioAi.models.generateContent>[0], 'model'>,
) {
  let lastError: unknown;
  for (const model of TEXT_MODELS_PRIORITY) {
    try {
      return await audioAi.models.generateContent({
        model,
        ...params,
      });
    } catch (err) {
      lastError = err;
      if (!isRetryableError(err)) {
        throw err;
      }
      console.warn(`[SANDIKA IA] Modèle ${model} indisponible, bascule vers le suivant.`);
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

      const response = await generateTextWithFallback({
        contents: prompt,
        config: {
          systemInstruction: ASSISTANT_SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              frenchText: {
                type: Type.STRING,
                description: 'Réponse naturelle et précise en français.',
              },
              wolofText: {
                type: Type.STRING,
                description:
                  'Transcription / traduction fidèle de la même réponse en wolof sénégalais naturel.',
              },
              recommendedProductIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  'Identifiants des produits conseillés parmi mangue-kent-senegal, corossol-thies, madd-casamance, ditakh-frais-cayor, panier-teranga-diaspora, solom-senegal, bissap-baobab-bouye, panier-vitamines-dakar, ananas-victoria-casamance, goyave-rose-niayes, coco-trio-senegal, gingembre-citron-sandika, panier-ndiambour-decouverte, panier-prestige-maman, panier-saveurs-sauvages, panier-jus-vitalite, sideme-senegal.',
              },
            },
            required: ['frenchText', 'wolofText', 'recommendedProductIds'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim() || '{}');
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
      // Étape 1 : Transcription audio fidèle via gemini-3.5-transcribe (endpoint v1beta requis)
      const audioPart = {
        inlineData: {
          mimeType,
          data: audioBase64,
        },
      };
      const transcribePrompt = {
        text: 'Transcris exactement cet enregistrement vocal. La personne peut parler en français, en wolof ou mélanger les deux langues (français/wolof de Dakar). Ne traduis pas encore, donne uniquement la transcription fidèle.',
      };

      let rawTranscript = '';
      try {
        const transcribeResult = await audioAi.models.generateContent({
          model: 'gemini-3.5-transcribe',
          contents: { parts: [audioPart, transcribePrompt] },
        });
        rawTranscript = (transcribeResult.text ?? '').trim();
      } catch (transcribeErr) {
        if (!isRetryableError(transcribeErr)) {
          throw transcribeErr;
        }
        const fallbackTranscribe = await generateTextWithFallback({
          contents: { parts: [audioPart, transcribePrompt] },
        });
        rawTranscript = (fallbackTranscribe.text ?? '').trim();
      }

      if (!rawTranscript) {
        res.status(422).json({
          error:
            'Aucune parole distincte n’a pu être détectée dans l’enregistrement. Veuillez réessayer.',
        });
        return;
      }

      // Étape 2 : Alignement bilingue Français ↔ Wolof + réponse assistante SANDIKA délices
      const bilingualResult = await generateTextWithFallback({
        contents: `Voici la transcription brute d'un message vocal client pour SANDIKA délices : "${rawTranscript}".
1. Identifie la langue parlée ("Français", "Wolof", ou "Français & Wolof").
2. Donne la transcription propre en français (frenchTranscript) ET en wolof (wolofTranscript), afin que les deux versions soient parfaitement lisibles.
3. Réponds aussi à la demande du client en français (assistantReplyFr) et en wolof (assistantReplyWo), et indique les éventuels produits recommandés.`,
        config: {
          systemInstruction: ASSISTANT_SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              detectedLanguage: { type: Type.STRING },
              frenchTranscript: { type: Type.STRING },
              wolofTranscript: { type: Type.STRING },
              assistantReplyFr: { type: Type.STRING },
              assistantReplyWo: { type: Type.STRING },
              recommendedProductIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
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

      const parsed = JSON.parse((bilingualResult.text ?? '{}').trim() || '{}');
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
      const styleInstruction =
        lang === 'wo'
          ? 'Warm, welcoming Senegalese merchant speaking Wolof clearly and naturally'
          : 'Warm, friendly French-speaking Senegalese fruit merchant at Marché Sandika';

      const ttsResponse = await audioAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: text.trim().slice(0, 700),
                speechMetadata: {
                  style: styleInstruction,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const audioBase64 =
        ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!audioBase64) {
        res.status(502).json({
          error: 'Impossible de générer la synthèse vocale pour ce message.',
        });
        return;
      }

      res.json({
        audioBase64,
        mimeType: 'audio/wav',
      });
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
    name: 'Baobab (Bouye) & Bissap rouge',
    baseXof: 2500,
    variants: {
      'duo-750g': { label: 'Duo 750 g', deltaXof: 0 },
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
    name: 'Ananas Victoria parfumé',
    baseXof: 1500,
    variants: {
      'piece-1-2kg': { label: 'La pièce', deltaXof: 0 },
      'lot-3-ananas': { label: 'Lot 3 pièces', deltaXof: 2500 },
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
    name: 'Duo Gingembre & Citrons verts',
    baseXof: 2500,
    variants: {
      'duo-1-5kg': { label: 'Duo 1,5 kg', deltaXof: 0 },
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
    name: 'Coffret Terroir',
    baseXof: 8500,
    variants: {
      'coffret-3kg': { label: '3 kg environ · 2 à 3 personnes', deltaXof: 0 },
    },
  },
  'coffret-gourmand-noix': {
    name: 'Coffret Gourmand',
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
    name: 'Baobab (pain de singe)',
    baseXof: 2000,
    variants: {
      'baobab-1kg': { label: '1 kg', deltaXof: 0 },
    },
  },
  'amande-senegal': {
    name: 'Amande',
    baseXof: 2000,
    variants: {
      'amande-1kg': { label: '1kg', deltaXof: 0 },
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
    name: 'Gateau coco',
    baseXof: 500,
    variants: {
      'gateau-coco-sachet': { label: 'Le sachet', deltaXof: 0 },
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
    name: 'Bissap',
    baseXof: 2000,
    variants: {
      'bissap-1kg': { label: 'Le sachet de 1kg', deltaXof: 0 },
    },
  },
  'bouye-pulpe-senegal': {
    name: 'Bouye',
    baseXof: 1500,
    variants: {
      'bouye-500g': { label: '500g', deltaXof: 0 },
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
      const maturitySuffix =
        typeof rawItem.maturityLabel === 'string' && rawItem.maturityLabel.trim()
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
