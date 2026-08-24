const authorizedName = 'Wemilly Gomes Batista da Silva';
const secretAnswer = 'eu te amo';

const loginPanel = document.getElementById('loginPanel');
const galleryPage = document.getElementById('galleryPage');
const loginForm = document.getElementById('loginForm');
const nameInput = document.getElementById('nameInput');
const secretInput = document.getElementById('secretInput');
const errorMessage = document.getElementById('errorMessage');
const logoutButton = document.getElementById('logoutButton');

const inputFields = [nameInput, secretInput];

function normalizeText(value) {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function createFloatingHeart(target) {
  const rect = target.getBoundingClientRect();
  const heart = document.createElement('span');
  heart.className = 'floating-heart';
  heart.style.left = `${rect.left + rect.width * 0.8}px`;
  heart.style.top = `${rect.top + rect.height * 0.2}px`;
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 1100);
}

inputFields.forEach((input) => {
  input.addEventListener('focus', () => {
    input.closest('.question-card')?.classList.add('focused');
    createFloatingHeart(input);
  });

  input.addEventListener('blur', () => {
    input.closest('.question-card')?.classList.remove('focused');
  });
});


const backgroundMusic = document.getElementById('backgroundMusic');

function playBackgroundMusic() {
  if (!backgroundMusic) return;
  backgroundMusic.currentTime = 0;
  backgroundMusic.play().catch(() => {
    // Se o navegador bloquear reprodução automática, deixamos para quando houver outra interação.
  });
}

function showGallery() {
  loginPanel.classList.add('fade-out');
  loginPanel.classList.remove('fade-in');

  setTimeout(() => {
    loginPanel.classList.add('hidden');
    loginPanel.classList.remove('fade-out');

    galleryPage.classList.remove('hidden');
    galleryPage.classList.add('fade-in');
    requestAnimationFrame(() => galleryPage.classList.remove('fade-in'));

    playBackgroundMusic();
  }, 340);
}

function showLogin() {
  galleryPage.classList.add('fade-out');
  galleryPage.classList.remove('fade-in');

  setTimeout(() => {
    galleryPage.classList.add('hidden');
    galleryPage.classList.remove('fade-out');

    loginPanel.classList.remove('hidden');
    loginPanel.classList.add('fade-in');
    requestAnimationFrame(() => loginPanel.classList.remove('fade-in'));
  }, 340);
}

function checkLogin() {
  return localStorage.getItem('wemilly-auth') === 'authorized';
}

function createFlashOverlay() {
  const flash = document.createElement('div');
  flash.className = 'flash-overlay';
  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), 600);
}

function createConfetti() {
  const colors = ['#f291b1', '#d94583', '#a4376d', '#ffc0d9', '#ff85a8'];
  const confettiCount = 50;
  
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 8 + 4;
    const duration = Math.random() * 1.5 + 2.5;
    const delay = Math.random() * 0.2;
    const tx = (Math.random() - 0.5) * 400;
    
    confetti.style.setProperty('--tx', `${tx}px`);
    confetti.style.width = `${size}px`;
    confetti.style.height = `${size}px`;
    confetti.style.backgroundColor = color;
    confetti.style.borderRadius = '50%';
    confetti.style.animation = `confetti-fall ${duration}s linear ${delay}s forwards`;
    
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), (duration + delay) * 1000);
  }
}

function handleLogin(event) {
  event.preventDefault();

  const nameValue = normalizeText(nameInput.value);
  const secretValue = normalizeText(secretInput.value);

  if (nameValue !== normalizeText(authorizedName)) {
    errorMessage.textContent = 'Nome incorreto. Digite exatamente seu nome completo.';
    return;
  }

  if (secretValue !== secretAnswer) {
    errorMessage.textContent = 'Resposta incorreta. Tente novamente com carinho.';
    return;
  }

  errorMessage.textContent = '';
  localStorage.setItem('wemilly-auth', 'authorized');
  
  // Trigger success animations
  createFlashOverlay();
  createConfetti();
  
  showGallery();
}

function handleLogout() {
  localStorage.removeItem('wemilly-auth');
  nameInput.value = '';
  secretInput.value = '';
  errorMessage.textContent = '';
  showLogin();
}

loginForm.addEventListener('submit', handleLogin);
logoutButton.addEventListener('click', handleLogout);

if (backgroundMusic) {
  backgroundMusic.addEventListener('play', () => {
    backgroundMusic.currentTime = 0;
  });
}

if (checkLogin()) {
  showGallery();
} else {
  showLogin();
}

// Photo modal interactivity
document.addEventListener('DOMContentLoaded', () => {
  const photoBtns = document.querySelectorAll('.photo-card .photo-btn');
  // create modal element (simple: image + caption)
  const modal = document.createElement('div');
  modal.id = 'photoModal';
  modal.className = 'photo-modal';
  modal.innerHTML = `
    <div class="modal-card">
      <button class="modal-close" aria-label="Fechar">×</button>
      <div class="modal-image" role="img"></div>
      <p class="modal-caption"></p>
    </div>`;
  document.body.appendChild(modal);

  const modalImage = modal.querySelector('.modal-image');
  const modalCaption = modal.querySelector('.modal-caption');
  const modalClose = modal.querySelector('.modal-close');

  photoBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const card = btn.closest('.photo-card');
      const img = card.querySelector('img');
      const src = img.getAttribute('src');
      const caption = img.dataset.caption || '';

      modalImage.style.backgroundImage = `url('${src}')`;
      modalCaption.textContent = caption;
      modal.classList.add('active');
      modalClose.focus();
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    setTimeout(() => {
      modalImage.style.backgroundImage = '';
      modalCaption.textContent = '';
    }, 280);
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (ev) => {
    if (ev.target === modal) closeModal();
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });
});
