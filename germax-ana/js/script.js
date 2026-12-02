
// =====================================
// MENU MOBILE
// =====================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const aberto = nav.classList.toggle("open");

    menuToggle.textContent = aberto ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(aberto));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


// =====================================
// SELEÇÃO DO SEGURO
// =====================================

const campoSeguro = document.getElementById("product");

document.querySelectorAll("[data-product]").forEach(card => {
  card.addEventListener("click", () => {
    if (campoSeguro) {
      campoSeguro.value = card.dataset.product;
    }
  });
});


// =====================================
// FORMULÁRIO DE COTAÇÃO
// =====================================

const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {
  quoteForm.addEventListener("submit", event => {
    event.preventDefault();

    const autorizacao = document.getElementById("consent");

    if (!autorizacao.checked) {
      alert("Marque a autorização de contato.");
      return;
    }

    const nome = document.getElementById("name").value.trim();
    const telefone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const seguro = document.getElementById("product").value;
    const cidade = document.getElementById("city").value.trim();
    const mensagem = document.getElementById("message").value.trim();

    const texto = `Olá! Gostaria de solicitar uma cotação.

Nome: ${nome}
Telefone: ${telefone}
E-mail: ${email || "Não informado"}
Seguro: ${seguro}
Cidade: ${cidade || "Não informado"}
Mensagem: ${mensagem || "Não informada"}`;

    const link = "https://wa.me/5566984261760?text=" +
      encodeURIComponent(texto);

    window.open(link, "_blank", "noopener,noreferrer");
  });
}



// =====================================
// CARROSSEL AUTOMÁTICO GERMAX
// =====================================

const carousel = document.querySelector(".insurance-grid");
const cards = Array.from(
  document.querySelectorAll(".insurance-card")
);

const nextButton = document.getElementById("nextSlide");
const prevButton = document.getElementById("prevSlide");

let currentSlide = 0;
let autoSlide;

function visibleCards() {
  if (window.innerWidth <= 750) return 1;
  if (window.innerWidth <= 1100) return 2;
  return 4;
}

function getMaxSlide() {
  return Math.max(0, cards.length - visibleCards());
}

function moveCarousel() {
  if (!carousel || !cards.length) return;

  const gap =
    parseFloat(getComputedStyle(carousel).columnGap) || 18;

  const cardWidth = cards[0].getBoundingClientRect().width;

  carousel.scrollTo({
    left: currentSlide * (cardWidth + gap),
    behavior: "smooth"
  });
}

function nextSlide() {
  const max = getMaxSlide();

  currentSlide = currentSlide >= max
    ? 0
    : currentSlide + 1;

  moveCarousel();
}

function prevSlide() {
  const max = getMaxSlide();

  currentSlide = currentSlide <= 0
    ? max
    : currentSlide - 1;

  moveCarousel();
}

function startAutoSlide() {
  clearInterval(autoSlide);

  autoSlide = setInterval(() => {
    nextSlide();
  }, 4500);
}

if (carousel && cards.length) {

  nextButton?.addEventListener("click", () => {
    nextSlide();
    startAutoSlide();
  });

  prevButton?.addEventListener("click", () => {
    prevSlide();
    startAutoSlide();
  });

  carousel.addEventListener("mouseenter", () => {
    clearInterval(autoSlide);
  });

  carousel.addEventListener("mouseleave", () => {
    startAutoSlide();
  });

  window.addEventListener("resize", () => {
    currentSlide = 0;
    moveCarousel();
  });

  startAutoSlide();
}


// =====================================
// ABRIR E FECHAR AVALIAÇÃO
// =====================================

const reviewModal = document.getElementById("reviewModal");
const openReview = document.getElementById("openReview");
const closeReview = document.getElementById("closeReview");

function abrirAvaliacao() {
  if (!reviewModal) return;

  reviewModal.classList.add("active");
  reviewModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function fecharAvaliacao() {
  if (!reviewModal) return;

  reviewModal.classList.remove("active");
  reviewModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

if (openReview) {
  openReview.addEventListener("click", abrirAvaliacao);
}

if (closeReview) {
  closeReview.addEventListener("click", fecharAvaliacao);
}

if (reviewModal) {
  reviewModal.addEventListener("click", event => {
    if (event.target === reviewModal) {
      fecharAvaliacao();
    }
  });
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    fecharAvaliacao();
  }
});


// =====================================
// SELEÇÃO DAS ESTRELAS
// =====================================

const ratingButtons = document.querySelectorAll("[data-rating]");
const ratingInput = document.getElementById("reviewRating");

ratingButtons.forEach(button => {
  button.addEventListener("click", () => {
    const nota = Number(button.dataset.rating);

    if (ratingInput) {
      ratingInput.value = nota;
    }

    ratingButtons.forEach(estrela => {
      const selecionada =
        Number(estrela.dataset.rating) <= nota;

      estrela.classList.toggle("selected", selecionada);
      estrela.setAttribute(
        "aria-pressed",
        String(selecionada)
      );
    });
  });
});


// =====================================
// ENVIAR AVALIAÇÃO PELO WHATSAPP
// =====================================

const reviewForm = document.getElementById("reviewForm");

if (reviewForm) {
  reviewForm.addEventListener("submit", event => {
    event.preventDefault();

    const nome = document.getElementById("reviewName").value.trim();
    const nota = document.getElementById("reviewRating").value;
    const comentario = document.getElementById("reviewComment").value.trim();

    if (!nota) {
      alert("Por favor, selecione uma nota de 1 a 5 estrelas.");
      return;
    }

    const mensagem =
      "Olá, GERMAX! Quero enviar minha avaliação:\n\n" +
      "Nome: " + nome + "\n" +
      "Nota: " + nota + "/5 estrelas\n" +
      "Comentário: " + comentario;

    const link = "https://wa.me/5566984261760?text=" +
      encodeURIComponent(mensagem);

    window.open(link, "_blank", "noopener,noreferrer");

    fecharAvaliacao();
    reviewForm.reset();

    if (ratingInput) {
      ratingInput.value = "";
    }

    ratingButtons.forEach(estrela => {
      estrela.classList.remove("selected");
      estrela.setAttribute("aria-pressed", "false");
    });
  });
}



