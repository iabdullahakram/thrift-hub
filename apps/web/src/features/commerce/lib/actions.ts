"use server";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isListingId } from "@/features/seller/lib/listings";

export type CommerceState = { status: "idle" | "ok" | "error" };
export async function changeItem(_prev: CommerceState, form: FormData): Promise<CommerceState> {
  const id = String(form.get("id") ?? ""), intent = String(form.get("intent") ?? "");
  const client = await createClient();
  if (!client || !isListingId(id)) return {status:"error"};
  const {data:{user}} = await client.auth.getUser();
  if (!user) redirect("/login");
  const quantity = Number(form.get("quantity") ?? 1);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) return {status:"error"};
  let error;
  if (intent === "save") {
    const existing = await client.from("wishlist_items").select("listing_id").eq("user_id",user.id).eq("listing_id",id).maybeSingle();
    error = existing.error;
    if (!error && !existing.data) ({error} = await client.from("wishlist_items").insert({listing_id:id}));
  } else if (intent === "unsave") {
    ({error} = await client.from("wishlist_items").delete().eq("user_id",user.id).eq("listing_id",id));
  } else if (intent === "cart") {
    const existing = await client.from("cart_items").select("quantity").eq("user_id",user.id).eq("listing_id",id).maybeSingle();
    error = existing.error;
    if (!error && !existing.data) ({error} = await client.from("cart_items").insert({listing_id:id,quantity}));
  } else if (intent === "quantity") {
    ({error} = await client.from("cart_items").update({quantity}).eq("user_id",user.id).eq("listing_id",id));
  } else if (intent === "remove") {
    ({error} = await client.from("cart_items").delete().eq("user_id",user.id).eq("listing_id",id));
  } else return {status:"error"};
  if(error) return {status:"error"};
  revalidatePath("/cart"); revalidatePath("/wishlist");
  return {status:"ok"};
}
export async function checkout(_prev: CommerceState, form: FormData): Promise<CommerceState> {
  const client = await createClient(), request = String(form.get("request") ?? "");
  if (!client || !isListingId(request)) return {status:"error"};
  const {data:{user}} = await client.auth.getUser();
  if (!user) redirect("/login");
  const {error} = await client.rpc("checkout_cart",{p_request:request});
  if(error) return {status:"error"};
  revalidatePath("/","layout"); redirect("/orders");
}
export async function advanceOrder(_prev: CommerceState, form: FormData): Promise<CommerceState> {
  const client = await createClient(), id = String(form.get("id") ?? ""), status = String(form.get("status") ?? "");
  if (!client || !isListingId(id) || !["processing","shipped","completed"].includes(status)) return {status:"error"};
  const {data:{user}} = await client.auth.getUser();
  if (!user) redirect("/login");
  const {error} = await client.rpc("advance_order",{p_order:id,p_status:status});
  if(error) return {status:"error"};
  revalidatePath("/orders"); return {status:"ok"};
}
