function toggleMenu(){
  const nav=document.getElementById('navLinks');
  if(nav) nav.classList.toggle('open');
}
document.querySelectorAll('.nav-links a').forEach(link=>{
  link.addEventListener('click',()=>{
    const nav=document.getElementById('navLinks');
    if(nav) nav.classList.remove('open');
  });
});
const form=document.getElementById('contactForm');
if(form){
  form.addEventListener('submit',function(e){
    e.preventDefault();
    const name=document.getElementById('name').value.trim();
    const company=document.getElementById('company').value.trim();
    const email=document.getElementById('email').value.trim();
    const phone=document.getElementById('phone').value.trim();
    const message=document.getElementById('message').value.trim();
    const subject=encodeURIComponent('Website enquiry - Khuluse & Son Holdings');
    const body=encodeURIComponent(`Name: ${name}\nCompany: ${company}\nEmail: ${email}\nPhone: ${phone}\n\nMessage: ${message}`);
    window.location.href=`mailto:khuluse36@gmail.com?subject=${subject}&body=${body}`;
  });
}
