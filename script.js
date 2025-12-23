// Global variables
let totalScore = 0
let currentQuestionIndex = 0
let quizQuestions = []
let atomRotation = 0
const moleculeRotation = { x: 0, y: 0 }
let isDragging = false
let lastMousePos = { x: 0, y: 0 }

// Periodic Table Data
const elements = [
  { number: 1, symbol: "H", name: "Сутегі", mass: 1.008, category: "nonmetal", row: 1, col: 1 },
  { number: 2, symbol: "He", name: "Гелий", mass: 4.003, category: "noble", row: 1, col: 18 },
  { number: 3, symbol: "Li", name: "Литий", mass: 6.941, category: "alkali", row: 2, col: 1 },
  { number: 4, symbol: "Be", name: "Бериллий", mass: 9.012, category: "alkaline", row: 2, col: 2 },
  { number: 5, symbol: "B", name: "Бор", mass: 10.81, category: "metalloid", row: 2, col: 13 },
  { number: 6, symbol: "C", name: "Көміртегі", mass: 12.01, category: "nonmetal", row: 2, col: 14 },
  { number: 7, symbol: "N", name: "Азот", mass: 14.01, category: "nonmetal", row: 2, col: 15 },
  { number: 8, symbol: "O", name: "Оттегі", mass: 16.0, category: "nonmetal", row: 2, col: 16 },
  { number: 9, symbol: "F", name: "Фтор", mass: 19.0, category: "halogen", row: 2, col: 17 },
  { number: 10, symbol: "Ne", name: "Неон", mass: 20.18, category: "noble", row: 2, col: 18 },
  { number: 11, symbol: "Na", name: "Натрий", mass: 22.99, category: "alkali", row: 3, col: 1 },
  { number: 12, symbol: "Mg", name: "Магний", mass: 24.31, category: "alkaline", row: 3, col: 2 },
  { number: 13, symbol: "Al", name: "Алюминий", mass: 26.98, category: "metal", row: 3, col: 13 },
  { number: 14, symbol: "Si", name: "Кремний", mass: 28.09, category: "metalloid", row: 3, col: 14 },
  { number: 15, symbol: "P", name: "Фосфор", mass: 30.97, category: "nonmetal", row: 3, col: 15 },
  { number: 16, symbol: "S", name: "Күкірт", mass: 32.07, category: "nonmetal", row: 3, col: 16 },
  { number: 17, symbol: "Cl", name: "Хлор", mass: 35.45, category: "halogen", row: 3, col: 17 },
  { number: 18, symbol: "Ar", name: "Аргон", mass: 39.95, category: "noble", row: 3, col: 18 },
]

// Quiz Questions
const allQuizQuestions = [
  {
    question: "Сутегінің атомдық нөмірі қандай?",
    options: ["1", "2", "6", "8"],
    correct: 0,
  },
  {
    question: "Оттегінің химиялық белгісі қандай?",
    options: ["O", "O2", "H", "C"],
    correct: 0,
  },
  {
    question: "Судың формуласы қандай?",
    options: ["H2O", "CO2", "NaCl", "O2"],
    correct: 0,
  },
  {
    question: "Периодтық кестені кім ашты?",
    options: ["Менделеев", "Эйнштейн", "Ньютон", "Бор"],
    correct: 0,
  },
  {
    question: "Атомның оң зарядталған бөлігі қалай аталады?",
    options: ["Протон", "Электрон", "Нейтрон", "Ядро"],
    correct: 0,
  },
]

// Initialize Periodic Table
function initPeriodicTable() {
  const periodicTable = document.getElementById("periodic-table")
  const grid = document.createElement("div")
  grid.className = "element-grid"

  // Create 7 rows x 18 columns grid
  for (let row = 1; row <= 7; row++) {
    for (let col = 1; col <= 18; col++) {
      const element = elements.find((e) => e.row === row && e.col === col)

      if (element) {
        const elementDiv = document.createElement("div")
        elementDiv.className = `element element-${element.category}`
        elementDiv.innerHTML = `
                    <div class="element-number">${element.number}</div>
                    <div class="element-symbol">${element.symbol}</div>
                    <div class="element-name">${element.name}</div>
                `
        elementDiv.onclick = () => showElementDetails(element)
        grid.appendChild(elementDiv)
      } else {
        const emptyDiv = document.createElement("div")
        emptyDiv.style.width = "60px"
        emptyDiv.style.height = "60px"
        grid.appendChild(emptyDiv)
      }
    }
  }

  periodicTable.appendChild(grid)
}

// Show Element Details
function showElementDetails(element) {
  const modal = document.getElementById("element-modal")
  document.getElementById("modal-symbol").textContent = element.symbol
  document.getElementById("modal-name").textContent = element.name
  document.getElementById("modal-number").textContent = element.number
  document.getElementById("modal-mass").textContent = element.mass

  const categories = {
    nonmetal: "Металл емес",
    noble: "Асыл газ",
    alkali: "Сілтілік металл",
    alkaline: "Сілтілік жер металл",
    metalloid: "Металлоид",
    halogen: "Галоген",
    metal: "Металл",
    transition: "Өтпелі металл",
  }

  document.getElementById("modal-category").textContent = categories[element.category] || element.category
  modal.classList.add("active")
}

function closeElementModal() {
  document.getElementById("element-modal").classList.remove("active")
}

// Atom Builder Canvas
function initAtomBuilder() {
  const canvas = document.getElementById("atom-canvas")
  const ctx = canvas.getContext("2d")

  const protonSlider = document.getElementById("proton-slider")
  const neutronSlider = document.getElementById("neutron-slider")
  const electronSlider = document.getElementById("electron-slider")

  function drawAtom() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const protons = Number.parseInt(protonSlider.value)
    const neutrons = Number.parseInt(neutronSlider.value)
    const electrons = Number.parseInt(electronSlider.value)

    // Draw nucleus
    ctx.fillStyle = "#ef4444"
    for (let i = 0; i < protons; i++) {
      const angle = (i / protons) * Math.PI * 2
      const x = centerX + Math.cos(angle) * 15
      const y = centerY + Math.sin(angle) * 15
      ctx.beginPath()
      ctx.arc(x, y, 8, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.fillStyle = "#64748b"
    for (let i = 0; i < neutrons; i++) {
      const angle = (i / neutrons) * Math.PI * 2 + Math.PI / neutrons
      const x = centerX + Math.cos(angle) * 15
      const y = centerY + Math.sin(angle) * 15
      ctx.beginPath()
      ctx.arc(x, y, 8, 0, Math.PI * 2)
      ctx.fill()
    }

    // Draw electron shells
    const shells = [2, 8, 8, 2] // Max electrons per shell
    let remainingElectrons = electrons
    let shellRadius = 60

    shells.forEach((maxInShell, shellIndex) => {
      if (remainingElectrons <= 0) return

      const electronsInShell = Math.min(remainingElectrons, maxInShell)

      // Draw shell orbit
      ctx.strokeStyle = "#cbd5e1"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(centerX, centerY, shellRadius, 0, Math.PI * 2)
      ctx.stroke()

      // Draw electrons
      ctx.fillStyle = "#3b82f6"
      for (let i = 0; i < electronsInShell; i++) {
        const angle = (i / electronsInShell) * Math.PI * 2 + atomRotation
        const x = centerX + Math.cos(angle) * shellRadius
        const y = centerY + Math.sin(angle) * shellRadius
        ctx.beginPath()
        ctx.arc(x, y, 6, 0, Math.PI * 2)
        ctx.fill()
      }

      remainingElectrons -= electronsInShell
      shellRadius += 50
    })

    atomRotation += 0.01
    requestAnimationFrame(drawAtom)
  }

  protonSlider.oninput = updateAtomInfo
  neutronSlider.oninput = updateAtomInfo
  electronSlider.oninput = updateAtomInfo

  function updateAtomInfo() {
    const protons = Number.parseInt(protonSlider.value)
    const electrons = Number.parseInt(electronSlider.value)
    const neutrons = Number.parseInt(neutronSlider.value)

    document.getElementById("proton-count").textContent = protons
    document.getElementById("neutron-count").textContent = neutrons
    document.getElementById("electron-count").textContent = electrons

    const charge = protons - electrons
    document.getElementById("atom-charge").textContent = charge > 0 ? `+${charge}` : charge

    const elementNames = {
      1: "Сутегі (H)",
      2: "Гелий (He)",
      3: "Литий (Li)",
      4: "Бериллий (Be)",
      5: "Бор (B)",
      6: "Көміртегі (C)",
      7: "Азот (N)",
      8: "Оттегі (O)",
      9: "Фтор (F)",
      10: "Неон (Ne)",
      11: "Натрий (Na)",
      12: "Магний (Mg)",
      13: "Алюминий (Al)",
      14: "Кремний (Si)",
      15: "Фосфор (P)",
      16: "Күкірт (S)",
      17: "Хлор (Cl)",
      18: "Аргон (Ar)",
      19: "Калий (K)",
      20: "Кальций (Ca)",
    }

    document.getElementById("current-element").textContent = elementNames[protons] || "Белгісіз элемент"
  }

  drawAtom()
  updateAtomInfo()
}

// pH Indicator
function changePH() {
  const ph = Number.parseInt(document.getElementById("ph-substance").value)
  const liquid = document.querySelector("#test-tube-1 .liquid")
  const phValue = document.getElementById("ph-value")
  const phType = document.getElementById("ph-type")

  phValue.textContent = ph

  if (ph < 3) {
    liquid.style.background = "#ef4444"
    phType.textContent = "Күшті қышқыл"
  } else if (ph < 7) {
    liquid.style.background = "#f97316"
    phType.textContent = "Әлсіз қышқыл"
  } else if (ph === 7) {
    liquid.style.background = "#3b82f6"
    phType.textContent = "Бейтарап"
  } else if (ph < 11) {
    liquid.style.background = "#10b981"
    phType.textContent = "Әлсіз негіз"
  } else {
    liquid.style.background = "#8b5cf6"
    phType.textContent = "Күшті негіз"
  }
}

// Crystallization
function startCrystallization() {
  const crystals = document.getElementById("crystals")
  const status = document.getElementById("crystal-status")

  status.textContent = "Ерітінді буланып жатыр..."

  setTimeout(() => {
    crystals.style.height = "60%"
    crystals.style.background = "repeating-linear-gradient(45deg, #fff, #fff 5px, #e2e8f0 5px, #e2e8f0 10px)"
    status.textContent = "Кристалдар пайда болды!"
  }, 2000)
}

// Oxidation
function startOxidation() {
  const rust = document.getElementById("rust")
  const status = document.getElementById("oxidation-status")

  status.textContent = "Темір ылғал ортада тотығып жатыр..."

  setTimeout(() => {
    rust.style.opacity = "0.8"
    status.textContent = "Темір толығымен тотықты!"
  }, 3000)
}

// Chemical Reactions
const reactions = {
  "H2-O2": {
    equation: "2H₂ + O₂ → 2H₂O",
    description: "Сутегі мен оттегі жанып, су түзеді",
    color: "#3b82f6",
  },
  "O2-H2": {
    equation: "2H₂ + O₂ → 2H₂O",
    description: "Сутегі мен оттегі жанып, су түзеді",
    color: "#3b82f6",
  },
  "Na-Cl2": {
    equation: "2Na + Cl₂ → 2NaCl",
    description: "Натрий мен хлор қосылып, ас тұзы түзеді",
    color: "#f97316",
  },
  "Cl2-Na": {
    equation: "2Na + Cl₂ → 2NaCl",
    description: "Натрий мен хлор қосылып, ас тұзы түзеді",
    color: "#f97316",
  },
  "HCl-NaOH": {
    equation: "HCl + NaOH → NaCl + H₂O",
    description: "Қышқыл мен негіз бейтараптанып, тұз және су түзеді",
    color: "#10b981",
  },
  "NaOH-HCl": {
    equation: "HCl + NaOH → NaCl + H₂O",
    description: "Қышқыл мен негіз бейтараптанып, тұз және су түзеді",
    color: "#10b981",
  },
}

function performReaction() {
  const reactant1 = document.getElementById("reactant1").value
  const reactant2 = document.getElementById("reactant2").value
  const key = `${reactant1}-${reactant2}`

  const animation = document.getElementById("reaction-animation")
  const equation = document.getElementById("reaction-equation")
  const description = document.getElementById("reaction-description")

  if (reactions[key]) {
    animation.innerHTML =
      '<div style="width: 60px; height: 60px; border-radius: 50%; background: ' +
      reactions[key].color +
      '; animation: pulse 1s ease-in-out infinite;"></div>'
    equation.textContent = reactions[key].equation
    description.textContent = reactions[key].description

    updateScore(10)
  } else {
    animation.innerHTML = ""
    equation.textContent = "Реакция жүрмейді"
    description.textContent = "Басқа заттарды таңдап көріңіз"
  }
}

// Molecule Viewer
function initMoleculeViewer() {
  const canvas = document.getElementById("molecule-canvas")
  const ctx = canvas.getContext("2d")

  let currentMolecule = "water"

  const molecules = {
    water: {
      name: "H₂O - Су",
      atoms: [
        { x: 0, y: 0, color: "#ef4444", size: 20, label: "O" },
        { x: -40, y: 30, color: "#3b82f6", size: 15, label: "H" },
        { x: 40, y: 30, color: "#3b82f6", size: 15, label: "H" },
      ],
      bonds: [
        [0, 1],
        [0, 2],
      ],
    },
    co2: {
      name: "CO₂ - Көмірқышқыл газы",
      atoms: [
        { x: 0, y: 0, color: "#64748b", size: 18, label: "C" },
        { x: -50, y: 0, color: "#ef4444", size: 20, label: "O" },
        { x: 50, y: 0, color: "#ef4444", size: 20, label: "O" },
      ],
      bonds: [
        [0, 1],
        [0, 2],
      ],
    },
    ch4: {
      name: "CH₄ - Метан",
      atoms: [
        { x: 0, y: 0, color: "#64748b", size: 18, label: "C" },
        { x: 0, y: -40, color: "#3b82f6", size: 15, label: "H" },
        { x: 40, y: 0, color: "#3b82f6", size: 15, label: "H" },
        { x: 0, y: 40, color: "#3b82f6", size: 15, label: "H" },
        { x: -40, y: 0, color: "#3b82f6", size: 15, label: "H" },
      ],
      bonds: [
        [0, 1],
        [0, 2],
        [0, 3],
        [0, 4],
      ],
    },
    nh3: {
      name: "NH₃ - Аммиак",
      atoms: [
        { x: 0, y: 0, color: "#3b82f6", size: 20, label: "N" },
        { x: -35, y: 35, color: "#e2e8f0", size: 15, label: "H" },
        { x: 35, y: 35, color: "#e2e8f0", size: 15, label: "H" },
        { x: 0, y: -40, color: "#e2e8f0", size: 15, label: "H" },
      ],
      bonds: [
        [0, 1],
        [0, 2],
        [0, 3],
      ],
    },
  }

  function drawMolecule() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const molecule = molecules[currentMolecule]

    // Apply rotation
    ctx.save()
    ctx.translate(centerX, centerY)
    ctx.rotate(moleculeRotation.y * 0.01)

    // Draw bonds
    ctx.strokeStyle = "#cbd5e1"
    ctx.lineWidth = 3
    molecule.bonds.forEach(([i, j]) => {
      ctx.beginPath()
      ctx.moveTo(molecule.atoms[i].x, molecule.atoms[i].y)
      ctx.lineTo(molecule.atoms[j].x, molecule.atoms[j].y)
      ctx.stroke()
    })

    // Draw atoms
    molecule.atoms.forEach((atom) => {
      ctx.fillStyle = atom.color
      ctx.beginPath()
      ctx.arc(atom.x, atom.y, atom.size, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = "#1e293b"
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw label
      ctx.fillStyle = "#fff"
      ctx.font = "bold 14px sans-serif"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(atom.label, atom.x, atom.y)
    })

    ctx.restore()

    requestAnimationFrame(drawMolecule)
  }

  // Mouse interaction
  canvas.addEventListener("mousedown", (e) => {
    isDragging = true
    lastMousePos = { x: e.clientX, y: e.clientY }
  })

  canvas.addEventListener("mousemove", (e) => {
    if (isDragging) {
      const dx = e.clientX - lastMousePos.x
      const dy = e.clientY - lastMousePos.y
      moleculeRotation.x += dy
      moleculeRotation.y += dx
      lastMousePos = { x: e.clientX, y: e.clientY }
    }
  })

  canvas.addEventListener("mouseup", () => {
    isDragging = false
  })

  window.showMolecule = (type) => {
    currentMolecule = type
    document.getElementById("molecule-info").textContent = molecules[type].name
  }

  drawMolecule()
}

// Quiz Game
function initQuiz() {
  quizQuestions = [...allQuizQuestions]
  currentQuestionIndex = 0
  loadQuestion()
}

function loadQuestion() {
  const question = quizQuestions[currentQuestionIndex]
  document.getElementById("quiz-question").textContent = question.question

  const optionsContainer = document.getElementById("quiz-options")
  optionsContainer.innerHTML = ""

  question.options.forEach((option, index) => {
    const btn = document.createElement("button")
    btn.className = "quiz-option"
    btn.textContent = option
    btn.onclick = () => checkAnswer(index)
    optionsContainer.appendChild(btn)
  })

  document.getElementById("quiz-feedback").textContent = ""
  document.getElementById("quiz-feedback").className = "quiz-feedback"
  document.getElementById("next-question").style.display = "none"
  document.getElementById("current-question").textContent = currentQuestionIndex + 1
}

function checkAnswer(selectedIndex) {
  const question = quizQuestions[currentQuestionIndex]
  const options = document.querySelectorAll(".quiz-option")
  const feedback = document.getElementById("quiz-feedback")

  options.forEach((opt) => (opt.style.pointerEvents = "none"))

  if (selectedIndex === question.correct) {
    options[selectedIndex].classList.add("correct")
    feedback.textContent = "Дұрыс! 🎉"
    feedback.className = "quiz-feedback correct"
    updateScore(20)
  } else {
    options[selectedIndex].classList.add("incorrect")
    options[question.correct].classList.add("correct")
    feedback.textContent = "Қате. Дұрыс жауапты көріңіз."
    feedback.className = "quiz-feedback incorrect"
  }

  if (currentQuestionIndex < quizQuestions.length - 1) {
    document.getElementById("next-question").style.display = "inline-block"
  } else {
    feedback.textContent += " Сіз викторинаны аяқтадыңыз!"
  }
}

function nextQuestion() {
  currentQuestionIndex++
  if (currentQuestionIndex < quizQuestions.length) {
    loadQuestion()
  }
}

// Reaction Game
let gameTimer
let gameScore = 0
let selectedItems = []

const matchingData = [
  { formula: "H₂O", name: "Су" },
  { formula: "CO₂", name: "Көмірқышқыл газы" },
  { formula: "NaCl", name: "Ас тұзы" },
  { formula: "CH₄", name: "Метан" },
  { formula: "NH₃", name: "Аммиак" },
]

function startReactionGame() {
  gameScore = 0
  let timeLeft = 30
  document.getElementById("game-score").textContent = gameScore
  document.getElementById("game-time").textContent = timeLeft

  const pairsContainer = document.getElementById("matching-pairs")
  pairsContainer.innerHTML = ""
  selectedItems = []

  // Create shuffled items
  const formulas = matchingData.map((item, i) => ({ ...item, type: "formula", id: i }))
  const names = matchingData.map((item, i) => ({ ...item, type: "name", id: i }))
  const allItems = [...formulas, ...names].sort(() => Math.random() - 0.5)

  allItems.forEach((item) => {
    const div = document.createElement("div")
    div.className = "matching-item"
    div.textContent = item.type === "formula" ? item.formula : item.name
    div.dataset.type = item.type
    div.dataset.id = item.id
    div.onclick = () => selectMatchingItem(div)
    pairsContainer.appendChild(div)
  })

  gameTimer = setInterval(() => {
    timeLeft--
    document.getElementById("game-time").textContent = timeLeft
    if (timeLeft <= 0) {
      clearInterval(gameTimer)
      alert(`Ойын аяқталды! Ұпай: ${gameScore}`)
    }
  }, 1000)
}

function selectMatchingItem(element) {
  if (element.classList.contains("matched")) return

  if (selectedItems.length === 0) {
    element.classList.add("selected")
    selectedItems.push(element)
  } else if (selectedItems.length === 1) {
    const first = selectedItems[0]

    if (first.dataset.type !== element.dataset.type && first.dataset.id === element.dataset.id) {
      // Correct match
      first.classList.remove("selected")
      first.classList.add("matched")
      element.classList.add("matched")
      gameScore += 10
      document.getElementById("game-score").textContent = gameScore
      updateScore(10)
    } else {
      // Wrong match
      first.classList.remove("selected")
    }

    selectedItems = []
  }
}

// Game Tab Switching
function switchGame(gameType) {
  const tabs = document.querySelectorAll(".tab-btn")
  const games = document.querySelectorAll(".game-container")

  tabs.forEach((tab) => tab.classList.remove("active"))
  games.forEach((game) => game.classList.remove("active"))

  event.target.classList.add("active")

  if (gameType === "quiz") {
    document.getElementById("quiz-game").classList.add("active")
    initQuiz()
  } else {
    document.getElementById("reaction-game-container").classList.add("active")
  }
}

// Update Score
function updateScore(points) {
  totalScore += points
  document.getElementById("total-score").textContent = totalScore
}

// Initialize everything on page load
document.addEventListener("DOMContentLoaded", () => {
  initPeriodicTable()
  initAtomBuilder()
  initMoleculeViewer()
  initQuiz()
  changePH()
})
