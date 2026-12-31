export const dynamic='force-static';
import type {MetadataRoute} from 'next';
import {publicSite} from '@/lib/social-metadata';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:'/',disallow:'/api/'},sitemap:`${publicSite}/sitemap.xml`}}
