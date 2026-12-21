import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../../chatgpt-auth';
import {recordsRequest} from '../../../lib/records-service';

export const dynamic='force-dynamic';
export async function GET(request:Request){
  return recordsRequest(request,getChatGPTUser,env.DB!);
}
export async function POST(request:Request){
  return recordsRequest(request,getChatGPTUser,env.DB!,{key:env.PORTAL_SIGNING_KEY});
}
