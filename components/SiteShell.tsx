
import Assistant from './Assistant';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Menu } from 'lucide-react';

const services = [
  ['AI & Automation','/services/ai-automation'],
  ['Technology & Development','/services/web-development'],
  ['Digital Growth','/services/digital-marketing'],
  ['Performance Marketing','/services/performance-marketing'],
  ['Creative Studio','/services/creative-studio'],
  ['Talent Solutions','/services/talent-solutions']
];

export function Header() {
  return (
    <header className="site-nav">
      <Link href="/" className="site-brand">
        <Image src="/logo.png" alt="PINNACLE AI" width={205} height={52} priority/>
      </Link>
      <nav className="site-links">
        <Link href="/">Home</Link>
        <div className="site-dropdown">
          <Link href="/services">Services</Link>
          <div className="site-mega">
            {services.map(([n,u]) => (
              <Link href={u} key={u}>{n}<ArrowUpRight size={14}/></Link>
            ))}
          </div>
        </div>
        <Link href="/solutions">Solutions</Link>
        <Link href="/work">Work</Link>
        <Link href="/about">About</Link>
      </nav>
      <div className="site-actions">
        <Link href="/login" className="login-link">Login</Link>
        <Link href="/contact" className="site-cta">Get Started <ArrowUpRight size={15}/></Link>
      </div>
      <details className="mobile-menu">
        <summary aria-label="Open navigation menu"><Menu size={24}/></summary>
        <div className="mobile-panel">
          {[
            ['Home','/'],
            ['Services','/services'],
            ['Solutions','/solutions'],
            ['Work','/work'],
            ['About','/about'],
            ['Login','/login'],
            ['Get Started','/contact']
          ].map(([n,u]) => <Link href={u} key={u}>{n}</Link>)}
        </div>
      </details>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link href="/">
            <Image src="/logo.png" alt="PINNACLE AI" width={205} height={52}/>
          </Link>
          <p>We engineer intelligence and accelerate growth through technology, creativity and connected thinking.</p>
        </div>
        <div><b>CAPABILITIES</b>{services.map(([n,u]) => <Link href={u} key={u}>{n}</Link>)}</div>
        <div>
          <b>COMPANY</b>
          {[
            ['About us','/about'],
            ['Our team','/team'],
            ['Our work','/work'],
            ['Careers','/careers'],
            ['Blog','/blog']
          ].map(([n,u]) => <Link href={u} key={u}>{n}</Link>)}
        </div>
        <div>
          <b>CONNECT</b>
          {[
            ['Contact','/contact'],
            ['Pricing','/pricing'],
            ['FAQs','/faq'],
            ['Client login','/login']
          ].map(([n,u]) => <Link href={u} key={u}>{n}</Link>)}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} PINNACLE AI. ALL RIGHTS RESERVED.</span>
        <span>ENGINEER INTELLIGENCE. ACCELERATE GROWTH.</span>
        <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
      </div>
    </footer>
  );
}

export function SiteShell({children}:{children:React.ReactNode}) {
  return <><Header/>{children}<Footer/><Assistant/></>;
}
