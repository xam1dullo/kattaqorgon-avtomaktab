(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('#mobile-menu');

  const setMenu = (open) => {
    if (!menuButton || !mobileMenu) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Menyuni yopish' : 'Menyuni ochish');
    mobileMenu.hidden = !open;
  };

  menuButton?.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  const categories = {
    A: { title: 'A toifa — mototransport', description: 'Mototsikl va mototransport boshqaruviga tayyorlanish uchun yo‘nalish.', learn: 'Yo‘l qoidalari, avtotest va mototransport boshqaruvi asoslari', fit: 'Mototransport boshqarishni rejalashtirayotganlar uchun', short: 'Nazariya + amaliyot', vehicle: 'Mototsikl', image: 'assets/category-a.webp', imageAlt: 'A toifa uchun sport mototsikl' },
    B: { title: 'B toifa — yengil avtomobil', description: 'Kundalik haydash va yengil avtomobil boshqaruviga tayyorlanish uchun asosiy yo‘nalish.', learn: 'Yo‘l qoidalari, avtotest, avtodrom va boshqaruv asoslari', fit: 'Shaxsiy avtomobil haydashni rejalashtirayotganlar uchun', short: 'Nazariya + amaliyot', vehicle: 'Yengil avtomobil', image: 'assets/category-b.webp', imageAlt: 'B toifa uchun yengil avtomobil' },
    C: { title: 'C toifa — yuk avtomobili', description: 'Yuk avtomobilini boshqarish uchun kerakli nazariya va amaliy ko‘nikmalar.', learn: 'Yo‘l qoidalari, xavfsiz harakat va yuk transporti asoslari', fit: 'Yuk transportida ishlashni rejalashtirayotganlar uchun', short: 'Maxsus tayyorgarlik', vehicle: 'Yuk avtomobili', image: 'assets/category-c.webp', imageAlt: 'C toifa uchun yuk avtomobili' },
    D: { title: 'D toifa — avtobus', description: 'Avtobus boshqaruvi va yo‘lovchilar xavfsizligi bo‘yicha tayyorgarlik.', learn: 'Yo‘lovchi tashish, xavfsiz boshqaruv va imtihon savollari', fit: 'Avtobus haydovchisi bo‘lishni rejalashtirayotganlar uchun', short: 'Kasbiy yo‘nalish', vehicle: 'Avtobus', image: 'assets/category-d.webp', imageAlt: 'D toifa uchun avtobus' },
    BE: { title: 'BE toifa — yengil avtomobil + tirkama', description: 'B toifadagi avtomobil bilan tirkama boshqarishga tayyorlanish yo‘nalishi.', learn: 'Tirkama bilan harakat, xavfsizlik va amaliy boshqaruv asoslari', fit: 'Yengil avtomobilga tirkama ulab boshqarishni rejalashtirayotganlar uchun', short: 'Kengaytirilgan toifa', vehicle: 'Avtomobil + tirkama', image: 'assets/category-be.webp', imageAlt: 'BE toifa uchun yengil avtomobil va tirkama' },
    CE: { title: 'CE toifa — yuk avtomobili + tirkama', description: 'C toifadagi yuk avtomobili bilan og‘ir tirkama boshqarishga tayyorlanish.', learn: 'Yuk transporti, tirkama bilan harakat va xavfsizlik asoslari', fit: 'Yuk transportida tirkama bilan ishlashni rejalashtirayotganlar uchun', short: 'Maxsus tayyorgarlik', vehicle: 'Yuk mashinasi + tirkama', image: 'assets/category-ce.webp', imageAlt: 'CE toifa uchun yuk mashinasi va tirkama' },
    DE: { title: 'DE toifa — avtobus + tirkama', description: 'D toifadagi avtobus bilan tirkama boshqarishga tayyorlanish yo‘nalishi.', learn: 'Yo‘lovchi xavfsizligi, tirkama bilan harakat va boshqaruv asoslari', fit: 'Avtobus bilan tirkama boshqarishni rejalashtirayotganlar uchun', short: 'Kasbiy yo‘nalish', vehicle: 'Avtobus + tirkama', image: 'assets/category-de.webp', imageAlt: 'DE toifa uchun avtobus va tirkama' }
  };

  const setCategory = (key) => {
    const data = categories[key];
    if (!data) return;
    document.querySelectorAll('.category-tab').forEach((tab) => {
      const active = tab.dataset.category === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('tabindex', active ? '0' : '-1');
    });
    document.querySelector('#category-panel')?.setAttribute('aria-labelledby', `category-tab-${key}`);
    const values = {
      '#category-mark': key,
      '#category-title': data.title,
      '#category-description': data.description,
      '#category-learn': data.learn,
      '#category-fit': data.fit,
      '#category-short': data.short,
      '#category-vehicle': data.vehicle,
      '#category-action-label': `${key} toifa haqida so‘rash`
    };
    Object.entries(values).forEach(([selector, value]) => {
      const element = document.querySelector(selector);
      if (element) element.textContent = value;
    });

    const image = document.querySelector('#category-image');
    if (image && image.getAttribute('src') !== data.image) {
      image.classList.add('is-changing');
      image.alt = data.imageAlt;
      image.addEventListener('load', () => image.classList.remove('is-changing'), { once: true });
      image.src = data.image;
      if (image.complete) image.classList.remove('is-changing');
    }

    if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo('#category-panel', { y: 8, autoAlpha: 0.72 }, { y: 0, autoAlpha: 1, duration: 0.24, ease: 'power2.out', overwrite: 'auto' });
    }
  };

  document.querySelectorAll('.category-tab').forEach((tab) => {
    tab.addEventListener('click', () => setCategory(tab.dataset.category));
    tab.addEventListener('keydown', (event) => {
      const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      const tabs = [...document.querySelectorAll('.category-tab')];
      const current = tabs.indexOf(tab);
      let next = current;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (current + 1) % tabs.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (current - 1 + tabs.length) % tabs.length;
      event.preventDefault();
      setCategory(tabs[next].dataset.category);
      tabs[next].focus();
    });
  });

  document.querySelectorAll('.faq-item button').forEach((button) => {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.faq-item button').forEach((other) => {
        const answer = document.getElementById(other.getAttribute('aria-controls'));
        other.setAttribute('aria-expanded', 'false');
        if (answer) answer.hidden = true;
      });
      const answer = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-expanded', String(!expanded));
      if (answer) answer.hidden = expanded;
    });
  });

  // GSAP keeps entrance motion subtle and removable for reduced-motion users.
  const revealItems = [...document.querySelectorAll('.js-reveal')];
  if (window.gsap && revealItems.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const reveal = (element) => {
        gsap.fromTo(element, { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55, ease: 'power2.out', clearProps: 'transform,opacity,visibility' });
      };
      if (!('IntersectionObserver' in window)) {
        revealItems.forEach(reveal);
        return;
      }
      const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
          reveal(entry.target);
          currentObserver.unobserve(entry.target);
        });
      }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
      revealItems.forEach((item) => observer.observe(item));
      return () => observer.disconnect();
    });
  }
})();
