
import { createClient } from '@supabase/supabase-js';

// =========================================================================
// 🔑 VOS CLÉS SUPABASE (Inscrivez-les ici une fois pour toutes)
// =========================================================================

// 1. Collez l'URL de votre projet (Project URL) entre les guillemets ci-dessous
// Exemple : "https://xkxqxqxqxqxqxqxq.supabase.co"
const HARDCODED_URL = ""; 

// 2. Collez votre clé API publique (anon public) entre les guillemets ci-dessous
// Exemple : "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
const HARDCODED_KEY = "";

// =========================================================================

let client = null;

try {
    // Nettoyage des chaînes
    const clean = (str: string | undefined | null) => {
        if (!str || typeof str !== 'string') return null;
        const cleaned = str.trim().replace(/["']/g, '');
        return cleaned.length > 5 ? cleaned : null;
    };

    // Priorité : Clés en dur dans le code > LocalStorage > Variables d'environnement
    const url = clean(HARDCODED_URL) || clean(localStorage.getItem('digitrestau_supabase_url')) || clean((import.meta as any).env?.VITE_SUPABASE_URL);
    const key = clean(HARDCODED_KEY) || clean(localStorage.getItem('digitrestau_supabase_key')) || clean((import.meta as any).env?.VITE_SUPABASE_ANON_KEY);

    // Initialisation
    if (url && key && url.startsWith('http')) {
        console.log("✅ Connexion Supabase initiée avec :", url);
        client = createClient(url, key, {
            auth: {
                persistSession: true,
                autoRefreshToken: true,
            }
        });
    } else {
        console.warn("⚠️ Aucune configuration Supabase trouvée. L'application tourne en mode LOCAL (Demo).");
    }

} catch (error) {
    console.error("❌ Erreur critique Supabase :", error);
    client = null;
}

export const supabase = client;
