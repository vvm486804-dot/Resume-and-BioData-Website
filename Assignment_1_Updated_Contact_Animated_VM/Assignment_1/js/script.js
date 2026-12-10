document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav)toggle.addEventListener('click',()=>nav.classList.toggle('open'));
 const progress=document.querySelector('.scroll-progress'),top=document.querySelector('.top-btn');
 function scrollUI(){let max=document.documentElement.scrollHeight-innerHeight; if(progress)progress.style.width=(max>0?scrollY/max*100:0)+'%';if(top)top.classList.toggle('show',scrollY>300)}
 addEventListener('scroll',scrollUI,{passive:true});scrollUI();
 if(top)top.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
 const reveals=document.querySelectorAll('.card,.paper,.hero-copy,.art,.resume-section');
 if('IntersectionObserver'in window){let io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08});reveals.forEach(el=>{el.classList.add('reveal');io.observe(el)})}else reveals.forEach(el=>el.classList.add('visible'));
 const contactForm=document.getElementById('contactForm');
 if(contactForm){
  contactForm.addEventListener('submit',event=>{
   event.preventDefault();
   const data=new FormData(contactForm);
   const name=data.get('name').trim(),email=data.get('email').trim(),subject=data.get('subject').trim(),message=data.get('message').trim();
   // Replace this placeholder with the email address you want to receive messages at.
   const recipient='your.email@example.com';
   if(recipient==='your.email@example.com'){
    const note=document.getElementById('contactNote');
    note.textContent='Please replace your.email@example.com in js/script.js with your real email address to receive messages.';
    note.classList.add('setup-needed');
    return;
   }
   const body=`Name: ${name}\nEmail: ${email}\n\n${message}`;
   location.href=`mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
 }
 const form=document.getElementById('registrationForm');
 if(form){
  const fields=[...form.querySelectorAll('input:not([type=checkbox]),select,textarea')],bar=document.getElementById('progressBar'),pct=document.getElementById('progressText'),addr=form.querySelector('[name=address]'),count=document.getElementById('addressCount');
  function update(){let n=fields.filter(f=>f.value.trim()).length,p=Math.round(n/fields.length*100);if(bar)bar.style.width=p+'%';if(pct)pct.textContent=p+'%'}
  fields.forEach(f=>{f.addEventListener('input',update);f.addEventListener('change',update);f.addEventListener('blur',()=>f.classList.toggle('invalid',!!f.value&&!f.checkValidity()))});
  if(addr&&count)addr.addEventListener('input',()=>count.textContent=addr.value.length);
  form.addEventListener('reset',()=>setTimeout(()=>{update();if(count)count.textContent='0';fields.forEach(f=>f.classList.remove('invalid'))},0));
  if(window.jQuery)$('#registrationForm').on('submit',function(e){let phone=$('[name=phone]',this).val();if(!/^[0-9]{10}$/.test(phone)){e.preventDefault();alert('Enter a valid 10-digit phone number.');$('[name=phone]',this).focus()}});
  update();
 }
});