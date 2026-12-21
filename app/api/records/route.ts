import {env} from 'cloudflare:workers';
import {recordsRequest} from '../../../lib/records-service';
import {requireAdmin} from '../../../lib/admin-env';

export const dynamic='force-dynamic';

// Le contrôle du propriétaire précède toute lecture, écriture ou signature.
async function handle(request:Request,portal?:{key?:string}){
  const admin=await requireAdmin();
  if(admin instanceof Response)return admin;
  return recordsRequest(request,async()=>admin,env.DB!,portal);
}
export async function GET(request:Request){
  return handle(request);
}
export async function POST(request:Request){
  return handle(request,{key:env.PORTAL_SIGNING_KEY});
}
