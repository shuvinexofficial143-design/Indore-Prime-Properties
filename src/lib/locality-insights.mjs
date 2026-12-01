import {locations} from "./catalog.mjs";
export const localitySlug=name=>name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export const localityBySlug=slug=>locations.find(x=>localitySlug(x)===slug)||null;
function median(values){if(!values.length)return null;const a=[...values].sort((a,b)=>a-b),n=a.length,m=Math.floor(n/2);return n%2?a[m]:(a[m-1]+a[m])/2;}
function group(rows){return {count:rows.length,minimum:rows.length?Math.min(...rows.map(p=>p.price)):null,maximum:rows.length?Math.max(...rows.map(p=>p.price)):null,median:median(rows.map(p=>p.price)),medianPerSqFt:median(rows.filter(p=>p.area>0).map(p=>Math.round(p.price/p.area)))};}
export function localitySummary(name,rows){const matching=rows.filter(p=>p.location===name&&p.demo!==false&&(p.status===undefined||p.status==="published"));return {name,count:matching.length,buy:group(matching.filter(p=>p.purpose==="buy")),rent:group(matching.filter(p=>p.purpose==="rent")),types:Object.entries(matching.reduce((m,p)=>{m[p.type]=(m[p.type]||0)+1;return m;},Object.create(null))).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))};}
export function localitySummaries(rows){return locations.map(name=>localitySummary(name,rows));}
