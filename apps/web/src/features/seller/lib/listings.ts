export const categories = [{id:"apparel",label:"Fashion"},{id:"footwear",label:"Footwear"},{id:"tech",label:"Tech"},{id:"home",label:"Home"},{id:"bags",label:"Bags"},{id:"sports",label:"Sports"},{id:"books",label:"Books"}] as const;
export type Listing = {id:string;seller_id:string;title:string;category:string;condition:"new"|"pre-loved";description:string;condition_notes:string;price_pkr:number;stock:number;status:"draft"|"published"|"archived";photo_paths:string[];created_at:string;updated_at:string};
export type SellerState = {message:string;success?:boolean};
export const emptyState:SellerState={message:""};
export const bucket="listing-media";
export const isListingId=(value:string)=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
export function readListing(data:FormData) {
 const title=String(data.get("title")??"").trim(),category=String(data.get("category")??""),condition=String(data.get("condition")??""),description=String(data.get("description")??"").trim(),condition_notes=String(data.get("condition_notes")??"").trim();
 const price=String(data.get("price_pkr")??""),qty=String(data.get("stock")??"");
 const price_pkr=Number(price),stock=Number(qty);
 if(title.length<3||title.length>100||!categories.some(c=>c.id===category)||!["new","pre-loved"].includes(condition)||description.length>2000||condition_notes.length>1000||!/^\d+$/.test(price)||!Number.isInteger(price_pkr)||price_pkr<1||price_pkr>100000000||!/^\d+$/.test(qty)||!Number.isInteger(stock)||stock<1||stock>1000||(condition==="pre-loved"&&stock!==1))return null;
 return {title,category,condition,description,condition_notes,price_pkr,stock};
}
export function canPublish(listing:Listing){return listing.stock>0&&listing.photo_paths.length>0&&listing.description.trim().length>=10&&listing.condition_notes.trim().length>=3}
