import type { Metadata } from 'next';
import Link from 'next/link';
import SubHeader from '@/components/common/SubHeader';
import InstallCommand from '@/components/opensource/InstallCommand';
import styles from '@/components/opensource/OpenSource.module.css';
import { LOCALES, normalizeLocale } from '@/constants/i18n';
import { OPEN_COPY, getOpenSourceProjects } from '@/constants/opensource';
import { getUiTranslations } from '@/constants/translations/ui';
import { SITE_URL, getAlternateLanguages, getBreadcrumbSchema } from '@/constants/seo';

export const generateStaticParams=()=>LOCALES.map(lang=>({lang}));
type Props={params:Promise<{lang:string}>};
const route='/landing/open-source';

export async function generateMetadata({params}:Props):Promise<Metadata>{
 const locale=normalizeLocale((await params).lang),c=OPEN_COPY[locale];
 const url=SITE_URL+'/'+locale+route;
 return {title:c.nav,description:c.intro,keywords:['ISA','Ryuis','Brain','Asharyu Design System','ISA Auth','OnlyOne','open source','TypeScript','developer tools'],alternates:{canonical:url,languages:getAlternateLanguages(route)},openGraph:{title:c.nav+' | RyuisLabs',description:c.intro,url,locale},twitter:{title:c.nav+' | RyuisLabs',description:c.intro}};
}

type Project=ReturnType<typeof getOpenSourceProjects>[number];
type Copy=typeof OPEN_COPY.en;

function Links({p,c}:{p:Project;c:Copy}){
 return <div className={styles.links}>
   {p.demo&&<a className={styles.primary} href={p.demo} target="_blank" rel="noopener noreferrer">{c.demo} <span aria-hidden="true">↗</span></a>}
   {p.docs&&<a className={p.demo?styles.secondary:styles.primary} href={p.docs} target="_blank" rel="noopener noreferrer">{c.docs} <span aria-hidden="true">↗</span></a>}
   <a className={!p.demo&&!p.docs?styles.primary:styles.secondary} href={p.repoUrl} target="_blank" rel="noopener noreferrer">{c.source} <span aria-hidden="true">↗</span></a>
   {p.npmUrl&&<a className={styles.secondary} href={p.npmUrl} target="_blank" rel="noopener noreferrer">{c.npm} <span aria-hidden="true">↗</span></a>}
   {p.chronicle&&<a className={styles.secondary} href={p.chronicle} target="_blank" rel="noopener noreferrer">{c.chronicle} <span aria-hidden="true">↗</span></a>}
   {p.extra&&<a className={styles.secondary} href={p.extra} target="_blank" rel="noopener noreferrer">{c.storybook} <span aria-hidden="true">↗</span></a>}
 </div>;
}

function BrainDiagram({c}:{c:Copy}){
 return <figure className={styles.brainDiagram}>
   <div className={styles.diagramBar}><span className={styles.indicator}/><span>AGENT HARNESS / 2.1.1</span><span>ARCHITECTURE</span></div>
   <div className={styles.diagramTrack} aria-label={c.stages.join(' → ')}>
     {c.stages.map((s,i)=><div className={styles.node} key={s}><span>0{i+1}</span><strong>{s}</strong><span className={styles.nodeSignal} aria-hidden="true"/></div>)}
   </div>
   <figcaption>{c.brainNote}</figcaption>
 </figure>;
}
function AsharyuDiagram({c}:{c:Copy}){
 return <figure className={styles.ashDiagram}>
   <div className={styles.diagramBar}><span className={styles.indicator}/><span>MATERIAL / UI</span><span>DESIGN TOKEN</span></div>
   <div className={styles.materials} aria-hidden="true">
    <div className={styles.hanji}><span>韓紙</span><i/><small>HANJI</small></div>
    <div className={styles.celadon}><span>靑瓷</span><i/><small>CELADON</small></div>
    <div className={styles.najeon}><span>螺鈿</span><i/><small>NAJEON</small></div>
    <div className={styles.ink}><span>月墨</span><i/><small>MOONLIT INK</small></div>
   </div>
   <figcaption>{c.sourceNote}</figcaption>
 </figure>;
}
function ProjectCard({p,c,featured=false}:{p:Project;c:Copy;featured?:boolean}){
 const index=p.feature? '0'+(p.key==='brain'?1:2)+' / ':'';
 return <article className={featured?styles.featureCard:styles.card} style={{['--project-accent' as string]:p.accent}} data-project={p.key} data-identity={p.identity}>
   <div className={styles.cardLabel}><span>{p.identity} / {index}{p.category}</span><span>{p.concept?c.design:c.status}</span></div>
   <h3>{p.name}</h3>
   <p className={styles.tagline}>{p.tagline}</p>
   <p className={styles.desc}>{p.description}</p>
   <div className={styles.version}><span>{p.release}</span><span>{p.license}</span></div>
   <div className={styles.tags}>{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
   {p.key==='brain'&&<BrainDiagram c={c}/>}
   {p.key==='asharyu'&&<AsharyuDiagram c={c}/>}
   {p.install&&<InstallCommand command={p.install} label={c.install} copy={c.copy} copied={c.copied} copyFailed={c.copyFailed}/>}
   {p.example&&<details className={styles.example} open={featured?true:undefined}><summary>{c.quick}</summary><pre tabIndex={0}><code>{p.example}</code></pre>{p.key==='auth'&&<p>{c.authNote}</p>}{p.key==='swipe'&&<p>{c.swipeNote}</p>}</details>}
   <Links p={p} c={c}/>
 </article>;
}
export default async function OpenSource({params}:Props){
 const locale=normalizeLocale((await params).lang),c=OPEN_COPY[locale],ui=getUiTranslations(locale),projects=getOpenSourceProjects(locale);
 const featured=projects.filter(p=>p.identity==='Ryuis'&&p.feature),ryuis=projects.filter(p=>p.identity==='Ryuis'&&!p.feature&&!p.concept),libs=projects.filter(p=>p.identity==='ISA'&&!p.concept),concept=projects.filter(p=>p.concept);
 const url=SITE_URL+'/'+locale+route;
 const schemas=[getBreadcrumbSchema([{name:'RyuisLabs',url:SITE_URL+'/'+locale},{name:ui.nav.products,url:SITE_URL+'/'+locale+'/landing'},{name:c.nav,url}]),{'@context':'https://schema.org','@type':'CollectionPage',name:c.nav+' | RyuisLabs',description:c.intro,url,mainEntity:{'@type':'ItemList',itemListElement:projects.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.name,url:p.repoUrl,description:p.description}))}}];
 return <div className={styles.page}>
   <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schemas)}}/>
   <SubHeader breadcrumbs={[{label:ui.nav.products,href:'/'+locale+'/landing'},{label:c.nav}]} locale={locale}/>
   <main className={styles.wrap}>
     <section className={styles.hero}>
       <div className={styles.heroText}>
         <div className={styles.kicker}><span className={styles.indicator}/>{c.eyebrow}</div>
         <h1>{c.title}</h1><p>{c.intro}</p>
         <div className={styles.heroLinks}><a href="#ryuis">Ryuis ↓</a><a href="#isa">ISA ↓</a><a href="#research">{c.conceptTitle} ↓</a></div>
       </div>
       <div className={styles.heroArt} aria-hidden="true">
          <div className={styles.coreOrbit}><div><span>RYU</span><strong>OSS</strong><small>OPEN SYSTEMS</small></div></div>
          <div className={styles.ring1}/><div className={styles.ring2}/><span className={styles.coordinates}>RYUISLABS / OPEN ENGINEERING</span>
       </div>
       <div className={styles.metrics}>
         {[[projects.length,c.projectCount],[projects.length-concept.length,c.releasedCount],[concept.length,c.researchCount]].map(([count,label])=><div key={label}><strong>{String(count).padStart(2,'0')}</strong><span>{label}</span></div>)}
       </div>
     </section>

     <section className={styles.identities} aria-label={c.identityIntro}>
       <div className={styles.identityTitle}>{c.identityIntro}</div>
       <a href="#ryuis" className={styles.identityRyuis}><span className={styles.identityMark}>R</span><div><strong>Ryuis</strong><h2>{c.ryuisTitle}</h2><p>{c.ryuisDesc}</p></div><span aria-hidden="true">&#8600;</span></a>
       <a href="#isa" className={styles.identityIsa}><span className={styles.identityMark}>I</span><div><strong>ISA</strong><h2>{c.isaTitle}</h2><p>{c.isaDesc}</p></div><span aria-hidden="true">&#8600;</span></a>
     </section>
     <section className={styles.section} id="ryuis">
       <header><span className={styles.kicker}>01 / RYUIS</span><h2>Ryuis <small>{c.ryuisTitle}</small></h2><p>{c.ryuisDesc}</p></header>
       <div className={styles.features}>{featured.map(p=><ProjectCard key={p.key} p={p} c={c} featured/>)}</div>
       <div className={styles.ryuisCollection}>{ryuis.map(p=><ProjectCard key={p.key} p={p} c={c}/>)}</div>
     </section>
     <section className={styles.section} id="isa">
       <header><span className={styles.kicker}>02 / ISA</span><h2>ISA <small>{c.isaTitle}</small></h2><p>{c.isaDesc}</p></header>
       <div className={styles.isaGrid}>{libs.map(p=><ProjectCard key={p.key} p={p} c={c}/>)}</div>
       <div className={styles.research} id="research">
         <header><span className={styles.kicker}>{c.researchBrand}</span><h3>{c.onlyOneRelation}</h3><p>{c.conceptDesc}</p></header>
         {concept.map(p=><ProjectCard key={p.key} p={p} c={c}/>)}
       </div>
     </section>
     <section className={styles.support}>
       <div><span className={styles.kicker}>OPEN DEVELOPMENT</span><h2>{c.support}</h2><p>{c.supportDesc}</p></div>
       <a className={styles.sponsor} href="https://github.com/sponsors/yoonjonglyu" target="_blank" rel="noopener noreferrer">♡ {c.sponsor} ↗</a>
     </section>
     <footer className={styles.footer}><Link href={'/'+locale+'/landing'}>← {c.back}</Link><Link href={'/'+locale}>{ui.footer.backToHome}</Link></footer>
   </main>
 </div>
}
