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

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  const categories = {
    A: { title: 'A toifa — mototransport', description: 'Mototsikl va mototransport boshqaruviga tayyorlanish uchun yo‘nalish.', learn: 'Yo‘l qoidalari, avtotest va mototransport boshqaruvi asoslari', fit: 'Mototransport boshqarishni rejalashtirayotganlar uchun', short: 'Nazariya + amaliyot' },
    B: { title: 'B toifa — yengil avtomobil', description: 'Kundalik haydash va yengil avtomobil boshqaruviga tayyorlanish uchun asosiy yo‘nalish.', learn: 'Yo‘l qoidalari, avtotest, avtodrom va boshqaruv asoslari', fit: 'Shaxsiy avtomobil haydashni rejalashtirayotganlar uchun', short: 'Nazariya + amaliyot' },
    C: { title: 'C toifa — yuk avtomobili', description: 'Yuk avtomobilini boshqarish uchun kerakli nazariya va amaliy ko‘nikmalar.', learn: 'Yo‘l qoidalari, xavfsiz harakat va yuk transporti asoslari', fit: 'Yuk transportida ishlashni rejalashtirayotganlar uchun', short: 'Maxsus tayyorgarlik' },
    D: { title: 'D toifa — avtobus', description: 'Avtobus boshqaruvi va yo‘lovchilar xavfsizligi bo‘yicha tayyorgarlik.', learn: 'Yo‘lovchi tashish, xavfsiz boshqaruv va imtihon savollari', fit: 'Avtobus haydovchisi bo‘lishni rejalashtirayotganlar uchun', short: 'Kasbiy yo‘nalish' },
    BE: { title: 'BE toifa — yengil avtomobil + tirkama', description: 'B toifadagi avtomobil bilan tirkama boshqarishga tayyorlanish yo‘nalishi.', learn: 'Tirkama bilan harakat, xavfsizlik va amaliy boshqaruv asoslari', fit: 'Yengil avtomobilga tirkama ulab boshqarishni rejalashtirayotganlar uchun', short: 'Kengaytirilgan toifa' },
    CE: { title: 'CE toifa — yuk avtomobili + tirkama', description: 'C toifadagi yuk avtomobili bilan og‘ir tirkama boshqarishga tayyorlanish.', learn: 'Yuk transporti, tirkama bilan harakat va xavfsizlik asoslari', fit: 'Yuk transportida tirkama bilan ishlashni rejalashtirayotganlar uchun', short: 'Maxsus tayyorgarlik' },
    DE: { title: 'DE toifa — avtobus + tirkama', description: 'D toifadagi avtobus bilan tirkama boshqarishga tayyorlanish yo‘nalishi.', learn: 'Yo‘lovchi xavfsizligi, tirkama bilan harakat va boshqaruv asoslari', fit: 'Avtobus bilan tirkama boshqarishni rejalashtirayotganlar uchun', short: 'Kasbiy yo‘nalish' }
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
      '#category-action-label': `${key} toifa haqida so‘rash`
    };
    Object.entries(values).forEach(([selector, value]) => {
      const element = document.querySelector(selector);
      if (element) element.textContent = value;
    });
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

  // GSAP keeps the entrance motion subtle and fully removable for reduced-motion users.
  const revealItems = document.querySelectorAll('.reveal-item');
  if (window.gsap && revealItems.length) {
    const media = gsap.matchMedia();
    media.add({ motionOK: '(prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
      if (!conditions.motionOK) return;
      gsap.from(revealItems, {
        y: 22,
        autoAlpha: 0,
        duration: 0.55,
        ease: 'power2.out',
        stagger: 0.08,
        clearProps: 'transform,opacity,visibility'
      });
    });
  }
})();
