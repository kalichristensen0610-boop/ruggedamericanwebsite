'use client';

import {usePathname} from 'next/navigation';
import {Footer,Header,PersistentActions} from './site';
import {FinancingBanner} from './financing-banner';

import {facebookLandingPaths as standaloneRoutes} from '@/lib/phone-lines';

export function SiteShell({children}:{children:React.ReactNode}){
  const pathname=usePathname();

  if(standaloneRoutes.has(pathname)) return <>{children}<FinancingBanner/></>;

  return <div className="rae-main-site pb-20 md:pb-0">
    <a href="#main" className="focus-ring fixed left-2 top-2 z-[100] -translate-y-20 bg-white p-3 focus:translate-y-0">Skip to content</a>
    <Header/>
    <main id="main">{children}{pathname!=='/'&&pathname!=='/financing'&&pathname!=='/thank-you'&&<FinancingBanner/>}</main>
    <Footer/>
    <PersistentActions/>
  </div>;
}

