export class RequestLimitError extends Error{status:number;constructor(message:string,status:number)}export function boundedText(req:Request,max:number):Promise<string>;export function originAllowed(req:Request,env?:Record<string,string|undefined>):boolean;
export function boundedForm(req:Request,max:number):Promise<FormData>;
