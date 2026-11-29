import {useState} from 'react';
import {SystemOffer} from '../foundations/SystemOffer';
import {SystemSelect} from '../foundations/SystemSelect';
import {SystemAccordion} from '../foundations/SystemAccordion';
import {SystemDisclosureIcon} from '../foundations/SystemDisclosureIcon';
import {pricingPlansCopy,pricingPlanScopes,pricingPlanTerms} from '../foundations/pricing-plans';
import {pricingPresentation} from '../foundations/pricing-presentation';
import {quotePricingPlan,type PricingPlan} from '../foundations/pricing-quote';
import {buyerScenarioOwnership,type BuyerScenario} from '../foundations/buyer-scenario';
import {materials,type Locale} from './catalog-data';
import {pageCopy} from './page-copy';
import {materialDisplayName} from './material-presentation';
import './pages.css';

/** Sales are closed (BETA-25): no purchase calculation, upgrade calculator or checkout until sales open. */
export const PRICING_SALES_OPEN=false;

/** Plans and their contents only; nothing here starts a purchase. */
export function PricingPage({locale,search='',onSearchChange}:{locale:Locale;search?:string;onSearchChange?:(search:string)=>void}) {
 const t=pageCopy[locale],p=pricingPlansCopy[locale],presentation=pricingPresentation[locale];
 const [localBuyer,setLocalBuyer]=useState<BuyerScenario>('new');
 const query=new URLSearchParams(search);
 const buyer=!PRICING_SALES_OPEN?'new':onSearchChange?(['new','product','expired','partial'] as const).find(value=>value===query.get('example'))??'new':localBuyer;
 function setBuyer(value:BuyerScenario) {setLocalBuyer(value);if(onSearchChange){const next=new URLSearchParams(search);if(value==='new')next.delete('example');else next.set('example',value);onSearchChange(next.size?`?${next}`:'');}}
 const ownership=buyerScenarioOwnership(buyer);
 const format=(amount:number)=>new Intl.NumberFormat(locale,{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2}).format(amount/100);
 const names={starter:'Starter',product:'Product',bundle:'All packs'};
 const heads={starter:t.starter,product:t.product,bundle:t.bundle};
 const descriptions=t.planDescriptions;
 const benefits=t.planBenefits;
 function contents(plan:PricingPlan,ids:readonly string[]=pricingPlanScopes[plan]) {
  return <ul className="pp-contents">{ids.map(itemId=>{const item=materials.find(material=>material.id===itemId)!;return <li key={item.id}><a href={`/${locale}/library/${item.slug}`}>{materialDisplayName(item,locale)}</a></li>;})}</ul>;
 }
 return <div className="product-page pp-page">
  <header className="product-page-heading"><h1>{t.priceTitle}</h1><p>{t.priceLead}</p></header>
  <aside className="product-preview-note"><p>{t.review}</p>{PRICING_SALES_OPEN&&<details className="pp-review-controls"><summary><SystemDisclosureIcon/>{t.accessExamples}</summary><SystemSelect label={t.ownership} value={buyer} onChange={value=>setBuyer(value as BuyerScenario)} options={[{value:'new',label:t.new},{value:'product',label:t.owned},{value:'expired',label:t.expired},{value:'partial',label:t.partial}]}/></details>}</aside>
  <section aria-labelledby="pricing-packs"><h2 className="product-section-title" id="pricing-packs">{t.packs}</h2><div className="as-offers pp-offers">{(['starter','product','bundle'] as const).map(plan=>{
   const price=quotePricingPlan(plan,ownership),owned=price.kind==='owned',discounted=price.kind==='upgrade'||price.kind==='partial';
   return <SystemOffer key={plan} offer={{id:pricingPlanTerms[plan].offerId,name:names[plan],availability:plan==='starter'?'available':'planned',badge:owned?t.yours:plan==='starter'?p.free:presentation.pro,priceAmount:owned?t.yours:format(price.amountMinor),priceState:owned?'owned':discounted?'upgrade':'purchase',billingLabel:owned?t.noRepeat:discounted?`${price.missingItemIds.length} ${t.newItems}`:plan==='starter'?p.free:p.once,headline:heads[plan],description:descriptions[plan],benefits:benefits[plan],benefitIcons:['layers','code','book'],deliveryNote:buyer==='expired'&&plan==='product'?t.oldUpdates:owned||discounted?t.coverage:t.planDelivery[plan]}}
    featuredLabel={plan==='product'?p.recommendation:undefined}
    details={<SystemAccordion className="pp-card-details" headingLevel={4} items={[{id:`${plan}-contents`,title:`${t.contents} / ${pricingPlanScopes[plan].length}`,content:contents(plan)}]}/>}/>;
  })}</div></section>
  <section className="pp-terms" aria-labelledby="pricing-sales-terms"><header className="pp-terms-heading"><h2 className="product-section-title" id="pricing-sales-terms">{t.salesTermsTitle}</h2><p>{t.salesTermsNote}</p></header><div><h3>{t.terms}</h3><p>{t.termsBody}</p></div><div><h3>{t.updateTitle}</h3><p>{t.updateBody}</p></div>{PRICING_SALES_OPEN&&<SystemAccordion headingLevel={3} items={[{id:'upgrade',title:t.upgradeTitle,content:<><p>{t.upgradeBody}</p><p>{t.coverage}</p></>}]}/>}<p className="pp-tax">{t.otherPacks}</p></section>
 </div>;
}
