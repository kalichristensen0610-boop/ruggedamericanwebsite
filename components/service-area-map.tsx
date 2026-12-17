'use client';
import Link from 'next/link';
import {MapPin,ExternalLink} from 'lucide-react';
import {useState} from 'react';
import {cities,cityName} from '@/lib/data';
export function ServiceAreaMap(){
  const [active,setActive]=useState('');
  const name=active?cityName(active):'Dallas–Fort Worth';
  const place=active?name+', Texas':'Dallas Fort Worth Metroplex, Texas';
  const query=encodeURIComponent(place);
  return <div className="rae-real-map">
    <div className="rae-real-map-view">
      <iframe key={active} title={name+' area map'} src={'https://maps.google.com/maps?q='+query+'&z='+(active?'12':'9')+'&output=embed'} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/>
      <a className="rae-map-external" href={'https://www.google.com/maps/search/?api=1&query='+query} target="_blank" rel="noopener noreferrer">Open in Google Maps <ExternalLink size={15}/></a>
    </div>
    <aside className="rae-map-panel">
      <div className="rae-map-title"><MapPin size={24}/><div><h3>Find your service area</h3><p>Explore the communities we serve.</p></div></div>
      <div className="rae-map-cities"><button type="button" aria-pressed={!active} onClick={()=>setActive('')}>All DFW</button>{cities.map(city=><button key={city} type="button" aria-pressed={active===city} onClick={()=>setActive(city)}>{cityName(city)}</button>)}</div>
      <div className="rae-map-selected" aria-live="polite"><strong>{name}</strong><p>{active?'Serving '+name+' and nearby communities.':'Locally owned and serving North Texas.'}</p><Link href={active?'/service-areas/'+active:'/service-areas'}>{active?'Explore '+name+' services':'See all service areas'}</Link></div>
      <p className="rae-map-note">Outside these cities? Contact us to confirm availability.</p>
    </aside>
  </div>;
}
