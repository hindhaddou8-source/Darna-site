// ============================================================
// DARNA - Configuration des intégrations (Supabase & Netlify)
// ============================================================
window.DARNA_CONFIG = {
  // Mot de passe de l'espace administrateur (à changer avant mise en ligne)
  ADMIN_PASSWORD: "darna2026",

  // Configuration Supabase (pour sauvegarde multi-appareils & publication en ligne)
  SUPABASE_URL: "",      // Ex: "https://xxxxxxxx.supabase.co"
  SUPABASE_ANON_KEY: "", // Ex: "eyJhbGciOi..."

  // Optionnel : Build Hook Netlify (si vous voulez aussi déclencher un rebuild statique)
  NETLIFY_BUILD_HOOK_URL: "",

  // Notification par e-mail via FormSubmit (gratuit, sans serveur)
  ORDER_NOTIFICATION_EMAIL: "",

  // Option alternative : EmailJS
  EMAILJS_SERVICE_ID: "",
  EMAILJS_TEMPLATE_ID: "",
  EMAILJS_PUBLIC_KEY: ""
};
