import {env} from 'cloudflare:workers';
import {privacyHeaders} from '../../../lib/private-response';
import {checkPortal} from '../../../lib/client-portal';

export const dynamic='force-dynamic';

// Sonde réservée au site privé. Aucune identité ni information de configuration en réponse.
export async function GET(){
  const result=await checkPortal({key:env.PORTAL_SIGNING_KEY});
  return Response.json(result,{status:result.ok?200:503,headers:privacyHeaders(true)});
}
