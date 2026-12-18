// Replace these placeholders with the real business contact details.
const CONTACT_EMAIL = 'YOUR_EMAIL';
const INSTAGRAM_URL = 'https://www.instagram.com/';
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('emailText').textContent = CONTACT_EMAIL;
document.getElementById('emailText').href = 'mailto:' + CONTACT_EMAIL;
document.getElementById('instagramText').href = INSTAGRAM_URL;
const menu = document.querySelector('.hamb');
menu.addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));
document.getElementById('enquiry').addEventListener('submit',e=>{
 e.preventDefault();const d=new FormData(e.currentTarget);
 const subject=encodeURIComponent('Zinbear enquiry — '+d.get('product'));
 const body=encodeURIComponent('Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\nProduct: '+d.get('product')+'\n\nMessage:\n'+d.get('message'));
 if(CONTACT_EMAIL==='YOUR_EMAIL'){alert('Please add your real contact email in script.js before using the enquiry form.');return;}
 location.href='mailto:'+CONTACT_EMAIL+'?subject='+subject+'&body='+body;
});