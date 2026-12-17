'use strict';
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menu.addEventListener('click', () => { const open = navigation.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
const tabs = [...document.querySelectorAll('[data-tab]')];
function activateTab(index) { tabs.forEach((tab,i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; document.querySelector('#panel-'+i).hidden = i !== index; }); }
tabs.forEach((tab,i) => { tab.addEventListener('click',()=>activateTab(i)); tab.addEventListener('keydown',event=>{ if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return; event.preventDefault(); const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(i+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length; activateTab(next);tabs[next].focus(); }); });
activateTab(0);
document.querySelectorAll('[data-category]').forEach(link=>link.addEventListener('click',()=>activateTab(Number(link.dataset.category))));
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navigation.classList.remove('open');menu.setAttribute('aria-expanded','false');navigation.querySelector('details').open=false;}));
document.querySelector('#consultation-form').addEventListener('submit',event=>{event.preventDefault();document.querySelector('#form-status').textContent='Form validation passed. This is a frontend demo; your enquiry has not been sent.';});
