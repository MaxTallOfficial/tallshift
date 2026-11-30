import {useEffect,useState} from 'react';
import {SystemOffer} from '../foundations/SystemOffer';
import {SystemButton} from '../foundations/SystemButton';
import {SystemAccordion} from '../foundations/SystemAccordion';
import {pricingPlanScopes,subscriptionPricesUsd} from '../foundations/pricing-plans';
import {materials,type Locale} from './catalog-data';
import {materialDisplayName} from './material-presentation';
import {availableExampleIds} from './available-examples';
import {ProductLink} from './ProductLink';
import {billingCopy} from './billing-copy';
import {BillingError,billingAction,readSalesStatus,readSubscription,type BillingInterval,type BillingPlan,type SubscriptionView} from './billing-client';
import type {SessionState} from './auth-client';
import './pages.css';

/**
 * Subscription plans (Max Tall, 30.11.2026): four card checkouts through Polar. The server creates the
 * checkout for the signed-in user. While payments are closed each paid card says how many of its
 * examples are ready instead of offering a purchase; a current subscriber is sent to the account.
 */
export function PricingPage({locale,session}:{locale:Locale;session?:SessionState}) {
 const t=billingCopy[locale];
 const [sales,setSales]=useState<'checking'|'open'|'closed'>('checking'),[current,setCurrent]=useState<SubscriptionView|null>(null);
 const [pending,setPending]=useState<string|null>(null),[notice,setNotice]=useState<{plan:BillingPlan;text:string}|null>(null);
 const signedIn=session?.state==='signed-in';
 useEffect(()=>{const request=new AbortController();void readSalesStatus(request.signal).then(value=>{if(!request.signal.aborted)setSales(value?'open':'closed');});return()=>request.abort();},[]);
 useEffect(()=>{if(!signedIn)return;const request=new AbortController();void readSubscription(request.signal).then(value=>{if(!request.signal.aborted)setCurrent(value);}).catch(()=>{});return()=>request.abort();},[signedIn]);
 const money=(minor:number)=>new Intl.NumberFormat(locale,{style:'currency',currency:'USD',maximumFractionDigits:0}).format(minor/100);
 async function subscribe(plan:BillingPlan,interval:BillingInterval) {
  if(!signedIn){window.location.assign(`/${locale}/auth/login`);return;}
  setPending(`${plan}-${interval}`);setNotice({plan,text:t.redirecting});
  try{const result=await billingAction('checkout',{plan,interval,locale}) as {url?:unknown};if(typeof result.url==='string'){window.location.assign(result.url);return;}throw new BillingError('NETWORK');}
  catch(cause){setNotice({plan,text:t.errors[cause instanceof BillingError?cause.code:'generic']??t.errors.generic});setPending(null);}
 }
 const ready=(scope:'product'|'bundle')=>pricingPlanScopes[scope].filter(id=>availableExampleIds.includes(id)).length;
 function contents(scope:'product'|'bundle') {
  return <ul className="pp-contents">{pricingPlanScopes[scope].map(itemId=>{const item=materials.find(material=>material.id===itemId)!;return <li key={item.id}><a href={`/${locale}/library/${item.slug}`}>{materialDisplayName(item,locale)}</a>{availableExampleIds.includes(item.id)?null:<span className="pp-item-state"> — {t.inProgress}</span>}</li>;})}</ul>;
 }
 const active=current?.status==='active'&&current.plan?current:null;
 function footer(plan:BillingPlan,scope:'product'|'bundle',month:number,year:number) {
  if(active){
   if(active.plan===plan)return <><p className="pp-card-state pp-card-current">{t.yourPlan}</p><ProductLink href={`/${locale}/account`}>{t.manage}</ProductLink></>;
   return active.plan==='product'&&plan==='all'?<ProductLink href={`/${locale}/account`}>{t.upgradeInAccount}</ProductLink>:<p className="pp-card-state">{t.afterCurrent}</p>;
  }
  if(sales==='checking')return <p className="pp-card-state">{t.checking}</p>;
  if(sales==='closed')return <p className="pp-card-state">{t.closedCard(ready(scope),pricingPlanScopes[scope].length)}</p>;
  return <>
   {!signedIn&&<p className="pp-card-state">{t.signedOut}</p>}
   <div className="pp-subscribe" role="group" aria-label={`${t[plan].name}: ${t.buyLabel}`}>
    <SystemButton variant={plan==='all'?'primary':'secondary'} disabled={pending!==null} loading={pending===`${plan}-month`} onClick={()=>{void subscribe(plan,'month');}}>{t.buyMonth(money(month))}</SystemButton>
    <SystemButton variant="secondary" disabled={pending!==null} loading={pending===`${plan}-year`} onClick={()=>{void subscribe(plan,'year');}}>{t.buyYear(money(year))}</SystemButton>
   </div>
   {notice?.plan===plan&&<p className="pp-card-state" role="status">{notice.text}</p>}
   <p className="pp-trust">{t.trust}</p>
  </>;
 }
 return <div className="product-page pp-page">
  <header className="product-page-heading"><h1>{t.pricingTitle}</h1><p>{t.pricingLead}</p></header>
  <section aria-label={t.pricingTitle}><div className="as-offers pp-offers">
   <SystemOffer offer={{id:'STARTER',name:t.starter.name,availability:'available',badge:t.starter.badge,priceAmount:t.starter.price,billingLabel:t.starter.billing,headline:t.starter.headline,description:t.starter.description,benefits:t.starter.benefits,benefitIcons:['layers','prompt','check'],priceLabel:signedIn?t.starter.current:undefined}}
    action={signedIn?undefined:{label:t.starter.action,onAction:()=>window.location.assign(`/${locale}/auth/register`)}}/>
   {(['product','all'] as const).map(plan=>{
    const c=t[plan],month=subscriptionPricesUsd[plan][1],year=subscriptionPricesUsd[plan][12],scope=plan==='all'?'bundle' as const:'product' as const;
    return <SystemOffer key={plan} featuredLabel={plan==='all'?t.recommended:undefined}
     offer={{id:`SUB-${plan.toUpperCase()}`,name:c.name,availability:'planned',badge:c.badge,priceAmount:money(month),billingLabel:t.perMonth,headline:c.headline,description:c.description,benefits:c.benefits,benefitIcons:plan==='all'?['layers','sparkles','download']:['layers','download','sparkles'],priceNote:t.yearNote(money(year))}}
     details={<SystemAccordion className="pp-card-details" headingLevel={4} items={[{id:`${plan}-contents`,title:`${t.contents} / ${pricingPlanScopes[scope].length}`,content:contents(scope)}]}/>}>
     {footer(plan,scope,month,year)}
    </SystemOffer>;
   })}
  </div></section>
  <section className="pp-terms" aria-labelledby="pricing-how"><header className="pp-terms-heading"><h2 className="product-section-title" id="pricing-how">{t.howTitle}</h2><p><a href={`/${locale}/terms`}>{t.termsLink}</a></p></header>
   {t.how.map(item=><div key={item.title}><h3>{item.title}</h3><p>{item.body}</p></div>)}
  </section>
 </div>;
}
