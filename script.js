// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBLM79x30vi87nujsKLFhcc9j4EmlzlmF0",
  authDomain: "portrait-18b78.firebaseapp.com",
  projectId: "portrait-18b78",
  storageBucket: "portrait-18b78.firebasestorage.app",
  messagingSenderId: "201230744236",
  appId: "1:201230744236:web:6f09fa5b7d9da6f6397d09",
  measurementId: "G-G452L7M4TY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

function salvar() {
  const dados = {
    vidaAtual: document.getElementById("vidaAtual").value,
    vidaMax: document.getElementById("vidaMax").value,
    detAtual: document.getElementById("detAtual").value,
    detMax: document.getElementById("detMax").value
  };

  localStorage.setItem("rpgData", JSON.stringify(dados));
}

function atualizarOverlay() {
  const dados = JSON.parse(localStorage.getItem("rpgData"));

  if (!dados) return;

  const vidaPercent = (dados.vidaAtual / dados.vidaMax) * 100;
  const detPercent = (dados.detAtual / dados.detMax) * 100;

  const vidaBarra = document.getElementById("vida-barra");
  const detBarra = document.getElementById("det-barra");

  if (vidaBarra) {
    vidaBarra.style.width = vidaPercent + "%";
    document.getElementById("vida-texto").innerText =
      dados.vidaAtual + "/" + dados.vidaMax;
  }

  if (detBarra) {
    detBarra.style.width = detPercent + "%";
    document.getElementById("det-texto").innerText =
      dados.detAtual + "/" + dados.detMax;
  }
}

setInterval(atualizarOverlay, 200);


