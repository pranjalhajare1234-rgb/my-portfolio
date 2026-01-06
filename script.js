document.addEventListener('DOMContentLoaded',function(){
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  const themeToggle = document.getElementById('themeToggle');

  toggle.addEventListener('click',()=>{
    nav.classList.toggle('open');
    const open = nav.classList.contains('open');
    toggle.setAttribute('aria-expanded', open);
  });

  // Theme: initialize from localStorage or prefers-color-scheme
  function applyTheme(t){
    document.documentElement.setAttribute('data-theme', t);
    if(themeToggle){
      themeToggle.textContent = t === 'dark' ? '🌙' : '☀️';
      themeToggle.setAttribute('aria-pressed', t === 'dark');
    }
  }

  const savedTheme = localStorage.getItem('theme');
  if(savedTheme){
    applyTheme(savedTheme);
  } else {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  if(themeToggle){
    themeToggle.addEventListener('click', ()=>{
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('theme', next);
    });
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
        // close mobile menu
        nav.classList.remove('open');
      }
    });
  });

  // Contact form basic handling
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMsg');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name').trim();
    const email = data.get('email').trim();
    const message = data.get('message').trim();
    if(!name||!email||!message){
      msg.textContent = 'Please fill out all fields.';
      msg.style.color = '#b91c1c';
      return;
    }
    // Here you would send data to a server or email service.
    msg.textContent = 'Thanks — your message was received (local demo).';
    msg.style.color = '#065f46';
    form.reset();
  });
});
