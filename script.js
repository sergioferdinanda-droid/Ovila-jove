// ============================================
// OVI-LÁ JOVEM - SCRIPT PRINCIPAL
// ============================================

// Configuração de Número WhatsApp
// Número fornecido: 87 222 7838 (Maputo). Formato internacional sem espaços.
const WHATSAPP_NUMBER = '258872227838';

function setScrollLocked(isLocked) {
  document.body.classList.toggle('is-scroll-locked', isLocked);
}

// ============================================
// ANIMAÇÃO DE TEXTO AUTOMÁTICA
// ============================================

const animatedTexts = [
  "Pedidos rápidos via WhatsApp",
  "Entregas rápidas em Maputo",
  "Qualidade garantida",
  "Feito para a comunidade"
];

let currentTextIndex = 0;

function initAnimatedText() {
  const animatedTextElement = document.querySelector('.animated-text');
  if (!animatedTextElement) return;

  // Criar spans para cada texto
  animatedTexts.forEach(text => {
    const span = document.createElement('span');
    span.textContent = text;
    animatedTextElement.appendChild(span);
  });

  // Ativar primeiro texto
  document.querySelector('.animated-text span').classList.add('active');

  // Rotacionar textos
  setInterval(() => {
    const spans = document.querySelectorAll('.animated-text span');
    spans[currentTextIndex].classList.remove('active');
    currentTextIndex = (currentTextIndex + 1) % spans.length;
    spans[currentTextIndex].classList.add('active');
  }, 4000);
}

// ============================================
// MENU MÓVEL
// ============================================

function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');

  if (!menuToggle) return;

  if (nav && !nav.id) nav.id = 'site-nav';

  menuToggle.setAttribute('aria-label', 'Abrir menu');
  menuToggle.setAttribute('aria-controls', nav?.id || 'site-nav');
  menuToggle.setAttribute('aria-expanded', 'false');

  const setOpen = (open) => {
    if (!nav) return;
    nav.classList.toggle('mobile-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    setScrollLocked(open);
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = nav?.classList.contains('mobile-open');
    setOpen(!isOpen);
  });

  // Fechar menu ao clicar em um link
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
      setOpen(false);
    });
  });

  // Fechar com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

// ============================================
// LIGHTBOX / GALERIA AMPLIADA
// ============================================

function initLightbox() {
  const galeriaItems = document.querySelectorAll('.galeria-item img');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = lightbox?.querySelector('img');
  const closeBtn = lightbox?.querySelector('.lightbox-close');
  const prevBtn = lightbox?.querySelector('.lightbox-prev');
  const nextBtn = lightbox?.querySelector('.lightbox-next');

  if (!lightbox) return;

  let currentImageIndex = 0;
  const allImages = Array.from(galeriaItems);
  let lastFocusedElement = null;

  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Visualização ampliada da imagem');

  // Abrir lightbox ao clicar na imagem
  galeriaItems.forEach((img, index) => {
    img.addEventListener('click', () => {
      currentImageIndex = index;
      lastFocusedElement = document.activeElement;
      showLightbox();
    });
  });

  function showLightbox() {
    if (lightboxImg && allImages[currentImageIndex]) {
      lightboxImg.src = allImages[currentImageIndex].src;
      lightboxImg.alt = allImages[currentImageIndex].alt || 'Imagem ampliada';
      lightbox.classList.add('active');
      setScrollLocked(true);
      closeBtn?.focus?.();
    }
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    setScrollLocked(false);
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  // Fechar lightbox
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      closeLightbox();
    });
  }

  // Navegar entre imagens
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentImageIndex = (currentImageIndex - 1 + allImages.length) % allImages.length;
      showLightbox();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentImageIndex = (currentImageIndex + 1) % allImages.length;
      showLightbox();
    });
  }

  // Fechar ao clicar fora da imagem
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Navegação com teclado
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') {
      currentImageIndex = (currentImageIndex - 1 + allImages.length) % allImages.length;
      showLightbox();
    }
    if (e.key === 'ArrowRight') {
      currentImageIndex = (currentImageIndex + 1) % allImages.length;
      showLightbox();
    }
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });
}

// ============================================
// SELEÇÃO DE TAMANHOS
// ============================================

function initSizeSelection() {
  const sizeBtns = document.querySelectorAll('.tamanho-btn');
  
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remover seleção anterior do mesmo grupo
      const group = btn.parentElement;
      group.querySelectorAll('.tamanho-btn').forEach(b => {
        b.classList.remove('active');
      });
      // Adicionar seleção ao botão clicado
      btn.classList.add('active');
    });
  });
}

// ============================================
// INTEGRAÇÃO WHATSAPP
// ============================================

function redirectToWhatsApp(productName, price, category = '', selectedSize = '') {
  let message = `Olá! Quero comprar o produto:\n\n`;
  message += `*${productName}*\n`;
  message += `Categoria: ${category}\n`;
  message += `Preço: ${price} MZN\n`;
  
  if (selectedSize) {
    message += `Tamanho: ${selectedSize}\n`;
  }
  
  message += `\nPor favor, confirme a disponibilidade e os detalhes de entrega.`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
  
  window.open(whatsappURL, '_blank');
}

// ============================================
// BOTÕES DE COMPRA
// ============================================

function initComprarBtns() {
  const botoesComprar = document.querySelectorAll('.btn-comprar');
  
  botoesComprar.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const itemInfo = btn.closest('.item-info') || btn.closest('.produto-info');
      const productName = itemInfo?.querySelector('h3')?.textContent || 'Produto';
      const priceText = itemInfo?.querySelector('.produto-preco')?.textContent || '0 MZN';
      const price = priceText.replace(' MZN', '').trim();
      
      // Obter categoria da página
      const category = document.querySelector('.categoria-hero h1')?.textContent || 'Produtos';

      // Em certas categorias, produtos estão esgotados
      const soldOutCategories = ['Camisolas', 'Bonés'];
      if (soldOutCategories.includes(category)) {
        alert('artigos esgotados, aguarde a proxima remessa de atitude...');
        return;
      }
      
      // Verificar se há tamanho selecionado
      const sizeGroup = itemInfo?.querySelector('.tamanhos');
      const selectedSize = sizeGroup?.querySelector('.tamanho-btn.active')?.textContent || '';
      
      redirectToWhatsApp(productName, price, category, selectedSize);
    });
  });
}

// ============================================
// BOTÃO FLUTUANTE WHATSAPP
// ============================================

function initWhatsAppButton() {
  const whatsappBtn = document.querySelector('.whatsapp-btn');
  
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const message = "Olá! Gostaria de saber mais sobre os produtos OVI-LÁ JOVEM.";
      const encodedMessage = encodeURIComponent(message);
      const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
      window.open(whatsappURL, '_blank');
    });
  }
}

// ============================================
// SCROLL SMOOTH E EFEITOS
// ============================================

function initScrollEffects() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-in');
      }
    });
  }, observerOptions);

  // Observar elementos que devem animar ao entrar em view
  document.querySelectorAll('.produto-card, .galeria-item').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// ============================================
// CARROSSEL DE DESTAQUE (HOMEPAGE)
// ============================================

function initDestaques() {
  // Se houver slider de destaques, adicionar funcionalidade aqui
  const destaquesSlider = document.querySelector('.destaques-slider');
  
  if (!destaquesSlider) return;

  let currentSlide = 0;
  const slides = destaquesSlider.querySelectorAll('.slide');

  if (slides.length === 0) return;

  function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[currentSlide].classList.add('active');
  }

  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, 5000);

  showSlide(0);
}

function initActiveNavLink() {
  const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('nav a[href]').forEach(a => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (!href) return;
    const isActive = href === current;
    if (isActive) a.setAttribute('aria-current', 'page');
  });
}

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('OVI-LÁ JOVEM - Iniciando...');
  
  initAnimatedText();
  initMobileMenu();
  initLightbox();
  initSizeSelection();
  initComprarBtns();
  initWhatsAppButton();
  initScrollEffects();
  initDestaques();
  initActiveNavLink();
  
  console.log('OVI-LÁ JOVEM - Carregado com sucesso!');
});

// ============================================
// FUNÇÕES UTILITÁRIAS
// ============================================

// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
