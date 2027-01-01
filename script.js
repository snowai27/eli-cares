/* ==========================================================================
   Eli-Cares — Multilingual (NL / EN / ES), Navigation, Privacy & Contact Form
   ========================================================================== */

(() => {
  'use strict';

  /**
   * Optional JSON contact endpoint (e.g. Cloudflare Worker / Resend API proxy).
   * When empty, submitting opens a pre-filled email draft to info@eli-cares.com
   * and informs the visitor transparently (never faking a server delivery).
   */
  const CONTACT_ENDPOINT = 'https://api.eli-cares.com/api/contact';
  const CONTACT_EMAIL = 'info@eli-cares.com';

  /**
   * Optional external social profile URLs — populate when profiles are ready.
   * Empty strings gently guide visitors to the contact form instead of broken links.
   */
  const SOCIAL_URLS = {
    facebook: '',
    youtube: '',
    linkedin: '',
    instagram: '',
  };

  const TRANSLATIONS = {
    nl: {
      metaTitle: 'Eli-Cares — Virtual Assistant | Jouw helpende hand',
      metaDescription:
        'Eli-Cares biedt heldere, praktische Virtual Assistant ondersteuning in mensentaal voor kleine ondernemers in Nederland — in het Nederlands, Engels en Spaans.',
      skipToContent: 'Ga naar inhoud',
      brandAriaLabel: 'Eli-Cares Virtual Assistant — Home',
      mainNavLabel: 'Hoofdnavigatie',
      mobileNavLabel: 'Mobiele navigatie',
      langSwitcherLabel: 'Taalkeuze',
      menuOpenLabel: 'Menu openen',
      menuCloseLabel: 'Menu sluiten',
      socialMediaLabel: 'Social media',
      brandSubtitle: 'VIRTUAL ASSISTANT',
      navHome: 'HOME',
      navServices: 'DIENSTEN',
      navAbout: 'OVER MIJ',
      navContact: 'CONTACT',
      heroLine1: 'Hi, ik ben Eli-Cares,',
      heroLine2: 'jouw helpende hand.',
      heroCta: 'Laten we kennismaken',
      handsAlt: 'Illustratie van twee helpende handen',
      servicesHeading: 'Diensten',
      service1Title: 'Klanttevredenheid',
      service1Desc:
        'Makkelijk, snel en zonder gedoe, met jouw persoonlijke touch. Geen koude bots die je klanten teleurstellen.',
      service2Title: 'Organisatie, Planning & Businessbeheer',
      service2Desc:
        'Structuur en overzicht voor jouw bedrijf. Ik help je met al je vragen over je onderneming: jij doet wat je leuk vindt, en ik pak de lastige dingen op.',
      service3Title: 'Relatiebeheer',
      service3Desc:
        'Hulp bij het opbouwen en onderhouden van contacten, ondernemers met elkaar verbinden en handige diensten op maat.',
      service4Title: 'Digitale technologie',
      service4Desc:
        'AI-tools, apps en websites op maat die jouw administratie een stuk makkelijker maken, zonder extra personeel nodig te hebben.',
      whyHeading: 'Waarom Eli-Cares?',
      whyP1:
        'Laten we eerlijk zijn: de administratie, de regels en al die officiële kanalen in Nederland kunnen best ingewikkeld en overweldigend zijn.',
      whyP2:
        'Omdat ik zelf ook de uitdaging heb gehad om hier mijn weg te vinden, snap ik als geen ander hoe frustrerend het is als alles in moeilijke ambtelijke taal wordt uitgelegd.',
      whyP3:
        'Daarom is mijn missie bij Eli-Cares heel simpel: duidelijke, praktische hulp in gewone mensentaal voor iedere kleine ondernemer die graag overzicht houdt. Zit je in de voorbereidings- of beginfase van jouw onderneming en twijfel je nog over welke stappen je moet nemen? Of heb je al een onderneming, maar voel je dat je tijd tekortkomt door alle administratie en boekhouding? Ik help je graag!',
      whyP4:
        'Wat ik zelf ook heel leuk en handig vind, is verschillende ondernemers met elkaar verbinden, zodat we elkaar verder kunnen helpen en fijn kunnen samenwerken.',
      whyP5:
        'Handig om te weten: Spreek je liever Engels of Spaans, of ken je ondernemers voor wie dat fijner is? Geen probleem! Je kunt bij mij terecht in het Nederlands, Engels en Spaans.',
      whyP6:
        'En nog iets belangrijks: Eli-Cares is geen personeel in vaste dienst. Mijn diensten zijn altijd op maat en per specifiek project. Ik ben die goede vriend die je belt als je hulp nodig hebt en die er gewoon voor je is... je zit nergens aan vast!',
      whyP7:
        'Ik help je graag om het ondernemen een stuk makkelijker, overzichtelijker en vooral gezelliger te maken!',
      contactHeading: 'Laten we kennismaken',
      formNameLabel: 'Naam',
      formNamePlaceholder: 'Naam',
      formEmailLabel: 'E-mail',
      formEmailPlaceholder: 'E-mail',
      formMessageLabel: 'Bericht',
      formMessagePlaceholder: 'Bericht',
      formSubmit: 'Stuur maar door!',
      formSending: 'Bezig met verzenden...',
      formMailtoSubjectPrefix: 'Eli-Cares contact',
      formErrRequired: 'Vul alsjeblieft je naam, e-mailadres en bericht in.',
      formErrEmail: 'Vul alsjeblieft een geldig e-mailadres in.',
      formSuccess: 'Bedankt voor je bericht! Ik neem zo snel mogelijk contact met je op.',
      formMailtoFallback:
        'Je e-mailprogramma wordt geopend om je bericht naar info@eli-cares.com te sturen.',
      formErrNetwork:
        'Verzenden is niet gelukt. Stuur gerust direct een e-mail naar info@eli-cares.com.',
      contactInfoHeading: 'Contact info',
      phonePlaceholder: 'Telefoon / WhatsApp',
      footerCompanyHeading: 'BEDRIJFSGEGEVENS',
      footerPrivacy: 'Privacy (AVG)',
      privacyTitle: 'Privacyverklaring (AVG)',
      privacyText1:
        'Eli-Cares respecteert jouw privacy. Deze website plaatst geen trackingcookies en laadt alle lettertypen lokaal, zonder gegevens te delen met derde partijen.',
      privacyText2:
        'De gegevens die je invult in het contactformulier (naam, e-mailadres en bericht) worden uitsluitend gebruikt om op jouw aanvraag te reageren en worden niet aan derden verstrekt. Voor vragen of verwijderingsverzoeken kun je mailen naar info@eli-cares.com.',
      privacyClose: 'Sluiten',
    },

    en: {
      metaTitle: 'Eli-Cares — Virtual Assistant | Your helping hand',
      metaDescription:
        'Eli-Cares provides clear, practical Virtual Assistant support in plain language for small business owners in the Netherlands — in Dutch, English, and Spanish.',
      skipToContent: 'Skip to content',
      brandAriaLabel: 'Eli-Cares Virtual Assistant — Home',
      mainNavLabel: 'Main navigation',
      mobileNavLabel: 'Mobile navigation',
      langSwitcherLabel: 'Language selection',
      menuOpenLabel: 'Open menu',
      menuCloseLabel: 'Close menu',
      socialMediaLabel: 'Social media',
      brandSubtitle: 'VIRTUAL ASSISTANT',
      navHome: 'HOME',
      navServices: 'SERVICES',
      navAbout: 'ABOUT ME',
      navContact: 'CONTACT',
      heroLine1: "Hi, I'm Eli-Cares,",
      heroLine2: 'your helping hand.',
      heroCta: "Let's get acquainted",
      handsAlt: 'Illustration of two helping hands',
      servicesHeading: 'Services',
      service1Title: 'Customer Satisfaction',
      service1Desc:
        'Easy, fast, and hassle-free, with your personal touch. No cold bots that disappoint your customers.',
      service2Title: 'Organization, Planning & Business Management',
      service2Desc:
        'Structure and clarity for your business. I help you with all your business questions: you do what you love, and I take care of the tricky stuff.',
      service3Title: 'Relationship Management',
      service3Desc:
        'Help building and maintaining contacts, connecting entrepreneurs with one another, and practical tailored services.',
      service4Title: 'Digital Technology',
      service4Desc:
        'Tailored AI tools, apps, and websites that make your administration a lot easier, without needing to hire extra staff.',
      whyHeading: 'Why Eli-Cares?',
      whyP1:
        "Let's be honest: administration, regulations, and all those official channels in the Netherlands can be quite complicated and overwhelming.",
      whyP2:
        'Because I have faced the challenge of finding my own way here, I understand better than anyone how frustrating it is when everything is explained in difficult bureaucratic language.',
      whyP3:
        'That is why my mission at Eli-Cares is simple: clear, practical help in plain human language for every small business owner who wants to stay on top of things. Are you in the preparation or startup phase of your business and unsure which steps to take next? Or do you already run a business, but feel short on time because of all the admin and bookkeeping? I would love to help!',
      whyP4:
        'Something I also genuinely enjoy and find super valuable is connecting entrepreneurs with each other, so we can help one another grow and collaborate smoothly.',
      whyP5:
        'Good to know: Do you prefer speaking English or Spanish, or do you know entrepreneurs who feel more comfortable that way? No problem! You can reach out to me in Dutch, English, and Spanish.',
      whyP6:
        "And one more important thing: Eli-Cares is not permanent staff on your payroll. My services are always tailored and project-based. I'm that good friend you call when you need a hand and who's simply there for you... no strings attached!",
      whyP7:
        'I would love to help make entrepreneurship a lot easier, clearer, and above all more enjoyable for you!',
      contactHeading: "Let's get acquainted",
      formNameLabel: 'Name',
      formNamePlaceholder: 'Name',
      formEmailLabel: 'Email',
      formEmailPlaceholder: 'Email',
      formMessageLabel: 'Message',
      formMessagePlaceholder: 'Message',
      formSubmit: 'Send it over!',
      formSending: 'Sending...',
      formMailtoSubjectPrefix: 'Eli-Cares inquiry',
      formErrRequired: 'Please fill in your name, email address, and message.',
      formErrEmail: 'Please enter a valid email address.',
      formSuccess: 'Thank you for your message! I will get back to you as soon as possible.',
      formMailtoFallback:
        'Opening your email app so you can send your message directly to info@eli-cares.com.',
      formErrNetwork:
        'Could not send the form right now. Please email info@eli-cares.com directly.',
      contactInfoHeading: 'Contact info',
      phonePlaceholder: 'Phone / WhatsApp',
      footerCompanyHeading: 'COMPANY DETAILS',
      footerPrivacy: 'Privacy (GDPR)',
      privacyTitle: 'Privacy Notice (GDPR)',
      privacyText1:
        'Eli-Cares respects your privacy. This website sets no tracking cookies and self-hosts all fonts locally without sharing visitor data with third parties.',
      privacyText2:
        'Any details submitted through the contact form (name, email address, and message) are used solely to reply to your inquiry and are never shared with third parties. For questions or deletion requests, email info@eli-cares.com.',
      privacyClose: 'Close',
    },

    es: {
      metaTitle: 'Eli-Cares — Asistente Virtual | Tu mano amiga',
      metaDescription:
        'Eli-Cares ofrece apoyo claro y práctico como Asistente Virtual en un lenguaje cercano para pequeños emprendedores en los Países Bajos — en neerlandés, inglés y español.',
      skipToContent: 'Ir al contenido',
      brandAriaLabel: 'Eli-Cares Asistente Virtual — Inicio',
      mainNavLabel: 'Navegación principal',
      mobileNavLabel: 'Navegación móvil',
      langSwitcherLabel: 'Selección de idioma',
      menuOpenLabel: 'Abrir menú',
      menuCloseLabel: 'Cerrar menú',
      socialMediaLabel: 'Redes sociales',
      brandSubtitle: 'VIRTUAL ASSISTANT',
      navHome: 'INICIO',
      navServices: 'SERVICIOS',
      navAbout: 'SOBRE MÍ',
      navContact: 'CONTACTO',
      heroLine1: 'Hola, soy Eli-Cares,',
      heroLine2: 'tu mano amiga.',
      heroCta: 'Conozcámonos',
      handsAlt: 'Ilustración de dos manos amigas',
      servicesHeading: 'Servicios',
      service1Title: 'Satisfacción del Cliente',
      service1Desc:
        'Fácil, rápido y sin complicaciones, con tu toque personal. Sin bots fríos que decepcionen a tus clientes.',
      service2Title: 'Organización, Planificación y Gestión Empresarial',
      service2Desc:
        'Estructura y claridad para tu negocio. Te ayudo con todas tus dudas sobre tu empresa: tú haces lo que te apasiona y yo me encargo de lo complicado.',
      service3Title: 'Gestión de Relaciones',
      service3Desc:
        'Ayuda para construir y mantener contactos, conectar a emprendedores entre sí y servicios prácticos a medida.',
      service4Title: 'Tecnología digital',
      service4Desc:
        'Herramientas de IA, apps y sitios web a medida que hacen tu administración mucho más fácil, sin necesidad de contratar personal extra.',
      whyHeading: '¿Por qué Eli-Cares?',
      whyP1:
        'Seamos sinceros: la administración, las normas y todos esos canales oficiales en los Países Bajos pueden resultar bastante complicados y abrumadores.',
      whyP2:
        'Como yo misma tuve el reto de abrirme camino aquí, entiendo mejor que nadie lo frustrante que es cuando todo se explica en un lenguaje burocrático difícil.',
      whyP3:
        'Por eso mi misión en Eli-Cares es muy sencilla: ayuda clara y práctica en un lenguaje cercano para cada pequeño emprendedor que quiera mantener el control. ¿Estás en la fase de preparación o inicio de tu negocio y dudas sobre qué pasos dar? ¿O ya tienes tu empresa, pero sientes que te falta tiempo por toda la administración y contabilidad? ¡Estaré encantada de ayudarte!',
      whyP4:
        'Algo que también disfruto muchísimo y me parece muy valioso es conectar a distintos emprendedores entre sí, para que podamos ayudarnos mutuamente y colaborar de forma agradable.',
      whyP5:
        'Bueno saberlo: ¿Prefieres hablar inglés o español, o conoces a emprendedores para quienes eso sea más cómodo? ¡Sin problema! Puedes contar conmigo en neerlandés, inglés y español.',
      whyP6:
        'Y algo más muy importante: Eli-Cares no es personal fijo en nómina. Mis servicios son siempre a medida y por proyecto específico. Soy esa buena amiga a la que llamas cuando necesitas ayuda y que simplemente está ahí para ti... ¡sin compromisos fijos!',
      whyP7:
        '¡Me encantará ayudarte a hacer que emprender sea mucho más fácil, organizado y, sobre todo, más agradable!',
      contactHeading: 'Conozcámonos',
      formNameLabel: 'Nombre',
      formNamePlaceholder: 'Nombre',
      formEmailLabel: 'Correo electrónico',
      formEmailPlaceholder: 'Correo electrónico',
      formMessageLabel: 'Mensaje',
      formMessagePlaceholder: 'Mensaje',
      formSubmit: '¡Envíamelo!',
      formSending: 'Enviando...',
      formMailtoSubjectPrefix: 'Contacto Eli-Cares',
      formErrRequired: 'Por favor, completa tu nombre, correo electrónico y mensaje.',
      formErrEmail: 'Por favor, introduce una dirección de correo electrónico válida.',
      formSuccess: '¡Gracias por tu mensaje! Me pondré en contacto contigo lo antes posible.',
      formMailtoFallback:
        'Se abrirá tu aplicación de correo para enviar tu mensaje a info@eli-cares.com.',
      formErrNetwork:
        'No se pudo enviar el mensaje en este momento. Escríbeme directamente a info@eli-cares.com.',
      contactInfoHeading: 'Información de contacto',
      phonePlaceholder: 'Teléfono / WhatsApp',
      footerCompanyHeading: 'DATOS DE LA EMPRESA',
      footerPrivacy: 'Privacidad (RGPD)',
      privacyTitle: 'Aviso de Privacidad (RGPD)',
      privacyText1:
        'Eli-Cares respeta tu privacidad. Este sitio web no utiliza cookies de seguimiento y aloja todas las fuentes localmente sin compartir datos con terceros.',
      privacyText2:
        'Los datos que envíes mediante el formulario de contacto (nombre, correo electrónico y mensaje) se utilizan únicamente para responder a tu consulta y nunca se ceden a terceros. Para consultas o eliminación de datos, escribe a info@eli-cares.com.',
      privacyClose: 'Cerrar',
    },
  };

  let currentLang = 'nl';

  const langButtons = document.querySelectorAll('.lang-btn');
  const metaDescEl = document.querySelector('meta[name="description"]');
  const formStatusEl = document.getElementById('form-status');
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const footerYearEl = document.getElementById('footer-year');

  if (footerYearEl) {
    footerYearEl.textContent = String(new Date().getFullYear());
  }

  // Configure external social links if provided in SOCIAL_URLS
  document.querySelectorAll('[data-social]').forEach((link) => {
    const key = link.getAttribute('data-social');
    const url = SOCIAL_URLS[key];
    if (url) {
      link.setAttribute('href', url);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    } else {
      link.addEventListener('click', () => {
        const nameInput = document.getElementById('contact-name');
        if (nameInput) nameInput.focus();
      });
    }
  });

  function updateMenuToggleLabel() {
    if (!menuToggle || !mobileDrawer) return;
    const dict = TRANSLATIONS[currentLang];
    const isOpen = !mobileDrawer.hidden;
    menuToggle.setAttribute('aria-label', isOpen ? dict.menuCloseLabel : dict.menuOpenLabel);
  }

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    const dict = TRANSLATIONS[lang];

    document.documentElement.lang = lang;
    document.title = dict.metaTitle;
    if (metaDescEl) {
      metaDescEl.setAttribute('content', dict.metaDescription);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) {
        el.setAttribute('alt', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria-label');
      if (dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    updateMenuToggleLabel();

    langButtons.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (formStatusEl) {
      formStatusEl.textContent = '';
      formStatusEl.className = 'form-status';
    }

    try {
      localStorage.setItem('eli-cares-lang', lang);
    } catch {
      // Storage may be disabled; ignore cleanly.
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      applyLanguage(lang);
    });
  });

  // Respect URL ?lang=en / ?lang=es or saved preference (default: nl)
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  let savedLang = null;
  try {
    savedLang = localStorage.getItem('eli-cares-lang');
  } catch {
    savedLang = null;
  }
  if (urlLang && TRANSLATIONS[urlLang]) {
    applyLanguage(urlLang);
  } else if (savedLang && TRANSLATIONS[savedLang]) {
    applyLanguage(savedLang);
  }

  // ---- Mobile Menu Toggle (Escape + Resize handling) ----
  function closeMobileDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    updateMenuToggleLabel();
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const willOpen = mobileDrawer.hidden;
      mobileDrawer.hidden = !willOpen;
      menuToggle.setAttribute('aria-expanded', String(willOpen));
      updateMenuToggleLabel();
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileDrawer.hidden) {
        closeMobileDrawer();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 820 && !mobileDrawer.hidden) {
        closeMobileDrawer();
      }
    });
  }

  // ---- Active Navigation Tracking on Scroll ----
  const sectionIds = ['home', 'diensten', 'over-mij', 'contact'];
  const allNavLinks = document.querySelectorAll('[data-nav]');

  function setActiveNav(id) {
    allNavLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-nav') === id;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateActiveNavFromScroll() {
    if (window.scrollY < 100) {
      setActiveNav('home');
      return;
    }
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (atBottom) {
      setActiveNav('contact');
      return;
    }
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    let activeId = 'home';
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const elTop = el.getBoundingClientRect().top + window.scrollY;
        if (elTop <= scrollPos) {
          activeId = id;
        }
      }
    }
    setActiveNav(activeId);
  }

  window.addEventListener('scroll', updateActiveNavFromScroll, { passive: true });
  updateActiveNavFromScroll();

  // ---- Contact Form Handling ----
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit');

  if (form && submitBtn && formStatusEl) {
    const nameInput = form.querySelector('#contact-name');
    const emailInput = form.querySelector('#contact-email');
    const messageInput = form.querySelector('#contact-message');
    const requiredFields = [nameInput, emailInput, messageInput];

    requiredFields.forEach((field) => {
      if (!field) return;
      field.addEventListener('input', () => {
        field.removeAttribute('aria-invalid');
      });
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const dict = TRANSLATIONS[currentLang];

      // Honeypot check
      const hp = form.querySelector('#company-website');
      if (hp && hp.value.trim() !== '') {
        return;
      }

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      requiredFields.forEach((f) => f.removeAttribute('aria-invalid'));

      if (!name || !email || !message) {
        const firstEmpty = requiredFields.find((f) => !f.value.trim());
        requiredFields.forEach((f) => {
          if (!f.value.trim()) f.setAttribute('aria-invalid', 'true');
        });
        formStatusEl.textContent = dict.formErrRequired;
        formStatusEl.className = 'form-status is-error';
        if (firstEmpty) firstEmpty.focus();
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        emailInput.setAttribute('aria-invalid', 'true');
        formStatusEl.textContent = dict.formErrEmail;
        formStatusEl.className = 'form-status is-error';
        emailInput.focus();
        return;
      }

      if (!CONTACT_ENDPOINT) {
        const subject = encodeURIComponent(`${dict.formMailtoSubjectPrefix} — ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
        formStatusEl.textContent = dict.formMailtoFallback;
        formStatusEl.className = 'form-status is-success';
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = dict.formSending;
      formStatusEl.textContent = '';
      formStatusEl.className = 'form-status';

      try {
        const response = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message, lang: currentLang }),
        });

        if (!response.ok) {
          throw new Error('Request failed');
        }

        form.reset();
        formStatusEl.textContent = dict.formSuccess;
        formStatusEl.className = 'form-status is-success';
      } catch {
        formStatusEl.textContent = dict.formErrNetwork;
        formStatusEl.className = 'form-status is-error';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = dict.formSubmit;
      }
    });
  }

  // ---- Minimal Privacy Dialog ----
  const privacyDialog = document.getElementById('privacy-dialog');
  const openPrivacyBtn = document.getElementById('open-privacy-btn');
  const closePrivacyBtn = document.getElementById('close-privacy-btn');

  if (privacyDialog && openPrivacyBtn && closePrivacyBtn) {
    openPrivacyBtn.addEventListener('click', () => {
      if (typeof privacyDialog.showModal === 'function') {
        privacyDialog.showModal();
      }
    });

    closePrivacyBtn.addEventListener('click', () => {
      privacyDialog.close();
    });

    privacyDialog.addEventListener('click', (e) => {
      if (e.target === privacyDialog) {
        privacyDialog.close();
      }
    });
  }
})();
