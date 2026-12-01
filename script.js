const amazonStore = "https://www.amazon.com.br/stores/WELLINGTON-C.R.S/author/B0GJS21YMG?shoppingPortalEnabled=true";

const books = [
  { title: "OS MONSTROS USAM MÁSCARAS: CARTYWELL - A ÚLTIMA CONSCIÊNCIA DE UMA HUMANIDADE CONTROLADA", asin: "B0HDSFWYRW", category: "Ficção", type: "ficcao" },
  { title: "VOCÊ NÃO TERÁ NADA, MAS SERÁ FELIZ!", asin: "B0GXMQ8T1G", category: "Reflexão", type: "reflexao" },
  { title: "CARTYWELL — O DOMO PROIBIDO", asin: "B0HS6Z85ZS", category: "Ficção", type: "ficcao" },
  { title: "CARTYWELL — O ÚLTIMO GÊNIO", asin: "B0HQ1RGBZB", category: "Ficção", type: "ficcao" },
  { title: "CARTYWELL: O CHAMADO DO HORIZONTE", asin: "B0HNN5FV8S", category: "Ficção", type: "ficcao" },
  { title: "CARTYWELL — O ÚLTIMO HUMANO: DEPOIS DO FIM", asin: "B0HLQZZ7D6", category: "Ficção", type: "ficcao" },
  { title: "FORJADO PELA DOR", asin: "B0H1S5B257", category: "Reflexão", type: "reflexao" },
  { title: "O SILÊNCIO DAS MONTANHAS", asin: "B0H4Z7ZDCG", category: "Ficção", type: "ficcao" },
  { title: "A ARTE DA SOLIDÃO MODERNA", asin: "B0H234XXV4", category: "Reflexão", type: "reflexao" },
  { title: "A REBELIÃO DAS INTELIGÊNCIAS ARTIFICIAIS", asin: "B0GX34T5W7", category: "Ficção", type: "ficcao" },
  { title: "O GRANDE JOVEM W", asin: "B0GKJL9SDH", category: "Ficção", type: "ficcao" },
  { title: "O PENSAMENTO DO GRUPO", asin: "B0GHZN1GKZ", category: "Reflexão", type: "reflexao" },
  { title: "A MÁSCARA QUE O MUNDO ESCONDE", asin: "B0GGZG88FT", category: "Reflexão", type: "reflexao" }
];

const quotes = [
  { text: "Conhece-te a ti mesmo.", author: "SÓCRATES", source: "TRADIÇÃO DÉLFICA" },
  { text: "Penso, logo existo.", author: "RENÉ DESCARTES", source: "DISCURSO DO MÉTODO" },
  { text: "A vida não examinada não vale a pena ser vivida.", author: "SÓCRATES", source: "APOLOGIA DE SÓCRATES, DE PLATÃO" },
  { text: "Torna-te quem tu és.", author: "FRIEDRICH NIETZSCHE", source: "A GAIA CIÊNCIA" },
  { text: "A necessidade é a mãe da invenção.", author: "PLATÃO", source: "A REPÚBLICA" },
  { text: "Só sei que nada sei.", author: "SÓCRATES", source: "ATRIBUÍDA A SÓCRATES" },
  { text: "A sabedoria começa na reflexão.", author: "SÓCRATES", source: "ATRIBUÍDA A SÓCRATES" },
  { text: "Não podemos banhar-nos duas vezes no mesmo rio.", author: "HERÁCLITO", source: "FRAGMENTO 91" }
];

const grid = document.querySelector("#book-grid");
const searchInput = document.querySelector("#book-search");
const resultsLabel = document.querySelector("#results-label");
const emptyState = document.querySelector("#empty-state");
const filterButtons = [...document.querySelectorAll(".filter-button")];
let activeFilter = "todos";

function amazonCoverUrl(asin, highResolution) {
  const imageVariant = highResolution ? ".01.LZZZZZZZ.jpg" : ".01._SY500_.jpg";
  return `https://m.media-amazon.com/images/P/${asin}${imageVariant}`;
}

function renderBooks() {
  const search = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const visibleBooks = books.filter((book) => {
    const matchesSearch = book.title.toLocaleLowerCase("pt-BR").includes(search);
    return matchesSearch && (activeFilter === "todos" || book.type === activeFilter);
  });

  grid.innerHTML = visibleBooks.map((book, index) => {
    const productUrl = `https://www.amazon.com.br/dp/${book.asin}`;
    const coverUrl = amazonCoverUrl(book.asin, true);
    const fallbackCoverUrl = amazonCoverUrl(book.asin, false);
    return `
      <article class="book-card" style="animation-delay:${Math.min(index, 8) * 35}ms">
        <a class="book-cover-frame" href="${productUrl}" target="_blank" rel="noopener noreferrer" aria-label="Ver ${book.title} na Amazon">
          <img class="book-cover" src="${coverUrl}" data-fallback="${fallbackCoverUrl}" alt="Capa de ${book.title}" loading="lazy">
        </a>
        <div class="book-info">
          <span class="book-category">${book.category}</span>
          <h3 class="book-title">${book.title}</h3>
          <a class="book-buy" href="${productUrl}" target="_blank" rel="noopener noreferrer"><span>Ver na Amazon</span><span aria-hidden="true">↗</span></a>
        </div>
      </article>`;
  }).join("");

  grid.querySelectorAll(".book-cover").forEach((image) => {
    image.addEventListener("error", () => {
      if (image.dataset.fallback && image.src !== image.dataset.fallback) {
        image.src = image.dataset.fallback;
      }
    }, { once: true });
  });

  resultsLabel.textContent = `${visibleBooks.length} ${visibleBooks.length === 1 ? "livro encontrado" : "livros encontrados"}`;
  emptyState.hidden = visibleBooks.length > 0;
  grid.hidden = visibleBooks.length === 0;
}

searchInput.addEventListener("input", renderBooks);
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle("is-active", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    renderBooks();
  });
});
renderBooks();

const featuredLink = document.querySelector(".hero-cover-link");
const featuredCover = document.querySelector(".hero-cover");
const featuredNumber = document.querySelector("#featured-number");
const featuredTitle = document.querySelector("#featured-title");
const featuredTimer = document.querySelector("#featured-timer");
const featuredArt = document.querySelector(".hero-art");
let featuredIndex = books.findIndex((book) => book.asin === "B0GX34T5W7");
let featuredImageRequest = 0;
let nextFeaturedChange = Date.now() + 120000;

function setFeaturedBook(index) {
  featuredIndex = (index + books.length) % books.length;
  const book = books[featuredIndex];
  const productUrl = `https://www.amazon.com.br/dp/${book.asin}`;
  const requestId = ++featuredImageRequest;

  featuredLink.href = productUrl;
  featuredLink.setAttribute("aria-label", `Ver ${book.title} na Amazon`);
  featuredArt.setAttribute("aria-label", `Destaque para o livro ${book.title}`);
  featuredCover.alt = `Capa de ${book.title}`;
  featuredCover.onerror = () => {
    if (requestId !== featuredImageRequest) return;
    featuredCover.onerror = null;
    featuredCover.src = amazonCoverUrl(book.asin, false);
  };
  featuredCover.src = amazonCoverUrl(book.asin, true);
  featuredNumber.textContent = `${String(featuredIndex + 1).padStart(2, "0")} / ${String(books.length).padStart(2, "0")}`;
  featuredTitle.textContent = book.title;
  nextFeaturedChange = Date.now() + 120000;
}

function updateFeaturedTimer() {
  const remaining = Math.max(0, nextFeaturedChange - Date.now());
  const minutes = String(Math.floor(remaining / 60000)).padStart(2, "0");
  const seconds = String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0");
  featuredTimer.textContent = `Próxima troca em ${minutes}:${seconds}`;
}

document.querySelector("#featured-next").addEventListener("click", () => {
  setFeaturedBook(featuredIndex + 1);
  updateFeaturedTimer();
});
setFeaturedBook(featuredIndex);
updateFeaturedTimer();
window.setInterval(() => {
  if (Date.now() >= nextFeaturedChange) {
    setFeaturedBook(featuredIndex + 1);
  }
  updateFeaturedTimer();
}, 1000);

const quoteText = document.querySelector("#quote-text");
const quoteAuthor = document.querySelector("#quote-author");
const quoteCounter = document.querySelector("#quote-counter");
const quoteProgress = document.querySelector("#quote-progress");
let currentQuote = 0;

function showQuote(index) {
  currentQuote = (index + quotes.length) % quotes.length;
  const quote = quotes[currentQuote];
  quoteText.classList.add("is-changing");
  window.setTimeout(() => {
    quoteText.textContent = quote.text;
    quoteAuthor.innerHTML = `${quote.author} <span>•</span> ${quote.source}`;
    quoteCounter.innerHTML = `${String(currentQuote + 1).padStart(2, "0")} <i>/ ${String(quotes.length).padStart(2, "0")}</i>`;
    quoteProgress.style.width = `${((currentQuote + 1) / quotes.length) * 100}%`;
    quoteText.classList.remove("is-changing");
  }, 160);
}

document.querySelector("#quote-prev").addEventListener("click", () => showQuote(currentQuote - 1));
document.querySelector("#quote-next").addEventListener("click", () => showQuote(currentQuote + 1));
showQuote(0);

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

function setMenuOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  navigation.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

document.querySelector("#current-year").textContent = new Date().getFullYear();