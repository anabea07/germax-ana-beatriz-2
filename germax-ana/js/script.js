
// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");

    menuToggle.textContent = open ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", open);
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// CARROSSEL AUTOMÁTICO DO INÍCIO

const slides = document.querySelectorAll(".hero-slide");
const indicadores = document.querySelectorAll(".hero-indicators span");

let slideAtual = 0;
let intervaloCarrossel;

function mostrarSlide(indice) {
  slides.forEach(slide => slide.classList.remove("active"));
  indicadores.forEach(indicador => indicador.classList.remove("active"));

  slides[indice].classList.add("active");

  if (indicadores[indice]) {
    indicadores[indice].classList.add("active");
  }

  slideAtual = indice;
}

function trocarSlide() {
  if (slides.length < 2) return;

  const proximoSlide = (slideAtual + 1) % slides.length;
  mostrarSlide(proximoSlide);
}

if (slides.length > 0) {
  mostrarSlide(0);

  intervaloCarrossel = setInterval(trocarSlide, 4000);
}

// SELEÇÃO DO SEGURO

const product = document.getElementById("product");

document.querySelectorAll("[data-product]").forEach(card => {
  card.addEventListener("click", () => {
    if (product) {
      product.value = card.dataset.product;
    }

    document.getElementById("cotacao").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// FORMULÁRIO DE COTAÇÃO

const form = document.getElementById("quoteForm");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!document.getElementById("consent").checked) {
      alert("Marque a autorização de contato.");
      return;
    }

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const selectedProduct = document.getElementById("product").value;
    const city = document.getElementById("city").value.trim();
    const message = document.getElementById("message").value.trim();

    const text = `Olá! Gostaria de solicitar uma cotação.

Nome: ${name}
Telefone: ${phone}
E-mail: ${email || "Não informado"}
Seguro: ${selectedProduct}
Cidade: ${city || "Não informado"}
Mensagem: ${message || "Não informada"}`;

    const url = "https://wa.me/5566984261760?text=" +
      encodeURIComponent(text);

    window.open(url, "_blank");
  });
}

// MODAL DE AVALIAÇÃO

const reviewModal = document.getElementById("reviewModal");
const openReview = document.getElementById("openReview");
const closeReview = document.getElementById("closeReview");

function abrirAvaliacao() {
  reviewModal.classList.add("active");
  reviewModal.setAttribute("aria-hidden", "false");
}

function fecharAvaliacao() {
  reviewModal.classList.remove("active");
  reviewModal.setAttribute("aria-hidden", "true");
}

if (reviewModal && openReview && closeReview) {
  openReview.addEventListener("click", abrirAvaliacao);
  closeReview.addEventListener("click", fecharAvaliacao);

  reviewModal.addEventListener("click", event => {
    if (event.target === reviewModal) {
      fecharAvaliacao();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      fecharAvaliacao();
    }
  });
}

// ESTRELAS DA AVALIAÇÃO

const starButtons = document.querySelectorAll("[data-rating]");
const ratingInput = document.getElementById("reviewRating");

starButtons.forEach(button => {
  button.addEventListener("click", () => {
    const rating = Number(button.dataset.rating);

    ratingInput.value = rating;

    starButtons.forEach(star => {
      star.classList.toggle(
        "selected",
        Number(star.dataset.rating) <= rating
      );
    });
  });
});

// ENVIAR AVALIAÇÃO PELO WHATSAPP

const reviewForm = document.getElementById("reviewForm");

if (reviewForm) {
  reviewForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("reviewName").value.trim();
    const rating = ratingInput.value;
    const comment = document.getElementById("reviewComment").value.trim();

    if (!rating) {
      alert("Por favor, selecione uma nota de 1 a 5 estrelas.");
      return;
    }

    const message =
      "Olá, GERMAX! Quero enviar minha avaliação:\n\n" +
      "Nome: " + name + "\n" +
      "Nota: " + rating + "/5 estrelas\n" +
      "Comentário: " + comment;

    const url = "https://wa.me/5566984261760?text=" +
      encodeURIComponent(message);

    window.open(url, "_blank");

    fecharAvaliacao();
  });
}






