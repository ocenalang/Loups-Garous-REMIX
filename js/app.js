// State of the simulator deck
let simActiveDeck = {};

// On DOM Loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize deck state for all roles
  ROLES_DATA.forEach(role => {
    simActiveDeck[role.id] = 0;
  });

  // Handle initial page load routing
  handleRouting();
  window.addEventListener("hashchange", handleRouting);

  // Render initial Roles page
  renderRolesGrid('all');

  // Render Simulator controls
  renderSimulatorControls();
  updateDeckAnalysis();

  // Attach event listeners to all zoomable images
  const zoomableImages = document.querySelectorAll(".zoomable-image");
  zoomableImages.forEach(img => {
    img.addEventListener("click", () => {
      openZoomModal(img.src, img.alt);
    });
  });
});

/* ==========================================================================
   SPA ROUTER (NAVIGATION)
   ========================================================================== */
function navigateTo(sectionId) {
  // Hide all sections
  const sections = document.querySelectorAll(".content-section");
  sections.forEach(sec => sec.classList.remove("active"));

  // Show selected section
  const targetSection = document.getElementById(`section-${sectionId}`);
  if (targetSection) {
    targetSection.classList.add("active");
  }

  // Update navigation link highlights
  const navLinks = document.querySelectorAll(".desktop-nav a, .drawer-nav a");
  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === `#${sectionId}`) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Update hash (without triggering hashchange loop)
  if (window.location.hash !== `#${sectionId}`) {
    history.pushState(null, null, `#${sectionId}`);
  }
}

function handleRouting() {
  const hash = window.location.hash.substring(1);
  const validSections = ["accueil", "histoire", "regles", "roles", "simulateur"];
  if (validSections.includes(hash)) {
    navigateTo(hash);
  } else {
    navigateTo("accueil");
  }
}

/* ==========================================================================
   MOBILE MENU DRAWER
   ========================================================================== */
function toggleMobileMenu(isOpen) {
  const drawer = document.getElementById("mobile-drawer");
  const overlay = document.getElementById("mobile-drawer-overlay");
  
  if (isOpen) {
    drawer.classList.add("active");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent scrolling behind drawer
  } else {
    drawer.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }
}

/* ==========================================================================
   ROLES GRID & FILTERING
   ========================================================================== */
function renderRolesGrid(filterType) {
  const gridContainer = document.getElementById("roles-grid-container");
  if (!gridContainer) return;

  gridContainer.innerHTML = "";

  // Filter roles
  const filteredRoles = ROLES_DATA.filter(role => {
    if (filterType === 'all') return true;
    return role.category === filterType;
  });

  if (filteredRoles.length === 0) {
    gridContainer.innerHTML = `<p class="no-results">Aucun rôle trouvé dans cette catégorie.</p>`;
    return;
  }

  // Generate cards
  filteredRoles.forEach(role => {
    const cardWrapper = document.createElement("div");
    cardWrapper.className = "role-card-wrapper";
    cardWrapper.onclick = () => openRoleModal(role.id);

    // Human readable team translation for display
    let teamName = "Neutre";
    if (role.team === "village") teamName = "Village";
    else if (role.team === "loup") teamName = "Loup-Garou";
    else if (role.team === "solitaire") teamName = "Solitaire";

    cardWrapper.innerHTML = `
      <div class="role-card">
        <div class="role-card-img-container">
          <img src="${role.image}" alt="${role.name}" loading="lazy">
        </div>
        <h3>${role.name}</h3>
        <span class="badge badge-${role.team}">${teamName}</span>
      </div>
    `;

    gridContainer.appendChild(cardWrapper);
  });
}

function filterRoles(category) {
  // Render grid
  renderRolesGrid(category);

  // Update tab buttons
  const tabBtns = document.querySelectorAll(".filter-tabs .tab-btn");
  tabBtns.forEach(btn => {
    const onclickStr = btn.getAttribute("onclick");
    if (onclickStr.includes(`'${category}'`)) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

/* ==========================================================================
   ROLE DETAIL MODAL & 3D FLIP
   ========================================================================== */
function openRoleModal(roleId) {
  const role = ROLES_DATA.find(r => r.id === roleId);
  if (!role) return;

  // Set text contents
  document.getElementById("modal-role-name").textContent = role.name;
  
  // Set team badge
  const teamBadge = document.getElementById("modal-role-team");
  teamBadge.className = `badge badge-${role.team}`;
  let teamLabel = "Neutre";
  if (role.team === "village") teamLabel = "Camp du Village 🟢";
  else if (role.team === "loup") teamLabel = "Camp des Loups 🔴";
  else if (role.team === "solitaire") teamLabel = "Camp Solitaire 🪙";
  teamBadge.textContent = teamLabel;

  // Set category badge
  const catBadge = document.getElementById("modal-role-category");
  let catLabel = "Inconnu";
  if (role.category === "base") catLabel = "Inspiré du Jeu de Base";
  else if (role.category === "extension") catLabel = "Inspiré des Extensions";
  else if (role.category === "wolfy") catLabel = "Inspiré de Wolfy";
  else if (role.category === "invente") catLabel = "Création Inédite";
  catBadge.textContent = catLabel;

  // Set images
  document.getElementById("modal-card-img-front").src = role.image;
  // Back card image is default dos_carte.webp, except for Maire which has its own specific back
  if (role.id === "maire") {
    document.getElementById("modal-card-img-back").src = "assets/maire_dos.webp";
  } else {
    document.getElementById("modal-card-img-back").src = "assets/dos_carte.webp";
  }

  // Reset 3D flip card to front face
  const cardInner = document.getElementById("modal-card-inner");
  cardInner.classList.remove("flipped");

  // Wiki link logic
  const wikiBox = document.getElementById("modal-wiki-link-box");
  const wikiLink = document.getElementById("modal-wiki-link");
  if (role.wiki) {
    wikiBox.style.display = "block";
    wikiLink.href = role.wiki;
  } else {
    wikiBox.style.display = "none";
  }

  // Card text (quotes)
  document.getElementById("modal-card-text").textContent = role.cardText;
  document.getElementById("modal-gameplay").textContent = role.gameplay;
  document.getElementById("modal-tip").textContent = role.tip;

  // Open modal
  const modal = document.getElementById("role-modal");
  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeRoleModal() {
  const modal = document.getElementById("role-modal");
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

function flipModalCard() {
  const cardInner = document.getElementById("modal-card-inner");
  cardInner.classList.toggle("flipped");
}

/* ==========================================================================
   DECK BUILDER / SIMULATOR
   ========================================================================== */
function renderSimulatorControls() {
  const cats = {
    base: document.getElementById("sim-items-base"),
    extension: document.getElementById("sim-items-extension"),
    wolfy: document.getElementById("sim-items-wolfy"),
    invente: document.getElementById("sim-items-invente")
  };

  // Clear previous
  Object.keys(cats).forEach(k => { if (cats[k]) cats[k].innerHTML = ""; });

  // Add items
  ROLES_DATA.forEach(role => {
    const parent = cats[role.category];
    if (!parent) return;

    const itemDiv = document.createElement("div");
    itemDiv.className = "sim-item";
    itemDiv.innerHTML = `
      <span class="sim-item-name">${role.name}</span>
      <div class="sim-controls">
        <button class="sim-btn-qty" onclick="changeQty('${role.id}', -1)" aria-label="Retirer 1">-</button>
        <span class="sim-qty" id="sim-qty-${role.id}">0</span>
        <button class="sim-btn-qty" onclick="changeQty('${role.id}', 1)" aria-label="Ajouter 1">+</button>
      </div>
    `;
    parent.appendChild(itemDiv);
  });
}

function changeQty(roleId, delta) {
  const currentVal = simActiveDeck[roleId] || 0;
  let newVal = currentVal + delta;
  
  // Set constraints: min 0, max 15 for common roles, max 2 for unique ones, etc.
  // To keep it simple, cap all roles at 15
  if (newVal < 0) newVal = 0;
  if (newVal > 15) newVal = 15;

  simActiveDeck[roleId] = newVal;

  // Update DOM item number
  const qtySpan = document.getElementById(`sim-qty-${roleId}`);
  if (qtySpan) {
    qtySpan.textContent = newVal;
    if (newVal > 0) {
      qtySpan.classList.add("active");
    } else {
      qtySpan.classList.remove("active");
    }
  }

  // Update calculations
  updateDeckAnalysis();
}

function resetSimulator() {
  ROLES_DATA.forEach(role => {
    simActiveDeck[role.id] = 0;
    const qtySpan = document.getElementById(`sim-qty-${role.id}`);
    if (qtySpan) {
      qtySpan.textContent = "0";
      qtySpan.classList.remove("active");
    }
  });
  updateDeckAnalysis();
}

function updateDeckAnalysis() {
  let totalCards = 0;
  let villageCount = 0;
  let loupCount = 0;
  let neutreCount = 0;

  const activeDeckTagsList = document.getElementById("active-deck-tags-list");
  activeDeckTagsList.innerHTML = "";

  // Compute counts
  ROLES_DATA.forEach(role => {
    const qty = simActiveDeck[role.id] || 0;
    if (qty > 0) {
      totalCards += qty;
      
      // Categorize camps
      if (role.team === "village") {
        villageCount += qty;
      } else if (role.team === "loup") {
        loupCount += qty;
      } else {
        // neutre & solitaire
        neutreCount += qty;
      }

      // Add a tag to the preview deck list
      const tag = document.createElement("div");
      tag.className = "active-deck-tag";
      
      let badgeColor = "🟢";
      if (role.team === "loup") badgeColor = "🔴";
      else if (role.team === "solitaire") badgeColor = "🟣";
      else if (role.team === "neutre") badgeColor = "🟡";

      tag.innerHTML = `${badgeColor} ${role.name} <span class="tag-count">x${qty}</span>`;
      activeDeckTagsList.appendChild(tag);
    }
  });

  // If empty tag list
  if (totalCards === 0) {
    activeDeckTagsList.innerHTML = `<p class="empty-deck-msg">Aucune carte sélectionnée.</p>`;
  }

  // Update numbers
  document.getElementById("deck-total-count").textContent = totalCards;

  // Calculate percentages
  const villagePct = totalCards > 0 ? Math.round((villageCount / totalCards) * 100) : 0;
  const loupPct = totalCards > 0 ? Math.round((loupCount / totalCards) * 100) : 0;
  const neutrePct = totalCards > 0 ? Math.round((neutreCount / totalCards) * 100) : 0;

  // Render stats
  document.getElementById("count-village").textContent = `${villageCount} (${villagePct}%)`;
  document.getElementById("count-loup").textContent = `${loupCount} (${loupPct}%)`;
  document.getElementById("count-neutre").textContent = `${neutreCount} (${neutrePct}%)`;

  // Render bars
  document.getElementById("fill-village").style.width = `${villagePct}%`;
  document.getElementById("fill-loup").style.width = `${loupPct}%`;
  document.getElementById("fill-neutre").style.width = `${neutrePct}%`;

  // Determine Balance Status
  const statusBox = document.getElementById("balance-status-box");
  const statusTitle = document.getElementById("balance-status-title");
  const statusDesc = document.getElementById("balance-status-desc");

  // Reset classes
  statusBox.className = "balance-status-card";

  if (totalCards === 0) {
    statusTitle.textContent = "Deck vide";
    statusDesc.textContent = "Ajoutez des cartes pour commencer l'analyse d'équilibre.";
  } else if (totalCards < 6) {
    statusBox.classList.add("warning");
    statusTitle.textContent = "Deck insuffisant";
    statusDesc.textContent = "Il est conseillé de sélectionner au moins 6 cartes pour lancer une partie intéressante.";
  } else {
    // We have at least 6 cards
    if (loupCount === 0) {
      statusBox.classList.add("danger");
      statusTitle.textContent = "Aucun Loup-Garou !";
      statusDesc.textContent = "Une partie sans loup-garou n'a aucun sens. Ajoutez au moins une carte de loup-garou !";
    } else if (villageCount === 0) {
      statusBox.classList.add("danger");
      statusTitle.textContent = "Aucun Villageois !";
      statusDesc.textContent = "Le village doit être défendu. Ajoutez des cartes du camp du Village.";
    } else {
      // General balance analysis based on ratio of wolves
      const loupRatio = loupCount / totalCards;
      
      if (loupRatio < 0.14) {
        statusBox.classList.add("warning");
        statusTitle.textContent = "Avantage Village net";
        statusDesc.textContent = "Le nombre de loups est trop faible par rapport à la taille du village. La partie risque d'être trop facile pour les villageois. Ajoutez des loups !";
      } else if (loupRatio > 0.28) {
        statusBox.classList.add("danger");
        statusTitle.textContent = "Avantage Loups critique";
        statusDesc.textContent = "Il y a trop de loups-garous (plus de 28% de l'effectif). Le village va se faire dévorer très rapidement. Réduisez le nombre de loups ou ajoutez des villageois.";
      } else {
        // Ratio is between 14% and 28%
        // Check neutrals impact
        const neutreRatio = neutreCount / totalCards;
        if (neutreRatio > 0.25) {
          statusBox.classList.add("warning");
          statusTitle.textContent = "Partie Chaotique / Imprévisible";
          statusDesc.textContent = "La proportion de rôles neutres et solitaires est élevée. Cela apportera beaucoup d'imprévisibilité et de fun, mais l'équilibre des deux camps principaux sera instable !";
        } else {
          statusBox.classList.add("perfect");
          statusTitle.textContent = "Équilibre parfait !";
          statusDesc.textContent = `Excellent choix. Avec ${loupCount} loup(s) pour ${totalCards} joueurs, la partie offre des chances de victoire égales et une tension optimale pour les deux camps.`;
        }
      }
    }
  }
}

/* ==========================================================================
   AUTO DECK GENERATOR LOGIC
   ========================================================================== */
function openAutoGeneratorModal() {
  const modal = document.getElementById("generator-modal");
  modal.classList.add("active");
}

function closeAutoGeneratorModal() {
  const modal = document.getElementById("generator-modal");
  modal.classList.remove("active");
}

function adjustGeneratorPlayers(delta) {
  const input = document.getElementById("gen-player-count");
  let val = parseInt(input.value) + delta;
  if (val < 6) val = 6;
  if (val > 30) val = 30;
  input.value = val;
}

function generateAndApplyDeck() {
  const playerCount = parseInt(document.getElementById("gen-player-count").value);
  const style = document.getElementById("gen-style").value;
  
  // Reset deck first
  resetSimulator();

  let wolvesNeeded = 1;
  let neutralsNeeded = 0;

  // Determine Wolf and Neutral counts depending on player count
  if (playerCount >= 6 && playerCount <= 7) {
    wolvesNeeded = 1;
    neutralsNeeded = 0;
  } else if (playerCount >= 8 && playerCount <= 11) {
    wolvesNeeded = 2;
    neutralsNeeded = (style === "classic") ? 0 : 1;
  } else if (playerCount >= 12 && playerCount <= 15) {
    wolvesNeeded = 3;
    neutralsNeeded = (style === "classic") ? 1 : 2;
  } else if (playerCount >= 16 && playerCount <= 20) {
    wolvesNeeded = 4;
    neutralsNeeded = (style === "classic") ? 2 : 3;
  } else {
    // 21 to 30 players
    wolvesNeeded = Math.round(playerCount * 0.22);
    neutralsNeeded = Math.round(playerCount * 0.15);
  }

  // Adjust neutrals for crazy style
  if (style === "crazy") {
    neutralsNeeded += 1;
  }

  const villagersNeeded = playerCount - wolvesNeeded - neutralsNeeded;

  // Select cards according to style pools
  const deck = {};
  ROLES_DATA.forEach(r => deck[r.id] = 0);

  // Pool definition helper
  const filterByCat = (cat) => ROLES_DATA.filter(r => r.category === cat);
  const filterByTeam = (team) => ROLES_DATA.filter(r => r.team === team);

  // 1. SELECT WOLVES
  let wolvesAdded = 0;
  if (wolvesNeeded > 0) {
    // Always add at least one normal loup_garou
    deck["loup_garou"] = 1;
    wolvesAdded++;

    let wolfPool = ROLES_DATA.filter(r => r.team === "loup" && r.id !== "loup_garou");
    
    // Filter pool based on style
    if (style === "classic") {
      // limit to extensions/base
      wolfPool = wolfPool.filter(r => r.category === "base" || r.category === "extension");
    } else if (style === "wolfy") {
      wolfPool = wolfPool.filter(r => r.category === "wolfy" || r.category === "base");
    } else if (style === "crazy") {
      wolfPool = wolfPool.filter(r => r.category === "invente" || r.category === "wolfy");
    }

    // Shuffle pool
    wolfPool.sort(() => Math.random() - 0.5);

    while (wolvesAdded < wolvesNeeded) {
      if (wolfPool.length > 0) {
        const nextWolf = wolfPool.pop();
        deck[nextWolf.id] = 1;
        wolvesAdded++;
      } else {
        // Fallback to simple loup_garou
        deck["loup_garou"]++;
        wolvesAdded++;
      }
    }
  }

  // 2. SELECT NEUTRALS / SOLITAIRES
  let neutralsAdded = 0;
  let neutralPool = ROLES_DATA.filter(r => r.team === "neutre" || r.team === "solitaire");
  
  if (style === "classic") {
    neutralPool = neutralPool.filter(r => r.category === "base" || r.category === "extension");
  } else if (style === "wolfy") {
    neutralPool = neutralPool.filter(r => r.category === "wolfy" || r.category === "base");
  }

  neutralPool.sort(() => Math.random() - 0.5);

  while (neutralsAdded < neutralsNeeded) {
    if (neutralPool.length > 0) {
      const nextNeut = neutralPool.pop();
      deck[nextNeut.id] = 1;
      neutralsAdded++;
    } else {
      // Fallback: increase villagers count
      break;
    }
  }

  // If some neutrals couldn't be added, convert them to villagers
  const finalVillagersNeeded = villagersNeeded + (neutralsNeeded - neutralsAdded);

  // 3. SELECT VILLAGERS
  let villagersAdded = 0;
  // Essential roles that are nice to have
  const essentials = ["voyante", "sorciere", "chasseur", "cupidon", "garde"];
  essentials.sort(() => Math.random() - 0.5);

  // Add essentials first
  for (const rId of essentials) {
    if (villagersAdded < finalVillagersNeeded) {
      deck[rId] = 1;
      villagersAdded++;
    }
  }

  // Add a simple villageois
  if (villagersAdded < finalVillagersNeeded) {
    deck["villageois"] = 1;
    villagersAdded++;
  }

  // Rest of the village pool
  let villagePool = ROLES_DATA.filter(r => r.team === "village" && !essentials.includes(r.id) && r.id !== "villageois");
  
  if (style === "classic") {
    villagePool = villagePool.filter(r => r.category === "base" || r.category === "extension");
  } else if (style === "wolfy") {
    villagePool = villagePool.filter(r => r.category === "wolfy" || r.category === "base");
  } else if (style === "crazy") {
    villagePool = villagePool.filter(r => r.category === "invente" || r.category === "wolfy");
  }

  villagePool.sort(() => Math.random() - 0.5);

  while (villagersAdded < finalVillagersNeeded) {
    if (villagePool.length > 0) {
      const nextVill = villagePool.pop();
      deck[nextVill.id] = 1;
      villagersAdded++;
    } else {
      // Fallback: add simple villageois
      deck["villageois"]++;
      villagersAdded++;
    }
  }

  // Apply deck to actual state
  Object.keys(deck).forEach(rId => {
    simActiveDeck[rId] = deck[rId];
    
    // Update quantities in DOM
    const qtySpan = document.getElementById(`sim-qty-${rId}`);
    if (qtySpan) {
      qtySpan.textContent = deck[rId];
      if (deck[rId] > 0) {
        qtySpan.classList.add("active");
      } else {
        qtySpan.classList.remove("active");
      }
    }
  });

  // Recalculate analysis
  updateDeckAnalysis();

  // Close modal and show simulator tab
  closeAutoGeneratorModal();
  navigateTo("simulateur");
}

/* ==========================================================================
   IMAGE ZOOM LIGHTBOX UTILS
   ========================================================================== */
function openZoomModal(src, alt) {
  const modal = document.getElementById("zoom-modal");
  const modalImg = document.getElementById("zoom-modal-img");
  modalImg.src = src;
  modalImg.alt = alt;
  modal.classList.add("active");
}

function closeZoomModal() {
  const modal = document.getElementById("zoom-modal");
  modal.classList.remove("active");
}
