// frontend/js/app.js
// Basic JS helpers for navigation and forms
function toggleMenu(){
  const menu = document.querySelector('.navbar-menu');
  if(!menu) return;
  menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}
function scrollToSection(id){
  const el = document.getElementById(id);
  if(el) el.scrollIntoView({behavior:'smooth'});
}
function redirectToLogin(){
  // update path as needed
  window.location.href = 'pages/dashboard.html';
}
function redirectToSignup(){
  // placeholder for signup
  window.location.href = 'pages/admission.html';
}
function submitContactForm(e){
  e.preventDefault();
  alert('আপনার বার্তা প্রেরণ করা হয়েছে — ধন্যবাদ!');
  e.target.reset();
}
