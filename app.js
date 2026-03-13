import { products as baseProducts } from "./products_apvma.js";

const SAFETY_STATEMENT = "Always follow the APVMA-approved product label instructions for correct application rates, safety directions, PPE, restraints, and withholding periods.";
const OVERRIDES_KEY = "ag-knowledge-overrides";

// Problem → product codes (agriculture intelligence: weeds, pests, diseases)
// Maps to codes in RAW_PRODUCTS / products_apvma.js
const PROBLEM_MAP = {
  capeweed: ["KAMBA-M-5", "KAMBA-M-20", "CONCUSSION-5", "CRUCIAL-20", "ROUNDU-ULTRMAX-20", "GLYP450-20", "SLASHE-1", "SLASHE-5", "SLASHE-20", "ASSOCIA-METS-500", "24DB-20", "MCPA-750-20"],
  thistles: ["CRUCIAL-20", "ROUNDU-ULTRMAX-20", "GLYP450-20", "KAMBA-M-5", "KAMBA-M-20", "CONCUSSION-5", "MCPA-750-20", "24DB-20", "SLASHE-1", "SLASHE-5", "SLASHE-20", "ASSOCIA-METS-500", "GRAZON-EXT-1", "GRAZON-EXT-5"],
  "powdery mildew": ["MIC-15", "OCP-ECOSULPHUR-10", "MIL-MAN-20", "BOTECTOR-1", "SCA-SC600-10", "SCA-600-5", "BELANTY-10", "AGENT-PROLECTUS-10"],
  mildew: ["MIC-15", "OCP-ECOSULPHUR-10", "MIL-MAN-20", "BOTECTOR-1", "SCA-SC600-10", "SCA-600-5", "BELANTY-10"],
  slugs: ["ECOSHS-25", "METAREX-10", "TRANSCEND-25"],
  snails: ["ECOSHS-25", "METAREX-10", "TRANSCEND-25"],
  ants: ["VAN-PRO-325", "SYNERGY-ANT-200"],
  mites: ["SPOTL-PLUS-5", "ENTRUST-1", "AZAMAX-1", "AZAMAX-5", "MIGIWA-5", "MIGIWA-1"],
  lice: ["SPOTL-PLUS-5", "ENTRUST-1", "AZAMAX-1", "AZAMAX-5"],
  glyphosate: ["CRUCIAL-20", "ROUNDU-ULTRMAX-20", "GLYP450-20", "CONCUSSION-5", "NEXUS-CO-20", "ECOPROTECTOR-20", "CLETH-360-20", "DESIGNER-10", "SLASHE-1", "SLASHE-5", "SLASHE-20"],
  roundup: ["ROUNDU-ULTRMAX-20", "CRUCIAL-20", "GLYP450-20", "CONCUSSION-5"],
  kamba: ["KAMBA-M-5", "KAMBA-M-20"],
  concussion: ["CONCUSSION-5"],
};

let overrides = {};
let mergedProducts = [];
let codeToProduct = new Map();
let selectedCategory = "";
let fuse = null;
let editMode = false;

function loadOverrides() {
  try {
    const s = localStorage.getItem(OVERRIDES_KEY);
    overrides = s ? JSON.parse(s) : {};
  } catch {
    overrides = {};
  }
  updateMergedProducts();
  fetch("knowledgeOverrides.json")
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(data => {
      overrides = { ...data, ...overrides };
      updateMergedProducts();
    })
    .catch(() => {});
}

function saveOverrides() {
  localStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));
  const blob = new Blob([JSON.stringify(overrides, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "knowledgeOverrides.json";
  a.click();
  URL.revokeObjectURL(a.href);
  updateMergedProducts();
}

function updateMergedProducts() {
  mergedProducts = baseProducts.map(p => {
    const o = overrides[p.code];
    if (!o) return { ...p };
    return {
      ...p,
      name: o.name !== undefined ? o.name : p.name,
      productType: o.productType !== undefined ? o.productType : p.productType,
      supplier: o.supplier !== undefined ? o.supplier : p.supplier,
      description: o.description !== undefined ? o.description : p.description,
      questions: o.questions !== undefined ? o.questions : p.questions,
    };
  });
  codeToProduct = new Map(mergedProducts.map(p => [p.code.toUpperCase(), p]));
  if (fuse !== null) initFuse();
}

function initFuse() {
  if (typeof Fuse === "undefined") return;
  fuse = new Fuse(mergedProducts, {
    keys: [
      { name: "name", weight: 0.35 },
      { name: "code", weight: 0.25 },
      { name: "category", weight: 0.2 },
      { name: "supplier", weight: 0.1 },
      { name: "productType", weight: 0.1 },
    ],
    threshold: 0.4,
    includeScore: true,
  });
}

function getProblemProducts(term) {
  const t = term.toLowerCase().trim();
  const seen = new Set();
  const result = [];
  for (const [problem, codes] of Object.entries(PROBLEM_MAP)) {
    if (problem.includes(t) || t.includes(problem)) {
      for (const code of codes) {
        const p = codeToProduct.get(code.toUpperCase());
        if (p && !seen.has(p.code)) {
          seen.add(p.code);
          result.push(p);
        }
      }
    }
  }
  return result;
}

function fuzzySearch(term) {
  if (!term) return mergedProducts;
  if (!fuse) {
    const t = term.toLowerCase();
    return mergedProducts.filter(p =>
      (p.code || "").toLowerCase().includes(t) ||
      (p.name || "").toLowerCase().includes(t) ||
      (p.category || "").toLowerCase().includes(t) ||
      (p.supplier || "").toLowerCase().includes(t) ||
      (p.productType || "").toLowerCase().includes(t)
    );
  }
  const results = fuse.search(term);
  return results.map(r => r.item);
}

function escapeHtml(str) {
  if (!str) return "";
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function getCategories() {
  const set = new Set(mergedProducts.map(p => p.category).filter(Boolean));
  return ["", ...Array.from(set).sort()];
}

function renderCategories() {
  const bar = document.getElementById("category-bar");
  bar.innerHTML = "";
  getCategories().forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "cat-btn" + (cat === selectedCategory ? " active" : "");
    btn.textContent = cat || "All";
    btn.addEventListener("click", () => {
      selectedCategory = cat;
      bar.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      filterAndDisplay();
    });
    bar.appendChild(btn);
  });
}

function filterAndDisplay() {
  const term = (document.getElementById("search").value || "").trim();
  let list;

  if (!term) {
    list = mergedProducts;
  } else {
    const problemProducts = getProblemProducts(term);
    const fuzzyProducts = fuzzySearch(term);
    const merged = new Map();
    problemProducts.forEach(p => merged.set(p.code, p));
    fuzzyProducts.forEach(p => merged.set(p.code, p));
    list = Array.from(merged.values());
  }

  if (selectedCategory) {
    list = list.filter(p => p.category === selectedCategory);
  }

  displayProducts(list);
}

function displayProducts(list) {
  const results = document.getElementById("results");
  const empty = document.getElementById("empty-state");
  results.innerHTML = "";

  if (list.length === 0) {
    empty.classList.remove("hidden");
    empty.querySelector("p").textContent = "No products found.";
  } else {
    empty.classList.add("hidden");
    list.forEach(p => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <strong>${escapeHtml(p.name || p.code)}</strong>
        <span class="code">${escapeHtml(p.code || "—")}</span>
        ${p.category ? `<span class="cat-tag">${escapeHtml(p.category)}</span>` : ""}
        ${p.supplier ? `<span class="supplier-tag">${escapeHtml(p.supplier)}</span>` : ""}
      `;
      card.addEventListener("click", () => openProduct(p));
      results.appendChild(card);
    });
  }
}

function openProduct(product) {
  editMode = false;
  document.getElementById("product-view").classList.remove("hidden");
  document.getElementById("main-view").classList.add("hidden");
  document.getElementById("product-read").classList.remove("hidden");
  document.getElementById("product-edit").classList.add("hidden");
  document.getElementById("edit-product-btn").classList.remove("hidden");
  document.getElementById("save-edit-btn").classList.add("hidden");
  document.getElementById("cancel-edit-btn").classList.add("hidden");

  document.getElementById("product-title").textContent = product.name || product.code;
  document.getElementById("product-code").textContent = product.code || "—";
  document.getElementById("product-category").textContent = product.category || "—";
  document.getElementById("product-supplier").textContent = product.supplier || "—";
  document.getElementById("product-type").textContent = product.productType || "—";
  document.getElementById("product-description").textContent = product.description || "—";

  const qContainer = document.getElementById("common-questions");
  qContainer.innerHTML = "";
  const questions = product.questions || [];
  questions.forEach(item => {
    const qa = document.createElement("div");
    qa.className = "qa-block";
    const qText = item.q ?? item.question ?? "";
    const aText = item.a ?? item.answer ?? "";
    qa.innerHTML = `
      <p class="question">${escapeHtml(qText)}</p>
      <p class="answer">${escapeHtml(aText)}</p>
    `;
    qContainer.appendChild(qa);
  });

  window.currentProduct = product;
}

function enterEditMode() {
  const product = window.currentProduct;
  if (!product) return;
  editMode = true;
  document.getElementById("product-read").classList.add("hidden");
  document.getElementById("product-edit").classList.remove("hidden");
  document.getElementById("edit-product-btn").classList.add("hidden");
  document.getElementById("save-edit-btn").classList.remove("hidden");
  document.getElementById("cancel-edit-btn").classList.remove("hidden");

  const o = overrides[product.code] || {};
  document.getElementById("edit-name").value = o.name !== undefined ? o.name : product.name || "";
  document.getElementById("edit-productType").value = o.productType !== undefined ? o.productType : product.productType || "";
  document.getElementById("edit-supplier").value = o.supplier !== undefined ? o.supplier : product.supplier || "";
  document.getElementById("edit-description").value = o.description !== undefined ? o.description : product.description || "";

  const qList = document.getElementById("edit-questions-list");
  qList.innerHTML = "";
  const questions = o.questions !== undefined ? o.questions : product.questions || [];
  questions.forEach((item, i) => {
    const qText = item.q ?? item.question ?? "";
    const aText = item.a ?? item.answer ?? "";
    qList.appendChild(createQuestionRow(qText, aText, i));
  });
}

function createQuestionRow(qVal, aVal, index) {
  const row = document.createElement("div");
  row.className = "edit-qa-row";
  row.dataset.index = String(index);
  row.innerHTML = `
    <input type="text" class="edit-q" placeholder="Question" value="${escapeHtml(qVal)}">
    <textarea class="edit-a" placeholder="Answer" rows="2">${escapeHtml(aVal)}</textarea>
    <button type="button" class="btn-remove-qa" aria-label="Remove">×</button>
  `;
  row.querySelector(".btn-remove-qa").addEventListener("click", () => row.remove());
  return row;
}

function exitEditMode() {
  editMode = false;
  document.getElementById("product-read").classList.remove("hidden");
  document.getElementById("product-edit").classList.add("hidden");
  document.getElementById("edit-product-btn").classList.remove("hidden");
  document.getElementById("save-edit-btn").classList.add("hidden");
  document.getElementById("cancel-edit-btn").classList.add("hidden");
  openProduct(window.currentProduct);
}

function saveEdit() {
  const product = window.currentProduct;
  if (!product) return;

  overrides[product.code] = {
    name: document.getElementById("edit-name").value.trim() || undefined,
    productType: document.getElementById("edit-productType").value.trim() || undefined,
    supplier: document.getElementById("edit-supplier").value.trim() || undefined,
    description: document.getElementById("edit-description").value.trim() || undefined,
    questions: [],
  };

  const rows = document.querySelectorAll(".edit-qa-row");
  rows.forEach(row => {
    const q = row.querySelector(".edit-q").value.trim();
    const a = row.querySelector(".edit-a").value.trim();
    if (q || a) {
      overrides[product.code].questions.push({ q: q || "", a: a || "" });
    }
  });

  if (Object.keys(overrides[product.code]).every(k => {
    const v = overrides[product.code][k];
    return v === undefined || (Array.isArray(v) && v.length === 0);
  })) {
    delete overrides[product.code];
  }

  saveOverrides();
  const merged = codeToProduct.get(product.code.toUpperCase());
  if (merged) window.currentProduct = merged;
  exitEditMode();
}

function addQuestion() {
  const qList = document.getElementById("edit-questions-list");
  const index = qList.querySelectorAll(".edit-qa-row").length;
  qList.appendChild(createQuestionRow("", "", index));
}

function closeProduct() {
  document.getElementById("product-view").classList.add("hidden");
  document.getElementById("main-view").classList.remove("hidden");
  filterAndDisplay();
}

document.addEventListener("DOMContentLoaded", () => {
  loadOverrides();

  document.getElementById("search").addEventListener("input", filterAndDisplay);
  document.getElementById("back-btn").addEventListener("click", closeProduct);
  document.getElementById("edit-product-btn").addEventListener("click", enterEditMode);
  document.getElementById("save-edit-btn").addEventListener("click", saveEdit);
  document.getElementById("cancel-edit-btn").addEventListener("click", exitEditMode);
  document.getElementById("add-question-btn").addEventListener("click", addQuestion);

  renderCategories();
  filterAndDisplay();
});
