import {allServices,cities,cityName} from '@/lib/data';

export const primaryPages=[
  {name:'Home',href:'/'},
  {name:'About',href:'/about'},
  {name:'Gallery',href:'/gallery'},
  {name:'Reviews',href:'/reviews'},
  {name:'Contact',href:'/contact'},
  {name:'Financing',href:'/financing'},
  {name:'Service Areas',href:'/service-areas'},
];

export const legalPages=[
  {name:'Privacy Policy',href:'/privacy-policy'},
  {name:'Terms and Conditions',href:'/terms-and-conditions'},
  {name:'Accessibility Statement',href:'/accessibility'},
  {name:'HTML Sitemap',href:'/sitemap'},
];

export const servicePages=[{name:'Residential Concrete',href:'/concrete/residential'},{name:'Commercial Concrete',href:'/concrete/commercial'},{name:'Additional Services',href:'/additional-services'},...allServices.filter(service=>!['gutter-repair','gutter-guards','gutter-cleaning'].includes(service.slug)).map(service=>({name:service.name,href:`/${service.slug}`}))];
export const serviceEstimatePages=allServices.map(service=>({name:`${service.name} Estimate`,href:`/${service.slug}/estimate`}));
export const serviceAreaPages=cities.map(city=>({name:cityName(city),href:`/service-areas/${city}`}));
export const allSitePages=[...primaryPages,...servicePages,...serviceEstimatePages,...serviceAreaPages,...legalPages];
