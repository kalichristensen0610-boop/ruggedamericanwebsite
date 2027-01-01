import {facebookLine} from '@/lib/phone-lines';
import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {Phone,ArrowRight,Check,Plus} from 'lucide-react';
import {ConcreteEstimateSteps} from '@/components/concrete-estimate-steps';
import '@/components/clean-offer.css';
import './offer.css';
import {reviews,business} from '@/lib/data';
export const metadata:Metadata={
  title:'DFW Concrete Contractors | Save 15%',
  description:'Save 15% on qualifying concrete patios, driveways, sidewalks, stamped concrete, slabs, and more with a free North Texas estimate.',
  robots:{index:false,follow:false},
};

const services=[
 {name:'Driveways',headline:'A better welcome home.',description:'Replace worn concrete, widen a narrow driveway or create room for another vehicle. We’ll discuss the layout, access, drainage and finish before construction begins.',photo:'/concrete-projects/residential-driveway-img-2177.webp',alt:'A newly poured residential driveway in front of a three-car garage',cta:'Get a driveway estimate'},
 {name:'Patios & outdoor living',headline:'More evenings spent outside.',description:'Give your grill, outdoor furniture and family a place to gather. From a straightforward broom finish to decorative stamped concrete, we’ll help you choose the right footprint and finish.',photo:'/concrete-projects/backyard-patio-finish.webp',alt:'Finished concrete backyard patio beside a home',cta:'Get a patio estimate'},
 {name:'Sidewalks & decorative concrete',headline:'Make every step feel intentional.',description:'Connect the front door, side gate and backyard with practical walkways. Explore sidewalk extensions, stamped patterns and decorative finishes that complement your home.',photo:'/concrete-projects/side-yard-concrete.webp',alt:'Concrete path beside a North Texas home',cta:'Plan my project'},
 {name:'Shop slabs & foundations',headline:'Build on a solid start.',description:'Have plans for a metal shop, garage or new foundation? Send your dimensions, photos or drawings with your request. We’ll review the intended use and project-specific requirements with you.',photo:'/concrete-projects/shop-slab-finishing.webp',alt:'Rugged crew finishing a concrete shop slab',cta:'Request a slab estimate'},
];
const steps=[
 ['Share your project','Choose the project type, tell us your timing and add a photo or plans if you have them.'],
 ['Review your options','Our team will follow up to confirm the dimensions, site conditions, finish and scope of the work.'],
 ['Know your price before you start','Review your estimate, ask questions and schedule your project when you’re ready.'],
];
const inclusions=[
 ['Free project consultation','We’ll review what you’re planning, including your photos or drawings.'],
 ['Project-specific estimate','Understand the proposed scope, pricing and any options before booking.'],
 ['Site preparation & finishing','Review access, preparation, forming, reinforcement where specified and the finish for your project.'],
 ['Three-year workmanship warranty','Available on qualifying projects. We’ll explain the applicable terms with your estimate.'],
 ['15% off when you book this month','Applied to qualifying concrete projects, subject to offer terms.'],
];
const faqs=[
 ['What does a concrete project cost?','Your price depends on the square footage, site access, thickness, reinforcement, finish and any removal required. Tell us what you’re planning for a project-specific estimate.'],
 ['Do I need exact measurements or a drawing?','No. Approximate dimensions or a project photo are a great starting point. If you have shop or foundation plans, upload an image of them in the estimate form.'],
 ['Can you replace my existing driveway?','Yes, we can discuss removing worn or damaged concrete and preparing the area for the new pour. We’ll include the required removal in your proposed scope.'],
 ['Can you do stamped or decorative concrete?','Yes. Ask about available stamped patterns and decorative finishes when you request an estimate.'],
 ['How long will my project take?','Timing depends on scope, site conditions, weather and curing requirements. We’ll go over scheduling and when the concrete can be used.'],
 ['What about the warranty?','Qualifying concrete projects include three-year workmanship coverage. Ask us about the written terms and exclusions for your specific project.'],
 ['Where do you work?','We serve Dallas–Fort Worth and surrounding North Texas communities. Send your project address so we can confirm availability.'],
];
function ProjectCTA({children}:{children:React.ReactNode}){return <a className="clean-button" href="#concrete-form">{children}<ArrowRight size={17}/></a>}
const phone=facebookLine.phone,dial=`tel:${facebookLine.phoneHref}`;
const photos=[["/concrete-projects/backyard-patio-finish.webp","Fresh concrete patio outside a home"],["/concrete-projects/residential-driveway-img-2177.webp","Newly poured residential concrete driveway leading to a three-car garage"],["/concrete-projects/concrete-finish-detail.webp","Close view of a freshly finished concrete surface beside a home"],["/concrete-projects/side-yard-concrete.webp","Finished concrete walkway beside a brick home"],["/concrete-projects/shop-slab-finishing.webp", "Crew finishing a new concrete slab beside a metal shop"], ["/concrete-projects/reinforced-shop-slab.webp", "Forms, vapor barrier, and reinforcement ready for a concrete pour"], ["/concrete-projects/concrete-pump-pour.webp", "Concrete crew placing a slab with a pump truck"]];
export default function ConcreteEstimatePage(){return <div className="rae-clean-offer local-concrete">
<header className="clean-header"><div className="clean-shell clean-header-row"><Link href="/" aria-label="Rugged American Exteriors home"><Image src="/rugged-american-exteriors-logo-transparent.png" alt="Rugged American Exteriors" width={2058} height={764} priority className="clean-logo"/></Link><a className="clean-phone" href={dial}><Phone size={18}/><span>Call {phone}</span></a></div></header>
<main><section className="clean-hero"><div className="clean-shell clean-hero-grid"><div className="clean-copy"><p className="clean-eyebrow">Local to DFW · Family &amp; veteran owned</p>
<h1>Concrete for the way <span>you live.</span></h1>
<p className="clean-intro">An extra spot to park. A patio for Sunday dinners. A solid start for your new shop. Tell us what you have in mind, and we’ll help you plan the pour.</p>
<a className="local-saving" href="#concrete-terms"><strong>Save 15%</strong> when you book this month <ArrowRight size={16}/></a></div><div id="concrete-form" className="clean-form-card"><div className="clean-form-heading"><p>FREE ESTIMATE · NO OBLIGATION</p><h2>Tell us about your project.</h2></div><ConcreteEstimateSteps/><a className="clean-form-call" href={dial}><Phone size={18}/>Call {phone}</a><a className="clean-terms-link" href="#concrete-terms">See offer details</a></div></div></section>
<section className="clean-trust"><div className="clean-shell">{['Serving Dallas–Fort Worth','Three-year warranty on qualifying work','Free, no-obligation estimates'].map(text=><p key={text}><Check size={19}/>{text}</p>)}</div></section>
<section className="clean-shell story-section" aria-labelledby="project-heading">
 <p className="clean-eyebrow">Concrete for your home &amp; business</p>
 <h2 id="project-heading">Make room for <em>what’s next.</em></h2>
 <p className="story-intro">A driveway that fits your family, a comfortable outdoor space or the foundation of something bigger. Explore what we can build together.</p>
 <div className="story-projects">{services.map((service,i)=><article className={'story-project '+(i%2?'story-reverse':'')} key={service.name}>
  <div className="story-image"><Image src={service.photo} alt={service.alt} fill sizes="(max-width:900px) 100vw, 600px" className="object-cover"/></div>
  <div className="story-project-copy"><p className="clean-eyebrow">{service.name}</p><h3>{service.headline}</h3><p>{service.description}</p><ProjectCTA>{service.cta}</ProjectCTA></div>
 </article>)}</div>
</section>
<section className="story-process"><div className="clean-shell story-section">
 <p className="clean-eyebrow">The estimate process</p><h2>From your first idea <em>to pour day.</em></h2>
 <div className="story-steps">{steps.map(([title,desc],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
 <ProjectCTA>Start my free estimate</ProjectCTA>
</div></section>
<section className="clean-shell story-section story-package">
 <div><p className="clean-eyebrow">The Rugged standard</p><h2>Know what’s included <em>before you book.</em></h2><p className="story-intro">A clear plan and a team you can reach. Let’s work through the details of your project together.</p>
 <div className="story-offer"><strong>15% OFF</strong><p>Qualifying projects booked this month.</p><ProjectCTA>Claim my 15% savings</ProjectCTA><a href="#concrete-terms">Offer details</a></div></div>
 <div className="story-inclusions">{inclusions.map(([title,desc])=><div key={title}><Check size={22}/><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div>
</section>
<section className="story-gallery"><div className="clean-shell clean-projects story-section"><p className="clean-eyebrow">Our work</p><h2>From the first pour <em>to the final finish.</em></h2><p>Take a closer look at our crew’s work across North Texas.</p><div className="story-photos">{photos.map(([src,alt])=><a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open photo: ${alt}`} key={src}><Image src={src} alt={alt} fill sizes="(min-width:1024px) 33vw,50vw" className="object-cover"/></a>)}</div></div></section>
<section className="clean-shell story-section story-owners"><div className="story-image"><Image src="/concrete-landing/caleb-kali-owners-upright.webp" alt="Caleb and Kali Christensen, owners of Rugged American Exteriors" fill sizes="(max-width:900px) 100vw, 540px" className="object-cover"/></div><div><p className="clean-eyebrow">Meet the owners</p><h2>Local people. <em>Personal service.</em></h2><p>We’re Caleb and Kali Christensen, the husband-and-wife team behind Rugged American Exteriors. We’re family and veteran owned, proud to serve Dallas–Fort Worth, and committed to keeping you informed from the estimate through the final walkthrough.</p><a className="story-link" href={dial}>Talk with our team <ArrowRight size={16}/></a></div></section>
<section className="story-process"><div className="clean-shell story-section story-review"><p className="clean-eyebrow">From our customers</p><h2>Good work <em>speaks for itself.</em></h2><blockquote>“{reviews[0].quote}”</blockquote><cite>— {reviews[0].name} · {reviews[0].source}</cite><p><a className="story-link" href={business.googleProfileUrl} target="_blank" rel="noopener noreferrer">Read more of our reviews <ArrowRight size={16}/></a></p></div></section>
<section className="clean-shell story-section story-faq"><div><p className="clean-eyebrow">Questions &amp; answers</p><h2>Before your <em>concrete project.</em></h2></div><div>{faqs.map(([question,answer])=><details key={question}><summary>{question}<Plus size={19}/></summary><p>{answer}</p></details>)}</div></section>
<section id="concrete-terms" className="story-final"><div className="clean-shell story-section"><p className="clean-eyebrow">This month’s concrete offer</p><h2>Let’s build something <em>you’ll enjoy.</em></h2><p>Book your qualifying concrete project this month and save 15%. Start with a free, no-obligation estimate.</p><ProjectCTA>Get my free estimate</ProjectCTA><p><a href={dial} className="story-final-phone">Prefer to call? {phone}</a></p><p className="story-terms">Offer applies to qualifying concrete projects booked this month. Cannot be combined with other offers. Project minimums, scheduling and additional terms may apply. Three-year workmanship warranty applies to qualifying projects. Financing is available for qualified customers. <Link href="/financing">Explore financing</Link>.</p></div></section></main><footer className="clean-footer"><div className="clean-shell"><strong>Rugged American Exteriors</strong><a href={dial}>{phone}</a><Link href="/privacy-policy">Privacy policy</Link></div></footer><a className="clean-sticky-call" href={dial}><Phone size={19}/>Call {phone}</a></div>;}
