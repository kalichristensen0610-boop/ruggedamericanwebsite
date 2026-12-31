import {pageMetadata} from '@/lib/social-metadata';
import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {latestConcreteProjects} from '@/lib/latest-concrete-projects';
import {ProjectGallery} from '@/components/project-gallery';

export const metadata:Metadata=pageMetadata('Concrete & Construction Project Portfolio | Dallas–Fort Worth','See actual Rugged American Exteriors projects: driveway extensions, stamped patios, slabs, seamless gutters and other construction work across Dallas–Fort Worth.','/gallery');

const newProjects = [...latestConcreteProjects,
{"src":"/concrete-projects/backyard-patio-finish.webp","alt":"Fresh concrete patio outside a home","title":"Backyard concrete patio","category":"Concrete"},
{"src":"/concrete-projects/concrete-finish-detail.webp","alt":"Close view of a freshly finished concrete surface beside a home","title":"Concrete finish detail","category":"Concrete"},
{"src":"/concrete-projects/side-yard-concrete.webp","alt":"Finished concrete walkway beside a brick home","title":"Side yard concrete walkway","category":"Concrete"},
{"src": "/concrete-projects/shop-slab-finishing.webp", "title": "Concrete slab finishing", "alt": "Crew finishing a new concrete slab beside a metal shop", "category": "Concrete"},{"src": "/concrete-projects/reinforced-shop-slab.webp", "title": "Reinforced slab preparation", "alt": "Forms, vapor barrier, and reinforcement ready for a concrete pour", "category": "Concrete"},{"src": "/concrete-projects/concrete-pump-pour.webp", "title": "Concrete pump pour", "alt": "Concrete crew placing a slab with a pump truck", "category": "Concrete"},
  {
    "src": "/gallery/customer-projects/brick-home-exterior.webp",
    "title": "Brick home exterior",
    "category": "Gutters",
    "alt": "Brick home exterior by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/brick-home-gutter-roofline.webp",
    "title": "Gutters along a brick home roofline",
    "category": "Gutters",
    "alt": "Gutters along a brick home roofline by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/dark-gutters-brick-home.webp",
    "title": "Dark gutters on a two story brick home",
    "category": "Gutters",
    "alt": "Dark gutters on a two story brick home by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/concrete-formwork.webp",
    "title": "Concrete formwork in progress",
    "category": "Site preparation",
    "alt": "Concrete formwork in progress by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/project-site-preparation.webp",
    "title": "Preparing the site for concrete",
    "category": "Site preparation",
    "alt": "Preparing the site for concrete by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/siding-home-gutters.webp",
    "title": "Gutter installation along siding and trim",
    "category": "Gutters",
    "alt": "Gutter installation along siding and trim by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/porch-gutter-detail.webp",
    "title": "Front porch and roofline detail",
    "category": "Gutters",
    "alt": "Front porch and roofline detail by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/brick-home-downspout.webp",
    "title": "Gutter and downspout detail",
    "category": "Gutters",
    "alt": "Gutter and downspout detail by Rugged American Exteriors"
  },
  {
    "src": "/fall-projects/img_0837.webp",
    "title": "Home exterior and gutter installation",
    "category": "Gutters",
    "alt": "Home exterior and gutter installation by Rugged American Exteriors"
  },
  {
    "src": "/fall-projects/img_0625.webp",
    "title": "Covered patio gutter detail",
    "category": "Gutters",
    "alt": "Covered patio gutter detail by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/img_0602-project.webp",
    "title": "Garage roofline and seamless gutters",
    "category": "Gutters",
    "alt": "Garage roofline and seamless gutters by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/img_0603-project.webp",
    "title": "Front elevation and gutter installation",
    "category": "Gutters",
    "alt": "Front elevation and gutter installation by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/img_0623-project.webp",
    "title": "Black seamless gutter run along brick",
    "category": "Gutters",
    "alt": "Black seamless gutter run along brick by Rugged American Exteriors"
  },
  {
    "src": "/fall-projects/img_0584.webp",
    "title": "Downspout and corner connection",
    "category": "Gutters",
    "alt": "Downspout and corner connection by Rugged American Exteriors"
  },
  {
    "src": "/fall-projects/img_0504.webp",
    "title": "A closer look along the gutter run",
    "category": "Gutters",
    "alt": "A closer look along the gutter run by Rugged American Exteriors"
  },
  {
    "src": "/fall-projects/img_0502.webp",
    "title": "Roof corner and gutter detail",
    "category": "Gutters",
    "alt": "Roof corner and gutter detail by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/img_0424-project.webp",
    "title": "Completed gutters around a brick home",
    "category": "Gutters",
    "alt": "Completed gutters around a brick home by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/img_0433-project.webp",
    "title": "Front entry and exterior gutter detail",
    "category": "Gutters",
    "alt": "Front entry and exterior gutter detail by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/img_0423-project.webp",
    "title": "Side roofline and downspout installation",
    "category": "Gutters",
    "alt": "Side roofline and downspout installation by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/wide-concrete-driveway.webp",
    "title": "Fresh concrete driveway",
    "category": "Concrete",
    "alt": "Fresh concrete driveway by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/backyard-concrete-patio.webp",
    "title": "Concrete patio beside the home",
    "category": "Concrete",
    "alt": "Concrete patio beside the home by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/garage-concrete-driveway.webp",
    "title": "Concrete driveway and garage approach",
    "category": "Concrete",
    "alt": "Concrete driveway and garage approach by Rugged American Exteriors"
  },
  {
    "src": "/gallery/customer-projects/rear-door-concrete-patio.webp",
    "title": "Concrete patio outside the back doors",
    "category": "Concrete",
    "alt": "Concrete patio outside the back doors by Rugged American Exteriors"
  }
];

const projects = [
  {
    src: '/gallery/white-seamless-gutters-brick-home.webp',
    alt: 'White seamless gutters installed on a red brick home',
    title: 'White seamless gutter system',
    detail: 'Custom fitted gutters and downspouts',
  },
  {
    src: '/gallery/bronze-gutters-brick-home.webp',
    alt: 'Bronze seamless gutters installed on a brick home',
    title: 'Color matched seamless gutters',
    detail: 'A clean finish designed around the exterior',
  },
  {
    src: '/gallery/dark-gutters-two-story-home.webp',
    alt: 'Dark seamless gutters on a large two story home',
    title: 'Two story gutter installation',
    detail: 'Dark gutters matched to the trim and roofline',
  },
  {
    src: '/gallery/white-gutters-side-installation.webp',
    alt: 'White gutter and downspout installed along a residential side wall',
    title: 'Seamless side run and downspout',
    detail: 'Custom formed for the full roofline',
  },
  {
    src: '/gallery/garage-seamless-gutter-installation.webp',
    alt: 'White seamless gutter and downspout installed above a garage',
    title: 'Garage gutter installation',
    detail: 'Precise corners and carefully placed drainage',
  },
  {
    src: '/gallery/front-porch-gutter-installation.webp',
    alt: 'White gutters and downspouts installed on a brick home front porch',
    title: 'Front porch gutter system',
    detail: 'A tailored installation with a clean profile',
  },
];

const premiumGutterProjects=[
 {src:'/gallery/dark-gutters-two-story-home.webp',title:'Two-story seamless gutters',alt:'Dark seamless gutters on a larger two-story home',category:'Gutters'},
 {src:'/fall-projects/img_4035.webp',title:'Gutters and extended roofline',alt:'Broad exterior view of a two-story North Texas home',category:'Gutters'},
 {src:'/fall-projects/black-gutters-red-brick-home.webp',title:'Black gutters on red brick',alt:'Dark gutters on a two-story brick home',category:'Gutters'},
 {src:'/fall-projects/black-gutters-white-brick-home.webp',title:'Black seamless gutters',alt:'Dark seamless gutters on a large light brick home',category:'Gutters'},
 {src:'/landing-projects/red-brick-corner.webp',title:'Roofline and gutter corners',alt:'Gutters and dark trim along a two-story brick house',category:'Gutters'},
 {src:'/gallery/customer-projects/porch-gutter-detail.webp',title:'Gutter and porch detail',alt:'Gutters above an architectural brick front porch',category:'Gutters'},
];
export default function Gallery(){return <div className="steel-site steel-gallery">
<section className="steel-full-hero steel-gallery-hero"><Image src="/concrete-projects/latest/stamped-walkway-crew.webp" alt="Rugged American team stamping a concrete walkway" fill priority sizes="100vw" className="object-cover"/><div className="steel-full-shade"/><div className="steel-wrap steel-full-content"><p className="steel-kicker">Rugged American Exteriors · Dallas–Fort Worth</p><h1>Our work.</h1><p>Real projects. Real people. From the first day on site to the finished result.</p><Link href="#project-photos" className="steel-btn">Explore our projects</Link></div></section>
<section className="steel-section steel-wrap"><div className="steel-heading-row"><div><p className="steel-kicker">Featured project</p><h2>From prep to pour.</h2></div><p>A look at a backyard concrete project, from site preparation to the finished slab.</p></div><div className="steel-before-after">{[{src:'/concrete-projects/latest/patio-site-preparation.webp',alt:'Backyard concrete site preparation with compact equipment and formwork',label:'Site preparation'},{src:'/concrete-projects/latest/patio-completed-aerial.webp',alt:'Aerial view of the completed backyard concrete patio',label:'Finished concrete'}].map(p=><figure key={p.src}><a href={p.src} target="_blank" rel="noopener noreferrer"><Image src={p.src} alt={p.alt} fill sizes="(max-width:760px) 100vw,50vw" className="object-cover"/></a><figcaption>{p.label}</figcaption></figure>)}</div></section>
<section className="steel-work steel-section"><div className="steel-wrap"><div className="steel-heading-row"><div><p className="steel-kicker">Recent work</p><h2>Built in North Texas.</h2></div><Link className="steel-text-link" href="/concrete">Explore concrete services</Link></div><div className="steel-featured-gallery">{[latestConcreteProjects[0],latestConcreteProjects[4],latestConcreteProjects[1]].map(p=><figure key={p.src}><a href={p.src} target="_blank" rel="noopener noreferrer"><Image src={p.src} alt={p.alt} fill sizes="(max-width:760px) 100vw,33vw" className="object-cover"/><figcaption>{p.title}</figcaption></a></figure>)}</div></div></section>
<section id="project-photos" className="steel-section steel-wrap"><div className="steel-heading-row"><div><p className="steel-kicker">Project gallery</p><h2>Explore our work.</h2></div><p>Browse by service or open a photo for a closer look.</p></div><ProjectGallery projects={[...newProjects.filter(p=>p.category!=='Gutters'),...premiumGutterProjects]}/></section>
<section className="steel-work steel-section"><div className="steel-wrap steel-video-row"><div><p className="steel-kicker">On the job</p><h2>Roofing in progress.</h2><p>See a roofing project underway with the Rugged American Exteriors team.</p></div><figure className="steel-video"><video controls playsInline preload="metadata" poster="/project-videos/roofing-project-poster.jpg" aria-label="Rugged American Exteriors roofing project in progress"><source src="/project-videos/roofing-project.mp4" type="video/mp4"/>Your browser does not support video playback.</video></figure></div></section>
<section className="steel-final"><div className="steel-wrap"><h2>Let's build your next project.</h2><Link href="/contact" className="steel-btn">Get a free estimate</Link></div></section>
</div>}
