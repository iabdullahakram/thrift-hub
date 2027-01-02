export type AccountMode = "buyer" | "seller";
export type AuthState = { message: string; success?: boolean };
export const initialAuthState: AuthState = { message: "" };
export function emailValue(data: FormData) {
  const email = String(data.get("email") ?? "").trim().toLowerCase();
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}
export function passwordValue(data: FormData, create = false) {
  const password = String(data.get("password") ?? "");
  return password.length <= 128 && password.length >= (create ? 12 : 1) ? password : null;
}
export function nameValue(data: FormData) {
  const name = String(data.get("name") ?? "").trim();
  return name.length >= 2 && name.length <= 60 ? name : null;
}
export function modeValue(data: FormData): AccountMode | null {
  const role = data.get("mode");
  return role === "buyer" || role === "seller" ? role : null;
}
export function siteUrl() {
  const url = new URL(process.env.SITE_URL ?? "http://localhost:3000");
  if (url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost","127.0.0.1"].includes(url.hostname))) throw new Error("Invalid SITE_URL");
  return url.origin;
}
