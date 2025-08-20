// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
if (navToggle && navLinks){
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('show');
  });
}

// Active link based on current page
const current = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === current) a.classList.add('active');
});

// Year in footer
const yearEl = document.getElementById('year');
if (yearEl){ yearEl.textContent = new Date().getFullYear(); }

// ---------- Form Validation Helpers ----------
function setError(inputEl, msg){
  const group = inputEl.closest('.input-group');
  if (!group) return;
  const small = group.querySelector('.error');
  if (small){ small.textContent = msg || ''; }
  inputEl.setAttribute('aria-invalid', msg ? 'true' : 'false');
}
function validEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Login validation
const loginForm = document.getElementById('loginForm');
if (loginForm){
  loginForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const email = document.getElementById('loginEmail');
    const pass = document.getElementById('loginPassword');
    let ok = true;
    if (!validEmail(email.value.trim())){ setError(email, 'Enter a valid email'); ok=false; } else setError(email, '');
    if ((pass.value || '').length < 6){ setError(pass, 'Minimum 6 characters'); ok=false; } else setError(pass, '');
    const msg = document.getElementById('loginMsg');
    if (ok){
      msg.style.display = 'block';
      msg.textContent = 'Logged in (demo). You can wire this to your backend later.';
      loginForm.reset();
    } else {
      msg.style.display = 'block';
      msg.textContent = 'Please fix the errors above.';
    }
  });
}

// Signup validation + strength
const signupForm = document.getElementById('signupForm');
if (signupForm){
  const nameEl = document.getElementById('signupName');
  const emailEl = document.getElementById('signupEmail');
  const passEl = document.getElementById('signupPassword');
  const strengthEl = document.getElementById('passwordStrength');
  function checkStrength(pw){
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[a-z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    const labels = ['Very weak','Weak','Okay','Good','Strong','Very strong'];
    strengthEl.textContent = labels[score];
  }
  passEl?.addEventListener('input', (e)=> checkStrength(e.target.value));

  signupForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    let ok = true;
    if ((nameEl.value || '').trim().length < 2){ setError(nameEl, 'Enter your full name'); ok=false; } else setError(nameEl, '');
    if (!validEmail(emailEl.value.trim())){ setError(emailEl, 'Enter a valid email'); ok=false; } else setError(emailEl, '');
    const pw = passEl.value || '';
    if (pw.length < 8 || !/[A-Z]/.test(pw) || !/[a-z]/.test(pw) || !/[0-9]/.test(pw)){
      setError(passEl, 'Min 8 chars with upper, lower, and number');
      ok=false;
    } else setError(passEl, '');
    const msg = document.getElementById('signupMsg');
    if (ok){
      msg.style.display = 'block';
      msg.textContent = 'Account created (demo). Hook this up to your backend later.';
      signupForm.reset();
      strengthEl.textContent = '';
    } else {
      msg.style.display = 'block';
      msg.textContent = 'Please fix the errors above.';
    }
  });
}

// Contact validation
const contactForm = document.getElementById('contactForm');
if (contactForm){
  contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const nameEl = document.getElementById('contactName');
    const emailEl = document.getElementById('contactEmail');
    const msgEl = document.getElementById('contactMessage');
    let ok = true;
    if ((nameEl.value || '').trim().length < 2){ setError(nameEl, 'Enter your name'); ok=false; } else setError(nameEl, '');
    if (!validEmail(emailEl.value.trim())){ setError(emailEl, 'Enter a valid email'); ok=false; } else setError(emailEl, '');
    if ((msgEl.value || '').trim().length < 10){ setError(msgEl, 'Message must be at least 10 characters'); ok=false; } else setError(msgEl, '');
    const info = document.getElementById('contactMsg');
    if (ok){
      info.style.display = 'block';
      info.textContent = 'Thanks! Your message has been “sent” (demo).';
      contactForm.reset();
    } else {
      info.style.display = 'block';
      info.textContent = 'Please fix the errors above.';
    }
  });
}
