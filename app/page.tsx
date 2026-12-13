
import { SiteShell } from '@/components/SiteShell';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Code2, Megaphone, Target, Palette, Users, Sparkles } from 'lucide-react';
import MountainScene from '@/components/MountainScene';

const services = [
  { n:'01', href:'/services/ai-automation', icon:Bot, title:'AI & Automation', desc:'Turn repetitive operations into intelligent workflows with AI agents, assistants and connected systems.', tags:['AI agents','Workflow automation','CRM automation'] },
  { n:'02', href:'/services/web-development', icon:Code2, title:'Technology & Development', desc:'Build the digital products and custom software your next stage of growth demands.', tags:['Websites & apps','SaaS products','API integrations'] },
  { n:'03', href:'/services/digital-marketing', icon:Megaphone, title:'Digital Growth', desc:'Create a stronger digital presence through strategy, content, search and social.', tags:['SEO','Social media','Content strategy'] },
  { n:'04', href:'/services/performance-marketing', icon:Target, title:'Performance Marketing', desc:'Connect the right message to the right audience and make every campaign measurable.', tags:['Google Ads','Meta Ads','Lead generation'] },
  { n:'05', href:'/services/creative-studio', icon:Palette, title:'Creative Studio', desc:'Give your brand a distinct voice and visual system across every customer touchpoint.', tags:['Brand identity','Graphic design','Video & motion'] },
  { n:'06', href:'/services/talent-solutions', icon:Users, title:'Talent Solutions', desc:'Find, evaluate and coordinate the people who move your business forward.', tags:['Recruitment','Sourcing','Hiring support'] },
];

const steps = [
  ['01','Discover','We learn your business, ambitions and the problem worth solving.'],
  ['02','Strategize','We shape a clear roadmap, success measures and delivery plan.'],
  ['03','Execute','Our team designs, builds and launches with focused collaboration.'],
  ['04','Scale','We measure, refine and improve as your business evolves.']
];

const industries = ['Startups','Healthcare','Education','Retail & E-commerce','Real Estate','Travel & Hospitality','Professional Services','Local Businesses'];

export default function Home() {
  return (
    <SiteShell>
      <main>
        <section className="hero" id="home">
          <div className="hero-grid"></div>
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse"></span> INTELLIGENCE, ENGINEERED FOR WHAT'S NEXT</div>
            <h1>We Engineer<br/><em>Intelligence.</em><br/>We Accelerate Growth<span className="cyan">.</span></h1>
            <p>From AI automation and digital products to marketing and creative solutions, we help ambitious businesses build, automate and scale.</p>
            <div className="hero-actions">
              <a className="btn primary" href="#contact">Book a Strategy Call <ArrowUpRight size={17}/></a>
              <a className="btn ghost" href="#services">Explore Our Services <ArrowRight size={17}/></a>
            </div>
            <div className="hero-proof">
              <div className="proof-line"></div>
              <span>AI</span><i/><span>TECHNOLOGY</span><i/><span>MARKETING</span><i/><span>CREATIVE</span><i/><span>TALENT</span>
            </div>
          </div>
          <MountainScene />
          <a href="#capabilities" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
          <div className="hero-index">01 <span>/</span> 06</div>
        </section>

        <section className="capabilities section" id="capabilities">
          <div className="section-kicker">BUILT FOR THE NEXT FRONTIER</div>
          <div className="cap-grid">
            <h2>One partner.<br/><span>Multiple disciplines.</span></h2>
            <p>Modern businesses don't grow in silos. We bring strategy, technology and creative execution together to turn complex challenges into clear momentum.</p>
          </div>
          <div className="cap-pills">
            <span>Artificial intelligence</span><span>Software engineering</span><span>Digital growth</span><span>Creative production</span><span>Talent operations</span>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-top">
            <div><div className="section-kicker">WHAT WE DO</div><h2>Capabilities that<br/><span>move business forward.</span></h2></div>
            <p>From the first idea to the systems that scale it, our connected services help you move with clarity and confidence.</p>
          </div>
          <div className="service-grid">
            {services.map(s => {
              const Icon = s.icon;
              return (
                <article className="service-card" key={s.n}>
                  <div className="card-top"><span>{s.n} / 06</span><div className="service-icon"><Icon size={23}/></div></div>
                  <h3>{s.title}</h3><p>{s.desc}</p>
                  <div className="tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div>
                  <a href={s.href} className="card-link">Explore service <ArrowUpRight size={16}/></a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="manifesto" id="solutions">
          <div className="manifesto-glow"></div>
          <div className="section-kicker">THE PINNACLE APPROACH</div>
          <h2>Good ideas are a start.<br/><span>Intelligent execution</span> changes everything.</h2>
          <p>We connect the pieces — people, platforms, processes and performance — so your business can do its best work.</p>
          <a href="#about" className="text-link">Discover our approach <ArrowUpRight size={17}/></a>
        </section>

        <section className="process section" id="about">
          <div className="section-top">
            <div><div className="section-kicker">HOW WE WORK</div><h2>From ambition<br/><span>to acceleration.</span></h2></div>
            <p>A clear, collaborative process keeps every engagement focused on the outcome — not just the output.</p>
          </div>
          <div className="steps">
            {steps.map((s,i) => (
              <article className="step" key={s[0]}>
                <div className="step-num">{s[0]}<span></span></div>
                <h3>{s[1]}</h3><p>{s[2]}</p>
                {i < 3 && <ArrowRight className="step-arrow" size={20}/>}
              </article>
            ))}
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-top">
            <div><div className="section-kicker">SELECTED WORK</div><h2>Ideas made<br/><span>real.</span></h2></div>
            <p>Our portfolio is growing. We are preparing a selection of product concepts and client work to share here.</p>
          </div>
          <div className="work-panel">
            <div className="work-visual"><div className="work-orbit"></div><div className="work-core"><Sparkles size={34}/></div><span className="work-caption">CONCEPT / 001</span></div>
            <div className="work-info"><span className="section-kicker">IN DEVELOPMENT</span><h3>Building what's next.</h3><p>Explore how strategy, design and intelligent technology come together in our upcoming case studies.</p><a href="#contact" className="text-link">Discuss a project <ArrowUpRight size={17}/></a></div>
          </div>
        </section>

        <section className="industries section">
          <div className="section-top">
            <div><div className="section-kicker">WHO WE HELP</div><h2>Built for ambitious<br/><span>industries.</span></h2></div>
            <p>We adapt our thinking to the realities of your market, customers and operating model.</p>
          </div>
          <div className="industry-list">
            {industries.map((x,i) => <div key={x}><span>0{i+1}</span>{x}<ArrowUpRight size={17}/></div>)}
          </div>
        </section>

        <section className="cta-section" id="contact">
          <div className="cta-orb"></div>
          <div className="section-kicker">LET'S BUILD WHAT'S NEXT</div>
          <h2>Your next big move<br/>starts <span>here.</span></h2>
          <p>Tell us where you want to go. We'll help you map the smartest way forward.</p>
          <div className="lead-form"><Link href="/contact" className="lead-link">Start a conversation <ArrowUpRight size={17}/></Link></div>
          <div className="cta-note">ENQUIRY CAPTURE WILL BE ENABLED AFTER SECURE BACKEND CONFIGURATION.</div>
          <div className="cta-note">NO PRESSURE. JUST A GOOD CONVERSATION.</div>
        </section>
      </main>
    </SiteShell>
  );
}

