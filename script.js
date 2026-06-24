'use strict';

/* ==============================
   CUSTOM CURSOR
   ============================== */
var cursor = document.querySelector('.custom-cursor');
var follower = document.querySelector('.cursor-follower');
var mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', function(e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursor) {
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  }
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.15;
  followerY += (mouseY - followerY) * 0.15;
  if (follower) {
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
  }
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .course-card, .teacher-card, .gallery-item, .filter-btn, .faq-question, input, select, textarea').forEach(function(el) {
  el.addEventListener('mouseenter', function() {
    if (cursor) cursor.classList.add('hover');
    if (follower) follower.classList.add('hover');
  });
  el.addEventListener('mouseleave', function() {
    if (cursor) cursor.classList.remove('hover');
    if (follower) follower.classList.remove('hover');
  });
});

/* ==============================
   MOUSE GLOW
   ============================== */
var mouseGlow = document.createElement('div');
mouseGlow.className = 'mouse-glow';
document.body.appendChild(mouseGlow);

document.addEventListener('mousemove', function(e) {
  mouseGlow.style.left = e.clientX + 'px';
  mouseGlow.style.top = e.clientY + 'px';
});

/* ==============================
   THREE.JS — HERO 3D SCENE
   ============================== */
(function() {
  if (typeof THREE === 'undefined') return;
  if (window.innerWidth < 768) return;

  var container = document.getElementById('hero-three-canvas');
  if (!container) return;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  var ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambientLight);
  var pointLight = new THREE.PointLight(0xD60000, 2, 100);
  pointLight.position.set(10, 10, 10);
  scene.add(pointLight);
  var pointLight2 = new THREE.PointLight(0xFF2D2D, 1, 80);
  pointLight2.position.set(-10, -5, 5);
  scene.add(pointLight2);

  var letters = [];
  var letterGeometries = [];
  var alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  function create3DLetters() {
    var loader = new THREE.FontLoader();
    var shapes = [];
    for (var i = 0; i < 8; i++) {
      var geo = new THREE.BoxGeometry(1.2 + Math.random() * 0.8, 1.6 + Math.random() * 0.4, 0.3);
      var mat = new THREE.MeshPhongMaterial({
        color: 0xD60000,
        transparent: true,
        opacity: 0.08 + Math.random() * 0.08,
        wireframe: Math.random() > 0.5
      });
      var mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10 - 5
      );
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      mesh.userData = {
        rotSpeed: { x: (Math.random() - 0.5) * 0.005, y: (Math.random() - 0.5) * 0.005, z: (Math.random() - 0.5) * 0.002 },
        floatSpeed: 0.3 + Math.random() * 0.5,
        floatRange: 1 + Math.random() * 2,
        baseY: mesh.position.y
      };
      scene.add(mesh);
      letters.push(mesh);
    }

    for (var j = 0; j < 5; j++) {
      var bookGeo = new THREE.BoxGeometry(1.5, 2, 0.4);
      var bookMat = new THREE.MeshPhongMaterial({
        color: Math.random() > 0.5 ? 0xD60000 : 0x331111,
        transparent: true,
        opacity: 0.06 + Math.random() * 0.06
      });
      var book = new THREE.Mesh(bookGeo, bookMat);
      book.position.set(
        (Math.random() - 0.5) * 35,
        (Math.random() - 0.5) * 18,
        -3 + Math.random() * -5
      );
      book.rotation.set(
        Math.random() * 0.5,
        Math.random() * Math.PI,
        0.1 + Math.random() * 0.3
      );
      book.userData = {
        rotSpeed: { x: (Math.random() - 0.5) * 0.003, y: (Math.random() - 0.5) * 0.004, z: 0 },
        floatSpeed: 0.2 + Math.random() * 0.3,
        floatRange: 0.8 + Math.random() * 1.5,
        baseY: book.position.y
      };
      scene.add(book);
      letters.push(book);
    }

    var sphereGeo = new THREE.SphereGeometry(3, 32, 32);
    var sphereMat = new THREE.MeshPhongMaterial({
      color: 0xD60000,
      wireframe: true,
      transparent: true,
      opacity: 0.05
    });
    var globe = new THREE.Mesh(sphereGeo, sphereMat);
    globe.position.set(15, 0, -8);
    globe.userData = {
      rotSpeed: { x: 0, y: 0.008, z: 0 },
      floatSpeed: 0.3,
      floatRange: 1.5,
      baseY: globe.position.y,
      isGlobe: true
    };
    scene.add(globe);
    letters.push(globe);
  }

  create3DLetters();

  var scrollY3D = 0;
  window.addEventListener('scroll', function() {
    scrollY3D = window.scrollY;
  }, { passive: true });

  var time = 0;
  function animate() {
    requestAnimationFrame(animate);
    time += 0.016;

    letters.forEach(function(mesh) {
      var ud = mesh.userData;
      mesh.rotation.x += ud.rotSpeed.x;
      mesh.rotation.y += ud.rotSpeed.y;
      mesh.rotation.z += ud.rotSpeed.z;
      mesh.position.y = ud.baseY + Math.sin(time * ud.floatSpeed) * ud.floatRange;

      if (ud.isGlobe) {
        var latLines = new THREE.EdgesGeometry(new THREE.SphereGeometry(3, 8, 6));
      }
    });

    camera.position.y = -scrollY3D * 0.005;
    camera.rotation.x = scrollY3D * 0.0002;

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', function() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();

/* ==============================
   THREE.JS — LOADER ANIMATION
   ============================== */
(function() {
  if (typeof THREE === 'undefined') return;
  var container = document.getElementById('loader-canvas');
  if (!container) return;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(50, 1.5, 0.1, 100);
  camera.position.z = 5;

  var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(120, 80);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  var geo = new THREE.TorusKnotGeometry(1, 0.3, 64, 8, 2, 3);
  var mat = new THREE.MeshBasicMaterial({ color: 0xD60000, wireframe: true, transparent: true, opacity: 0.6 });
  var mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);

  function animate() {
    if (!document.getElementById('loader') || document.getElementById('loader').classList.contains('hidden')) {
      renderer.dispose();
      return;
    }
    requestAnimationFrame(animate);
    mesh.rotation.x += 0.02;
    mesh.rotation.y += 0.03;
    renderer.render(scene, camera);
  }
  animate();
})();

/* ==============================
   LOADING SCREEN
   ============================== */
window.addEventListener('load', function() {
  setTimeout(function() {
    var loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
      setTimeout(function() { loader.style.display = 'none'; }, 800);
    }
    revealAll();
  }, 2400);
});

/* ==============================
   PARTICLE CANVAS
   ============================== */
(function() {
  var canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var particles = [];
  var mouse = { x: -9999, y: -9999 };

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  canvas.addEventListener('mousemove', function(e) {
    var rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  function Particle() { this.reset(); }
  Particle.prototype.reset = function() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.35;
    this.vy = (Math.random() - 0.5) * 0.35;
    this.r = Math.random() * 1.8 + 0.3;
    this.alpha = Math.random() * 0.5 + 0.15;
    this.color = Math.random() > 0.7 ? '#D60000' : '#ffffff';
  };
  Particle.prototype.update = function() {
    var dx = this.x - mouse.x;
    var dy = this.y - mouse.y;
    var dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 120) {
      var force = (120 - dist) / 120;
      this.vx += (dx / dist) * force * 0.4;
      this.vy += (dy / dist) * force * 0.4;
    }
    this.vx *= 0.98;
    this.vy *= 0.98;
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  };
  Particle.prototype.draw = function() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  };

  var COUNT = window.innerWidth < 768 ? 60 : 150;
  for (var i = 0; i < COUNT; i++) particles.push(new Particle());

  function connectParticles() {
    for (var a = 0; a < particles.length; a++) {
      for (var b = a + 1; b < particles.length; b++) {
        var dx = particles[a].x - particles[b].x;
        var dy = particles[a].y - particles[b].y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 95) {
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.strokeStyle = 'rgba(214,0,0,' + (0.05 * (1 - dist / 95)) + ')';
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(function(p) { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ==============================
   NAVBAR
   ============================== */
var navbar = document.getElementById('navbar');
var hamburger = document.getElementById('hamburger');
var navLinks = document.getElementById('nav-links');
var allLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', function() {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  updateActiveLink();
  toggleBackToTop();
}, { passive: true });

hamburger.addEventListener('click', function() {
  var open = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
});

allLinks.forEach(function(link) {
  link.addEventListener('click', function() {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

function updateActiveLink() {
  var scrollY = window.scrollY + 100;
  document.querySelectorAll('section[id]').forEach(function(sec) {
    var top = sec.offsetTop;
    var bottom = top + sec.offsetHeight;
    var id = sec.getAttribute('id');
    var link = document.querySelector('.nav-link[href="#' + id + '"]');
    if (link) {
      if (scrollY >= top && scrollY < bottom) {
        allLinks.forEach(function(l) { l.classList.remove('active'); });
        link.classList.add('active');
      }
    }
  });
}

/* ==============================
   SMOOTH SCROLL
   ============================== */
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      var offset = 72;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  });
});

/* ==============================
   SCROLL REVEAL
   ============================== */
function revealAll() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, i) {
      if (entry.isIntersecting) {
        var delay = (i % 6) * 100;
        setTimeout(function() {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-fade, .reveal-left, .reveal-right, .reveal-scale').forEach(function(el) {
    observer.observe(el);
  });
}

/* ==============================
   ANIMATED COUNTERS
   ============================== */
function animateCounter(el) {
  var target = parseInt(el.getAttribute('data-target'), 10);
  var duration = 2200;
  var start = performance.now();

  function tick(now) {
    var elapsed = now - start;
    var progress = Math.min(elapsed / duration, 1);
    var eased = 1 - Math.pow(1 - progress, 4);
    var current = Math.floor(eased * target);
    el.textContent = current.toLocaleString();
    if (progress < 1) requestAnimationFrame(tick);
    else {
      var suffix = target >= 1000 ? '+' : '%';
      el.textContent = target.toLocaleString() + suffix;
    }
  }
  requestAnimationFrame(tick);
}

var statObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num, .stat-counter').forEach(function(el) {
  statObserver.observe(el);
});

/* ==============================
   3D TILT EFFECTS
   ============================== */
function addTiltEffect(selector, maxTilt) {
  document.querySelectorAll(selector).forEach(function(card) {
    card.addEventListener('mousemove', function(e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var centerX = rect.width / 2;
      var centerY = rect.height / 2;
      var tiltX = ((y - centerY) / centerY) * -maxTilt;
      var tiltY = ((x - centerX) / centerX) * maxTilt;
      card.style.transform = 'perspective(1000px) rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg) translateY(-4px)';
    });
    card.addEventListener('mouseleave', function() {
      card.style.transform = '';
    });
  });
}

setTimeout(function() {
  addTiltEffect('.tilt-card', 4);
  addTiltEffect('.tilt-card-popular', 3);
  addTiltEffect('.tilt-card-3d', 8);
}, 100);

/* ==============================
   COURSE FILTERS & SEARCH
   ============================== */
(function() {
  var filterBtns = document.querySelectorAll('.filter-btn');
  var searchInput = document.getElementById('course-search');
  var cards = document.querySelectorAll('.course-card');

  function filterCourses() {
    var activeFilter = document.querySelector('.filter-btn.active');
    var filter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
    var search = searchInput ? searchInput.value.toLowerCase().trim() : '';

    cards.forEach(function(card) {
      var cat = card.getAttribute('data-category');
      var name = card.getAttribute('data-name');
      var matchFilter = filter === 'all' || cat === filter;
      var matchSearch = !search || name.indexOf(search) !== -1;
      var show = matchFilter && matchSearch;

      if (show) {
        card.style.display = '';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px) scale(0.95)';
        setTimeout(function() {
          card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0) scale(1)';
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(-10px) scale(0.95)';
        setTimeout(function() { card.style.display = 'none'; }, 300);
      }
    });
  }

  filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      filterBtns.forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
      filterCourses();
    });
  });

  if (searchInput) {
    var searchTimer;
    searchInput.addEventListener('input', function() {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(filterCourses, 200);
    });
  }
})();

/* ==============================
   TESTIMONIAL SLIDER
   ============================== */
(function() {
  var track = document.getElementById('testimonial-track');
  var dotsEl = document.getElementById('testi-dots');
  var prev = document.getElementById('testi-prev');
  var next = document.getElementById('testi-next');
  if (!track) return;

  var cards = track.querySelectorAll('.testimonial-card');
  var total = cards.length;
  var current = 0;
  var autoTimer;

  function getPerView() { return window.innerWidth < 768 ? 1 : 3; }

  function buildDots() {
    dotsEl.innerHTML = '';
    var groups = Math.ceil(total / getPerView());
    for (var i = 0; i < groups; i++) {
      (function(idx) {
        var dot = document.createElement('button');
        dot.className = 'testi-dot' + (idx === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Slide ' + (idx + 1));
        dot.addEventListener('click', function() { goTo(idx); });
        dotsEl.appendChild(dot);
      })(i);
    }
  }

  function goTo(idx) {
    var perView = getPerView();
    var maxIndex = Math.max(0, Math.ceil(total / perView) - 1);
    current = Math.max(0, Math.min(idx, maxIndex));
    var cardWidth = cards[0].offsetWidth + 24;
    track.style.transform = 'translateX(-' + (current * cardWidth * perView) + 'px)';
    dotsEl.querySelectorAll('.testi-dot').forEach(function(d, i) {
      d.classList.toggle('active', i === current);
    });
    clearInterval(autoTimer);
    autoTimer = setInterval(autoNext, 5000);
  }

  function autoNext() {
    var perView = getPerView();
    var maxIndex = Math.ceil(total / perView) - 1;
    goTo(current >= maxIndex ? 0 : current + 1);
  }

  prev.addEventListener('click', function() {
    var perView = getPerView();
    var maxIndex = Math.ceil(total / perView) - 1;
    goTo(current <= 0 ? maxIndex : current - 1);
  });
  next.addEventListener('click', function() { autoNext(); });

  buildDots();
  autoTimer = setInterval(autoNext, 5000);

  window.addEventListener('resize', function() { buildDots(); goTo(0); });

  var touchStartX = 0;
  track.addEventListener('touchstart', function(e) { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', function(e) {
    var dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) dx < 0 ? autoNext() : goTo(current - 1);
  }, { passive: true });
})();

/* ==============================
   GALLERY LIGHTBOX
   ============================== */
(function() {
  var lightbox = document.getElementById('lightbox');
  var lbContent = document.getElementById('lb-content');
  var lbClose = document.getElementById('lb-close');
  var lbPrev = document.getElementById('lb-prev');
  var lbNext = document.getElementById('lb-next');
  if (!lightbox) return;

  var items = document.querySelectorAll('.gallery-item');
  var current = 0;

  var labels = ['Modern Classrooms','Speaking Labs','Student Workshops','Graduation Ceremony','Group Activities','Library & Study Hub'];
  var gradients = [
    'linear-gradient(160deg,#3d0000,#800000,#500000)',
    'linear-gradient(160deg,#001840,#003580,#001540)',
    'linear-gradient(160deg,#0f3500,#246000,#0a2800)',
    'linear-gradient(160deg,#3d1500,#803000,#502000)',
    'linear-gradient(160deg,#1a0040,#3a0080,#120030)',
    'linear-gradient(160deg,#003030,#006060,#002020)'
  ];

  function open(idx) {
    current = idx;
    lbContent.style.background = gradients[idx % gradients.length];
    lbContent.innerHTML = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px;"><span style="font-size:4rem;opacity:0.3;">🏛️</span><p style="font-size:1.3rem;font-weight:600;color:#fff;letter-spacing:0.06em;">' + labels[idx] + '</p><p style="color:#888;font-size:0.9rem;">BBC English Academy</p></div>';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  function navigate(dir) {
    current = (current + dir + items.length) % items.length;
    open(current);
  }

  items.forEach(function(item, i) { item.addEventListener('click', function() { open(i); }); });
  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', function() { navigate(-1); });
  lbNext.addEventListener('click', function() { navigate(1); });
  lightbox.addEventListener('click', function(e) { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', function(e) {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });
})();

/* ==============================
   FAQ ACCORDION
   ============================== */
document.querySelectorAll('.faq-question').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var item = btn.parentElement;
    var isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(function(fi) { fi.classList.remove('open'); });
    if (!isOpen) item.classList.add('open');
  });
});

/* ==============================
   CONTACT FORM — GOOGLE SHEETS
   ============================== */
var GOOGLE_SCRIPT_URL = '';

var form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var name = document.getElementById('cf-name').value.trim();
    var email = document.getElementById('cf-email').value.trim();
    var phone = document.getElementById('cf-phone') ? document.getElementById('cf-phone').value.trim() : '';
    var course = document.getElementById('cf-course') ? document.getElementById('cf-course').value : '';
    var message = document.getElementById('cf-message') ? document.getElementById('cf-message').value.trim() : '';

    if (!name || !email) return;

    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Sending…';

    var formData = {
      name: name,
      email: email,
      phone: phone,
      course: course,
      message: message,
      timestamp: new Date().toISOString()
    };

    if (GOOGLE_SCRIPT_URL) {
      fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      }).then(function() {
        showSuccess();
      }).catch(function() {
        localStorage.setItem('bbc_registrations', JSON.stringify(
          getStoredRegistrations().concat(formData)
        ));
        showSuccess();
      });
    } else {
      localStorage.setItem('bbc_registrations', JSON.stringify(
        getStoredRegistrations().concat(formData)
      ));
      setTimeout(showSuccess, 1200);
    }

    function showSuccess() {
      document.getElementById('form-success').classList.add('show');
      form.reset();
      btn.disabled = false;
      btn.querySelector('span').textContent = 'Send Message';
      setTimeout(function() {
        document.getElementById('form-success').classList.remove('show');
      }, 6000);
    }
  });
}

function getStoredRegistrations() {
  try {
    return JSON.parse(localStorage.getItem('bbc_registrations') || '[]');
  } catch(e) { return []; }
}

/* ==============================
   BACK TO TOP
   ============================== */
var btt = document.getElementById('back-to-top');
function toggleBackToTop() {
  if (btt) btt.classList.toggle('visible', window.scrollY > 400);
}
if (btt) {
  btt.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==============================
   ENROLL BUTTON — AUTO FILL COURSE
   ============================== */
document.querySelectorAll('.enroll-btn').forEach(function(btn) {
  btn.addEventListener('click', function(e) {
    var courseName = btn.getAttribute('data-course');
    var courseSelect = document.getElementById('cf-course');
    if (courseSelect && courseName) {
      var options = courseSelect.options;
      for (var i = 0; i < options.length; i++) {
        if (options[i].text === courseName) {
          courseSelect.selectedIndex = i;
          break;
        }
      }
    }
  });
});

/* ==============================
   HERO PARALLAX
   ============================== */
window.addEventListener('scroll', function() {
  var hero = document.querySelector('.hero-content');
  if (hero) {
    var offset = window.scrollY;
    hero.style.transform = 'translateY(' + offset * 0.2 + 'px)';
    hero.style.opacity = Math.max(0, 1 - offset / 500);
  }
}, { passive: true });

/* ==============================
   DYNAMIC SECTION PARTICLES
   ============================== */
document.querySelectorAll('.section').forEach(function(section) {
  var bg = document.createElement('div');
  bg.className = 'particle-bg';
  section.style.position = 'relative';
  section.appendChild(bg);

  for (var i = 0; i < 6; i++) {
    var dot = document.createElement('div');
    dot.className = 'particle-bg-dot';
    dot.style.left = Math.random() * 100 + '%';
    dot.style.top = Math.random() * 100 + '%';
    dot.style.animationDuration = (8 + Math.random() * 12) + 's';
    dot.style.animationDelay = (-Math.random() * 10) + 's';
    bg.appendChild(dot);
  }
});

/* ==============================
   INITIAL STATE
   ============================== */
document.addEventListener('DOMContentLoaded', function() {
  updateActiveLink();
  toggleBackToTop();
});