// ============================================================
// CONFIGURATION PUBLIQUE
// La clé "publishable" est publique par conception : la sécurité des données
// repose sur les règles RLS de supabase/schema.sql. Ne jamais mettre la clé
// "service_role" ici.
// ============================================================
window.YAKIN_CONFIG = {
  supabaseUrl: "https://vxganixofgodtuzawpzo.supabase.co",
  supabaseAnonKey: "sb_publishable_8ihheBrTPporPCvVEegOog_mVe8E688",
  // true : les rappels non relus s'affichent avec une étiquette « brouillon ».
  // Mettre false une fois le contenu relu : les brouillons seront masqués.
  // Clé publique VAPID (générée avec : npx web-push generate-vapid-keys)
  vapidPublicKey: "",
  // Adresse de contact affichée dans la page Confidentialité
  contactEmail: "",
  showDrafts: true
};
