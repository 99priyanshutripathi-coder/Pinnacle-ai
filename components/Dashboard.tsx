
'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  Activity, ArrowDownToLine, ArrowUpRight, Bell, BriefcaseBusiness,
  CalendarDays, CheckCircle2, ChevronDown, CircleHelp, ClipboardList,
  FileText, FolderKanban, LayoutDashboard, LifeBuoy, LogOut, Menu,
  MessageSquare, MoreHorizontal, Plus, Search, Settings, ShieldCheck,
  Users, Wallet, ChartNoAxesCombined
} from 'lucide-react';

const customerNav = [
  ['Overview',LayoutDashboard],['My projects',FolderKanban],
  ['Tasks',ClipboardList],['Files',FileText],['Approvals',CheckCircle2],
  ['Messages',MessageSquare],['Invoices',Wallet],['Support',LifeBuoy]
] as const;

const adminNav = [
  ['Overview',LayoutDashboard],['Leads & CRM',Users],
  ['Clients',BriefcaseBusiness],['Projects',FolderKanban],
  ['Team',Users],['Recruitment',ClipboardList],
  ['Finance',Wallet],['Content',FileText],['Settings',Settings]
] as const;

export default function Dashboard({kind}:{kind:'customer'|'admin'}) {
  const [active,setActive] = useState('Overview');
  const [mobile,setMobile] = useState(false);
  const admin = kind === 'admin';
  const nav = admin ? adminNav : customerNav;

  return (
    <div className="dashboard-shell">
      <aside className={`dash-sidebar ${mobile?'show':''}`}>
        <Link href="/" className="dash-logo">
          <span className="dash-mark">P</span><b>PINNACLE <i>AI</i></b>
        </Link>
        <div className="dash-workspace">{admin?'WORKSPACE / ADMIN':'CLIENT WORKSPACE'}</div>
        <nav>
          {nav.map(([label,Icon]) => (
            <button key={label} className={active===label?'active':''}
              onClick={()=>{setActive(label);setMobile(false)}}>
              <Icon size={17}/>{label}
            </button>
          ))}
        </nav>
        <div className="dash-side-bottom">
          <button><CircleHelp size={17}/> Help center</button>
          <Link href="/login"><LogOut size={17}/> Sign out</Link>
        </div>
      </aside>

      <main className="dash-main">
        <header className="dash-top">
          <button className="dash-mobile-toggle" onClick={()=>setMobile(!mobile)}><Menu/></button>
          <div className="dash-breadcrumb">
            PINNACLE AI <span>/</span> {admin?'ADMIN':'CLIENT'} <span>/</span> {active.toUpperCase()}
          </div>
          <div className="dash-top-right">
            <button aria-label="Search"><Search size={18}/></button>
            <button aria-label="Notifications"><Bell size={18}/><i/></button>
            <div className="dash-user">
              <span>{admin?'PA':'JD'}</span>
              <div>
                <b>{admin?'Platform Admin':'Jordan Davis'}</b>
                <small>{admin?'Administrator':'Client account'}</small>
              </div>
              <ChevronDown size={15}/>
            </div>
          </div>
        </header>

        <div className="dash-content">
          <div className="dash-welcome">
            <div>
              <div className="section-kicker">{admin?'BUSINESS OVERVIEW':'YOUR WORKSPACE'}</div>
              <h1>{admin?'Command center.':'Welcome back, Jordan.'}</h1>
              <p>{admin?'A clear view of your business operations and delivery activity.':'Here’s what’s happening across your projects today.'}</p>
            </div>
            <button className="dash-date"><CalendarDays size={16}/> December 2026</button>
          </div>

          <div className="prototype-banner">
            <ShieldCheck size={17}/>
            <span><b>Interactive dashboard prototype</b> — sample figures and records are illustrative, not connected to a live database.</span>
          </div>

          <div className="dash-stats">
            {(admin
              ? [['Total leads','128','Across all sources',Users],['Active clients','24','Client organizations',BriefcaseBusiness],['Active projects','18','Across delivery teams',FolderKanban],['Monthly revenue','₹4.8L','Illustrative sample',ChartNoAxesCombined]]
              : [['Active projects','03','Across your account',FolderKanban],['Open tasks','08','2 due this week',ClipboardList],['Pending approvals','02','Your review needed',CheckCircle2],['Open invoices','01','Payment outstanding',Wallet]]
            ).map(([label,value,caption,Icon]:any)=>(
              <article key={label}>
                <div className="stat-top"><span>{label}</span><Icon size={18}/></div>
                <strong>{value}</strong><small>{caption}</small>
              </article>
            ))}
          </div>

          <div className="dash-grid">
            <section className="dash-panel dash-wide">
              <div className="dash-panel-head">
                <div>
                  <h2>{admin?'Recent lead activity':'Your projects'}</h2>
                  <p>{admin?'Latest enquiries and pipeline movement':'Track progress and upcoming delivery milestones'}</p>
                </div>
                <button onClick={()=>setActive(admin?'Leads & CRM':'My projects')}>View all <ArrowUpRight size={14}/></button>
              </div>

              {admin ? (
                <div className="dash-table">
                  <div className="dash-table-row head">
                    <span>LEAD / COMPANY</span><span>SOURCE</span><span>STATUS</span><span>OWNER</span>
                  </div>
                  {[
                    ['Aarav Mehta','Northstar Labs','Website','New','AM'],
                    ['Mira Shah','UrbanNest','Referral','Qualified','RS'],
                    ['Karan Patel','BrightPath','LinkedIn','Proposal sent','SK']
                  ].map(r=>(
                    <div className="dash-table-row" key={r[0]}>
                      <span><b>{r[0]}</b><small>{r[1]}</small></span>
                      <span>{r[2]}</span>
                      <span><em className="status-pill">{r[3]}</em></span>
                      <span>{r[4]}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="project-list">
                  {[
                    ['Website redesign','Technology & Development',72,'In progress'],
                    ['Growth campaign','Digital Growth',45,'In progress'],
                    ['CRM workflow automation','AI & Automation',20,'Planning']
                  ].map(([n,t,p,s])=>(
                    <div className="project-row" key={n}>
                      <div className="project-symbol"><FolderKanban size={19}/></div>
                      <div className="project-info">
                        <b>{n}</b><small>{t}</small>
                        <div className="progress"><span style={{width:`${p}%`}}/></div>
                      </div>
                      <div className="project-progress">{p}%<small>{s}</small></div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="dash-panel">
              <div className="dash-panel-head">
                <div><h2>{admin?'Team activity':'Upcoming milestones'}</h2><p>{admin?'Recent workspace updates':'What’s coming up next'}</p></div>
                <MoreHorizontal size={18}/>
              </div>
              <div className="activity-list">
                {(admin
                  ? [['New enquiry received','Website form · 10:42 AM'],['Project status updated','Website redesign · 09:18 AM'],['Candidate shortlisted','Recruitment · Yesterday']]
                  : [['Homepage design review','Due 16 Dec 2026'],['Campaign assets approval','Due 18 Dec 2026'],['Project check-in','22 Dec 2026']]
                ).map(([a,b],i)=>(
                  <div key={a}><span className="activity-dot">{i+1}</span><p><b>{a}</b><small>{b}</small></p></div>
                ))}
              </div>
            </section>

            <section className="dash-panel">
              <div className="dash-panel-head">
                <div><h2>{admin?'Quick actions':'Recent files'}</h2><p>{admin?'Common administration tasks':'Latest shared project files'}</p></div>
              </div>
              {admin ? (
                <div className="quick-actions">
                  <button onClick={()=>setActive('Leads & CRM')}><Plus size={16}/> Add a lead</button>
                  <button onClick={()=>setActive('Projects')}><Plus size={16}/> Create project</button>
                  <button onClick={()=>setActive('Team')}><Plus size={16}/> Invite team member</button>
                </div>
              ) : (
                <div className="file-list">
                  {[
                    ['Homepage-wireframe.pdf','PDF · 2.4 MB'],
                    ['Brand-guidelines.fig','FIG · 8.1 MB'],
                    ['Campaign-copy.docx','DOCX · 340 KB']
                  ].map(([n,m])=>(
                    <div key={n}><FileText size={18}/><span><b>{n}</b><small>{m}</small></span><ArrowDownToLine size={16}/></div>
                  ))}
                </div>
              )}
            </section>
          </div>
          <div className="dash-footer">PINNACLE AI WORKSPACE <span>DEMO DATA · NOT A LIVE BUSINESS RECORD</span></div>
        </div>
      </main>
    </div>
  );
}
