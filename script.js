// Replace these placeholders with the real business contact details.
const CONTACT_EMAIL = 'zinnal17@outlook.com';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61594101297794';
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('emailText').textContent = CONTACT_EMAIL;
document.getElementById('emailText').href = 'mailto:' + CONTACT_EMAIL;
document.getElementById('facebookText').href = FACEBOOK_URL;
const menu = document.querySelector('.hamb');
menu.addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));
document.getElementById('enquiry').addEventListener('submit',e=>{
 e.preventDefault();const d=new FormData(e.currentTarget);
 const subject=encodeURIComponent('Zinbear enquiry — '+d.get('product'));
 const body=encodeURIComponent('Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\nProduct: '+d.get('product')+'\n\nMessage:\n'+d.get('message'));
 
 location.href='mailto:'+CONTACT_EMAIL+'?subject='+subject+'&body='+body;
});