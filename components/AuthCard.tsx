
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Eye, EyeOff, Mountain } from 'lucide-react';

export default function AuthCard({mode}:{mode:'login'|'signup'|'forgot'}) {
  const [show,setShow] = useState(false);
  const [notice,setNotice] = useState('');
  const signup = mode === 'signup';
  const forgot = mode === 'forgot';

  return (
    <main className="auth-screen">
      <section className="auth-art">
        <Link href="/" className="auth-back"><ArrowLeft size={16}/> Back to website</Link>
        <div className="auth-mountain"><Mountain size={130} strokeWidth={.7}/></div>
        <div className="auth-art-copy">
          <span>PINNACLE AI / CLIENT EXPERIENCE</span>
          <h1>Intelligence<br/><em>at your</em><br/>fingertips.</h1>
          <p>One connected space for the work that moves your business forward.</p>
        </div>
        <small className="auth-art-foot">ENGINEER INTELLIGENCE. ACCELERATE GROWTH.</small>
      </section>

      <section className="auth-form-side">
        <div className="auth-card">
          <div className="auth-kicker">{signup?'CREATE YOUR ACCOUNT':forgot?'ACCOUNT RECOVERY':'CLIENT WORKSPACE'}</div>
          <h2>{signup?'Start building with us.':forgot?'Reset your password.':'Welcome back.'}</h2>
          <p>{signup?'Create an account to collaborate with the PINNACLE AI team.':forgot?'Enter your email and our team can help you recover access.':'Sign in to access your projects, files and updates.'}</p>

          <form onSubmit={e=>{
            e.preventDefault();
            setNotice('This is a visual prototype. Secure authentication will be enabled after Supabase is configured.');
          }}>
            {signup&&<label>Full name<input required placeholder="Your full name"/></label>}
            <label>Business email<input type="email" required placeholder="you@company.com"/></label>
            {!forgot&&<label>Password>
              <div className="password-wrap">
                <input type={show?'text':'password'} required minLength={8} placeholder="At least 8 characters"/>
                <button type="button" onClick={()=>setShow(!show)} aria-label="Toggle password visibility">
                  {show?<EyeOff size={17}/>:<Eye size={17}/>}
                </button>
              </div>
            </label>}
            {signup&&<label>Company name <span className="optional">OPTIONAL</span><input placeholder="Your organization"/></label>}
            {!signup&&!forgot&&<div className="auth-row"><label className="check-label"><input type="checkbox"/> Remember me</label><Link href="/forgot-password">Forgot password?</Link></div>}
            <button className="auth-submit">{signup?'Create account':forgot?'Request reset link':'Sign in'} <ArrowUpRight size={16}/></button>
          </form>

          {notice&&<div className="auth-notice">{notice}</div>}
          {!forgot&&<div className="auth-switch">{signup?'Already have an account?':'New to PINNACLE AI?'} <Link href={signup?'/login':'/signup'}>{signup?'Sign in':'Create account'}</Link></div>}
          {forgot&&<div className="auth-switch"><Link href="/login">Return to sign in</Link></div>}
          <div className="auth-secure">SECURE CLIENT ACCESS · AUTHENTICATION SETUP PENDING</div>
        </div>
      </section>
    </main>
  );
}
