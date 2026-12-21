import type { Entry } from '../app/model';

// Les vérifications de relation et de version sont dans la même requête que l’écriture.
export function change(owner:string,r:Entry,remove:boolean){
 const client='clientId' in r && r.clientId ? r.clientId : null;
 if(remove)return {
  sql:"DELETE FROM records WHERE owner=? AND id=? AND kind=? AND revision=? AND NOT EXISTS (SELECT 1 FROM records child WHERE child.owner=? AND child.client=?) AND (kind!='visit' OR (json_extract(payload,'$.paid')='' AND json_extract(payload,'$.signature')=''))",
  params:[owner,r.id,r.kind,r.rev,owner,r.id]
 };
 const value=JSON.stringify({...r,rev:r.rev+1});
 const parent='(? IS NULL OR EXISTS (SELECT 1 FROM records p WHERE p.owner=? AND p.id=? AND p.kind=\'person\'))';
 if(r.rev===0)return {
  sql:'INSERT INTO records (owner,id,kind,client,revision,payload) SELECT ?,?,?,?,1,? WHERE '+parent+' ON CONFLICT(owner,id) DO NOTHING',
  params:[owner,r.id,r.kind,client,value,client,owner,client]
 };
 return {
  sql:'UPDATE records SET payload=?,client=?,revision=revision+1 WHERE owner=? AND id=? AND kind=? AND revision=? AND '+parent+
   " AND (kind!='visit' OR (json_extract(payload,'$.paid')='' AND json_extract(payload,'$.signature')='' AND NOT EXISTS (SELECT 1 FROM records inv WHERE inv.owner=records.owner AND inv.client=records.id AND inv.kind='invoice' AND NOT EXISTS (SELECT 1 FROM records cr WHERE cr.owner=inv.owner AND cr.id='credit:'||inv.id))) OR json_remove(payload,'$.rev','$.paid','$.method')=json_remove(?,'$.rev','$.paid','$.method'))",
  params:[value,client,owner,r.id,r.kind,r.rev,client,owner,client,value]
 };
}
