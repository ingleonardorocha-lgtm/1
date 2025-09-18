// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAlvYyMNrWzEqgUw5k7iV4KPQpmuRRh3ms",
  authDomain: "fds-sorteo.firebaseapp.com",
  projectId: "fds-sorteo",
  storageBucket: "fds-sorteo.appspot.com",
  messagingSenderId: "240336284711",
  appId: "1:240336284711:web:cd9fc3a1eecfba1b3ef202",
  measurementId: "G-YWLZ4VMNXJ"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

let isAdmin = false;

// Función de login
function loginAdmin() {
  const pass = document.getElementById("admin-pass").value;
  if (pass === "fds123") {
    isAdmin = true;
    document.getElementById("login-admin").classList.add("hidden");
    document.getElementById("admin-panel").classList.remove("hidden");
    renderAdminActions();
  } else {
    alert("Contraseña incorrecta");
  }
}

function logoutAdmin() {
  isAdmin = false;
  document.getElementById("admin-panel").classList.add("hidden");
  document.getElementById("login-admin").classList.remove("hidden");
}

// Renderizado público de la rifa
function renderPublicRifa(rifa) {
  const container = document.getElementById("public-view");
  if (!rifa) {
    container.innerHTML = "<p>No hay rifas activas.</p>";
    return;
  }
  container.innerHTML = `
    <h2>${rifa.titulo}</h2>
    <p>${rifa.descripcion}</p>
    <p><b>Premio:</b> ${rifa.premio}</p>
    <p><b>Acumulado:</b> ${rifa.acumulado}</p>
    <p><b>Fecha:</b> ${rifa.fechaHora}</p>
    <div class="tabla-numeros">
      ${rifa.numeros.map(n => `<span class="num ${!n.disponible ? 'no' : ''}">${n.numero}</span>`).join("")}
    </div>
  `;
}

// Renderizado admin (solo cuando está logueado)
function renderAdminActions() {
  if (!isAdmin) return;
  const adminDiv = document.getElementById("admin-actions");
  adminDiv.innerHTML = `
    <button>➕ Crear nueva rifa</button>
    <button>✏️ Editar rifa</button>
    <button>📋 Asignar ganador</button>
    <button>🗑️ Eliminar rifa</button>
  `;
}
