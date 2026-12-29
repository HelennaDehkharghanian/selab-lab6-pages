import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

const chapters = [
  {key:'path',label:'مسیر انتشار',title:'از کد تا اجرا',intro:'برای رسیدن یک تغییر به دست کاربر، اول باید از سه بررسی مستقل بگذره.',steps:[
    ['بررسی کد','ساختار کد و خطاهایی مثل جا ماندن دستور توقف بررسی می‌شن.'],
    ['آزمون‌ها','رفتار برنامه، ارتباط با پایگاه داده و کار با فرم‌ها در مرورگر بررسی می‌شن.'],
    ['ساخت و انتشار','بعد از قبولی آزمون‌ها، نسخهٔ آماده با شناسهٔ تغییر منتشر می‌شه.'],
    ['استقرار','سرور نسخهٔ مشخصی رو اجرا می‌کنه و از مسیر کاربر بهش درخواست می‌فرسته.']]},
  {key:'tests',label:'آزمون‌ها',title:'یک درس تازه',intro:'از نمایش یک نمره تا ثبت یک درس، هر نوع آزمون به سؤال متفاوتی جواب می‌ده.',steps:[
    ['آزمون واحد','آیا نمرهٔ صفر از نمره‌ای که هنوز وارد نشده قابل تشخیصه؟'],
    ['آزمون یکپارچگی','بعد از نوشتن اطلاعات در پایگاه داده، می‌شه همون مقدار رو دوباره خوند؟'],
    ['آزمون سرتاسری','آیا می‌شه از داخل مرورگر یک درس آزمایشی ساخت، دید، ویرایش و حذف کرد؟']]},
  {key:'restore',label:'بازیابی',title:'اگر نسخهٔ تازه کار نکرد',intro:'فرض کن کد سالمه ولی آدرس پایگاه داده در تنظیمات اشتباه نوشته شده.',steps:[
    ['تشخیص مشکل','اگه حتی یکی از سه نسخه آماده نشه، استقرار ناموفق محسوب می‌شه.'],
    ['بازگشت','نسخه و تنظیمات سالم قبلی دوباره اجرا می‌شن. داده‌ها در فضای جدا باقی می‌مونن.'],
    ['بررسی دوباره','برنامه باید شناسهٔ نسخهٔ قبلی رو برگردونه و درس قبلی هم قابل خواندن باشه.']]}
];
const numeral = v => String(v).replace(/\d/g, c => '۰۱۲۳۴۵۶۷۸۹'[Number(c)]);
export function Stage({number,title,text,selected,onClick}){
  return <button type="button" onClick={onClick} aria-pressed={selected}>
    <span className="num">{numeral(number)}</span>
    <span><strong>{title}</strong>{selected && <span className="copy">{text}</span>}</span>
    <span aria-hidden="true" className="sign">{selected?'−':'+'}</span></button>;
}
export function Circuit({stage}){
  return <svg viewBox="0 0 360 320" role="img" aria-label="مسیر درخواست از ورودی به سه نسخه و پایگاه داده">
    <defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle r="1.3" fill="#b7d2c2" cx="2" cy="2"/></pattern></defs>
    <rect width="360" height="320" fill="url(#dots)"/>
    <g fill="none" stroke="#134d40" strokeWidth="3">
      <path d="M180 62V248M66 140V113Q66 100 79 100H281Q294 100 294 113V140M66 184V205Q66 218 79 218H281Q294 218 294 205V184"/>
      {[66,180,294].map((x,i)=><g key={x}><rect x={x-39} y="139" width="78" height="45" rx="8" fill={stage===i+1?'#ffb98f':'#fffdf4'}/><circle cx={x-21} cy="161" r="5" fill="#1a6851"/><path d={'M'+(x-6)+' 161h28'}/></g>)}
      <rect x="114" y="25" width="132" height="44" rx="22" fill="#144f40"/>
      <path d="M135 258v26c0 19 90 19 90 0v-26" fill="#fffdf4"/>
      <ellipse cx="180" cy="258" rx="45" ry="12" fill="#ffb98f"/>
    </g>
    <text x="180" y="54" textAnchor="middle" fill="white">ورودی</text>
  </svg>;
}
function App(){
  const route=()=>chapters.find(c=>c.key===window.location.hash.slice(1)) || chapters[0];
  const [page,select]=useState(route);
  const [index,open]=useState(0);
  useEffect(()=>{
    const change=()=>{select(route());open(0);};
    window.addEventListener('hashchange',change);
    return ()=>window.removeEventListener('hashchange',change);
  },[]);
  const id=chapters.indexOf(page);
  return <>
    <header><div className="brand"><i aria-hidden="true">۶</i> آزمایشگاه نرم‌افزار</div>
      <nav>{chapters.map(c=><a key={c.key} aria-current={c===page?'page':undefined} href={'#'+c.key}>{c.label}</a>)}</nav>
    </header>
    <main>
      <section><div className="eyebrow">راهنمای کوتاه  /  بخش {numeral(id+1)} از ۳</div>
        <h1>{page.title}</h1><p>{page.intro}</p>
        {page.steps.map(([title,text],n)=><Stage key={title} title={title} text={text} number={n+1} selected={index===n} onClick={()=>open(index===n?-1:n)}/>)}
        <a className="next" href={'#'+chapters[(id+1)%3].key}>{id===2?'برگشت به شروع':'بخش بعدی'} ←</a>
      </section>
      <figure><Circuit stage={index+1}/><figcaption>سه نسخهٔ برنامه پشت Nginx از یک پایگاه داده استفاده می‌کنند</figcaption></figure>
    </main>
    <footer>هلنا دهخوارقانیان<span>آزمایش ششم</span></footer>
  </>;
}
const root=typeof document==='undefined'?null:document.getElementById('root');
if(root)createRoot(root).render(<App/>);
