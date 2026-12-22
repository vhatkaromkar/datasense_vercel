"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const [mode,setMode]=useState<"signin"|"signup">("signin");
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
  const router=useRouter(); const supabase=createClient();
  async function submit(e:React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    const result=mode==="signin"
      ? await supabase.auth.signInWithPassword({email,password})
      : await supabase.auth.signUp({email,password,options:{emailRedirectTo:location.origin+"/auth/callback"}});
    setBusy(false);
    if(result.error){setMessage(result.error.message);return;}
    if(mode==="signup"&&!result.data.session){setMessage("Check your email to confirm your account.");return;}
    router.push("/"); router.refresh();
  }
  return <main className="auth-wrap"><section className="auth-card">
    <a className="brand" href="/">Data<span>Sense</span></a><p className="eyebrow">YOUR DATA, MADE CLEAR</p>
    <h1>{mode==="signin"?"Welcome back":"Create your account"}</h1><p className="muted">Sign in to securely access your analytics workspace.</p>
    <form onSubmit={submit} className="form">
      <label>Email address<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
      <label>Password<input required minLength={8} type="password" autoComplete={mode==="signin"?"current-password":"new-password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label>
      <button className="button primary" disabled={busy}>{busy?"Please wait…":mode==="signin"?"Sign in":"Create account"}</button>
    </form>
    {message&&<p className="form-message" role="status">{message}</p>}
    <p className="auth-switch">{mode==="signin"?"New to DataSense?":"Already have an account?"} <button onClick={()=>{setMode(mode==="signin"?"signup":"signin");setMessage("")}}>{mode==="signin"?"Create account":"Sign in"}</button></p>
    <a className="back-link" href="/">← Back to dashboard</a>
  </section></main>;
}