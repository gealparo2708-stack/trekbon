// Cloudflare Pages Function: atiende todo /api/bongara/* con el backend del panel.
// Las variables SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY y R2_BUCKET_NAME, y el binding
// R2 "MEDIA", se configuran en Cloudflare (Settings → Variables y Bindings).
import { handle } from '../../../backend/worker.mjs';

export const onRequest = ({ request, env }) => handle(request, env);
