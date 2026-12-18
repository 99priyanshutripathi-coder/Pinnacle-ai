import { SiteShell } from '@/components/SiteShell';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, Code2, Megaphone, Target, Palette, Users, Sparkles } from 'lucide-react';

const MountainScene = dynamic(() => import('@/components/MountainScene'), {
  ssr: false,
  loading: () => (
    &lt;div className="mountain-stage mountain-fallback" aria-label="PINNACLE AI 3D scene loading"&gt;
      &lt;div className="hero-grid-glow" /&gt;
      &lt;div className="orbit orbit-a" /&gt;&lt;div className="orbit orbit-b" /&gt;
      &lt;div className="mountain-halo" /&gt;
      &lt;div className="scene-depth"&gt;
        &lt;div className="mountain"&gt;
          &lt;div className="face face-left" /&gt;&lt;div className="face face-right" /&gt;
          &lt;div className="ridge" /&gt;&lt;div className="peak-light" /&gt;
          &lt;div className="mountain-wire wire-one" /&gt;&lt;div className="mountain-wire wire-two" /&gt;
        &lt;/div&gt;
        &lt;div className="mountain-base" /&gt;
      &lt;/div&gt;
      &lt;div className="float-label label-one"&gt;&lt;span className="tiny-dot" /&gt; INTELLIGENCE &lt;b&gt;01&lt;/b&gt;&lt;/div&gt;
      &lt;div className="float-label label-two"&gt;&lt;span className="tiny-dot" /&gt; AUTOMATION &lt;b&gt;02&lt;/b&gt;&lt;/div&gt;
      &lt;div className="float-label label-three"&gt;&lt;span className="tiny-dot" /&gt; GROWTH &lt;b&gt;03&lt;/b&gt;&lt;/div&gt;
      &lt;div className="particle p1" /&gt;&lt;div className="particle p2" /&gt;&lt;div className="particle p3" /&gt;&lt;div className="particle p4" /&gt;
      &lt;div className="scene-coordinate"&gt;30° 42' N &amp;nbsp; / &amp;nbsp; NEXT FRONTIER&lt;/div&gt;
    &lt;/div&gt;
  ),
});

const services = [
{
  n:'01',
  href:'/services/ai-automation',
  icon:Bot,
  title:'AI &amp; Automation',
  desc:'Turn repetitive operations into intelligent workflows with AI agents, assistants and connected systems.',
  tags:['AI agents','Workflow automation','CRM automation']
},
{
  n:'02',
  href:'/services/web-development',
  icon:Code2,
  title:'Technology &amp; Development',
  desc:'Build the digital products and custom software your next stage of growth demands.',
  tags:['Websites &amp; apps','SaaS products','API integrations']
},
{
  n:'03',
  href:'/services/digital-marketing',
  icon:Megaphone,
  title:'Digital Growth',
  desc:'Create a stronger digital presence through strategy, content, search and social.',
  tags:['SEO','Social media','Content strategy']
},
{
  n:'04',
  href:'/services/performance-marketing',
  icon:Target,
  title:'Performance Marketing',
  desc:'Connect the right message to the right audience and make every campaign measurable.',
  tags:['Google Ads','Meta Ads','Lead generation']
},
{
  n:'05',
  href:'/services/creative-studio',
  icon:Palette,
  title:'Creative Studio',
  desc:'Give your brand a distinct voice and visual system across every customer touchpoint.',
  tags:['Brand identity','Graphic design','Video &amp; motion']
},
{
  n:'06',
  href:'/services/talent-solutions',
  icon:Users,
  title:'Talent Solutions',
  desc:'Find, evaluate and coordinate the people who move your business forward.',
  tags:['Recruitment','Sourcing','Hiring support']
},
];

const steps = [
  ['01','Discover','We learn your business, ambitions and the problem worth solving.'],
  ['02','Strategize','We shape a clear roadmap, success measures and delivery plan.'],
  ['03','Execute','Our team designs, builds and launches with focused collaboration.'],
  ['04','Scale','We measure, refine and improve as your business evolves.']
];

const industries = [
  'Startups',
  'Healthcare',
  'Education',
  'Retail &amp; E-commerce',
  'Real Estate',
  'Travel &amp; Hospitality',
  'Professional Services',
  'Local Businesses'
];

export default function Home() {
  return &lt;SiteShell&gt;&lt;main&gt;

&lt;section className="hero" id="home"&gt;&lt;div className="hero-grid"&gt;&lt;/div&gt;&lt;div className="hero-copy"&gt;&lt;div className="eyebrow"&gt;&lt;span className="pulse"&gt;&lt;/span&gt; INTELLIGENCE, ENGINEERED FOR WHAT'S NEXT&lt;/div&gt;&lt;h1&gt;We Engineer&lt;br/&gt;&lt;em&gt;Intelligence.&lt;/em&gt;&lt;br/&gt;We Accelerate Growth&lt;span className="cyan"&gt;.&lt;/span&gt;&lt;/h1&gt;&lt;p&gt;From AI automation and digital products to marketing and creative solutions, we help ambitious businesses build, automate and scale.&lt;/p&gt;&lt;div className="hero-actions"&gt;&lt;a className="btn primary" href="#contact"&gt;Book a Strategy Call &lt;ArrowUpRight size={17}/&gt;&lt;/a&gt;&lt;a className="btn ghost" href="#services"&gt;Explore Our Services &lt;ArrowRight size={17}/&gt;&lt;/a&gt;&lt;/div&gt;&lt;div className="hero-proof"&gt;&lt;div className="proof-line"&gt;&lt;/div&gt;&lt;span&gt;AI&lt;/span&gt;&lt;i/&gt; &lt;span&gt;TECHNOLOGY&lt;/span&gt;&lt;i/&gt; &lt;span&gt;MARKETING&lt;/span&gt;&lt;i/&gt; &lt;span&gt;CREATIVE&lt;/span&gt;&lt;i/&gt; &lt;span&gt;TALENT&lt;/span&gt;&lt;/div&gt;&lt;/div&gt;

&lt;MountainScene /&gt;

&lt;a href="#capabilities" className="scroll-cue"&gt;&lt;span&gt;SCROLL TO EXPLORE&lt;/span&gt;&lt;ArrowDown size={15}/&gt;&lt;/a&gt;&lt;div className="hero-index"&gt;01 &lt;span&gt;/&lt;/span&gt; 06&lt;/div&gt;

&lt;/section&gt;

&lt;section className="capabilities section" id="capabilities"&gt;&lt;div className="section-kicker"&gt;BUILT FOR THE NEXT FRONTIER&lt;/div&gt;&lt;div className="cap-grid"&gt;&lt;h2&gt;One partner.&lt;br/&gt;&lt;span&gt;Multiple disciplines.&lt;/span&gt;&lt;/h2&gt;&lt;p&gt;Modern businesses don't grow in silos. We bring strategy, technology and creative execution together to turn complex challenges into clear momentum.&lt;/p&gt;&lt;/div&gt;&lt;div className="cap-pills"&gt;&lt;span&gt;Artificial intelligence&lt;/span&gt;&lt;span&gt;Software engineering&lt;/span&gt;&lt;span&gt;Digital growth&lt;/span&gt;&lt;span&gt;Creative production&lt;/span&gt;&lt;span&gt;Talent operations&lt;/span&gt;&lt;/div&gt;&lt;/section&gt;

&lt;section className="services section" id="services"&gt;&lt;div className="section-top"&gt;&lt;div&gt;&lt;div className="section-kicker"&gt;WHAT WE DO&lt;/div&gt;&lt;h2&gt;Capabilities that&lt;br/&gt;&lt;span&gt;move business forward.&lt;/span&gt;&lt;/h2&gt;&lt;/div&gt;&lt;p&gt;From the first idea to the systems that scale it, our connected services help you move with clarity and confidence.&lt;/p&gt;&lt;/div&gt;&lt;div className="service-grid"&gt;{services.map(s=&gt;{
    const Icon=s.icon;
    return &lt;article className="service-card" key={s.n}&gt;&lt;div className="card-top"&gt;&lt;span&gt;{s.n} / 06&lt;/span&gt;&lt;div className="service-icon"&gt;&lt;Icon size={23}/&gt;&lt;/div&gt;&lt;/div&gt;&lt;h3&gt;{s.title}&lt;/h3&gt;&lt;p&gt;{s.desc}&lt;/p&gt;&lt;div className="tags"&gt;{s.tags.map(t=&gt;&lt;span key={t}&gt;{t}&lt;/span&gt;)}&lt;/div&gt;&lt;a href={s.href} className="card-link"&gt;Explore service &lt;ArrowUpRight size={16}/&gt;&lt;/a&gt;&lt;/article&gt;
  })}
&lt;/div&gt;&lt;/section&gt;

&lt;section className="manifesto" id="solutions"&gt;&lt;div className="manifesto-glow"&gt;&lt;/div&gt;&lt;div className="section-kicker"&gt;THE PINNACLE APPROACH&lt;/div&gt;&lt;h2&gt;Good ideas are a start.&lt;br/&gt;&lt;span&gt;Intelligent execution&lt;/span&gt; changes everything.&lt;/h2&gt;&lt;p&gt;We connect the pieces — people, platforms, processes and performance — so your business can do its best work.&lt;/p&gt;&lt;a href="#about" className="text-link"&gt;Discover our approach &lt;ArrowUpRight size={17}/&gt;&lt;/a&gt;&lt;/section&gt;

&lt;section className="process section" id="about"&gt;&lt;div className="section-top"&gt;&lt;div&gt;&lt;div className="section-kicker"&gt;HOW WE WORK&lt;/div&gt;&lt;h2&gt;From ambition&lt;br/&gt;&lt;span&gt;to acceleration.&lt;/span&gt;&lt;/h2&gt;&lt;/div&gt;&lt;p&gt;A clear, collaborative process keeps every engagement focused on the outcome — not just the output.&lt;/p&gt;&lt;/div&gt;&lt;div className="steps"&gt;{steps.map((s,i)=&gt;&lt;article className="step" key={s[0]}&gt;&lt;div className="step-num"&gt;{s[0]}&lt;span&gt;&lt;/span&gt;&lt;/div&gt;&lt;h3&gt;{s[1]}&lt;/h3&gt;&lt;p&gt;{s[2]}&lt;/p&gt;{i&lt;3&amp;&amp;&lt;ArrowRight className="step-arrow" size={20}/&gt;}&lt;/article&gt;)}
&lt;/div&gt;&lt;/section&gt;

&lt;section className="work section" id="work"&gt;&lt;div className="section-top"&gt;&lt;div&gt;&lt;div className="section-kicker"&gt;SELECTED WORK&lt;/div&gt;&lt;h2&gt;Ideas made&lt;br/&gt;&lt;span&gt;real.&lt;/span&gt;&lt;/h2&gt;&lt;/div&gt;&lt;p&gt;Our portfolio is growing. We are preparing a selection of product concepts and client work to share here.&lt;/p&gt;&lt;/div&gt;&lt;div className="work-panel"&gt;&lt;div className="work-visual"&gt;&lt;div className="work-orbit"&gt;&lt;/div&gt;&lt;div className="work-core"&gt;&lt;Sparkles size={34}/&gt;&lt;/div&gt;&lt;span className="work-caption"&gt;CONCEPT / 001&lt;/span&gt;&lt;/div&gt;&lt;div className="work-info"&gt;&lt;span className="section-kicker"&gt;IN DEVELOPMENT&lt;/span&gt;&lt;h3&gt;Building what's next.&lt;/h3&gt;&lt;p&gt;Explore how strategy, design and intelligent technology come together in our upcoming case studies.&lt;/p&gt;&lt;a href="#contact" className="text-link"&gt;Discuss a project &lt;ArrowUpRight size={17}/&gt;&lt;/a&gt;&lt;/div&gt;&lt;/div&gt;&lt;/section&gt;

&lt;section className="industries section"&gt;&lt;div className="section-top"&gt;&lt;div&gt;&lt;div className="section-kicker"&gt;WHO WE HELP&lt;/div&gt;&lt;h2&gt;Built for ambitious&lt;br/&gt;&lt;span&gt;industries.&lt;/span&gt;&lt;/h2&gt;&lt;/div&gt;&lt;p&gt;We adapt our thinking to the realities of your market, customers and operating model.&lt;/p&gt;&lt;/div&gt;&lt;div className="industry-list"&gt;{industries.map((x,i)=&gt;&lt;div key={x}&gt;&lt;span&gt;0{i+1}&lt;/span&gt;{x}&lt;ArrowUpRight size={17}/&gt;&lt;/div&gt;)}
&lt;/div&gt;&lt;/section&gt;

&lt;section className="cta-section" id="contact"&gt;&lt;div className="cta-orb"&gt;&lt;/div&gt;&lt;div className="section-kicker"&gt;LET'S BUILD WHAT'S NEXT&lt;/div&gt;&lt;h2&gt;Your next big move&lt;br/&gt;starts &lt;span&gt;here.&lt;/span&gt;&lt;/h2&gt;&lt;p&gt;Tell us where you want to go. We'll help you map the smartest way forward.&lt;/p&gt;&lt;div className="lead-form"&gt;&lt;Link href="/contact" className="lead-link"&gt;Start a conversation &lt;ArrowUpRight size={17}/&gt;&lt;/Link&gt;&lt;/div&gt;&lt;div className="cta-note"&gt;ENQUIRY CAPTURE WILL BE ENABLED AFTER SECURE BACKEND CONFIGURATION.&lt;/div&gt;&lt;div className="cta-note"&gt;NO PRESSURE. JUST A GOOD CONVERSATION.&lt;/div&gt;&lt;/section&gt;

&lt;/main&gt;&lt;/SiteShell&gt;
        }
