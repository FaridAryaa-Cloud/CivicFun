// ==========================================================================
// CIVICFUN JAVASCRIPT LOGIC
// ==========================================================================

// Sound Synthesizer (Web Audio API)
let isSoundEnabled = true;
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

function playSound(type) {
  if (!isSoundEnabled) return;
  try {
    initAudio();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    const now = audioCtx.currentTime;
    
    if (type === 'click') {
      // Bubble pop sound
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'correct') {
      // Happy chime sound
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
      osc.frequency.setValueAtTime(1046.50, now + 0.24); // C6
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.3);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (type === 'incorrect') {
      // Fail buzz sound
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(110, now + 0.25);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'flip') {
      // Soft card swish
      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.15);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'success') {
      // Victory fanfare
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(261.63, now); // C4
      osc.frequency.setValueAtTime(329.63, now + 0.1); // E4
      osc.frequency.setValueAtTime(392.00, now + 0.2); // G4
      osc.frequency.setValueAtTime(523.25, now + 0.3); // C5
      osc.frequency.setValueAtTime(523.25, now + 0.4); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.5); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.6); // G5
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.linearRampToValueAtTime(0.3, now + 0.7);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.95);
      osc.start(now);
      osc.stop(now + 0.95);
    }
  } catch (e) {
    console.warn("Web Audio API not supported or blocked: ", e);
  }
}

// --------------------------------------------------------------------------
// Navigation & Snap Scroll Integration
// --------------------------------------------------------------------------
const snapContainer = document.getElementById('snapContainer');
const slides = document.querySelectorAll('.slide');
const navItems = document.querySelectorAll('.nav-item');
const dotIndicators = document.querySelectorAll('.dot-indicator');

let currentSlideIdx = 0;
let isScrolling = false;

// Update Navigation visual status
function updateNav(slideIdx) {
  currentSlideIdx = slideIdx;
  
  // Navbar Links
  navItems.forEach((item, idx) => {
    if (idx === slideIdx) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Dots
  dotIndicators.forEach((dot, idx) => {
    if (idx === slideIdx) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

// Handle scroll detecting active slide
snapContainer.addEventListener('scroll', () => {
  if (isScrolling) return;
  
  const containerScrollTop = snapContainer.scrollTop;
  const slideHeight = snapContainer.clientHeight;
  
  // Calculate current slide index based on midpoint of scrolling
  const activeIdx = Math.round(containerScrollTop / slideHeight);
  if (activeIdx !== currentSlideIdx && activeIdx >= 0 && activeIdx < slides.length) {
    updateNav(activeIdx);
  }
});

// Scroll to specific slide index
function scrollToSlide(slideIdx) {
  if (slideIdx < 0 || slideIdx >= slides.length) return;
  
  isScrolling = true;
  updateNav(slideIdx);
  
  const targetElement = slides[slideIdx];
  snapContainer.scrollTo({
    top: targetElement.offsetTop,
    behavior: 'smooth'
  });

  // Release scroll lock after animation finishes
  setTimeout(() => {
    isScrolling = false;
  }, 700);
}

// Event Listeners for Nav clicks
navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    playSound('click');
    const slideIdx = parseInt(item.getAttribute('data-slide'));
    scrollToSlide(slideIdx);
  });
});

dotIndicators.forEach(dot => {
  dot.addEventListener('click', () => {
    playSound('click');
    const slideIdx = parseInt(dot.getAttribute('data-slide'));
    scrollToSlide(slideIdx);
  });
});

document.getElementById('startBtn').addEventListener('click', (e) => {
  e.preventDefault();
  playSound('click');
  scrollToSlide(1); // Go to Materi
});

document.getElementById('scrollIndicator').addEventListener('click', () => {
  playSound('click');
  scrollToSlide(1);
});

document.getElementById('logoLink').addEventListener('click', (e) => {
  e.preventDefault();
  playSound('click');
  scrollToSlide(0);
});

// Audio Toggle button handler
const audioToggleBtn = document.getElementById('audioToggleBtn');
audioToggleBtn.addEventListener('click', () => {
  isSoundEnabled = !isSoundEnabled;
  if (isSoundEnabled) {
    audioToggleBtn.textContent = '🔊';
    initAudio();
    playSound('click');
  } else {
    audioToggleBtn.textContent = '🔇';
  }
});

// --------------------------------------------------------------------------
// Loader Screen
// --------------------------------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const loader = document.getElementById('loaderOverlay');
    loader.classList.add('hide');
  }, 2500); // 2.5s matched with progress fill
});

// --------------------------------------------------------------------------
// Slide 2 - Modals & Tabs (Materi)
// --------------------------------------------------------------------------
function openModal(modalId) {
  playSound('click');
  const modal = document.getElementById(modalId);
  modal.classList.add('show');
  
  // Make sure first tab is active when modal opens
  const tabs = modal.querySelectorAll('.materi-tab-btn');
  const contents = modal.querySelectorAll('.materi-tab-content');
  if (tabs.length > 0) {
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));
    tabs[0].classList.add('active');
    contents[0].classList.add('active');
  }
}

function closeModal(modalId) {
  playSound('click');
  document.getElementById(modalId).classList.remove('show');
}

function switchTab(button, tabId) {
  playSound('click');
  const modalBody = button.closest('.modal-card');
  
  // Reset tabs
  modalBody.querySelectorAll('.materi-tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Hide all tab contents
  modalBody.querySelectorAll('.materi-tab-content').forEach(content => {
    content.classList.remove('active');
  });
  
  // Activate selected tab & content
  button.classList.add('active');
  document.getElementById(tabId).classList.add('active');
}

// Hook up materi card clicks
document.getElementById('cardPancasila').addEventListener('click', () => openModal('modalPancasila'));
document.getElementById('cardHakKewajiban').addEventListener('click', () => openModal('modalHakKewajiban'));
document.getElementById('cardGotongRoyong').addEventListener('click', () => openModal('modalGotongRoyong'));

// Close modal when clicking outside of it
window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    playSound('click');
    e.target.classList.remove('show');
  }
});

// --------------------------------------------------------------------------
// Slide 3 - Flashcards
// --------------------------------------------------------------------------
const flashcards = document.querySelectorAll('.flashcard-wrapper');
flashcards.forEach(card => {
  card.addEventListener('click', () => {
    playSound('flip');
    card.classList.toggle('flipped');
  });
});

// --------------------------------------------------------------------------
// Slide 4 - Game: Sortir Sikap Terpuji vs Buruk
// --------------------------------------------------------------------------
const gamePool = [
  {
    text: "Menolong teman yang terjatuh dari sepeda.",
    icon: "🤝",
    isCorrect: true, // True = Sikap Terpuji
    explanation: "Betul sekali! Menolong sesama manusia adalah wujud nyata dari pengamalan Sila ke-2 Pancasila yang mulia."
  },
  {
    text: "Mendengarkan penjelasan Guru dengan fokus.",
    icon: "👨‍🏫",
    isCorrect: true,
    explanation: "Hebat! Menghormati guru di sekolah adalah kewajiban utama setiap siswa teladan."
  },
  {
    text: "Menyerobot antrean teman di kantin sekolah.",
    icon: "🏃‍♂️💨",
    isCorrect: false, // False = Sikap Buruk
    explanation: "Tepat! Menyerobot antrean merugikan teman lain dan melanggar ketertiban sosial (tidak sesuai Sila ke-5)."
  },
  {
    text: "Berdiskusi santun untuk memilih ketua kelas.",
    icon: "🗣️",
    isCorrect: true,
    explanation: "Keren! Bermusyawarah secara tertib mengamalkan nilai luhur Sila ke-4 Pancasila."
  },
  {
    text: "Membuang sampah bekas jajanan di selokan sekolah.",
    icon: "🚯",
    isCorrect: false,
    explanation: "Benar! Membuang sampah sembarangan merusak alam dan bertentangan dengan rasa tanggung jawab lingkungan."
  },
  {
    text: "Mencoret-coret meja kelas dengan spidol permanen.",
    icon: "✏️",
    isCorrect: false,
    explanation: "Betul! Merusak fasilitas umum sekolah adalah tindakan yang merugikan semua warga sekolah."
  },
  {
    text: "Menjenguk teman sekelas yang sedang terbaring sakit.",
    icon: "🩹",
    isCorrect: true,
    explanation: "Luar biasa! Menjenguk teman sakit memupuk rasa peduli sosial dan kebersamaan (Sila ke-2)."
  },
  {
    text: "Mengejek warna kulit atau asal daerah teman sekelas.",
    icon: "🤫",
    isCorrect: false,
    explanation: "Tepat! Mengejek teman merusak persatuan bangsa dan melanggar sila ke-3 Pancasila."
  }
];

let gameQuestions = [];
let gameCurrentIdx = 0;
let gameScore = 0;

const gameStartScreen = document.getElementById('gameStartScreen');
const gameActiveScreen = document.getElementById('gameActiveScreen');
const gameEndScreen = document.getElementById('gameEndScreen');
const gameActionCard = document.getElementById('gameActionCard');
const gameActionIcon = document.getElementById('gameActionIcon');
const gameActionText = document.getElementById('gameActionText');
const gameCurrentQ = document.getElementById('gameCurrentQ');
const gameScoreVal = document.getElementById('gameScoreVal');
const gameFeedback = document.getElementById('gameFeedback');
const feedbackIcon = document.getElementById('feedbackIcon');
const feedbackTitle = document.getElementById('feedbackTitle');
const feedbackDesc = document.getElementById('feedbackDesc');
const gameFinalScore = document.getElementById('gameFinalScore');

// Start Game
document.getElementById('startGameBtn').addEventListener('click', () => {
  playSound('click');
  gameStartScreen.style.display = 'none';
  gameActiveScreen.style.display = 'block';
  gameEndScreen.style.display = 'none';
  
  // Shuffle pool and select 5 questions
  gameQuestions = [...gamePool].sort(() => 0.5 - Math.random()).slice(0, 5);
  gameCurrentIdx = 0;
  gameScore = 0;
  
  showQuestion();
});

function showQuestion() {
  const currentQ = gameQuestions[gameCurrentIdx];
  gameCurrentQ.textContent = gameCurrentIdx + 1;
  gameScoreVal.textContent = gameScore;
  
  // Update card content with simple scale animation
  gameActionIcon.textContent = currentQ.icon;
  gameActionText.textContent = currentQ.text;
  
  gameActionCard.style.animation = 'none';
  void gameActionCard.offsetWidth; // trigger reflow
  gameActionCard.style.animation = 'popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
}

function handleAnswer(userSelectsYes) {
  const currentQ = gameQuestions[gameCurrentIdx];
  const isCorrectAnswer = (userSelectsYes === currentQ.isCorrect);
  
  if (isCorrectAnswer) {
    playSound('correct');
    gameScore += 20; // 5 questions * 20 pts = 100 max
    feedbackIcon.textContent = "🎉";
    feedbackTitle.textContent = "Hebat! Benar Sekali!";
    feedbackTitle.className = "feedback-title correct";
    
    // Trigger confetti particles
    triggerConfetti(30);
  } else {
    playSound('incorrect');
    feedbackIcon.textContent = "💡";
    feedbackTitle.textContent = "Kurang Tepat, Ayoo Belajar!";
    feedbackTitle.className = "feedback-title incorrect";
  }
  
  feedbackDesc.textContent = currentQ.explanation;
  gameFeedback.classList.add('show');
}

document.getElementById('btnYes').addEventListener('click', () => handleAnswer(true));
document.getElementById('btnNo').addEventListener('click', () => handleAnswer(false));

document.getElementById('nextQuestBtn').addEventListener('click', () => {
  playSound('click');
  gameFeedback.classList.remove('show');
  
  gameCurrentIdx++;
  if (gameCurrentIdx < gameQuestions.length) {
    showQuestion();
  } else {
    endGame();
  }
});

function endGame() {
  playSound('success');
  gameActiveScreen.style.display = 'none';
  gameEndScreen.style.display = 'block';
  gameFinalScore.textContent = gameScore;
  
  // Update certificate score text
  document.getElementById('certScoreText').textContent = gameScore;
}

document.getElementById('restartGameBtn').addEventListener('click', () => {
  playSound('click');
  gameEndScreen.style.display = 'none';
  gameStartScreen.style.display = 'block';
});

document.getElementById('goCertBtn').addEventListener('click', (e) => {
  e.preventDefault();
  playSound('click');
  scrollToSlide(5); // Go to certificate slide
});

// --------------------------------------------------------------------------
// Slide 5 - Choose Your Own Adventure Story (Cerita Interaktif)
// --------------------------------------------------------------------------
const storyNodes = {
  start: {
    text: "Dika berjalan santai ke sekolah. Tiba-tiba, ia melihat beberapa botol plastik kosong berserakan di rumput dekat taman sekolah. Apa yang sebaiknya Dika lakukan?",
    avatar: "👦",
    progress: "Bagian 1 dari 2",
    choices: [
      {
        text: "Membiarkannya saja karena bel sekolah akan segera berbunyi.",
        node: "ignore_trash",
        icon: "🚮"
      },
      {
        text: "Memungut botol itu lalu membuangnya ke tempat sampah terdekat.",
        node: "collect_trash",
        icon: "🗑️"
      }
    ]
  },
  ignore_trash: {
    text: "Dika buru-buru masuk ke kelas. Dika merasa kurang tenang karena membiarkan gerbang sekolah terlihat kotor. Saat istirahat, ia melihat Doni lesu di pojokan karena lupa membawa bekal makan siang. Tindakan apa yang Dika ambil?",
    avatar: "😟",
    progress: "Bagian 2 dari 2",
    choices: [
      {
        text: "Makan bekal rotinya sendiri di pojokan agar tidak perlu membaginya.",
        node: "ending_selfish",
        icon: "🍞"
      },
      {
        text: "Mendekati Doni dan mengajaknya makan bersama dengan membagi roti jadi dua.",
        node: "ending_half_good",
        icon: "🤝"
      }
    ]
  },
  collect_trash: {
    text: "Hebat! Taman sekolah menjadi bersih dan rapi kembali. Ibu Guru tersenyum bangga melihat tindakan Dika. Saat istirahat kelas, Dika melihat Doni tampak sangat lapar karena lupa membawa bekal makanan. Apa yang Dika lakukan?",
    avatar: "😊",
    progress: "Bagian 2 dari 2",
    choices: [
      {
        text: "Makan makanannya sendiri dengan cepat agar tidak perlu berbagi.",
        node: "ending_half_good_2",
        icon: "🍞"
      },
      {
        text: "Menghampiri Doni dan membagikan setengah bekal makanannya secara adil.",
        node: "ending_super_hero",
        icon: "🤝"
      }
    ]
  },
  ending_selfish: {
    text: "Dika pulang sekolah dengan perasaan lesu dan sedih. Ia tidak membantu menjaga kebersihan dan juga membiarkan temannya kelaparan. Dika berjanji dalam hati untuk lebih peduli pada sesama dan lingkungan esok hari. Tetap semangat memperbaiki sikap ya, Dika!",
    avatar: "😢",
    progress: "Petualangan Selesai",
    choices: [
      {
        text: "Ulangi Cerita Petualangan 🔄",
        node: "start",
        icon: "🔄"
      }
    ]
  },
  ending_half_good: {
    text: "Doni sangat senang dan berterima kasih kepada Dika atas rotinya! Berbagi makanan membuat hubungan pertemanan mereka semakin erat. Dika senang, walau ia masih sedikit menyesal tidak membuang sampah pagi tadi. Langkah awal kepedulian yang bagus!",
    avatar: "🙂",
    progress: "Petualangan Selesai",
    choices: [
      {
        text: "Ulangi Cerita Petualangan 🔄",
        node: "start",
        icon: "🔄"
      }
    ]
  },
  ending_half_good_2: {
    text: "Dika dipuji Ibu Guru karena peduli sampah sekolah. Namun, ia merasa bersalah karena membiarkan perut Doni kelaparan saat ia kenyang sendiri. Mari kita latih lagi sikap peduli kita secara seimbang untuk sesama makhluk hidup ya!",
    avatar: "😐",
    progress: "Petualangan Selesai",
    choices: [
      {
        text: "Ulangi Cerita Petualangan 🔄",
        node: "start",
        icon: "🔄"
      }
    ]
  },
  ending_super_hero: {
    text: "Luar biasa! Dika resmi menjadi Warga Negara Teladan Cilik hari ini! Ia menjaga bumi dengan memungut sampah, dan mempraktikkan keadilan sosial dengan berbagi makanan dengan tulus. Ibu Guru memberikan Dika Bintang Penghargaan khusus di kelas! Selamat! ⭐🏆",
    avatar: "😎",
    progress: "Petualangan Selesai",
    choices: [
      {
        text: "Ulangi Cerita Petualangan 🔄",
        node: "start",
        icon: "🔄"
      }
    ]
  }
};

let currentStoryNode = "start";

function loadStoryNode(nodeKey) {
  currentStoryNode = nodeKey;
  const node = storyNodes[nodeKey];
  
  const textEl = document.getElementById('storyText');
  const avatarEl = document.getElementById('storyAvatar');
  const progressEl = document.getElementById('storyProgress');
  const choicesArea = document.getElementById('storyChoicesArea');
  
  // Sound feedback
  if (nodeKey === 'start') {
    playSound('click');
  } else if (nodeKey.startsWith('ending')) {
    playSound('success');
    triggerConfetti(50);
  } else {
    playSound('click');
  }
  
  // Animation transitions
  textEl.style.opacity = '0';
  avatarEl.style.transform = 'scale(0.5)';
  
  setTimeout(() => {
    textEl.textContent = node.text;
    avatarEl.textContent = node.avatar;
    progressEl.textContent = node.progress;
    
    // Set custom visual styles for endings
    if (nodeKey.startsWith('ending')) {
      avatarEl.style.backgroundColor = 'var(--color-yellow)';
    } else {
      avatarEl.style.backgroundColor = 'var(--color-green-light)';
    }
    
    textEl.style.opacity = '1';
    avatarEl.style.transform = 'scale(1)';
    
    // Render choice buttons
    choicesArea.innerHTML = '';
    node.choices.forEach(choice => {
      const btn = document.createElement('button');
      btn.className = 'btn-story-choice';
      btn.innerHTML = `<span>${choice.icon}</span> ${choice.text}`;
      btn.addEventListener('click', () => loadStoryNode(choice.node));
      choicesArea.appendChild(btn);
    });
  }, 200);
}

// Initialize Story
loadStoryNode("start");

// --------------------------------------------------------------------------
// Slide 6 - Certificate Generator
// --------------------------------------------------------------------------
const userNameInput = document.getElementById('userNameInput');
const certNameText = document.getElementById('certNameText');
const certScoreText = document.getElementById('certScoreText');
const downloadCertBtn = document.getElementById('downloadCertBtn');

// Auto update certificate name preview while typing
userNameInput.addEventListener('input', (e) => {
  let name = e.target.value.toUpperCase();
  if (name.trim() === '') {
    certNameText.textContent = "BUDI SANTOSO";
  } else {
    certNameText.textContent = name;
  }
});

// Canvas rendering to generate PNG certificate
downloadCertBtn.addEventListener('click', () => {
  playSound('click');
  
  const studentName = userNameInput.value.trim() !== '' ? userNameInput.value : "BUDI SANTOSO";
  const finalScore = gameScore;
  
  // Create high-res Canvas for crispy image export
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 850;
  const ctx = canvas.getContext('2d');
  
  // Draw Background
  ctx.fillStyle = '#FFFDF6';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Draw dotted pattern on background
  ctx.fillStyle = 'rgba(141, 228, 161, 0.25)';
  for (let x = 0; x < canvas.width; x += 40) {
    for (let y = 0; y < canvas.height; y += 40) {
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  // Draw thick borders
  ctx.strokeStyle = '#1B4332';
  ctx.lineWidth = 14;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
  
  ctx.strokeStyle = '#1B4332';
  ctx.lineWidth = 4;
  ctx.strokeRect(35, 35, canvas.width - 70, canvas.height - 70);
  
  // Draw corner ornaments
  const drawCorner = (x, y, dx, dy) => {
    ctx.strokeStyle = '#1B4332';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(x + dx, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + dy);
    ctx.stroke();
  };
  drawCorner(45, 45, 60, 60);
  drawCorner(canvas.width - 45, 45, -60, 60);
  drawCorner(45, canvas.height - 45, 60, -60);
  drawCorner(canvas.width - 45, canvas.height - 45, -60, -60);
  
  // Draw Header
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  ctx.fillStyle = '#1B4332';
  ctx.font = '900 32px Poppins, Nunito, sans-serif';
  ctx.fillText('SERTIFIKAT PENGHARGAAN', canvas.width / 2, 110);
  
  // Line under header
  ctx.strokeStyle = '#1B4332';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 - 200, 140);
  ctx.lineTo(canvas.width / 2 + 200, 140);
  ctx.stroke();
  
  // Title
  ctx.fillStyle = '#FF9F43';
  ctx.font = '900 68px Poppins, Nunito, sans-serif';
  // Shadow of text
  ctx.fillText('ANAK HEBAT PANCASILA', canvas.width / 2 + 4, 214);
  ctx.fillStyle = '#FFD369';
  ctx.fillText('ANAK HEBAT PANCASILA', canvas.width / 2, 210);
  
  // Subtitle
  ctx.fillStyle = '#1B4332';
  ctx.font = 'bold 24px Nunito, sans-serif';
  ctx.fillText('Diberikan Kepada Siswa Teladan:', canvas.width / 2, 300);
  
  // Name
  ctx.fillStyle = '#081C15';
  ctx.font = '900 52px Nunito, sans-serif';
  ctx.fillText(studentName.toUpperCase(), canvas.width / 2, 400);
  
  // Underline name
  ctx.strokeStyle = '#1B4332';
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2 - 350, 440);
  ctx.lineTo(canvas.width / 2 + 350, 440);
  ctx.stroke();
  ctx.setLineDash([]); // Reset dashed lines
  
  // Award Description Text
  ctx.fillStyle = '#1B4332';
  ctx.font = '700 24px Nunito, sans-serif';
  const descText1 = `Telah berhasil menyelesaikan seluruh materi pembelajaran CivicFun dengan baik`;
  const descText2 = `serta sukses mengumpulkan nilai Game sebesar ${finalScore} Poin!`;
  ctx.fillText(descText1, canvas.width / 2, 510);
  ctx.fillText(descText2, canvas.width / 2, 555);
  
  // Draw Stamp of approval
  const stampX = 220;
  const stampY = 700;
  
  ctx.strokeStyle = '#FFD369';
  ctx.lineWidth = 5;
  ctx.fillStyle = '#FF9F43';
  ctx.beginPath();
  ctx.arc(stampX, stampY, 65, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  
  ctx.strokeStyle = '#FFFDF6';
  ctx.lineWidth = 3;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.arc(stampX, stampY, 55, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 22px Poppins, sans-serif';
  ctx.save();
  ctx.translate(stampX, stampY);
  ctx.rotate(-15 * Math.PI / 180);
  ctx.fillText('LULUS', 0, -10);
  ctx.font = '900 16px Poppins, sans-serif';
  ctx.fillText('⭐ OK ⭐', 0, 15);
  ctx.restore();
  
  // Draw Signature area
  const signX = canvas.width - 250;
  const signY = 720;
  
  ctx.strokeStyle = '#1B4332';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(signX - 100, signY);
  ctx.lineTo(signX + 100, signY);
  ctx.stroke();
  
  // Signature handwriting mimic
  ctx.fillStyle = '#1B4332';
  ctx.font = 'italic 32px Georgia, serif';
  ctx.fillText('Ayu Guru', signX, signY - 25);
  
  ctx.fillStyle = '#1B4332';
  ctx.font = '800 18px Nunito, sans-serif';
  ctx.fillText('Ibu Guru Ayu, S.Pd.', signX, signY + 30);
  
  // Trigger particle explosion
  triggerConfetti(80);
  
  // Create download link and trigger
  setTimeout(() => {
    const link = document.createElement('a');
    link.download = `Sertifikat_CivicFun_${studentName.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }, 100);
});

// --------------------------------------------------------------------------
// Particle Confetti Effect
// --------------------------------------------------------------------------
function triggerConfetti(count) {
  const container = document.body;
  const colors = ['#A8E6CF', '#8DE4A1', '#FFD369', '#FF9F43', '#FF6B6B', '#4EA8DE'];
  
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-particle';
    
    // Custom inline style for randomized physics
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 10 + 6;
    const startX = Math.random() * window.innerWidth;
    const startY = window.innerHeight + 10;
    const moveX = (Math.random() - 0.5) * 300;
    const height = Math.random() * 400 + 300;
    const duration = Math.random() * 1.5 + 1.5;
    
    p.style.cssText = `
      position: fixed;
      left: ${startX}px;
      top: ${startY}px;
      width: ${size}px;
      height: ${size}px;
      background-color: ${color};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      z-index: 9999;
      pointer-events: none;
      box-shadow: 1.5px 1.5px 0px #1B4332;
      opacity: 0.9;
    `;
    
    container.appendChild(p);
    
    // Animate via JS to prevent bloating CSS file with dynamic frames
    const anim = p.animate([
      { transform: `translate(0, 0) rotate(0deg)`, opacity: 0.9 },
      { transform: `translate(${moveX}px, -${height}px) rotate(${Math.random() * 720}deg)`, opacity: 0.9 },
      { transform: `translate(${moveX + (Math.random() - 0.5) * 100}px, -${height - 150}px) rotate(${Math.random() * 1080}deg)`, opacity: 0 }
    ], {
      duration: duration * 1000,
      easing: 'cubic-bezier(0.1, 0.8, 0.25, 1)',
      fill: 'forwards'
    });
    
    anim.onfinish = () => p.remove();
  }
}
