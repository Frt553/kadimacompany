
const WHATSAPP_NUMBER = "5531988891949";

// Utilitário para formatar moeda BRL
const formatCurrency = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 2,
  }).format(value);

// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
    }
  });
}

// SCROLL SUAVE
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({
      top: target.offsetTop - 80,
      behavior: "smooth",
    });
  });
});

// CARRINHO
const cartButton = document.getElementById("cartButton");
const cartModal = document.getElementById("cartModal");
const cartClose = document.getElementById("cartClose");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const checkoutWhatsApp = document.getElementById("checkoutWhatsApp");

let cart = [];

const openCart = () => {
  if (!cartModal) return;
  cartModal.classList.add("active");
};

const closeCart = () => {
  if (!cartModal) return;
  cartModal.classList.remove("active");
};

const updateCartBadge = () => {
  if (!cartCountEl) return;
  cartCountEl.textContent = cart.length.toString();
};

const renderCart = () => {
  if (!cartItemsContainer || !cartTotalEl) return;

  cartItemsContainer.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<li>Nenhum serviço selecionado ainda.</li>";
  } else {
    cart.forEach((item, index) => {
      total += item.price;

      const li = document.createElement("li");
      li.className = "cart-item";
      li.innerHTML = `
        <span>${item.name}</span>
        <div>
          <span>${formatCurrency(item.price)}</span>
          <button class="cart-remove" data-index="${index}">remover</button>
        </div>
      `;
      cartItemsContainer.appendChild(li);
    });
  }

  cartTotalEl.textContent = formatCurrency(total);

  // Botões de remover
  document.querySelectorAll(".cart-remove").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const idx = Number(e.target.getAttribute("data-index"));
      cart.splice(idx, 1);
      updateCartBadge();
      renderCart();
    });
  });
};

// Eventos do carrinho
if (cartButton) cartButton.addEventListener("click", openCart);
if (cartClose) cartClose.addEventListener("click", closeCart);
if (cartModal) {
  cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) closeCart();
  });
}

// Adicionar serviços ao carrinho
document.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.getAttribute("data-name");
    const price = Number(btn.getAttribute("data-price") || 0);

    cart.push({ name, price });
    updateCartBadge();
    renderCart();
    openCart();
  });
});

// Botão do bundle no hero
const bundleBtn = document.querySelector("[data-add-bundle]");
if (bundleBtn) {
  bundleBtn.addEventListener("click", () => {
    cart = [
      { name: "Gestão de Tráfego Pago", price: 1990 },
      { name: "Landing Page de Alta Conversão", price: 900 },
      { name: "Insta-Bio Vendedor", price: 600 },
    ];
    updateCartBadge();
    renderCart();
    openCart();
  });
}

// Finalizar pelo WhatsApp a partir do carrinho
if (checkoutWhatsApp) {
  checkoutWhatsApp.addEventListener("click", () => {
    if (!WHATSAPP_NUMBER) {
      alert("Configure o número de WhatsApp no arquivo main.js.");
      return;
    }

    if (cart.length === 0) {
      alert("Adicione ao menos um serviço ao carrinho.");
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const linhas = cart
      .map(
        (item) => `• ${item.name} - ${formatCurrency(item.price)}`
      )
      .join("%0A");

    const msg = `Olá, quero montar um projeto com a Kadima.%0A%0ASegue o que selecionei:%0A${linhas}%0A%0ATotal estimado: ${formatCurrency(
      total
    )}%0A%0APodemos alinhar melhor escopo e valores?`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
    window.open(url, "_blank");
  });
}

// BOTÕES GERAIS DE WHATSAPP
const openWhatsAppSimple = (extra = "") => {
  if (!WHATSAPP_NUMBER) {
    alert("Configure o número de WhatsApp no arquivo main.js.");
    return;
  }
  const msgBase =
    "Olá, quero falar com a Kadima sobre marketing digital e vendas." +
    (extra ? `%0A%0A${encodeURIComponent(extra)}` : "");
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${msgBase}`;
  window.open(url, "_blank");
};

const headerCta = document.getElementById("headerCta");
const heroWhatsApp = document.getElementById("heroWhatsApp");
const contactWhatsApp = document.getElementById("contactWhatsApp");
const floatWhatsApp = document.getElementById("floatWhatsApp");

if (headerCta) headerCta.addEventListener("click", () => openWhatsAppSimple());
if (heroWhatsApp) heroWhatsApp.addEventListener("click", () => openWhatsAppSimple());
if (contactWhatsApp) contactWhatsApp.addEventListener("click", () => openWhatsAppSimple());
if (floatWhatsApp) floatWhatsApp.addEventListener("click", () => openWhatsAppSimple());

// FORMULÁRIO => abre WhatsApp com as infos
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!WHATSAPP_NUMBER) {
      alert("Configure o número de WhatsApp no arquivo main.js.");
      return;
    }

    const nome = document.getElementById("nome").value.trim();
    const negocio = document.getElementById("negocio").value.trim();
    const interesse = document.getElementById("interesse").value;
    const mensagem = document.getElementById("mensagem").value.trim();

    const texto = `
Olá, me chamo ${nome || "NÃO INFORMADO"}.

Negócio / @instagram: ${negocio || "NÃO INFORMADO"}
Principal interesse: ${interesse}

Resumo do meu objetivo:
${mensagem || "NÃO INFORMADO"}
    `.trim();

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      texto
    )}`;
    window.open(url, "_blank");
  });
}

// COUNTERS ANIMADOS
const counters = document.querySelectorAll("[data-counter]");
const animateCounters = () => {
  counters.forEach((el) => {
    const target = Number(el.getAttribute("data-counter"));
    if (!target) return;

    let start = 0;
    const isFloat = !Number.isInteger(target);
    const duration = 1200;
    const step = 16;
    const increment = (target / duration) * step;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      el.textContent = isFloat ? start.toFixed(1).replace(".", ",") : Math.round(start);
    }, step);
  });
};

// Inicia animação de números ao carregar
window.addEventListener("load", animateCounters);
// ============================================
// CARROSSEL DE DEPOIMENTOS EM VÍDEO (COM AUTO-PLAY)
// ============================================

const testimonialsTrack = document.getElementById("testimonialsTrack");
const testimonialPrev = document.getElementById("testimonialPrev");
const testimonialNext = document.getElementById("testimonialNext");
const testimonialsDots = document.getElementById("testimonialsDots");

if (testimonialsTrack && testimonialPrev && testimonialNext && testimonialsDots) {
  const testimonialCards = testimonialsTrack.querySelectorAll(".testimonial-video-card");
  const totalTestimonials = testimonialCards.length;
  let currentTestimonial = 0;
  let autoPlayInterval;

  // Criar dots
  testimonialCards.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = "testimonial-dot";
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => {
      goToTestimonial(index);
      resetAutoPlay();
    });
    testimonialsDots.appendChild(dot);
  });

  const dots = testimonialsDots.querySelectorAll(".testimonial-dot");

  const updateCarousel = () => {
    const offset = -currentTestimonial * 100;
    testimonialsTrack.style.transform = `translateX(${offset}%)`;

    // Pausar todos os vídeos
    testimonialCards.forEach((card) => {
      const video = card.querySelector("video");
      if (video) video.pause();
    });

    // Atualizar dots
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentTestimonial);
    });
  };

  const goToTestimonial = (index) => {
    currentTestimonial = index;
    updateCarousel();
  };

  const nextTestimonial = () => {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    updateCarousel();
  };

  const prevTestimonial = () => {
    currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    updateCarousel();
  };

  // Auto-play ativado (8 segundos)
  const startAutoPlay = () => {
    autoPlayInterval = setInterval(nextTestimonial, 8000);
  };

  const stopAutoPlay = () => {
    if (autoPlayInterval) {
      clearInterval(autoPlayInterval);
    }
  };

  const resetAutoPlay = () => {
    stopAutoPlay();
    startAutoPlay();
  };

  // Eventos de navegação
  testimonialNext.addEventListener("click", () => {
    nextTestimonial();
    resetAutoPlay();
  });

  testimonialPrev.addEventListener("click", () => {
    prevTestimonial();
    resetAutoPlay();
  });

  // Pausar auto-play quando usuário interage com o vídeo
  testimonialCards.forEach((card) => {
    const video = card.querySelector("video");
    if (video) {
      video.addEventListener("play", stopAutoPlay);
      video.addEventListener("pause", () => {
        // Só reinicia auto-play se o vídeo não estiver sendo reproduzido
        if (video.paused) {
          startAutoPlay();
        }
      });
    }
  });

  // Iniciar auto-play
  startAutoPlay();

  // Pausar quando página perde foco
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }
  });
}


  // Criar dots
  testimonialCards.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = "testimonial-dot";
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToTestimonial(index));
    testimonialsDots.appendChild(dot);
  });

  const dots = testimonialsDots.querySelectorAll(".testimonial-dot");

  const updateCarousel = () => {
    const offset = -currentTestimonial * 100;
    testimonialsTrack.style.transform = `translateX(${offset}%)`;

    // Pausar todos os vídeos
    testimonialCards.forEach((card) => {
      const video = card.querySelector("video");
      if (video) video.pause();
    });

    // Atualizar dots
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentTestimonial);
    });
  };

  const goToTestimonial = (index) => {
    currentTestimonial = index;
    updateCarousel();
  };

  testimonialNext.addEventListener("click", () => {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    updateCarousel();
  });

  testimonialPrev.addEventListener("click", () => {
    currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    updateCarousel();
  });

  
