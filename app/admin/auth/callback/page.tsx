"use client";

import { createBrowserClient } from "@supabase/ssr";
import { useEffect } from "react";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/supabase/env";

const otpTypes = new Set(["invite", "magiclink", "email", "signup", "recovery"]);

export default function AuthCallbackPage() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const code = params.get("code");
    const tokenHash = params.get("token_hash") ?? hash.get("token_hash");
    const type = params.get("type") ?? hash.get("type");
    const accessToken = hash.get("access_token");
    const refreshToken = hash.get("refresh_token");

    const supabase = createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      isSingleton: false,
      auth: { detectSessionInUrl: false, flowType: "implicit" },
    });

    async function enter() {
      if (accessToken && refreshToken) {
        const { error } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });
        if (!error) {
          window.location.assign("/admin/auth/clave");
          return;
        }
      }
      if (tokenHash && type && otpTypes.has(type)) {
        const { error } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: type as "invite" | "magiclink" | "email" | "signup" | "recovery",
        });
        if (!error) {
          window.location.assign("/admin/auth/clave");
          return;
        }
      }
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (!error) {
          window.location.assign("/admin/auth/clave");
          return;
        }
      }
      const { data } = await supabase.auth.getSession();
      window.location.assign(data.session ? "/admin/auth/clave" : "/admin/login?error=enlace");
    }

    void enter();
  }, []);

  return (
    <main className="flex min-h-dvh items-center justify-center bg-zinc-50 px-4">
      <p className="text-sm text-zinc-600">Entrando…</p>
    </main>
  );
}
