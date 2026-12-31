import Link from 'next/link';
import Image from 'next/image';
import {Check,Phone,MapPin,Users,ShieldCheck} from 'lucide-react';
import {business} from '@/lib/data';
import {publicSite} from '@/lib/social-metadata';
import {EstimateForm} from './estimate-form';
import {ReviewsSection} from './reviews-social';
import {residentialConcrete,commercialConcrete} from '@/lib/concrete-capabilities';
import {latestConcreteProjects} from '@/lib/latest-concrete-projects';

export function ConcreteCapabilityPage({kind}:{kind:'residential'|'commercial'}){
const commercial=kind==='commercial';
const services=commercial?commercialConcrete:residentialConcrete;
const photos=commercial?[{src:'/concrete-projects/reinforced-shop-slab.webp',alt:'Reinforcement and form setting before a concrete pour',title:'Foundation preparation'},{src:'/concrete-projects/concrete-pump-pour.webp',alt:'Concrete placement using a pump truck',title:'Concrete placement'},{src:'/concrete-projects/shop-slab-finishing.webp',alt:'Crew finishing a shop slab beside a metal building',title:'Shop slab finishing'}]:[latestConcreteProjects[4],latestConcreteProjects[0],latestConcreteProjects[6]];
const label=commercial?'Commercial concrete':'Residential concrete';
const details=commercial?[
 ['Foundations & building slabs','Share the structural drawings, slab dimensions, specified reinforcement and intended building use so we can review the scope with you.'],
 ['Parking lots & concrete paving','Tell us about traffic, access, drainage and phasing needs. We can discuss concrete paving, asphalt and overlays for your site.'],
 ['Commercial site improvements','Dumpster pads, light pole bases, sidewalks and retaining walls each have specific site and load requirements. Send the relevant project specifications.']
]:[
 ['Driveways & walkways','Whether you are replacing an existing driveway or extending it for additional parking, we consider access, drainage, dimensions and intended use.'],
 ['Patios, pool decks & stamped concrete','Tell us how you want to use the outdoor area, your preferred finish and how the project connects to existing surfaces, covers or landscaping.'],
 ['Foundations, slabs & concrete repair','Share plans, building dimensions and intended use for a shop slab or foundation. For overlays and repairs, we review the condition of the existing surface first.']
];
const schema={'@context':'https://schema.org','@type':'Service',name:label,serviceType:label,url:`${publicSite}/concrete/${kind}`,provider:{'@id':`${publicSite}/#business`},areaServed:'Dallas–Fort Worth, Texas',hasOfferCatalog:{'@type':'OfferCatalog',name:label,itemListElement:services.map(name=>({'@type':'Offer',itemOffered:{'@type':'Service',name}}))}};
return <div className="steel-site"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
<section className="steel-full-hero steel-capability-hero"><Image src={commercial?'/concrete-projects/concrete-pump-pour.webp':'/concrete-projects/latest/stamped-patio-crew.webp'} alt={commercial?'Concrete pump in use on a Rugged American project':'Rugged American crew working on a stamped concrete patio'} fill sizes="100vw" priority className="object-cover"/><div className="steel-full-shade"/><div className="steel-wrap steel-full-content"><p className="steel-kicker">Dallas–Fort Worth · Concrete &amp; construction</p><h1>{commercial?'Commercial':'Residential'}<br/>concrete.</h1><p>{commercial?'Concrete and sitework for commercial properties, developments, buildings and parking areas.':'Driveways, outdoor living spaces, foundations and custom concrete improvements for your home.'}</p><div className="steel-actions"><Link href="#service-estimate" className="steel-btn">Get a free estimate</Link><a href={`tel:${business.phoneHref}`} className="steel-btn steel-btn-ghost"><Phone size={17}/>{business.phone}</a></div></div></section>
<section className="steel-trust"><div className="steel-wrap steel-trust-inner"><p><MapPin size={20}/> Dallas–Fort Worth</p><p><Users size={20}/> Family &amp; veteran owned</p><p><ShieldCheck size={20}/> 3-year warranty on qualifying concrete work</p></div></section>
<section className="steel-section steel-wrap steel-simple-capabilities"><div><p className="steel-kicker">Our capabilities</p><h2>{commercial?'Built for your next development.':'Built around your home.'}</h2><p className="mt-5 text-lg leading-7 text-ink/70">{commercial?'Share your drawings, project specifications and site requirements. We’ll review the scope and coordinate the concrete work.':'From a new driveway to a finished outdoor space, we’ll help you plan your project around the way you use your property.'}</p></div><ul>{services.map(t=><li key={t}><Check size={20}/>{t}</li>)}</ul></section>
<section className="steel-section steel-wrap steel-planning"><div className="steel-heading-row"><div><p className="steel-kicker">Planning your project</p><h2>What to consider.</h2></div><Link href="/service-areas" className="steel-text-link">Find your service area</Link></div><div className="steel-planning-grid">{details.map(([title,copy])=><article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
<section className="steel-work steel-section"><div className="steel-wrap"><div className="steel-heading-row"><div><p className="steel-kicker">Real work from our team</p><h2>From the ground up.</h2></div><Link href="/gallery" className="steel-text-link">View our project portfolio</Link></div><div className="steel-featured-gallery">{photos.map(p=><figure key={p.src}><a href={p.src} target="_blank" rel="noopener noreferrer"><Image src={p.src} alt={p.alt} fill sizes="(max-width:760px) 100vw,33vw" className="object-cover"/><figcaption>{p.title}</figcaption></a></figure>)}</div></div></section>
<section id="service-estimate" className="steel-estimate steel-section"><div className="steel-wrap steel-estimate-grid"><div><p className="steel-kicker">Free estimates</p><h2>Let's discuss your project.</h2><p>Send your project details, plans or photos. Our team will reach out to discuss your request and the next steps.</p><a href={`tel:${business.phoneHref}`} className="steel-phone"><Phone size={22}/>{business.phone}</a></div><div className="rae-estimate-spotlight p-6 sm:p-8"><h3>Request an estimate.</h3><EstimateForm compact fixedService={commercial?'Concrete, tell us more':'Concrete, tell us more'}/></div></div></section>
<ReviewsSection heading="Our work speaks for itself."/>
<section className="steel-section steel-wrap steel-heading-row"><div><p className="steel-kicker">Explore our services</p><h2>{commercial?'Residential concrete.':'Commercial concrete.'}</h2></div><div><Link href={commercial?'/concrete/residential':'/concrete/commercial'} className="steel-btn">{commercial?'Residential concrete':'Commercial concrete'}</Link><Link href="/concrete" className="steel-text-link block">All concrete services</Link><Link href="/gutter-installation" className="steel-text-link block">Seamless gutters</Link><Link href="/additional-services" className="steel-text-link block">View additional exterior &amp; construction services</Link></div></section>
</div>
}
