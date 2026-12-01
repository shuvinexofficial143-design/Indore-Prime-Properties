import "server-only";
import {ciStorageRoot,ciPut,ciGet,ciDelete} from "./ci-object-store.mjs";
import {boundedObject} from "./storage-read.mjs";
import {S3Client,PutObjectCommand,GetObjectCommand,DeleteObjectCommand} from "@aws-sdk/client-s3";
const vars=["S3_BUCKET","S3_REGION","S3_ACCESS_KEY_ID","S3_SECRET_ACCESS_KEY"] as const;
export function storageMode(){return ciStorageRoot()?"disposable-ci":vars.every(k=>Boolean(process.env[k]))?"s3":"disabled";}
export function storageConfigured(){return storageMode()!=="disabled";}
function client(){if(storageMode()!=="s3")throw Error("Media storage not configured");const endpoint=process.env.S3_ENDPOINT;if(endpoint&&new URL(endpoint).protocol!=="https:")throw Error("Storage endpoint must use HTTPS");return new S3Client({region:process.env.S3_REGION!,endpoint: endpoint||undefined,forcePathStyle:!!endpoint,credentials:{accessKeyId:process.env.S3_ACCESS_KEY_ID!,secretAccessKey:process.env.S3_SECRET_ACCESS_KEY!}});}
export async function storeObject(key:string,body:Uint8Array,mime:string){const root=ciStorageRoot();if(root)return ciPut(root,key,body);const s=client();try{await s.send(new PutObjectCommand({Bucket:process.env.S3_BUCKET!,Key:key,Body:body,ContentType:mime}));}finally{s.destroy();}}
export async function readObject(key:string){const root=ciStorageRoot();if(root)return ciGet(root,key);const s=client();try{const r=await s.send(new GetObjectCommand({Bucket:process.env.S3_BUCKET!,Key:key}));if(!r.Body)throw Error("Object missing");return await boundedObject(r.Body,r.ContentLength);}finally{s.destroy();}}
export async function deleteObject(key:string){const root=ciStorageRoot();if(root)return ciDelete(root,key);const s=client();try{await s.send(new DeleteObjectCommand({Bucket:process.env.S3_BUCKET!,Key:key}));}finally{s.destroy();}}
