import {pageMetadata} from '@/lib/social-metadata';
import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {Quote} from 'lucide-react';
import {business} from '@/lib/data';

export const metadata:Metadata=pageMetadata('About Us | Veteran-Owned DFW Concrete & Construction','Meet Caleb Christensen, U.S. Army veteran and owner of Rugged American Exteriors, a family-owned concrete and construction company serving Dallas–Fort Worth.','/about');

export default function About(){
  return <div className="steel-site rae-about">
    <section className="rae-about-hero">
      <div className="steel-wrap rae-about-hero-grid">
        <div className="rae-about-intro">
          <p className="steel-kicker">Family owned. Veteran owned.</p>
          <h1>More than a business.<br/><span>It's our name.</span></h1>
          <p>For Caleb and Kali Christensen, Rugged American is about building something that lasts. As a U.S. Army veteran and the owner of Rugged American Exteriors, Caleb brings discipline, dedication and pride to every project, from residential improvements to commercial construction.</p>
          <div className="steel-actions"><Link href="/contact" className="steel-btn">Get a free estimate</Link><Link href="/gallery" className="steel-btn steel-btn-ghost">See our work</Link></div>
        </div>
        <figure className="rae-about-portrait">
          <div><Image src="/concrete-landing/caleb-kali-owners-upright.webp" alt="Caleb Christensen, owner of Rugged American Exteriors, and his wife Kali" fill priority sizes="(max-width:760px) 100vw, 48vw" className="object-cover"/></div>
          <figcaption>Caleb &amp; Kali Christensen <span>The family behind Rugged American</span></figcaption>
        </figure>
      </div>
    </section>
    <section className="steel-section steel-wrap rae-about-story">
      <div><p className="steel-kicker">Meet the owner</p><h2>Caleb Christensen</h2><p className="rae-about-role">U.S. Army veteran · Owner</p></div>
      <div className="rae-about-copy">
        <h3>Built on experience. Defined by integrity.</h3>
        <p>Rugged American Exteriors was founded by Caleb and Kali Christensen with a clear vision: to raise the standard of what people should expect from a construction company.</p>
        <p>A U.S. Army veteran, Caleb built his career in construction following his military service, gaining extensive hands-on experience across concrete, roofing, drywall, solar, and interior and exterior remodeling.</p>
        <p>Having worked at multiple levels of the industry, Caleb understands construction far beyond the sales process. He understands the labor, the logistics, the importance of skilled tradesmen, and what it takes to deliver a project correctly.</p>
        <p>He also witnessed where the industry falls short. Excessive corporate overhead, inflated pricing, poor communication, and companies prioritizing revenue over reputation.</p>
        <p><strong>Rugged American was built on the belief that profitability and integrity should never come at the expense of one another.</strong></p>
        <p>We believe the success of a construction company should be measured by the quality of its work, the strength of its relationships, and its ability to stand behind its commitments.</p>
        <p>Whether we're working with homeowners, commercial property owners, developers, builders, or general contractors, our standard remains the same: honest pricing, transparent communication, exceptional workmanship, and accountability from start to finish.</p>
        <p>As a family-owned, veteran-owned company, we're not interested in becoming the biggest name in construction at the expense of becoming a trusted one.</p>
        <p>We're building a company that people confidently recommend, contractors want to partner with, and customers return to because they know exactly what to expect.</p>
        <p><strong>Good work builds a business. Integrity builds a reputation. We intend to build both.</strong></p>
        <p>Your project. Our name.</p>
      </div>
    </section>
    <section className="rae-about-faith steel-section">
      <div className="steel-wrap rae-about-faith-grid">
        <div><p className="steel-kicker">The foundation of our business</p><h2>Our family.<br/>Our faith. Our word.</h2><p>Our faith guides how we treat people, how we work and what we hope to build for the next generation. We want Rugged American to be a name our family is proud to carry, and one our customers can trust.</p></div>
        <blockquote><Quote aria-hidden="true"/><p>“Whatever you do, work at it with all your heart, as working for the Lord.”</p><footer>Colossians 3:23</footer></blockquote>
      </div>
    </section>
    <section className="steel-final"><div className="steel-wrap"><div><h2>Your project. Our name.</h2><p>Let's talk about what you're building in Dallas–Fort Worth.</p></div><div className="steel-actions"><Link href="/contact" className="steel-btn">Get a free estimate</Link><a href={`tel:${business.phoneHref}`} className="steel-btn steel-btn-ghost">Call {business.phone}</a></div></div></section>
  </div>
}
