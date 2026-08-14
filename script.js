const storageKey = "red-enlaces-progress";

const state = {
  completed: new Set(),
  ionicStep: 1,
};

const safeStorage = {
  read() {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || "{}");
    } catch {
      return {};
    }
  },
  write(value) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(value));
    } catch {
      // The resource remains fully usable when storage is unavailable.
    }
  },
};

const savedState = safeStorage.read();
if (Array.isArray(savedState.completed)) {
  state.completed = new Set(savedState.completed);
}

function persistProgress() {
  safeStorage.write({ completed: [...state.completed] });
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("visible"), 2800);
}

function markCompleted(section) {
  if (!state.completed.has(section)) {
    state.completed.add(section);
    persistProgress();
    showToast("Estación completada. Tu progreso quedó guardado.");
  }
  updateRouteProgress();
}

function updateRouteProgress() {
  document.querySelectorAll(".route-sidebar [data-section-link]").forEach((link) => {
    link.classList.toggle("completed", state.completed.has(link.dataset.sectionLink));
  });
  const label = document.querySelector("#route-progress-label");
  label.textContent = `${state.completed.size} de 4 estaciones`;
}

function setupReadingProgress() {
  const progress = document.querySelector("#reading-progress");
  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
    progress.style.transform = `scaleX(${percentage / 100})`;
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

function setupSectionTracking() {
  const sections = document.querySelectorAll(".observed-section");
  const links = document.querySelectorAll("[data-section-link]");
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;

      links.forEach((link) => {
        link.classList.toggle("active", link.dataset.sectionLink === visible.target.id);
      });
    },
    { rootMargin: "-20% 0px -58% 0px", threshold: [0.05, 0.2, 0.5] },
  );
  sections.forEach((section) => observer.observe(section));
}

function setupHero() {
  const captions = {
    ionico: "Iónico: un electrón pasa del sodio al cloro y aparecen cargas opuestas.",
    covalente: "Covalente: dos átomos alcanzan estabilidad al compartir electrones.",
    metalico: "Metálico: los electrones circulan por una red completa de cationes.",
  };
  const caption = document.querySelector("#preview-caption");
  document.querySelectorAll("[data-preview]").forEach((button) => {
    button.addEventListener("click", () => {
      caption.textContent = captions[button.dataset.preview];
    });
  });

  const route = document.querySelector("#learning-route");
  const routeButton = document.querySelector("#show-route");
  routeButton.addEventListener("click", () => {
    route.hidden = !route.hidden;
    routeButton.setAttribute("aria-expanded", String(!route.hidden));
    routeButton.textContent = route.hidden ? "Ver qué aprenderé" : "Ocultar objetivos";
  });
  document.querySelector("#close-route").addEventListener("click", () => {
    route.hidden = true;
    routeButton.setAttribute("aria-expanded", "false");
    routeButton.textContent = "Ver qué aprenderé";
    routeButton.focus();
  });
}

const ionicSteps = [
  {
    title: "El sodio puede ceder",
    text: "Su configuración [Ne]3s¹ deja un único electrón de valencia. Al perderlo, alcanza una configuración estable y se convierte en Na⁺.",
  },
  {
    title: "El cloro necesita recibir",
    text: "Con [Ne]3s²3p⁵, al cloro le falta un electrón para completar el octeto. Al ganarlo, forma el anión Cl⁻.",
  },
  {
    title: "La diferencia impulsa la transferencia",
    text: "La diferencia de electronegatividad es 2,23. El electrón se transfiere desde el sodio hacia el cloro.",
  },
  {
    title: "Las cargas construyen una red",
    text: "Na⁺ y Cl⁻ se atraen electrostáticamente. Muchos pares se organizan en una red cristalina sólida, rígida y estable.",
  },
];

function setupIonicStepper() {
  const simulation = document.querySelector("#ionic-simulation");
  const count = document.querySelector("#ionic-step-count");
  const title = document.querySelector("#ionic-step-title");
  const text = document.querySelector("#ionic-step-text");
  const previous = document.querySelector("#ionic-prev");
  const next = document.querySelector("#ionic-next");

  const render = () => {
    const content = ionicSteps[state.ionicStep - 1];
    simulation.dataset.step = state.ionicStep;
    count.textContent = `Paso ${state.ionicStep} de 4`;
    title.textContent = content.title;
    text.textContent = content.text;
    previous.disabled = state.ionicStep === 1;
    next.textContent = state.ionicStep === 4 ? "Reiniciar modelo" : "Siguiente paso";
  };

  previous.addEventListener("click", () => {
    state.ionicStep = Math.max(1, state.ionicStep - 1);
    render();
  });
  next.addEventListener("click", () => {
    state.ionicStep = state.ionicStep === 4 ? 1 : state.ionicStep + 1;
    render();
  });
  render();
}

function setupCrystalModel() {
  const readout = document.querySelector("#crystal-readout");
  const content = {
    cation: ["Catión Na⁺", "Ion positivo formado cuando el sodio pierde un electrón."],
    anion: ["Anión Cl⁻", "Ion negativo formado cuando el cloro gana un electrón."],
    structure: [
      "Red cristalina",
      "Estructura tridimensional rígida que maximiza la atracción entre iones opuestos; explica la dureza y fragilidad.",
    ],
  };

  document.querySelectorAll("[data-crystal]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-crystal]").forEach((node) => node.classList.remove("selected"));
      button.classList.add("selected");
      const [title, text] = content[button.dataset.crystal];
      readout.innerHTML = `<strong>${title}</strong><span>${text}</span>`;
    });
  });
}

const quizFeedback = {
  ionic: {
    correct: "Correcto. La energía térmica debe vencer las intensas atracciones electrostáticas que mantienen unidos los iones.",
    incorrect: "Revisa la red cristalina: su punto de fusión depende de la atracción entre cargas, no del peso, electrones libres o conducción de calor.",
  },
  covalent: {
    correct: "Correcto. Los polos parciales del agua interactúan con Na⁺ y Cl⁻, los rodean y los separan de la red.",
    incorrect: "Revisa la polaridad. La disolución depende de interacciones compatibles, no de la densidad, viscosidad o fuerza intramolecular.",
  },
  metallic: {
    correct: "Correcto. La conducción requiere portadores móviles; en el metal sólido son los electrones deslocalizados.",
    incorrect: "Revisa el mar de electrones. Los cationes permanecen fijos y los átomos están compactos; la solubilidad no explica la conducción sólida.",
  },
};

function setupQuizzes() {
  document.querySelectorAll(".knowledge-check").forEach((quiz) => {
    const button = quiz.querySelector(".check-button");
    const feedback = quiz.querySelector(".feedback");
    const quizName = quiz.dataset.quiz;

    button.addEventListener("click", () => {
      const selected = quiz.querySelector("input:checked");
      feedback.className = "feedback visible";
      if (!selected) {
        feedback.classList.add("incorrect");
        feedback.textContent = "Selecciona una respuesta antes de comprobar.";
        return;
      }

      const correct = selected.value === "b";
      feedback.classList.add(correct ? "correct" : "incorrect");
      feedback.textContent = correct ? quizFeedback[quizName].correct : quizFeedback[quizName].incorrect;
      if (correct) markCompleted(quizName === "metallic" ? "metalico" : quizName === "covalent" ? "covalente" : "ionico");
    });
  });
}

function setupPolaritySlider() {
  const slider = document.querySelector("#polarity-slider");
  const visual = document.querySelector("#polarity-visual");
  const title = document.querySelector("#polarity-title");
  const text = document.querySelector("#polarity-text");
  const update = () => {
    const polar = Number(slider.value) >= 50;
    visual.classList.toggle("polar", polar);
    title.textContent = polar ? "Compartición desigual" : "Compartición equitativa";
    text.textContent = polar
      ? "En H₂O, el oxígeno atrae con mayor fuerza los electrones. Aparece δ⁻ en O y δ⁺ en H: la molécula forma un dipolo."
      : "En O₂, ambos átomos tienen la misma electronegatividad. La nube electrónica se distribuye simétricamente y no aparecen polos de carga.";
  };
  slider.addEventListener("input", update);
  update();
}

function setupSequence() {
  const list = document.querySelector("#sequence-list");
  const status = document.querySelector("#sequence-status");
  const check = document.querySelector("#check-sequence");

  const updateButtons = () => {
    [...list.children].forEach((item, index, items) => {
      item.querySelector('[data-move="up"]').disabled = index === 0;
      item.querySelector('[data-move="down"]').disabled = index === items.length - 1;
    });
  };

  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-move]");
    if (!button) return;
    const item = button.closest("li");
    if (button.dataset.move === "up" && item.previousElementSibling) {
      list.insertBefore(item, item.previousElementSibling);
    }
    if (button.dataset.move === "down" && item.nextElementSibling) {
      list.insertBefore(item.nextElementSibling, item);
    }
    list.parentElement.classList.remove("solved");
    status.textContent = "Orden modificado, falta verificar";
    updateButtons();
  });

  check.addEventListener("click", () => {
    const order = [...list.children].map((item) => Number(item.dataset.order));
    const solved = order.every((value, index) => value === index + 1);
    list.parentElement.classList.toggle("solved", solved);
    status.textContent = solved
      ? "Orden correcto: ΔEN = 0,96, enlace polar"
      : "Aún no. Primero obtén los datos y luego calcula.";
  });
  updateButtons();
}

function setupMetalModel() {
  const model = document.querySelector("#metal-model");
  const toggle = document.querySelector("#toggle-electrons");
  const motionNote = document.querySelector(".motion-note");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const title = document.querySelector("#metal-info-title");
  const text = document.querySelector("#metal-info-text");
  const content = {
    ion: [
      "Cationes en posiciones ordenadas",
      "Cada esfera representa el núcleo y los electrones internos con carga positiva neta. Estas partículas vibran, pero conservan su posición en la red.",
    ],
    electron: [
      "Electrones que pertenecen a toda la red",
      "Los electrones de valencia se desplazan libremente y actúan como pegamento electrostático entre los cationes.",
    ],
  };

  document.querySelectorAll("[data-metal-info]").forEach((button) => {
    button.addEventListener("click", () => {
      [title.textContent, text.textContent] = content[button.dataset.metalInfo];
    });
  });

  if (prefersReducedMotion) {
    toggle.textContent = "Activar movimiento";
  }

  toggle.addEventListener("click", () => {
    if (prefersReducedMotion && !model.classList.contains("motion-enabled")) {
      model.classList.add("motion-enabled");
      motionNote.textContent = "Movimiento activado manualmente. Puedes pausarlo cuando quieras.";
      toggle.textContent = "Pausar electrones";
      return;
    }

    const paused = model.classList.toggle("paused");
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.textContent = paused ? "Reanudar electrones" : "Pausar electrones";
  });
}

const propertyContent = {
  conductivity: {
    title: "La carga encuentra un camino",
    text: "Los electrones deslocalizados se desplazan en respuesta a un campo eléctrico y transportan carga a través del metal.",
    className: "conductivity-demo",
    particles: "<i></i><i></i><i></i><i></i><i></i>",
  },
  malleability: {
    title: "Las capas pueden deslizarse",
    text: "Al aplicar una fuerza, las capas de cationes cambian de posición sin perder la atracción con el mar de electrones.",
    className: "malleability-demo",
    particles: "",
  },
  shine: {
    title: "La luz se absorbe y se reemite",
    text: "Los electrones móviles responden de inmediato a los fotones y producen el brillo característico de una superficie metálica.",
    className: "shine-demo",
    particles: "",
  },
};

function setupProperties() {
  const panelTitle = document.querySelector("#property-title");
  const panelText = document.querySelector("#property-text");
  const demo = document.querySelector("#property-demo");
  const tabs = document.querySelectorAll("[data-property]");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
      const selected = propertyContent[tab.dataset.property];
      panelTitle.textContent = selected.title;
      panelText.textContent = selected.text;
      demo.className = `property-demo ${selected.className}`;
      demo.innerHTML = selected.particles;
    });
  });
}

function setupComparisonTable() {
  const columns = { ionic: 2, covalent: 3, metallic: 4 };
  document.querySelectorAll("[data-column]").forEach((button) => {
    button.addEventListener("click", () => {
      const index = columns[button.dataset.column];
      const cells = document.querySelectorAll(".comparison-table th, .comparison-table td");
      const alreadyHighlighted = [...cells].some(
        (cell) => cell.cellIndex === index - 1 && cell.classList.contains("highlighted"),
      );
      cells.forEach((cell) => cell.classList.remove("highlighted"));
      document.querySelectorAll("[data-column] span").forEach((span) => (span.textContent = "+"));
      if (!alreadyHighlighted) {
        cells.forEach((cell) => {
          if (cell.cellIndex === index - 1) cell.classList.add("highlighted");
        });
        button.querySelector("span").textContent = "−";
      }
    });
  });
}

const predictions = {
  ionic: ["I", "Probablemente iónico: en agua, la red puede separarse en cationes y aniones móviles."],
  covalent: ["C", "Probablemente covalente: los átomos permanecen unidos en moléculas con identidad propia."],
  metallic: ["M", "Probablemente metálico: los electrones deslocalizados transportan carga incluso en el sólido."],
};

function setupPredictionTool() {
  const result = document.querySelector("#prediction-result");
  document.querySelectorAll("[data-prediction]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-prediction]").forEach((item) => item.classList.remove("selected"));
      button.classList.add("selected");
      const [symbol, text] = predictions[button.dataset.prediction];
      result.querySelector("span").textContent = symbol;
      result.querySelector("p").textContent = text;
    });
  });
}

function setupSelfCheck() {
  const checklist = document.querySelector("#self-checklist");
  const inputs = checklist.querySelectorAll("input");
  const fill = document.querySelector("#completion-fill");
  const text = document.querySelector("#completion-text");
  const update = () => {
    const checked = checklist.querySelectorAll("input:checked").length;
    fill.style.transform = `scaleX(${checked / inputs.length})`;
    text.textContent = `${checked} de ${inputs.length}`;
    if (checked === inputs.length) markCompleted("sintesis");
  };
  inputs.forEach((input) => input.addEventListener("change", update));
  update();
}

function setupGlossary() {
  const dialog = document.querySelector("#glossary-dialog");
  const search = document.querySelector("#glossary-search");
  const articles = document.querySelectorAll("#glossary-list article");
  const empty = document.querySelector("#empty-search");

  document.querySelectorAll(".glossary-trigger").forEach((button) => {
    button.addEventListener("click", () => {
      dialog.showModal();
      window.setTimeout(() => search.focus(), 0);
    });
  });

  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    const outside =
      event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) dialog.close();
  });

  search.addEventListener("input", () => {
    const term = search.value.toLocaleLowerCase("es").trim();
    let visible = 0;
    articles.forEach((article) => {
      const matches = article.dataset.term.includes(term) || article.textContent.toLocaleLowerCase("es").includes(term);
      article.hidden = !matches;
      if (matches) visible += 1;
    });
    empty.hidden = visible !== 0;
  });

  dialog.addEventListener("close", () => {
    search.value = "";
    articles.forEach((article) => (article.hidden = false));
    empty.hidden = true;
  });
}

setupReadingProgress();
setupSectionTracking();
setupHero();
setupIonicStepper();
setupCrystalModel();
setupQuizzes();
setupPolaritySlider();
setupSequence();
setupMetalModel();
setupProperties();
setupComparisonTable();
setupPredictionTool();
setupSelfCheck();
setupGlossary();
updateRouteProgress();
