/* ========================================
   BARMAN APP — Main JS
   ======================================== */

(function () {
  'use strict';

  /* --- 1. Language toggle --- */
  const root = document.documentElement;

  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    localStorage.setItem('barman-lang', lang);
    history.replaceState(null, '', lang === 'en' ? '#en' : '#es');
    document.querySelectorAll('.lang-label').forEach(function (el) {
      el.textContent = lang === 'es' ? 'EN' : 'ES';
    });
  }

  function getInitialLang() {
    var hash = location.hash.replace('#', '');
    if (hash === 'en' || hash === 'es') return hash;
    var stored = localStorage.getItem('barman-lang');
    if (stored) return stored;
    var nav = (navigator.language || '').slice(0, 2);
    return nav === 'en' ? 'en' : 'es';
  }

  setLang(getInitialLang());

  document.querySelectorAll('.lang-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLang(root.getAttribute('data-lang') === 'es' ? 'en' : 'es');
    });
  });

  /* --- 2. Nav scroll --- */
  var nav = document.querySelector('.nav');
  if (nav) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          nav.classList.toggle('nav-scrolled', window.scrollY > 80);
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  /* --- 3. Scroll reveal --- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('revealed'); });
  }

  /* --- 4. Cocktail roulette --- */
  var cocktails = [
    { name: 'Margarita', emoji: '\uD83C\uDF4B' },
    { name: 'Mojito', emoji: '\uD83C\uDF3F' },
    { name: 'Old Fashioned', emoji: '\uD83E\uDD43' },
    { name: 'Daiquiri', emoji: '\uD83C\uDF53' },
    { name: 'Negroni', emoji: '\uD83C\uDF4A' },
    { name: 'Piña Colada', emoji: '\uD83C\uDF4D' },
    { name: 'Gin Tonic', emoji: '\uD83E\uDDCA' },
    { name: 'Espresso Martini', emoji: '\u2615' },
    { name: 'Aperol Spritz', emoji: '\uD83C\uDF1E' },
    { name: 'Caipirinha', emoji: '\uD83C\uDF4B' },
    { name: 'Moscow Mule', emoji: '\uD83E\uDD4A' },
    { name: 'Cosmopolitan', emoji: '\uD83C\uDF38' },
    { name: 'Mai Tai', emoji: '\uD83C\uDF3A' },
    { name: 'Whiskey Sour', emoji: '\uD83C\uDF4B' },
    { name: 'Tom Collins', emoji: '\uD83E\uDDCA' }
  ];

  var spinBtn = document.getElementById('spin-btn');
  var rouletteDisplay = document.querySelector('.roulette-display');
  var rouletteResult = document.querySelector('.roulette-result');

  if (spinBtn && rouletteDisplay && rouletteResult) {
    spinBtn.addEventListener('click', function () {
      spinBtn.classList.add('spinning');
      rouletteDisplay.classList.add('spinning');
      rouletteResult.style.opacity = '0';

      setTimeout(function () {
        var pick = cocktails[Math.floor(Math.random() * cocktails.length)];
        rouletteResult.innerHTML =
          '<span class="roulette-emoji">' + pick.emoji + '</span>' + pick.name;
        rouletteResult.style.opacity = '1';
        rouletteResult.classList.add('flipping');
        rouletteDisplay.classList.remove('spinning');
        spinBtn.classList.remove('spinning');

        setTimeout(function () {
          rouletteResult.classList.remove('flipping');
        }, 600);
      }, 900);
    });
  }

  /* --- 5. Mini quiz --- */
  var quizData = {
    questions: [
      {
        es: '¿Qué prefieres en un viernes por la noche?',
        en: 'What do you prefer on a Friday night?',
        options: [
          { es: 'Un bar con cócteles de autor', en: 'A craft cocktail bar', type: 'mixologist' },
          { es: 'Fiesta con amigos y shots', en: 'Party with friends and shots', type: 'party' },
          { es: 'Relax en casa con un buen trago', en: 'Relaxing at home with a good drink', type: 'classic' }
        ]
      },
      {
        es: '¿Tu ingrediente imprescindible?',
        en: 'Your must-have ingredient?',
        options: [
          { es: 'Hierbas frescas y cítricos', en: 'Fresh herbs and citrus', type: 'mixologist' },
          { es: 'Cualquier cosa que haya en el minibar', en: 'Whatever\'s in the minibar', type: 'party' },
          { es: 'Un buen whiskey o ron', en: 'A good whiskey or rum', type: 'classic' }
        ]
      },
      {
        es: '¿Cómo describes tu estilo?',
        en: 'How would you describe your style?',
        options: [
          { es: 'Creativo y experimental', en: 'Creative and experimental', type: 'mixologist' },
          { es: 'Divertido y social', en: 'Fun and social', type: 'party' },
          { es: 'Clásico y refinado', en: 'Classic and refined', type: 'classic' }
        ]
      }
    ],
    results: {
      mixologist: {
        es: { title: 'Mixólogo Creativo', desc: 'Tienes alma de artista. Cada cóctel es un lienzo para ti. Tu camino: Novato → Mixólogo → Bartender Supremo.', icon: '\uD83C\uDFA8' },
        en: { title: 'Creative Mixologist', desc: 'You have an artist\'s soul. Every cocktail is a canvas. Your path: Rookie → Mixologist → Supreme Bartender.', icon: '\uD83C\uDFA8' }
      },
      party: {
        es: { title: 'Bartender Social', desc: 'La fiesta no empieza hasta que tú llegas con los tragos. Tu camino: Novato → Cantinero → Leyenda del Bar.', icon: '\uD83C\uDF89' },
        en: { title: 'Social Bartender', desc: 'The party doesn\'t start until you arrive with the drinks. Your path: Rookie → Bartender → Bar Legend.', icon: '\uD83C\uDF89' }
      },
      classic: {
        es: { title: 'Clásico Refinado', desc: 'Aprecias la tradición y el buen gusto en cada sorbo. Tu camino: Novato → Maestro de Barra → Gran Maestro.', icon: '\uD83E\uDD43' },
        en: { title: 'Refined Classic', desc: 'You appreciate tradition and good taste in every sip. Your path: Rookie → Bar Master → Grand Master.', icon: '\uD83E\uDD43' }
      }
    }
  };

  var quizContainer = document.querySelector('.quiz-container');
  if (quizContainer) {
    var currentStep = 0;
    var answers = [];

    function getLang() {
      return root.getAttribute('data-lang') || 'es';
    }

    function renderQuiz() {
      var lang = getLang();
      var q = quizData.questions[currentStep];
      var dots = quizData.questions.map(function (_, i) {
        var cls = 'quiz-dot';
        if (i < currentStep) cls += ' done';
        if (i === currentStep) cls += ' active';
        return '<span class="' + cls + '"></span>';
      }).join('');

      var options = q.options.map(function (opt, i) {
        return '<button class="quiz-option" data-index="' + i + '">' +
          '<span class="lang-es">' + opt.es + '</span>' +
          '<span class="lang-en">' + opt.en + '</span>' +
          '</button>';
      }).join('');

      quizContainer.innerHTML =
        '<div class="quiz-step active">' +
        '<div class="quiz-progress">' + dots + '</div>' +
        '<p class="quiz-question">' +
        '<span class="lang-es">' + q.es + '</span>' +
        '<span class="lang-en">' + q.en + '</span>' +
        '</p>' +
        '<div class="quiz-options">' + options + '</div>' +
        '</div>';

      setLang(lang);

      quizContainer.querySelectorAll('.quiz-option').forEach(function (btn) {
        btn.addEventListener('click', function () {
          answers.push(q.options[parseInt(btn.dataset.index)].type);
          currentStep++;
          if (currentStep < quizData.questions.length) {
            renderQuiz();
          } else {
            showResult();
          }
        });
      });
    }

    function showResult() {
      var counts = {};
      answers.forEach(function (a) { counts[a] = (counts[a] || 0) + 1; });
      var winner = Object.keys(counts).reduce(function (a, b) {
        return counts[a] >= counts[b] ? a : b;
      });
      var res = quizData.results[winner];
      var lang = getLang();

      quizContainer.innerHTML =
        '<div class="quiz-result active">' +
        '<div class="quiz-result-icon">' + res[lang].icon + '</div>' +
        '<h3 class="quiz-result-title">' +
        '<span class="lang-es">' + res.es.title + '</span>' +
        '<span class="lang-en">' + res.en.title + '</span>' +
        '</h3>' +
        '<p class="quiz-result-desc">' +
        '<span class="lang-es">' + res.es.desc + '</span>' +
        '<span class="lang-en">' + res.en.desc + '</span>' +
        '</p>' +
        '<p class="quiz-result-desc">' +
        '<span class="lang-es">Tu rango inicial: <strong>Novato</strong> — ¡Sube de nivel preparando cócteles!</span>' +
        '<span class="lang-en">Your starting rank: <strong>Rookie</strong> — Level up by making cocktails!</span>' +
        '</p>' +
        '<a href="#waitlist" class="btn btn-primary" style="margin-top:16px">' +
        '<span class="lang-es">Únete ahora — Badge de Fundador gratis</span>' +
        '<span class="lang-en">Join now — Free Founder badge</span>' +
        '</a>' +
        '</div>';

      setLang(lang);
    }

    renderQuiz();
  }

  /* --- 6. Waitlist form --- */
  var waitlistForm = document.getElementById('waitlist-form');
  var waitlistSuccess = document.querySelector('.waitlist-success');
  var waitlistError = document.querySelector('.waitlist-error');

  if (waitlistForm) {
    waitlistForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = waitlistForm.querySelector('input[type="email"]').value;
      var submitBtn = waitlistForm.querySelector('button[type="submit"]');
      var originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="lang-es">Enviando...</span><span class="lang-en">Sending...</span>';
      setLang(root.getAttribute('data-lang'));

      if (waitlistError) waitlistError.classList.remove('active');

      fetch(waitlistForm.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email: email })
      })
        .then(function (response) {
          if (response.ok) {
            waitlistForm.style.display = 'none';
            var disclaimer = document.querySelector('.waitlist-disclaimer');
            if (disclaimer) disclaimer.style.display = 'none';
            if (waitlistSuccess) waitlistSuccess.classList.add('active');
          } else {
            throw new Error('Form submission failed');
          }
        })
        .catch(function () {
          if (waitlistError) waitlistError.classList.add('active');
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          setLang(root.getAttribute('data-lang'));
        });
    });
  }

  /* --- 7. FAQ accordion --- */
  document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var item = trigger.parentElement;
      var content = item.querySelector('.faq-content');
      var isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-content').style.maxHeight = '0';
        openItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        content.style.maxHeight = content.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

})();
