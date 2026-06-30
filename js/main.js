function toggleMenu() {
  const links = document.querySelector('.nav-links');
  if (links.style.display === 'flex') {
    links.style.display = '';
  } else {
    links.style.cssText = 'display:flex;flex-direction:column;position:fixed;top:68px;left:0;right:0;background:white;padding:20px 5%;gap:16px;border-bottom:1px solid #DDE3EC;z-index:99';
  }
}

function submitForm() {
  const name = document.getElementById('fname').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const dept = document.getElementById('dept').value;
  const date = document.getElementById('date').value;

  if (!name || !phone || !dept || !date) {
    showToast('⚠️ Please fill in all required fields.', true);
    return;
  }

  showToast('✅ Appointment booked! We\'ll confirm within 30 minutes.');

  document.getElementById('fname').value = '';
  document.getElementById('phone').value = '';
  document.getElementById('dept').value = '';
  document.getElementById('date').value = '';
  document.getElementById('notes').value = '';
}

function showToast(msg, isError = false) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.borderLeftColor = isError ? '#EF4444' : '#0E9B8A';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

document.querySelector('input[type="date"]').min = new Date().toISOString().split('T')[0];

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      const links = document.querySelector('.nav-links');
      if (links && links.style.display === 'flex') links.style.display = '';
    }
  });
});