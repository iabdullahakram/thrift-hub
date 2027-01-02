export type ModelJob = {
 id:string;listing_id:string;source_path:string;provider:"sf3d"|"instantmesh";
 status:"queued"|"running"|"ready"|"failed";approved:boolean;model_path:string|null;
 model_bytes:number|null;triangles:number|null;created_at:string;error_code:string|null;
};
export type ModelState={message:string;messageUr:string;success?:boolean};
export const modelInitial:ModelState={message:"",messageUr:""};
