// ─── PASTE YOUR DEPLOYED CONTRACT ADDRESS HERE AFTER RUNNING: truffle migrate ───
const CONTRACT_ADDRESS = "0xCb60b96d0d8EDC9d7c7948e97F64cCe86B7E44ac";

const ABI =  [
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_authorizedLab",
          "type": "address"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "acidityRate",
          "type": "uint256"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "qualityGrade",
          "type": "string"
        }
      ],
      "name": "BatchCertified",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "farmer",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "variety",
          "type": "string"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "region",
          "type": "string"
        }
      ],
      "name": "BatchCreated",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        }
      ],
      "name": "BatchOnSale",
      "type": "event"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": true,
          "internalType": "uint256",
          "name": "batchId",
          "type": "uint256"
        },
        {
          "indexed": true,
          "internalType": "address",
          "name": "mill",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "details",
          "type": "string"
        }
      ],
      "name": "BatchPressed",
      "type": "event"
    },
    {
      "inputs": [],
      "name": "authorizedLab",
      "outputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [],
      "name": "owner",
      "outputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_variety",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "_region",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "_harvestDate",
          "type": "uint256"
        }
      ],
      "name": "registerHarvest",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "_millDetails",
          "type": "string"
        }
      ],
      "name": "recordPressing",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        },
        {
          "internalType": "uint256",
          "name": "_acidityRate",
          "type": "uint256"
        }
      ],
      "name": "certifyAcidity",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        }
      ],
      "name": "putOnSale",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        }
      ],
      "name": "getBatchPart1",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "id",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "variety",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "region",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "harvestDate",
          "type": "uint256"
        },
        {
          "internalType": "address",
          "name": "farmer",
          "type": "address"
        },
        {
          "internalType": "uint8",
          "name": "status",
          "type": "uint8"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        }
      ],
      "name": "getBatchPart2",
      "outputs": [
        {
          "internalType": "string",
          "name": "millDetails",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "acidityRate",
          "type": "uint256"
        },
        {
          "internalType": "bool",
          "name": "aciditySet",
          "type": "bool"
        },
        {
          "internalType": "address",
          "name": "mill",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "certifiedDate",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "qualityGrade",
          "type": "string"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [],
      "name": "getAllBatchIds",
      "outputs": [
        {
          "internalType": "uint256[]",
          "name": "",
          "type": "uint256[]"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_newLab",
          "type": "address"
        }
      ],
      "name": "setAuthorizedLab",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "_batchId",
          "type": "uint256"
        }
      ],
      "name": "getStatusString",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    }
  ];

// ─── Globals ──────────────────────────────────────────────────────────────────
let web3;
let contract;
let userAccount;

const STATUS_LABELS = ["Récolté", "Pressé au moulin", "Certifié", "Mis en vente"];
const STATUS_ICONS  = ["🌿", "⚙️", "✅", "🛒"];
const STATUS_COLORS = ["#4a7c3f", "#c87533", "#1a6b3a", "#2563eb"];

// ─── Init ─────────────────────────────────────────────────────────────────────
async function init() {
  try {
    web3 = new Web3("http://127.0.0.1:9545");
    const accounts = await web3.eth.getAccounts();
    userAccount = accounts[0];

    document.getElementById("accountAddress").innerText = userAccount;

    contract = new web3.eth.Contract(ABI, CONTRACT_ADDRESS);

    // Show authorized lab address
    const lab = await contract.methods.authorizedLab().call();
    document.getElementById("authorizedLab").innerText = lab;

    setStatus("✅ Connecté à la blockchain OliveChain", "success");
    await loadAllBatches();
  } catch (err) {
    setStatus("❌ Erreur de connexion : " + err.message, "error");
  }
}

// ─── Farmer: Register Harvest ─────────────────────────────────────────────────
async function registerHarvest() {
  const variety     = document.getElementById("variety").value.trim();
  const region      = document.getElementById("region").value.trim();
  const harvestDate = document.getElementById("harvestDate").value;

  if (!variety || !region || !harvestDate) {
    setStatus("⚠️ Veuillez remplir tous les champs de récolte.", "warning");
    return;
  }

  const timestamp = Math.floor(new Date(harvestDate).getTime() / 1000);

  try {
    setStatus("⏳ Enregistrement de la récolte en cours...", "info");

    const receipt = await contract.methods
      .registerHarvest(variety, region, timestamp)
      .send({ from: userAccount, gas: 300000 });

    // Extract batch ID from event
    const event   = receipt.events.BatchCreated;
    const batchId = event ? event.returnValues.batchId : "?";

    setStatus(`✅ Lot #${batchId} créé avec succès !`, "success");
    document.getElementById("variety").value = "";
    document.getElementById("region").value  = "";
    await loadAllBatches();
  } catch (err) {
    setStatus("❌ Erreur : " + err.message, "error");
  }
}

// ─── Mill: Record Pressing ────────────────────────────────────────────────────
async function recordPressing() {
  const batchId    = document.getElementById("pressBatchId").value.trim();
  const millDetails = document.getElementById("millDetails").value.trim();

  if (!batchId || !millDetails) {
    setStatus("⚠️ Veuillez fournir l'ID du lot et les détails du pressage.", "warning");
    return;
  }

  try {
    setStatus("⏳ Enregistrement du pressage...", "info");

    await contract.methods
      .recordPressing(batchId, millDetails)
      .send({ from: userAccount, gas: 200000 });

    setStatus(`✅ Pressage du lot #${batchId} enregistré !`, "success");
    document.getElementById("pressBatchId").value = "";
    document.getElementById("millDetails").value  = "";
    await loadAllBatches();
  } catch (err) {
    setStatus("❌ Erreur : " + err.message, "error");
  }
}

// ─── Lab: Certify Acidity ─────────────────────────────────────────────────────
async function certifyAcidity() {
  const batchId  = document.getElementById("certBatchId").value.trim();
  const acidity  = parseFloat(document.getElementById("acidityRate").value);

  if (!batchId || isNaN(acidity)) {
    setStatus("⚠️ Veuillez fournir l'ID du lot et le taux d'acidité.", "warning");
    return;
  }

  // Convert to integer × 100 (e.g. 0.20 → 20)
  const acidityInt = Math.round(acidity * 100);

  try {
    setStatus("⏳ Certification de l'acidité (donnée immuable)...", "info");

    await contract.methods
      .certifyAcidity(batchId, acidityInt)
      .send({ from: userAccount, gas: 200000 });

    const grade = acidityInt <= 80 ? "Extra Vierge" : acidityInt <= 200 ? "Vierge" : "Lampante";
    setStatus(`✅ Lot #${batchId} certifié : ${grade} (acidité ${acidity}%)`, "success");
    document.getElementById("certBatchId").value  = "";
    document.getElementById("acidityRate").value  = "";
    await loadAllBatches();
  } catch (err) {
    setStatus("❌ Erreur (seul le laboratoire agréé peut certifier) : " + err.message, "error");
  }
}

// ─── Put on sale ──────────────────────────────────────────────────────────────
async function putOnSale() {
  const batchId = document.getElementById("saleBatchId").value.trim();

  if (!batchId) {
    setStatus("⚠️ Veuillez saisir l'ID du lot.", "warning");
    return;
  }

  try {
    setStatus("⏳ Mise en vente en cours...", "info");
    await contract.methods.putOnSale(batchId).send({ from: userAccount, gas: 100000 });
    setStatus(`✅ Lot #${batchId} mis en vente !`, "success");
    document.getElementById("saleBatchId").value = "";
    await loadAllBatches();
  } catch (err) {
    setStatus("❌ Erreur : " + err.message, "error");
  }
}

// ─── Consumer: Search batch ───────────────────────────────────────────────────
async function searchBatch() {
  const batchId = document.getElementById("searchId").value.trim();
  const resultDiv = document.getElementById("searchResult");

  if (!batchId) {
    resultDiv.innerHTML = '<p class="warn">⚠️ Veuillez saisir un identifiant de lot.</p>';
    return;
  }

  try {
    const [p1, p2] = await Promise.all([
      contract.methods.getBatchPart1(batchId).call(),
      contract.methods.getBatchPart2(batchId).call()
    ]);
    const b = normalizeBatch({ ...p1, ...p2 });

    const harvestDate   = new Date(b.harvestDate * 1000).toLocaleDateString("fr-FR");
    const certDate      = b.certifiedDate > 0
      ? new Date(b.certifiedDate * 1000).toLocaleDateString("fr-FR")
      : "—";
    const acidityStr    = b.aciditySet
      ? (b.acidityRate / 100).toFixed(2) + "%"
      : "Non certifié";
    const statusLabel   = STATUS_LABELS[b.status];
    const statusIcon    = STATUS_ICONS[b.status];
    const statusColor   = STATUS_COLORS[b.status];
    const gradeHTML     = b.qualityGrade
      ? `<span class="grade-badge grade-${b.qualityGrade.replace(" ", "-").toLowerCase()}">${b.qualityGrade}</span>`
      : '<span class="grade-badge grade-pending">En attente</span>';

    resultDiv.innerHTML = `
      <div class="batch-card">
        <div class="batch-header">
          <div class="batch-title">
            <span class="batch-num">Lot #${b.id}</span>
            ${gradeHTML}
          </div>
          <div class="batch-status" style="background:${statusColor}20;color:${statusColor};border:1px solid ${statusColor}40">
            ${statusIcon} ${statusLabel}
          </div>
        </div>

        <div class="timeline">
          <div class="tl-item ${b.status >= 0 ? 'done' : ''}">
            <div class="tl-dot">🌿</div>
            <div class="tl-content">
              <strong>Récolte</strong>
              <span>${harvestDate}</span>
              <span class="tl-sub">Variété : ${b.variety} — Région : ${b.region}</span>
              <span class="tl-addr">Agriculteur : ${shortAddr(b.farmer)}</span>
            </div>
          </div>
          <div class="tl-item ${b.status >= 1 ? 'done' : 'pending'}">
            <div class="tl-dot">⚙️</div>
            <div class="tl-content">
              <strong>Pressage au moulin</strong>
              <span>${b.millDetails || "—"}</span>
              <span class="tl-addr">Moulin : ${b.mill !== "0x0000000000000000000000000000000000000000" ? shortAddr(b.mill) : "—"}</span>
            </div>
          </div>
          <div class="tl-item ${b.status >= 2 ? 'done' : 'pending'}">
            <div class="tl-dot">🔬</div>
            <div class="tl-content">
              <strong>Certification laboratoire</strong>
              <span>Taux d'acidité : <strong>${acidityStr}</strong></span>
              <span class="tl-sub">${b.qualityGrade ? 'Classification : ' + b.qualityGrade : ''}</span>
              <span class="tl-addr">Date : ${certDate}</span>
            </div>
          </div>
          <div class="tl-item ${b.status >= 3 ? 'done' : 'pending'}">
            <div class="tl-dot">🛒</div>
            <div class="tl-content">
              <strong>Mis en vente</strong>
              <span>${b.status >= 3 ? "Disponible à la vente" : "—"}</span>
            </div>
          </div>
        </div>

        <div class="immutable-note">
          🔒 Données enregistrées de façon immuable sur la blockchain Ethereum
        </div>
      </div>
    `;
  } catch (err) {
    resultDiv.innerHTML = `<p class="error-msg">❌ Lot introuvable ou erreur : ${err.message}</p>`;
  }
}

// ─── Load all batches into the dashboard table ────────────────────────────────
async function loadAllBatches() {
  try {
    const ids = await contract.methods.getAllBatchIds().call();
    const tbody = document.getElementById("batchTableBody");
    tbody.innerHTML = "";

    if (ids.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;opacity:.5">Aucun lot enregistré</td></tr>';
      return;
    }

    for (const id of ids) {
      const [p1, p2] = await Promise.all([
        contract.methods.getBatchPart1(id).call(),
        contract.methods.getBatchPart2(id).call()
      ]);
      const b = normalizeBatch({ ...p1, ...p2 });
      const harvestDate = new Date(b.harvestDate * 1000).toLocaleDateString("fr-FR");
      const acidityStr  = b.aciditySet ? (b.acidityRate / 100).toFixed(2) + "%" : "—";
      const grade       = b.qualityGrade || "—";
      const status      = STATUS_ICONS[b.status] + " " + STATUS_LABELS[b.status];

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>#${b.id}</strong></td>
        <td>${b.variety}</td>
        <td>${b.region}</td>
        <td>${harvestDate}</td>
        <td>${acidityStr}</td>
        <td><span class="status-pill status-${b.status}">${status}</span></td>
        <td>${grade}</td>
      `;
      tbody.appendChild(tr);
    }
  } catch (err) {
    console.error("Erreur chargement lots :", err);
  }
}

// ─── Switch between account roles ────────────────────────────────────────────
async function switchAccount(index) {
  try {
    const accounts = await web3.eth.getAccounts();
    if (!accounts[index]) {
      setStatus("⚠️ Compte introuvable à l'index " + index, "warning");
      return;
    }
    userAccount = accounts[index];
    document.getElementById("accountAddress").innerText = userAccount;
    setStatus(`✅ Compte actif : ${userAccount}`, "success");
  } catch (err) {
    setStatus("❌ Erreur changement de compte : " + err.message, "error");
  }
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

// Web3 v4 returns uint256 as BigInt — convert all numeric fields to Number
function normalizeBatch(b) {
  return {
    ...b,
    id:            Number(b.id),
    harvestDate:   Number(b.harvestDate),
    acidityRate:   Number(b.acidityRate),
    certifiedDate: Number(b.certifiedDate),
    status:        Number(b.status),
  };
}

function shortAddr(addr) {
  if (!addr || addr === "0x0000000000000000000000000000000000000000") return "—";
  return addr.slice(0, 6) + "..." + addr.slice(-4);
}

function setStatus(msg, type = "info") {
  const el = document.getElementById("status");
  el.innerText = msg;
  el.className = "status-bar status-" + type;
}

window.onload = init;
