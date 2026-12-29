// Mobile nav toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// Mouse-follow spotlight effect on cards
document.querySelectorAll('.spotlight').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
  });
});

// Scroll reveal animation
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// In-browser resume modal
const openResumeBtn = document.getElementById('openResumeBtn');
const resumeModal = document.getElementById('resumeModal');
const closeResumeBtn = document.getElementById('closeResumeBtn');
const resumeBackdrop = document.getElementById('resumeBackdrop');

function toggleResumeModal(show) {
  if (!resumeModal) return;
  resumeModal.classList.toggle('open', show);
  resumeModal.setAttribute('aria-hidden', String(!show));
  document.body.style.overflow = show ? 'hidden' : '';
}

openResumeBtn?.addEventListener('click', () => toggleResumeModal(true));
closeResumeBtn?.addEventListener('click', () => toggleResumeModal(false));
resumeBackdrop?.addEventListener('click', () => toggleResumeModal(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && resumeModal?.classList.contains('open')) {
    toggleResumeModal(false);
  }
});

const copyEmailBtn = document.getElementById('copyEmailBtn');
const emailAddress = 'deepadharshinibalamurugan0@gmail.com';

copyEmailBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(emailAddress);
    const prev = copyEmailBtn.textContent;
    copyEmailBtn.textContent = 'Copied!';
    setTimeout(() => {
      copyEmailBtn.textContent = prev;
    }, 1800);
  } catch {
    window.location.href = `mailto:${emailAddress}`;
  }
});