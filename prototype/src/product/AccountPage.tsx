import {useId,useRef} from 'react';
import {SystemEmptyState} from '../foundations/SystemEmptyState';
import {ProductMaterialCard} from './ProductMaterialCard';
import {ProductLink} from './ProductLink';
import {materials,type Locale} from './catalog-data';
import {pageCopy} from './page-copy';
import './pages.css';
import {AccountIdentity} from './AccountIdentity';
import type {SessionState} from './auth-client';
import {AccountDeletion} from './AccountDeletion';
import {AccountSubscription} from './AccountSubscription';

export function AccountPage({locale,search,onSearchChange,favorites,onToggleFavorite,session,onRefreshSession,onAccountDeleted}:{session:SessionState;onRefreshSession:()=>Promise<void>;onAccountDeleted:()=>void;locale:Locale;search:string;onSearchChange:(search:string)=>void;favorites:readonly string[];onToggleFavorite:(id:string)=>void}) {
 const t=pageCopy[locale],id=useId(),root=useRef<HTMLDivElement>(null),heading=useRef<HTMLHeadingElement>(null);
 // Paid access, payments and receipts live in the subscription block and Polar's portal; the old purchase tabs are gone (30.11).
 void search;void onSearchChange;
 const saved=materials.filter(item=>favorites.includes(item.id));
 function remove(itemId:string) {onToggleFavorite(itemId);requestAnimationFrame(()=>{(root.current?.querySelector<HTMLAnchorElement>('.pc-material-link')??heading.current)?.focus({preventScroll:true});});}
 return <div className="product-page ap-page" ref={root}>
  <header className="product-page-heading"><h1 ref={heading} tabIndex={-1}>{t.accountTitle}</h1><p>{t.accountLead}</p></header>
  <AccountIdentity locale={locale} session={session} onRefresh={onRefreshSession}/>
  <AccountSubscription locale={locale} session={session}/>
  <p className="product-preview-note">{t.local}</p>
  <section className="ap-panel" aria-labelledby={`${id}-saved`}>
   <h2 id={`${id}-saved`} className="product-section-title">{`${t.saved} (${saved.length})`}</h2>
   {saved.length>0?<ul className="pc-material-grid">{saved.map(material=><li key={material.id}><ProductMaterialCard material={material} locale={locale} saved onToggleFavorite={remove}/></li>)}</ul>:<SystemEmptyState headingLevel={3} icon="bookmark" title={t.emptySaved} action={<ProductLink href={`/${locale}/library`}>{t.browse}</ProductLink>}><p>{t.savedBody}</p></SystemEmptyState>}
  </section>
  {session.state==='signed-in'&&<AccountDeletion locale={locale} onDeleted={onAccountDeleted}/>}
 </div>;
}
