const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
const modal=$('.modal');
const booking=$('#quick-booking');
const menu=$('.menu-toggle');
const nav=$('.site-nav');

function openBooking(service=''){
  if(!modal)return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.classList.add('lock');
  if(booking){
    booking.reset();
    if(service)booking.elements.service.value=service;
    window.setTimeout(()=>booking.elements.location.focus(),160);
  }
}
function closeBooking(){
  modal?.classList.remove('open');
  modal?.setAttribute('aria-hidden','true');
  document.body.classList.remove('lock');
}
$$('[data-book]').forEach(button=>button.addEventListener('click',()=>openBooking()));
$$('[data-service-book]').forEach(button=>button.addEventListener('click',()=>openBooking(button.dataset.serviceBook)));
$$('[data-close]').forEach(button=>button.addEventListener('click',closeBooking));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
    closeBooking();
    $('.chat-panel')?.classList.remove('open');
    $('.chat-panel')?.setAttribute('aria-hidden','true');
  }
});
booking?.addEventListener('submit',event=>{
  event.preventDefault();
  if(!booking.reportValidity())return;
  const data=new FormData(booking);
  const message=`Hello My Car Guy, I’d like to make a vehicle care enquiry.\nLocation: ${data.get('location')}\nVehicle: ${data.get('vehicle')}\nService: ${data.get('service')}\nPlease contact me to confirm availability.`;
  window.open(`https://wa.me/919995880272?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
  closeBooking();
});
menu?.addEventListener('click',()=>{
  const isOpen=menu.getAttribute('aria-expanded')==='true';
  menu.setAttribute('aria-expanded',String(!isOpen));
  menu.setAttribute('aria-label',isOpen?'Open menu':'Close menu');
  nav?.classList.toggle('open',!isOpen);
});
$$('.site-nav a').forEach(link=>link.addEventListener('click',()=>{
  menu?.setAttribute('aria-expanded','false');
  menu?.setAttribute('aria-label','Open menu');
  nav?.classList.remove('open');
}));
window.addEventListener('scroll',()=>$('.site-header')?.classList.toggle('scrolled',window.scrollY>30),{passive:true});
$('#year').textContent=new Date().getFullYear();
const chat=$('.chat-panel');
const question=$('#chat-question');
$('.chat-icon')?.addEventListener('click',()=>{
  const open=!chat.classList.contains('open');
  chat.classList.toggle('open',open);
  chat.setAttribute('aria-hidden',String(!open));
  if(open)window.setTimeout(()=>question?.focus(),100);
});
$('.chat-close')?.addEventListener('click',()=>{
  chat.classList.remove('open');
  chat.setAttribute('aria-hidden','true');
});
$('.chat-send')?.addEventListener('click',()=>{
  const text=question?.value.trim();
  if(!text){question?.focus();return;}
  window.open(`https://wa.me/919995880272?text=${encodeURIComponent(`Hello My Car Guy, I have a question: ${text}`)}`,'_blank','noopener,noreferrer');
});
if('IntersectionObserver'in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
  }),{threshold:.12});
  $$('.section-intro,.service-card,.process-heading,.process-steps,.contact-strip>div,.faq-new>div,.faq-items,.care-feature-copy,.care-feature-image,.ownership-copy,.ownership-image,.vehicle-area-intro,.vehicle-types,.service-area-note').forEach(element=>{
    element.classList.add('reveal');observer.observe(element);
  });
}
const video=$('.hero-video');
if(video){
  video.muted=true;
  video.play().catch(()=>{});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)video.pause();
    else video.play().catch(()=>{});
  });
}
