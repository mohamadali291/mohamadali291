// Lab Analyzer - script.js
// Last Updated: 18-Oct-2025

const tests = [
  { name: "Hemoglobin", category: "Hematology", normalRange: "12 – 16 g/dL", definition: "Oxygen-carrying protein in RBCs.", consequences: "Low = anemia; High = dehydration/polycythemia." },
  { name: "Hematocrit", category: "Hematology", normalRange: "37 – 52 %", definition: "Percent of blood composed of RBCs.", consequences: "Low = anemia; High = dehydration." },
  { name: "RBC Count", category: "Hematology", normalRange: "4.2 – 5.9 M/µL", definition: "Number of red blood cells.", consequences: "Low = anemia; High = dehydration." },
  { name: "WBC (White Blood Cells)", category: "Hematology", normalRange: "4.0 – 11.0 K/µL", definition: "Cells that fight infection.", consequences: "Low = infection risk; High = infection/inflammation." },
  { name: "Platelets", category: "Hematology", normalRange: "150 – 450 K/µL", definition: "Cells involved in clotting.", consequences: "Low = bleeding risk; High = clot risk." },
  { name: "MCV", category: "Hematology", normalRange: "80 – 100 fL", definition: "Average RBC size.", consequences: "Low = iron deficiency; High = B12/folate deficiency." },
  { name: "MCH", category: "Hematology", normalRange: "27 – 33 pg", definition: "Average hemoglobin/RBC.", consequences: "Abnormal in various anemias." },
  { name: "MCHC", category: "Hematology", normalRange: "32 – 36 g/dL", definition: "Hemoglobin concentration in RBCs.", consequences: "Low = hypochromia." },
  { name: "RDW", category: "Hematology", normalRange: "11.5 – 14.5 %", definition: "Variation in RBC size.", consequences: "High = mixed anemias." },
  { name: "Neutrophils (%)", category: "Hematology", normalRange: "40 – 75 %", definition: "Fight bacterial infections.", consequences: "Low = neutropenia; High = bacterial infection." },

  { name: "Lymphocytes (%)", category: "Hematology", normalRange: "20 – 45 %", definition: "Fight viral infections and adaptive immunity.", consequences: "Low = immunodef; High = viral infection." },
  { name: "Monocytes (%)", category: "Hematology", normalRange: "2 – 10 %", definition: "Phagocytic cells.", consequences: "High = chronic infection." },
  { name: "Eosinophils (%)", category: "Hematology", normalRange: "1 – 6 %", definition: "Allergy and parasite response.", consequences: "High = allergies/parasites." },
  { name: "Basophils (%)", category: "Hematology", normalRange: "0 – 2 %", definition: "Release histamine in allergy.", consequences: "High = allergic/myeloproliferative disease." },
  { name: "ESR", category: "Inflammation", normalRange: "0 – 20 mm/hr", definition: "Nonspecific inflammation marker.", consequences: "High = inflammation/infection." },
  { name: "CRP", category: "Inflammation", normalRange: "0 – 5 mg/L", definition: "Acute-phase inflammation marker.", consequences: "High = infection/inflammation." },
  { name: "Glucose (Fasting)", category: "Metabolic", normalRange: "70 – 100 mg/dL", definition: "Blood sugar after fasting.", consequences: "High = diabetes; Low = hypoglycemia." },
  { name: "HbA1c", category: "Metabolic", normalRange: "< 5.7 %", definition: "Average glucose last 2–3 months.", consequences: "High = diabetes/poor control." },
  { name: "Insulin", category: "Metabolic", normalRange: "2 – 25 µIU/mL", definition: "Regulates blood sugar.", consequences: "High = insulin resistance; Low = type 1 diabetes." },
  { name: "C-Peptide", category: "Metabolic", normalRange: "0.5 – 2.0 ng/mL", definition: "Marker of endogenous insulin production.", consequences: "Low = type 1 diabetes; High = insulinoma." },

  { name: "Urea (BUN)", category: "Renal", normalRange: "7 – 20 mg/dL", definition: "Kidney function marker.", consequences: "High = renal dysfunction/dehydration." },
  { name: "Creatinine", category: "Renal", normalRange: "0.6 – 1.3 mg/dL", definition: "Kidney filtration marker.", consequences: "High = impaired kidney function." },
  { name: "eGFR", category: "Renal", normalRange: "≥ 90 mL/min/1.73m²", definition: "Estimated kidney filtration.", consequences: "Low = reduced kidney function." },
  { name: "Uric Acid", category: "Metabolic", normalRange: "3.4 – 7.0 mg/dL", definition: "Purine metabolism product.", consequences: "High = gout/kidney stones." },
  { name: "Sodium", category: "Electrolytes", normalRange: "135 – 145 mmol/L", definition: "Fluid & nerve balance.", consequences: "Abnormal = neurologic/fluid issues." },
  { name: "Potassium", category: "Electrolytes", normalRange: "3.5 – 5.1 mmol/L", definition: "Heart & muscle function.", consequences: "Abnormal = arrhythmia risk." },
  { name: "Chloride", category: "Electrolytes", normalRange: "98 – 106 mmol/L", definition: "Acid-base and fluid balance.", consequences: "Abnormal = acid-base disorders." },
  { name: "Calcium (Serum)", category: "Minerals", normalRange: "8.5 – 10.5 mg/dL", definition: "Bone and neuromuscular function.", consequences: "Abnormal = cramps/stones/psychiatric." },
  { name: "Phosphate", category: "Minerals", normalRange: "2.5 – 4.5 mg/dL", definition: "Bone & energy metabolism.", consequences: "Abnormal = bone/kidney problems." },
  { name: "Magnesium", category: "Minerals", normalRange: "1.7 – 2.3 mg/dL", definition: "Neuromuscular function.", consequences: "Low = cramps; High = rare (renal)." },

  { name: "Total Protein", category: "Liver", normalRange: "6.0 – 8.3 g/dL", definition: "Albumin + globulins.", consequences: "Low = malnutrition; High = inflammation." },
  { name: "Albumin", category: "Liver", normalRange: "3.5 – 5.0 g/dL", definition: "Main liver protein.", consequences: "Low = liver disease/malnutrition." },
  { name: "Globulin", category: "Liver/Immunity", normalRange: "2.0 – 3.5 g/dL", definition: "Immune proteins.", consequences: "High = chronic infection/gammopathy." },
  { name: "Bilirubin Total", category: "Liver", normalRange: "0.1 – 1.2 mg/dL", definition: "Heme breakdown product.", consequences: "High = jaundice/biliary disease." },
  { name: "Bilirubin Direct", category: "Liver", normalRange: "0.0 – 0.3 mg/dL", definition: "Conjugated bilirubin.", consequences: "High = cholestasis/hepatic injury." },
  { name: "AST (SGOT)", category: "Liver", normalRange: "0 – 40 U/L", definition: "Liver/muscle enzyme.", consequences: "High = liver or muscle damage." },
  { name: "ALT (SGPT)", category: "Liver", normalRange: "0 – 45 U/L", definition: "Liver enzyme.", consequences: "High = liver injury." },
  { name: "ALP", category: "Liver/Bone", normalRange: "44 – 147 U/L", definition: "Alkaline phosphatase.", consequences: "High = cholestasis or bone disease." },
  { name: "GGT", category: "Liver", normalRange: "9 – 48 U/L", definition: "Biliary/liver enzyme.", consequences: "High = bile duct disease or alcohol." },
  { name: "LDH", category: "General", normalRange: "140 – 280 U/L", definition: "Tissue injury marker.", consequences: "High = hemolysis/tissue damage." },

  { name: "Amylase", category: "Pancreas", normalRange: "25 – 125 U/L", definition: "Pancreatic enzyme.", consequences: "High = pancreatitis." },
  { name: "Lipase", category: "Pancreas", normalRange: "10 – 140 U/L", definition: "Pancreatic enzyme.", consequences: "High = pancreatitis." },
  { name: "Cholesterol Total", category: "Lipid", normalRange: "< 200 mg/dL", definition: "Total cholesterol.", consequences: "High = cardiovascular risk." },
  { name: "HDL Cholesterol", category: "Lipid", normalRange: "> 40 mg/dL", definition: "Good cholesterol.", consequences: "Low = higher CV risk." },
  { name: "LDL Cholesterol", category: "Lipid", normalRange: "< 130 mg/dL", definition: "Bad cholesterol.", consequences: "High = atherosclerosis risk." },
  { name: "Triglycerides", category: "Lipid", normalRange: "< 150 mg/dL", definition: "Blood fats.", consequences: "High = metabolic syndrome risk." },
  { name: "VLDL", category: "Lipid", normalRange: "5 – 40 mg/dL", definition: "Very low-density lipoprotein.", consequences: "High = CV risk." },
  { name: "Apolipoprotein B", category: "Lipid", normalRange: "60 – 130 mg/dL", definition: "LDL particle protein.", consequences: "High = heart disease risk." },
  { name: "Apolipoprotein A1", category: "Lipid", normalRange: "120 – 160 mg/dL", definition: "HDL particle protein.", consequences: "Low = heart disease risk." },
  { name: "Lipoprotein(a)", category: "Lipid", normalRange: "< 30 mg/dL", definition: "Genetic CV risk factor.", consequences: "High = higher atherosclerosis risk." },

  { name: "TSH", category: "Thyroid", normalRange: "0.4 – 4.0 mIU/L", definition: "Thyroid stimulating hormone.", consequences: "Low = hyperthyroid; High = hypothyroid." },
  { name: "Free T4", category: "Thyroid", normalRange: "0.8 – 1.8 ng/dL", definition: "Free thyroxine.", consequences: "Abnormal = thyroid dysfunction." },
  { name: "Free T3", category: "Thyroid", normalRange: "2.3 – 4.2 pg/mL", definition: "Active thyroid hormone.", consequences: "Abnormal = thyroid dysfunction." },
  { name: "Anti-TPO", category: "Thyroid", normalRange: "Negative", definition: "Thyroid autoantibody.", consequences: "Positive = autoimmune thyroiditis." },
  { name: "TSI", category: "Thyroid", normalRange: "Negative", definition: "Stimulating immunoglobulin.", consequences: "Positive = Graves disease." },

  { name: "Testosterone", category: "Hormones", normalRange: "300 – 1000 ng/dL (male)", definition: "Androgen hormone.", consequences: "Abnormal = libido/fertility issues." },
  { name: "Estrogen (E2)", category: "Hormones", normalRange: "15 – 350 pg/mL (female)", definition: "Primary female hormone.", consequences: "Abnormal = cycle/pregnancy issues." },
  { name: "Progesterone", category: "Hormones", normalRange: "0.1 – 25 ng/mL", definition: "Supports luteal phase/pregnancy.", consequences: "Low = infertility; High = pregnancy." },
  { name: "LH", category: "Hormones", normalRange: "1 – 18 mIU/mL", definition: "Luteinizing hormone.", consequences: "Abnormal = reproductive axis dysfunction." },
  { name: "FSH", category: "Hormones", normalRange: "1 – 12 mIU/mL", definition: "Follicle stimulating hormone.", consequences: "Abnormal = fertility issues." },

  { name: "Prolactin", category: "Hormones", normalRange: "4 – 23 ng/mL", definition: "Stimulates milk production.", consequences: "High = pituitary adenoma; Low = rare." },
  { name: "Cortisol (AM)", category: "Adrenal", normalRange: "5 – 25 µg/dL", definition: "Stress hormone.", consequences: "High = Cushing's; Low = Addison's." },
  { name: "ACTH", category: "Adrenal", normalRange: "10 – 60 pg/mL", definition: "Pituitary hormone stimulating cortisol.", consequences: "Abnormal = adrenal/pituitary disorder." },
  { name: "DHEA-S", category: "Adrenal", normalRange: "35 – 430 µg/dL", definition: "Adrenal androgen.", consequences: "High = adrenal tumor/PCOS." },
  { name: "PTH", category: "Calcium", normalRange: "10 – 65 pg/mL", definition: "Parathyroid hormone regulating calcium.", consequences: "Abnormal = parathyroid disease." },

  { name: "Vitamin D (25-OH)", category: "Vitamins", normalRange: "30 – 100 ng/mL", definition: "Bone & immune health.", consequences: "Low = bone disease; High = toxicity." },
  { name: "Vitamin B12", category: "Vitamins", normalRange: "200 – 900 pg/mL", definition: "Nervous system & RBC formation.", consequences: "Low = anemia/neuropathy." },
  { name: "Folate (B9)", category: "Vitamins", normalRange: "3 – 17 ng/mL", definition: "DNA synthesis & RBC production.", consequences: "Low = megaloblastic anemia." },
  { name: "Vitamin A", category: "Vitamins", normalRange: "20 – 80 µg/dL", definition: "Vision & immunity.", consequences: "Low = night blindness; High = toxicity." },
  { name: "Vitamin E", category: "Vitamins", normalRange: "5 – 20 mg/L", definition: "Antioxidant.", consequences: "Low = neuro issues; High = bleeding risk." },

  { name: "Ferritin", category: "Iron", normalRange: "20 – 250 ng/mL", definition: "Iron stores.", consequences: "Low = iron deficiency; High = inflammation/overload." },
  { name: "Serum Iron", category: "Iron", normalRange: "50 – 170 µg/dL", definition: "Circulating iron.", consequences: "Abnormal = iron disorders." },
  { name: "TIBC", category: "Iron", normalRange: "240 – 450 µg/dL", definition: "Total iron binding capacity.", consequences: "High = iron deficiency." },
  { name: "Transferrin Saturation", category: "Iron", normalRange: "20 – 50 %", definition: "Percent transferrin bound to iron.", consequences: "Low = iron deficiency; High = overload." },

  { name: "PT (Prothrombin Time)", category: "Coagulation", normalRange: "11 – 13.5 sec", definition: "Extrinsic clotting time.", consequences: "High = bleeding risk." },
  { name: "INR", category: "Coagulation", normalRange: "0.8 – 1.2", definition: "Standardized PT.", consequences: "Abnormal = bleeding/clotting risk." },
  { name: "aPTT", category: "Coagulation", normalRange: "25 – 35 sec", definition: "Intrinsic clotting time.", consequences: "Abnormal = clotting disorder." },
  { name: "Fibrinogen", category: "Coagulation", normalRange: "200 – 400 mg/dL", definition: "Clotting protein.", consequences: "Low = bleeding; High = thrombosis risk." },
  { name: "D-Dimer", category: "Coagulation", normalRange: "< 0.5 µg/mL", definition: "Fibrin degradation product.", consequences: "High = possible clot (DVT/PE)." },

  { name: "Troponin I", category: "Cardiac", normalRange: "< 0.04 ng/mL", definition: "Heart injury marker.", consequences: "High = myocardial infarction." },
  { name: "CK-MB", category: "Cardiac", normalRange: "0 – 7 ng/mL", definition: "Heart muscle enzyme.", consequences: "High = cardiac injury." },
  { name: "BNP", category: "Cardiac", normalRange: "< 100 pg/mL", definition: "Heart failure marker.", consequences: "High = heart failure." },
  { name: "hsCRP", category: "Cardiac/Inflammation", normalRange: "< 1 mg/L", definition: "High-sensitivity CRP for CV risk.", consequences: "High = higher CV risk." },
  { name: "Lipoprotein(a)", category: "Cardiac", normalRange: "< 30 mg/dL", definition: "Genetic lipoprotein risk factor.", consequences: "High = elevated atherosclerosis risk." },

  { name: "ANA", category: "Immunology", normalRange: "Negative", definition: "Antinuclear antibodies.", consequences: "Positive = autoimmune disease." },
  { name: "RF (Rheumatoid Factor)", category: "Immunology", normalRange: "Negative", definition: "Autoantibody in RA.", consequences: "Positive = rheumatoid arthritis." },
  { name: "Anti-CCP", category: "Immunology", normalRange: "Negative", definition: "Specific RA antibody.", consequences: "Positive = RA." },
  { name: "Complement C3", category: "Immunology", normalRange: "90 – 180 mg/dL", definition: "Complement protein.", consequences: "Low = autoimmune disease." },
  { name: "Complement C4", category: "Immunology", normalRange: "10 – 40 mg/dL", definition: "Complement protein.", consequences: "Abnormal = autoimmune/inflammation." },

  { name: "HIV Antibody", category: "Infectious", normalRange: "Negative", definition: "HIV screening.", consequences: "Positive = HIV infection." },
  { name: "HCV Antibody", category: "Infectious", normalRange: "Negative", definition: "Hepatitis C screening.", consequences: "Positive = HCV infection." },
  { name: "HBsAg", category: "Infectious", normalRange: "Negative", definition: "Hepatitis B surface antigen.", consequences: "Positive = HBV infection." },
  { name: "RPR (Syphilis)", category: "Infectious", normalRange: "Negative", definition: "Syphilis screening (non-specific).", consequences: "Positive = needs confirmatory testing." },
  { name: "COVID-19 (antibody)", category: "Infectious", normalRange: "Negative", definition: "SARS-CoV-2 antibodies.", consequences: "Positive = prior infection/vaccination." },

  { name: "PSA (Total)", category: "Tumor Markers", normalRange: "< 4.0 ng/mL", definition: "Prostate antigen.", consequences: "High = prostate disease/cancer." },
  { name: "CEA", category: "Tumor Markers", normalRange: "< 5 ng/mL", definition: "Carcinoembryonic antigen.", consequences: "High = some cancers or smoking." },
  { name: "CA-125", category: "Tumor Markers", normalRange: "< 35 U/mL", definition: "Ovarian tumor marker.", consequences: "High = ovarian cancer/inflammation." },
  { name: "CA 19-9", category: "Tumor Markers", normalRange: "< 37 U/mL", definition: "Pancreatic/biliary marker.", consequences: "High = pancreatic cancer/pancreatitis." },
  { name: "AFP", category: "Tumor Markers", normalRange: "< 10 ng/mL", definition: "Alpha-fetoprotein.", consequences: "High = liver cancer/germ cell tumors." }
];

// DOM refs
const searchInput = document.getElementById("search");
const suggestionsEl = document.getElementById("suggestions");
const selectTest = document.getElementById("testSelect");
const resultInput = document.getElementById("resultInput");
const addedTestsDiv = document.getElementById("addedTests");
const removeAllBtn = document.getElementById("removeAllBtn");

// Populate select with all tests initially
function populateSelect(list) {
  selectTest.innerHTML = "";
  // add placeholder option
  const ph = document.createElement("option");
  ph.value = "";
  ph.textContent = "Select a Test";
  ph.disabled = true;
  ph.selected = true;
  selectTest.appendChild(ph);

  list.forEach(t => {
    const opt = document.createElement("option");
    opt.value = t.name;
    opt.textContent = `${t.name} — ${t.category}`;
    selectTest.appendChild(opt);
  });
}
populateSelect(tests);

// Build suggestions (showing names matching name/category)
function showSuggestions(query) {
  suggestionsEl.innerHTML = "";
  const q = query.toLowerCase().trim();
  if (!q) { suggestionsEl.style.display = "none"; return; }

  const matches = tests.filter(t =>
    t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
  ).slice(0, 20); // limit suggestions

  if (matches.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No matches found";
    li.className = "no-match";
    suggestionsEl.appendChild(li);
    suggestionsEl.style.display = "block";
    return;
  }

  matches.forEach(m => {
    const li = document.createElement("li");
    li.textContent = `${m.name} — ${m.category}`;
    li.dataset.testName = m.name;
    li.addEventListener("click", () => {
      // when suggestion clicked: fill search, select option, hide suggestions
      searchInput.value = m.name;
      // ensure select shows the item
      selectTest.value = m.name;
      // if select doesn't immediately scroll, try to set selectedIndex
      for (let i=0;i<selectTest.options.length;i++){
        if (selectTest.options[i].value === m.name) { selectTest.selectedIndex = i; break; }
      }
      suggestionsEl.style.display = "none";
      searchInput.focus();
    });
    suggestionsEl.appendChild(li);
  });

  suggestionsEl.style.display = "block";
}

// search input events
searchInput.addEventListener("input", (e) => {
  const q = e.target.value;
  showSuggestions(q);

  // also filter the select to match current query (keeps select in sync)
  const filtered = tests.filter(t =>
    t.name.toLowerCase().includes(q.toLowerCase().trim()) ||
    t.category.toLowerCase().includes(q.toLowerCase().trim())
  );
  if (q.trim() === "") populateSelect(tests);
  else if (filtered.length) populateSelect(filtered);
  else {
    selectTest.innerHTML = "";
    const no = document.createElement("option");
    no.textContent = "No matching test";
    no.disabled = true;
    selectTest.appendChild(no);
  }
});

// hide suggestions when clicking outside
document.addEventListener("click", (ev) => {
  if (!ev.target.closest(".search-container") && ev.target !== searchInput) {
    suggestionsEl.style.display = "none";
  }
});

// add test when user presses Enter in resultInput or leaves the field
function handleAddFromResult() {
  const selectedName = selectTest.value;
  const value = resultInput.value.trim();
  if (!selectedName || value === "") return;

  const testObj = tests.find(t => t.name === selectedName);
  if (!testObj) return;

  // determine status best-effort from numeric range
  let status = "normal";
  const numeric = parseFloat(value);
  if (!isNaN(numeric) && testObj.normalRange) {
    const nums = (testObj.normalRange.match(/-?\d+(\.\d+)?/g) || []).map(Number);
    if (nums.length >= 2) {
      const low = nums[0], high = nums[1];
      if (numeric < low) status = "low";
      else if (numeric > high) status = "high";
    }
  }

  addTestCard(testObj, value, status);
  // reset input and reset selection to placeholder
  resultInput.value = "";
  selectTest.selectedIndex = 0;
}

// Enter or blur triggers
resultInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleAddFromResult();
});
resultInput.addEventListener("blur", () => setTimeout(handleAddFromResult, 150));

// add a card with full details
function addTestCard(testObj, value, status) {
  const card = document.createElement("div");
  card.className = `test-card ${status}`;

  let icon = "✅";
  if (status === "low") icon = "⚠️";
  if (status === "high") icon = "❌";

  const h = document.createElement("h3");
  h.innerHTML = `<span class="icon">${icon}</span> <span>${escapeHtml(testObj.name)}</span>`;
  card.appendChild(h);

  const p1 = document.createElement("p");
  p1.innerHTML = `<strong>Result:</strong> ${escapeHtml(value)}`;
  card.appendChild(p1);

  const p2 = document.createElement("p");
  p2.innerHTML = `<strong>Normal Range:</strong> ${escapeHtml(testObj.normalRange || "N/A")}`;
  card.appendChild(p2);

  const p3 = document.createElement("p");
  p3.innerHTML = `<strong>Status:</strong> ${escapeHtml(status.toUpperCase())}`;
  card.appendChild(p3);

  const p4 = document.createElement("p");
  p4.innerHTML = `<strong>Definition:</strong> ${escapeHtml(testObj.definition)}`;
  card.appendChild(p4);

  const p5 = document.createElement("p");
  p5.innerHTML = `<strong>Consequences:</strong> ${escapeHtml(testObj.consequences)}`;
  card.appendChild(p5);

  addedTestsDiv.appendChild(card);
  card.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// remove all
removeAllBtn.addEventListener("click", () => {
  addedTestsDiv.innerHTML = "";
});

// simple HTML escape
function escapeHtml(s) {
  if (s === undefined || s === null) return "";
  return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}
