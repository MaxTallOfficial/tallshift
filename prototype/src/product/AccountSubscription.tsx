import {useCallback,useEffect,useRef,useState} from 'react';
import {SystemButton} from '../foundations/SystemButton';
import {subscriptionPricesUsd} from '../foundations/pricing-plans';
import {ProductLink} from './ProductLink';
import {billingCopy} from './billing-copy';
import {BillingError,billingAction,readSubscription,type BillingInterval,type BillingPlan,type SubscriptionView} from './billing-client';
import type {ProductLocale} from './routes';
import type {SessionState} from './auth-client';
import './pages.css';

type Choice = {plan:BillingPlan;interval:BillingInterval;label:string;estimate:string};

/** Cabinet block: plan and term from the server, Polar customer portal, upgrades that Polar recalculates. */
export function AccountSubscription({locale,session}:{locale:ProductLocale;session:SessionState}) {
  const copy=billingCopy[locale],t=copy.account;
  const [view,setView]=useState<SubscriptionView|null|'loading'>('loading');
  const [pending,setPending]=useState<string|null>(null),[message,setMessage]=useState(''),[confirming,setConfirming]=useState<Choice|null>(null);
  // Back from Polar's checkout: the webhook may land a few seconds later, so wait for it instead of offering to pay again.
  const [waiting,setWaiting]=useState(()=>typeof window!=='undefined'&&new URLSearchParams(window.location.search).has('checkout_id')),[slow,setSlow]=useState(false);
  const abort=useRef<AbortController|null>(null);
  const load=useCallback(async()=>{abort.current?.abort();const request=new AbortController();abort.current=request;try{const next=await readSubscription(request.signal);if(!request.signal.aborted)setView(next);return next;}catch{if(!request.signal.aborted)setView(null);return null;}},[]);
  useEffect(()=>{if(session.state==='signed-in')void load();return()=>abort.current?.abort();},[session.state,load]);
  useEffect(()=>{
    if(!waiting||session.state!=='signed-in')return;
    let tries=0;
    const timer=window.setInterval(()=>{tries++;void load().then(next=>{if(next?.status==='active'){setWaiting(false);window.clearInterval(timer);}else if(tries>=15){setWaiting(false);setSlow(true);window.clearInterval(timer);}});},4000);
    return()=>window.clearInterval(timer);
  },[waiting,session.state,load]);
  if(session.state!=='signed-in')return null;
  const data=view==='loading'?null:view,billing=data?.billing??null,active=data?.status==='active';
  const now=Math.floor(Date.now()/1000);
  const date=(value:string|number)=>new Intl.DateTimeFormat(locale,{dateStyle:'long',timeZone:'UTC'}).format(typeof value==='number'?new Date(value*1000):new Date(`${value}T00:00:00Z`));
  const money=(minor:number)=>new Intl.NumberFormat(locale,{style:'currency',currency:'USD',maximumFractionDigits:minor%100?2:0}).format(minor/100);
  const months=(interval:BillingInterval)=>interval==='year'?12:1;
  const plan=data?.plan?(data.plan==='all'?copy.all.name:copy.product.name):'';
  async function act(path:'portal'|'subscription',body:Record<string,string>,key:string) {
    setPending(key);setMessage('');
    try{const result=await billingAction(path,body) as {url?:unknown};if(path==='portal'&&typeof result.url==='string'){window.location.assign(result.url);return;}setConfirming(null);setMessage(t.changed);window.setTimeout(()=>{void load();},4000);}
    catch(cause){setMessage(copy.errors[cause instanceof BillingError?cause.code:'generic']??copy.errors.generic);}
    finally{setPending(null);}
  }
  const choices:Choice[]=[];
  if(active&&billing&&data?.plan){
    const term=months(billing.interval),renews=billing.renewsAt,start=data.startsAt??now;
    if(data.plan==='product'){
      // An estimate only: Polar charges the difference for the days left; the receipt has the exact amount.
      const left=renews&&renews>start?Math.max(0,Math.min(1,(renews-now)/(renews-start))):1;
      const difference=Math.ceil((subscriptionPricesUsd.all[term]-subscriptionPricesUsd.product[term])*left);
      choices.push({plan:'all',interval:billing.interval,label:`${t.toAll} — ${money(subscriptionPricesUsd.all[term])} ${billing.interval==='year'?copy.perYear:copy.perMonth}`,estimate:t.estimateTier(money(difference),renews?date(renews):date(data.accessUntil!))});
    }
    if(billing.interval==='month')choices.push({plan:data.plan,interval:'year',label:`${t.toYear} — ${money(subscriptionPricesUsd[data.plan][12])} ${copy.perYear}`,estimate:t.estimateYear(money(subscriptionPricesUsd[data.plan][12]))});
  }
  const amount=active&&billing&&data?.plan?money(subscriptionPricesUsd[data.plan][months(billing.interval)]):'';
  const status=waiting&&!active?t.checkoutPending:slow&&!active?t.checkoutSlow:view==='loading'?t.loading:!data?t.unavailable:data.status==='none'?t.none:data.status==='expired'?t.expired(date(data.accessUntil!)):data.status==='scheduled'?t.scheduled(date(data.startsAt!)):billing?.renewsAt?t.renewsWith(amount,date(billing.renewsAt)):billing?.cancelAtPeriodEnd?t.ends(date(data.accessUntil!)):t.until(date(data.accessUntil!));
  return <section className="ap-subscription" aria-labelledby="account-subscription-title" aria-busy={view==='loading'||pending!==null||waiting}>
    <h2 id="account-subscription-title">{t.title}</h2>
    {active&&<p className="ap-subscription-plan">{t.active(plan)}</p>}
    <p role={waiting||slow?'status':undefined}>{status}</p>
    {data&&!waiting&&(data.status==='none'||data.status==='expired')&&<div className="ap-subscription-actions"><ProductLink href={`/${locale}/pricing`}>{t.plans}</ProductLink></div>}
    {data&&data.status!=='none'&&<div className="ap-subscription-group">
      <SystemButton variant="secondary" loading={pending==='portal'} disabled={pending!==null} onClick={()=>{void act('portal',{locale},'portal');}} aria-describedby="account-portal-help">{t.portal}</SystemButton>
      <p id="account-portal-help" className="ap-subscription-help">{t.portalHelp}</p>
    </div>}
    {choices.length>0&&<div className="ap-subscription-group">
      <div className="ap-subscription-actions">{choices.map(choice=><SystemButton key={choice.label} variant="secondary" disabled={pending!==null} aria-describedby="account-change-help" onClick={()=>{setConfirming(choice);setMessage('');}}>{choice.label}</SystemButton>)}</div>
      <p id="account-change-help" className="ap-subscription-help">{t.changeHelp}</p>
    </div>}
    {confirming&&<div className="ap-subscription-confirm" role="group" aria-label={confirming.label}>
      <p>{t.confirm(confirming.label)}</p>
      <p>{confirming.estimate}</p>
      <SystemButton variant="primary" loading={pending==='change'} disabled={pending!==null} onClick={()=>{void act('subscription',{plan:confirming.plan,interval:confirming.interval,locale},'change');}}>{t.confirmAction}</SystemButton>
      <SystemButton variant="quiet" disabled={pending!==null} onClick={()=>setConfirming(null)}>{t.cancel}</SystemButton>
    </div>}
    {message&&<p className="ap-subscription-message" role="status">{message}</p>}
  </section>;
}
