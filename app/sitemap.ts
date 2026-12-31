export const dynamic='force-static';
import type {MetadataRoute} from 'next';
import {primaryPages,servicePages,serviceAreaPages,legalPages} from '@/lib/site-routes';
import {publicSite} from '@/lib/social-metadata';
export default function sitemap():MetadataRoute.Sitemap {
 const paths=[...new Set([...primaryPages,...servicePages,...serviceAreaPages,...legalPages].map(p=>p.href))];
 return paths.map(path=>({url:`${publicSite}${path==='/'?'':path}`}));
}
