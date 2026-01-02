// ===== TAHUN OTOMATIS =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== SOAL (25) =====
let questions = [
  { q: "Fungsi utama sistem saraf adalah?", options: ["Produksi energi", "Integrasi dan koordinasi tubuh", "Antibodi", "Transport nutrisi"], answer: 1 },
  { q: "Sistem saraf pusat terdiri dari?", options: ["Otak & medulla spinalis", "Saraf kranial", "Ganglion", "Neuron"], answer: 0 },
  { q: "Neuron pembawa impuls ke SSP disebut?", options: ["Eferen", "Interneuron", "Aferen", "Motorik"], answer: 2 },
  { q: "Bagian neuron penghantar impuls?", options: ["Dendrit", "Soma", "Akson", "Nissl"], answer: 2 },
  { q: "Nodus Ranvier berfungsi untuk?", options: ["Perlambat impuls", "Percepat impuls", "Hormon", "Proteksi"], answer: 1 },
  { q: "Sinaps terbanyak di SSP?", options: ["Akso-aksonik", "Akso-somatik", "Akso-dendritik", "Dendro-dendritik"], answer: 2 },
  { q: "Sel penyokong saraf disebut?", options: ["Neuron", "Neuroglia", "Akson", "Dendrit"], answer: 1 },
  { q: "Pembentuk mielin di SSP?", options: ["Astrosit", "Mikroglia", "Oligodendrosit", "Schwann"], answer: 2 },
  { q: "Reseptor suhu?", options: ["Chemoreceptor", "Thermoreceptor", "Photoreceptor", "Baroreceptor"], answer: 1 },
  { q: "Reseptor cahaya?", options: ["Kulit", "Retina", "Cochlea", "Sinus"], answer: 1 },
  { q: "Bagian telinga penerima suara pertama?", options: ["Cochlea", "Pinna", "Stapes", "Vestibulum"], answer: 1 },
  { q: "Fungsi membrana tympanica?", options: ["Keseimbangan", "Getaran suara", "Tekanan darah", "Refleks"], answer: 1 },
  { q: "Tulang di jendela oval?", options: ["Malleus", "Incus", "Stapes", "Cochlea"], answer: 2 },
  { q: "Organ Corti terdapat di?", options: ["Vestibulum", "Cochlea", "Telinga luar", "Tengah"], answer: 1 },
  { q: "Sel rambut manusia?", options: ["Beregenerasi", "Tidak beregenerasi", "Diganti neuron", "Mitosis"], answer: 1 },
  { q: "Alat keseimbangan?", options: ["Pinna", "Cochlea", "Vestibulum & kanalis semisirkularis", "Timpani"], answer: 2 },
  { q: "Tonotopy berkaitan dengan?", options: ["Tekanan darah", "Frekuensi suara", "Keseimbangan", "Refleks"], answer: 1 },
  { q: "Frekuensi optimal pendengaran?", options: ["20–200", "200–400", "500–2000", "5000–10000"], answer: 2 },
  { q: "Penyakit virus saraf mematikan?", options: ["Epilepsi", "Meningitis", "Rabies", "Neuropati"], answer: 2 },
  { q: "Epilepsi disebabkan oleh?", options: ["Bakteri", "Kelainan listrik otak", "Tulang", "Hormon"], answer: 1 },
  { q: "Meningitis adalah radang?", options: ["Saraf perifer", "Sel otak", "Selaput otak & medulla spinalis", "Neuron"], answer: 2 },
  { q: "Neuropati perifer menyebabkan?", options: ["Penglihatan", "Hilang sensasi / lemah", "Pendengaran", "Kejang"], answer: 1 },
  { q: "Zona dendritik berfungsi untuk?", options: ["Hantar impuls", "Terima rangsang", "Mielin", "Refleks"], answer: 1 },
  { q: "Sel Schwann terdapat di?", options: ["SSP", "SST", "Otak", "Cerebellum"], answer: 1 },
  { q: "Neuron motorik membawa impuls ke?", options: ["Reseptor", "SSP", "Efektor", "Ganglion"], answer: 2 }
];

// ===== RANDOM =====
questions = questions.sort(() => Math.random() - 0.5);

// ===== VARIABEL =====
let index = 0;
let score = 0;
let timeLeft = 30;
let timer;
let userAnswers = [];

const qEl = document.getElementById("question");
const aEl = document.getElementById("answers");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

// ===== TIMER =====
function startTimer() {
  timeLeft = 30;
  timerEl.textContent = "Waktu: " + timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = "Waktu: " + timeLeft;
    if (timeLeft === 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

// ===== SOAL =====
function showQuestion() {
  clearInterval(timer);
  startTimer();
  nextBtn.disabled = true;
  aEl.innerHTML = "";
  let q = questions[index];
  qEl.textContent = q.q;

  q.options
    .map((o, i) => ({ o, i }))
    .sort(() => Math.random() - 0.5)
    .forEach(x => {
      let b = document.createElement("button");
      b.textContent = x.o;
      b.onclick = () => selectAnswer(x.i, b);
      aEl.appendChild(b);
    });
}

function selectAnswer(i, btn) {
  clearInterval(timer);
  userAnswers[index] = i;
  let correct = questions[index].answer;
  let buttons = aEl.querySelectorAll("button");
  buttons.forEach(b => b.disabled = true);

  if (i === correct) {
    btn.classList.add("correct");
    score++;
    scoreEl.textContent = "Skor: " + score;
  } else {
    btn.classList.add("wrong");
    buttons[correct].classList.add("correct");
  }
  nextBtn.disabled = false;
}

function nextQuestion() {
  index++;
  index < questions.length ? showQuestion() : showResult();
}

// ===== SIMPAN & TAMPIL =====
function showResult() {
  let name = document.getElementById("username").value || "Tanpa Nama";

  let data = {
    name,
    score,
    total: questions.length,
    answers: userAnswers,
    date: new Date().toLocaleString()
  };

  let all = JSON.parse(localStorage.getItem("quizResults")) || [];
  all.push(data);
  localStorage.setItem("quizResults", JSON.stringify(all));

  document.querySelector(".quiz-container").classList.add("hidden");
  resultEl.classList.remove("hidden");
  resultEl.innerHTML = `
    <h2>Hasil Akhir</h2>
    <p>Nama: <b>${name}</b></p>
    <p>Skor: <b>${score} / ${questions.length}</b></p>
    <button onclick="showAllResults()">Lihat Semua Peserta</button>
  `;
}

// ===== LIHAT PESERTA =====
function showAllResults() {
  let c = document.getElementById("allResults");
  let data = JSON.parse(localStorage.getItem("quizResults")) || [];
  let html = "<h3>Data Peserta</h3><table><tr><th>No</th><th>Nama</th><th>Skor</th><th>Tanggal</th></tr>";

  data.forEach((d, i) => {
    html += `<tr><td>${i+1}</td><td>${d.name}</td><td>${d.score}/${d.total}</td><td>${d.date}</td></tr>`;
  });

  html += "</table>";
  c.innerHTML = html;
  c.classList.remove("hidden");
}

// ===== MULAI =====
nextBtn.onclick = nextQuestion;
showQuestion();
