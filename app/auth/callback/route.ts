import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") || "/briefs";
  const response = NextResponse.redirect(`${origin}${next}`);
  type CookieUpdate = { name: string; value: string; options: Parameters<typeof response.cookies.set>[2] };
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    cookies: { getAll: () => request.cookies.getAll(), setAll: (items: CookieUpdate[]) => items.forEach(({ name, value, options }) => response.cookies.set(name, value, options)) }
  });
  if (code) await supabase.auth.exchangeCodeForSession(code);
  return response;
}
