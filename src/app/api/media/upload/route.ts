import {lockStorage} from "@/lib/storage-budget.mjs";import {boundedForm,RequestLimitError} from "@/lib/request-guards.mjs";import {NextResponse} from "next/server";import {randomUUID} from "node:crypto";import {currentUser,validOrigin} from "@/lib/auth";import {ownerProperty} from "@/lib/property-store.mjs";import {checkMedia,MAX_MEDIA} from "@/lib/media-validation.mjs";import {db} from "@/lib/db.mjs";import {storageConfigured,storeObject,deleteObject} from "@/lib/storage";
export const runtime="nodejs";
const reply=(error:string,status:number)=>NextResponse.json({error},{status});
export async function POST(req:Request){
 const u=await currentUser();if(!u||u.role!=="owner"||!validOrigin(req))return reply("Forbidden",403);
 if(!storageConfigured())return reply("Object storage is not configured",503);
 let key:string|undefined;let uploaded=false,committed=false,stage="form";
 try{
 const f=await boundedForm(req,MAX_MEDIA+65536),pid=String(f.get("property")||""),kind=String(f.get("kind")||""),title=String(f.get("title")||"").trim(),file=f.get("file");
 if(!file||typeof file==="string"||!file.size||file.size>MAX_MEDIA||!title||title.length>120)return reply("Invalid media fields or file",400);
 stage="property";if(!await ownerProperty(u.organization_id,pid))return reply("Property unavailable",404);
 const room=String(f.get("room")||"").trim(),caption=String(f.get("caption")||"").trim();if(room.length>80||caption.length>500)return reply("Invalid media metadata",400);
 stage="validation";const bytes=new Uint8Array(await file.arrayBuffer());let mime:string;try{mime=checkMedia(kind,bytes);}catch{return reply("Unsupported or invalid media file",400);}
 key=u.organization_id+"/"+pid+"/"+randomUUID();stage="database";
 const c=await db().connect();try{await c.query("BEGIN");if(!await lockStorage(c,u.organization_id,pid,bytes.length,"media")){await c.query("ROLLBACK");return reply("Media quota reached",413);}stage="storage";await storeObject(key,bytes,mime);uploaded=true;stage="metadata";const saved=await c.query("INSERT INTO property_media(organization_id,property_id,kind,mime,storage_key,bytes,title,room_label,caption) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id",[u.organization_id,pid,kind,mime,key,bytes.length,title,room,caption]);stage="commit";await c.query("COMMIT");committed=true;if(req.headers.get("accept")?.includes("application/json"))return NextResponse.json({ok:true,id:saved.rows[0].id},{status:201});}catch(e){await c.query("ROLLBACK");throw e;}finally{c.release();}
 return NextResponse.redirect(new URL("/admin/properties/"+pid,req.url),303);
 }catch(e){if(uploaded&&!committed&&key&&stage!=="commit")try{await deleteObject(key);}catch{}if(e instanceof RequestLimitError)return reply(e.message,e.status);console.error("Media upload failed at "+stage,{code:typeof e==="object"&&e!==null&&"code" in e?String(e.code).slice(0,40):"unknown"});return reply(stage==="form"?"Invalid form":stage==="validation"?"Invalid file":"Upload service unavailable",stage==="form"||stage==="validation"?400:503);}
}
