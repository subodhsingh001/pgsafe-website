import type {MetadataRoute} from 'next';
export default function sitemap():MetadataRoute.Sitemap{return ['','/playground','/studio','/docs','/rules','/integrations','/changelog','/roadmap','/security'].map(p=>({url:'https://pgsafe.sukoaa.com'+p}))}
