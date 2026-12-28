/* Optional, first-party consent gate for Google Analytics 4.
 * Include this script with defer on every public HTML page.
 * Google is never contacted by this script until analytics consent is granted.
 */
(() => {
  'use strict';
  const ID = 'G-KWMNQ9NRP7';
  const KEY = 'nm.analytics.consent.v1';
  const TTL = 180 * 24 * 60 * 60 * 1000;
  const DISABLE = 'ga-disable-' + ID;
  const DENIED = {analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'};
  let started = false;
  let expiryTimer;
  const messages = {
    sr: {title:'Privatnost i kolačići', body:'Uz tvoju dozvolu, Google Analytics meri posete, izvore saobraćaja i čitanost tekstova. Sajt radi i bez analitičkih kolačića.', details:'Više o privatnosti', info:'Analitika obrađuje podatke o pregledanim stranicama, uređaju, približnoj lokaciji i interakcijama. Koristimo je isključivo za statistiku sajta, bez personalizovanih oglasa. Izbor se pamti do 6 meseci. Možeš ga promeniti u podnožju svake stranice.', google:'Kako Google koristi podatke', contact:'Kontakt za privatnost', accept:'Prihvati', reject:'Odbij', settings:'Privatnost i kolačići'},
    en: {title:'Privacy and cookies', body:'With your permission, Google Analytics measures visits, traffic sources and readership. The site works without analytics cookies.', details:'More about privacy', info:'Analytics processes information about pages viewed, device, approximate location and interactions. It is used for site statistics only, without personalized advertising. Your choice is stored for up to 6 months. You can change it in the footer of every page.', google:'How Google uses data', contact:'Privacy contact', accept:'Accept', reject:'Reject', settings:'Privacy and cookies'}
  };
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY));
      if (value && ['granted','denied'].includes(value.choice) && Number.isFinite(value.expires) && value.expires > Date.now()) return value;
    } catch (_) {}
    return null;
  };
  const remember = choice => {
    const value = {choice, expires:Date.now()+TTL};
    try {localStorage.setItem(KEY,JSON.stringify(value));} catch (_) {}
    return value;
  };
  const clearCookies = () => {
    for (const name of ['_ga','_ga_'+ID.slice(2)]) {
      for (const domain of ['',location.hostname,location.hostname.replace(/^www\./,''),'.'+location.hostname.replace(/^www\./,'')]) {
        document.cookie=name+'=; Max-Age=0; Path=/; SameSite=Lax; Secure'+(domain?'; Domain='+domain:'');
      }
    }
  };
  const stop = () => {
    clearTimeout(expiryTimer);
    window[DISABLE] = true;
    if (started && typeof window.gtag === 'function') window.gtag('consent','update',DENIED);
    clearCookies();
  };
  const begin = expires => {
    clearTimeout(expiryTimer);
    if (location.protocol !== 'https:' || !['mosorinski.rs','www.mosorinski.rs'].includes(location.hostname)) return;
    window[DISABLE] = false;
    if (!started) {
      started = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function(){window.dataLayer.push(arguments);};
      window.gtag('consent','default',DENIED);
      window.gtag('consent','update',{...DENIED,analytics_storage:'granted'});
      window.gtag('js',new Date());
      window.gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000,cookie_update:false});
      const script=document.createElement('script');
      script.async=true;
      script.src='https://www.googletagmanager.com/gtag/js?id='+ID;
      document.head.append(script);
    } else {
      window.gtag('consent','update',{...DENIED,analytics_storage:'granted'});
    }
    // setTimeout has a 32-bit maximum; recheck long-duration consent on wake.
    const check = () => {
      const remaining=expires-Date.now();
      if (remaining>0) expiryTimer=setTimeout(check,Math.min(remaining,2147483647));
      else {stop();panel.hidden=false;}
    };
    check();
  };
  const create = (tag, cls, parent) => {
    const element=document.createElement(tag);
    if(cls) element.className=cls;
    if(parent) parent.append(element);
    return element;
  };
  const panel=create('section','nm-privacy-panel',document.body);
  panel.id='nm-privacy-panel';
  panel.setAttribute('role','region');
  panel.setAttribute('aria-labelledby','nm-privacy-title');
  const title=create('h2','',panel); title.id='nm-privacy-title';
  const body=create('p','',panel);
  const details=create('details','',panel);
  const summary=create('summary','',details);
  const info=create('p','',details);
  const links=create('p','nm-privacy-links',details);
  const google=create('a','',links); google.href='https://policies.google.com/technologies/partner-sites'; google.target='_blank'; google.rel='noopener noreferrer';
  const contact=create('a','',links); contact.href='mailto:moshorinski@gmail.com';
  const actions=create('div','nm-privacy-actions',panel);
  const decline=create('button','',actions); decline.type='button';
  const accept=create('button','',actions); accept.type='button';
  const footer=document.querySelector('footer') || document.body;
  const settings=create('button','nm-privacy-settings',footer);
  settings.type='button';settings.setAttribute('aria-controls',panel.id);
  const localize=()=>{
    const english=document.documentElement.lang.toLowerCase().startsWith('en') || document.documentElement.classList.contains('english') || Boolean(document.getElementById('nm-en')?.checked);
    const m=messages[english?'en':'sr'];panel.lang=english?'en':'sr-Latn';
    for(const [el,key] of [[title,'title'],[body,'body'],[summary,'details'],[info,'info'],[google,'google'],[contact,'contact'],[accept,'accept'],[decline,'reject'],[settings,'settings']]) el.textContent=m[key];
  };
  const show = (value,focus=false) => {
    panel.hidden=!value;settings.setAttribute('aria-expanded',String(value));
    if(focus) (value?decline:settings).focus();
  };
  settings.addEventListener('click',()=>show(panel.hidden,true));
  accept.addEventListener('click',()=>{const state=remember('granted');begin(state.expires);show(false,true);});
  decline.addEventListener('click',()=>{remember('denied');stop();show(false,true);if(started)location.reload();});
  document.addEventListener('change',localize);
  localize();
  const initial=read();
  window[DISABLE]=true;
  if(initial?.choice==='granted')begin(initial.expires);
  else clearCookies();
  show(!initial);
  window.addEventListener('storage', event=>{
    if(event.key!==KEY && event.key!==null)return;
    const state=read();
    if(state?.choice==='granted')begin(state.expires);
    else {stop();if(started)location.reload();}
    show(!state);
  });
  window.addEventListener('pageshow',()=>{
    const state=read();
    if(started && state?.choice!=='granted'){stop();show(!state);}
  });
})();
