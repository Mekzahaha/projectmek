document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu');
  const topButton = document.querySelector('.to-top');
  const year = document.querySelector('#year');

  if (year) year.textContent = new Date().getFullYear();

  // เมนูมือถือ: เปิด/ปิด และปิดเมนูหลังเลือกลิงก์
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const opened = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(opened));
      toggle.setAttribute('aria-label', opened ? 'ปิดเมนู' : 'เปิดเมนู');
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'เปิดเมนู');
    }));
    document.addEventListener('click', event => {
      if (!menu.contains(event.target) && !toggle.contains(event.target)) {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // แสดงปุ่มกลับขึ้นด้านบนเมื่อเลื่อนหน้าเว็บ
  const updateTopButton = () => {
    if (topButton) topButton.classList.toggle('show', window.scrollY > 400);
  };
  window.addEventListener('scroll', updateTopButton, { passive: true });
  updateTopButton();

  // เลื่อนแบบ Smooth ไปยัง Section ที่เลือก
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const id = link.getAttribute('href');
      const target = id && document.querySelector(id);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', id);
      }
    });
  });
});
