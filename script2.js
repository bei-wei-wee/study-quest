// All 38 Wizard Titles across 6 Categories
const WIZARD_TITLES = [
  // 1. Starting Level
  { id: 'new-wizard', category: 'Starting Level', name: 'New Wizard', icon: '🪄', cost: 0, req: 'Starter Title' },
  { id: 'first-step', category: 'Starting Level', name: 'First Step Hero', icon: '👣', cost: 50, req: '50 XP' },
  { id: 'book-opener', category: 'Starting Level', name: 'Book Opener', icon: '📖', cost: 75, req: '75 XP' },
  { id: 'curious-learner', category: 'Starting Level', name: 'Curious Learner', icon: '🔍', cost: 100, req: '100 XP' },
  { id: 'magic-beginner', category: 'Starting Level', name: 'Magic Beginner', icon: '✨', cost: 120, req: '120 XP' },

  // 2. Daily Motivation
  { id: 'daily-star', category: 'Daily Motivation', name: 'Daily Star', icon: '🌟', cost: 150, req: '150 XP' },
  { id: 'focus-king-queen', category: 'Daily Motivation', name: 'Focus King / Queen', icon: '👑', cost: 200, req: '200 XP' },
  { id: 'no-distraction', category: 'Daily Motivation', name: 'No Distraction Hero', icon: '🛡️', cost: 220, req: '220 XP' },
  { id: 'early-riser', category: 'Daily Motivation', name: 'Early Riser', icon: '🌅', cost: 180, req: '180 XP' },
  { id: 'night-owl', category: 'Daily Motivation', name: 'Night Owl Scholar', icon: '🦉', cost: 180, req: '180 XP' },

  // 3. Streak Titles
  { id: 'streak-3', category: 'Streak Titles', name: '3 Day Streak - Rising Star', icon: '🔥', cost: 150, req: '3-Day Streak' },
  { id: 'streak-7', category: 'Streak Titles', name: '7 Day Streak - Consistent Wizard', icon: '⚡', cost: 300, req: '7-Day Streak' },
  { id: 'streak-14', category: 'Streak Titles', name: '14 Day Streak - Unstoppable', icon: '☄️', cost: 500, req: '14-Day Streak' },
  { id: 'streak-30', category: 'Streak Titles', name: '30 Day Streak - Legend of Study', icon: '🐉', cost: 850, req: '30-Day Streak' },
  { id: 'streak-100', category: 'Streak Titles', name: '100 Day Streak - Master of Discipline', icon: '🏆', cost: 1500, req: '100-Day Streak' },

  // 4. XP / Level Titles
  { id: 'xp-hunter', category: 'XP / Level Titles', name: 'XP Hunter', icon: '🏹', cost: 250, req: '250 XP' },
  { id: 'level-up-star', category: 'XP / Level Titles', name: 'Level Up Star', icon: '🌠', cost: 300, req: '300 XP' },
  { id: 'potion-master', category: 'XP / Level Titles', name: 'Potion Master', icon: '🧪', cost: 400, req: '400 XP' },
  { id: 'spell-caster', category: 'XP / Level Titles', name: 'Spell Caster', icon: '🔮', cost: 450, req: '450 XP' },
  { id: 'scroll-finisher', category: 'XP / Level Titles', name: 'Scroll Finisher', icon: '📜', cost: 500, req: '500 XP' },
  { id: 'library-royalty', category: 'XP / Level Titles', name: 'Library King / Queen', icon: '🏛️', cost: 650, req: '650 XP' },

  // 5. Exam / Task Titles
  { id: 'task-crusher', category: 'Exam / Task Titles', name: 'Task Crusher', icon: '⚔️', cost: 250, req: '250 XP' },
  { id: 'exam-warrior', category: 'Exam / Task Titles', name: 'Exam Warrior', icon: '🛡️', cost: 350, req: '350 XP' },
  { id: 'topper-mindset', category: 'Exam / Task Titles', name: 'Topper Mindset', icon: '🧠', cost: 450, req: '450 XP' },
  { id: 'homework-hero', category: 'Exam / Task Titles', name: 'Homework Hero', icon: '📚', cost: 200, req: '200 XP' },
  { id: 'revision-master', category: 'Exam / Task Titles', name: 'Revision Master', icon: '🔁', cost: 350, req: '350 XP' },
  { id: 'goal-achiever', category: 'Exam / Task Titles', name: 'Goal Achiever', icon: '🎯', cost: 400, req: '400 XP' },

  // 6. Special / Fun Titles
  { id: 'gryffindor-brave', category: 'Special / Fun Titles', name: 'Gryffindor Brave', icon: '🦁', cost: 300, req: 'House Honor' },
  { id: 'ravenclaw-genius', category: 'Special / Fun Titles', name: 'Ravenclaw Genius', icon: '🦅', cost: 300, req: 'House Honor' },
  { id: 'hufflepuff-hardworker', category: 'Special / Fun Titles', name: 'Hufflepuff Hardworker', icon: '🦡', cost: 300, req: 'House Honor' },
  { id: 'slytherin-smart', category: 'Special / Fun Titles', name: 'Slytherin Smart', icon: '🐍', cost: 300, req: 'House Honor' },
  { id: 'hogwarts-champion', category: 'Special / Fun Titles', name: 'Hogwarts Champion', icon: '🏅', cost: 750, req: '750 XP' },
  { id: 'professors-fav', category: 'Special / Fun Titles', name: "Professor's Favourite", icon: '🎓', cost: 500, req: '500 XP' },
  { id: 'future-topper', category: 'Special / Fun Titles', name: 'Future Topper', icon: '🚀', cost: 400, req: '400 XP' },
  { id: 'dream-chaser', category: 'Special / Fun Titles', name: 'Dream Chaser', icon: '💫', cost: 250, req: '250 XP' },
  { id: 'never-give-up', category: 'Special / Fun Titles', name: 'Never Give Up Star', icon: '⭐', cost: 350, req: '350 XP' },
  { id: 'proud-of-you', category: 'Special / Fun Titles', name: 'Proud of You', icon: '💛', cost: 100, req: 'Self-Love Boost' }
];

const DEFAULT_STATE = {
  wizardName: 'Wizard Student',
  house: 'Ravenclaw',
  xpCoins: 1250,
  totalXp: 1850,
  streak: 7,
  focusHours: 12.5,
  unlockedTitles: ['new-wizard', 'first-step', 'book-opener'],
  equippedTitle: 'new-wizard',
  weeklyHours: [2.0, 2.5, 4.0, 3.0, 3.8, 1.5, 2.2],
  subjects: [
    { name: 'Programming', progress: 75 },
    { name: 'ICT', progress: 60 },
    { name: 'ICP', progress: 82 },
    { name: 'Pakistan Studies', progress: 54 },
    { name: 'Islamic Studies', progress: 70 },
    { name: 'PF Lab', progress: 45 },
    { name: 'ICT Lab', progress: 63 },
    { name: 'Exam Preparation', progress: 90 }
  ],
  quests: [
    { id: 1, subject: 'Programming Quest', task: 'Complete loop & array exercises in C++', xp: 45, done: false },
    { id: 2, subject: 'Islamic Studies Quest', task: 'Read 2 chapters & summarize key points', xp: 30, done: true },
    { id: 3, subject: 'ICT Lab Quest', task: 'Practice HTML & CSS layout structure', xp: 40, done: false },
    { id: 4, subject: 'Pakistan Studies Quest', task: 'Revise historical timeline notes', xp: 30, done: true },
    { id: 5, subject: 'Exam Preparation Quest', task: 'Solve past paper MCQs', xp: 60, done: false }
  ],
  events: [
    { id: 1, type: 'EXAM', title: 'Programming Fundamentals Exam', date: '2026-12-10', note: 'Lab 3 • 90 min' },
    { id: 2, type: 'EXAM', title: 'ICT Theory Quiz', date: '2026-12-14', note: 'Room 2B • 45 min' },
    { id: 3, type: 'TASK', title: 'Submit English Story Assignment', date: '2026-12-06', note: 'Short Story Draft' }
  ]
};

let state = JSON.parse(localStorage.getItem('studyQuestState')) || structuredClone(DEFAULT_STATE);
let selectedCategory = 'All';
let currentCalDate = new Date(2026, 11, 1); // December 2026

// Timer state
let timerDuration = 25 * 60;
let timerRemaining = timerDuration;
let timerInterval = null;

function saveState() {
  localStorage.setItem('studyQuestState', JSON.stringify(state));
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// Create floating sparkles
function initSparkles() {
  const container = document.getElementById('sparkleBg');
  for (let i = 0; i < 28; i++) {
    const sp = document.createElement('div');
    sp.className = 'sparkle';
    sp.style.left = Math.random() * 100 + 'vw';
    sp.style.animationDuration = 6 + Math.random() * 9 + 's';
    sp.style.animationDelay = Math.random() * 8 + 's';
    container.appendChild(sp);
  }
}

// Navigation
function switchView(viewName) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById('view-' + viewName);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-btn, .m-nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Modals
function openModal(id) {
  document.getElementById(id).classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function getEquippedTitleObj() {
  return WIZARD_TITLES.find(t => t.id === state.equippedTitle) || WIZARD_TITLES[0];
}

// Render All UI Sections
function renderAll() {
  const equipped = getEquippedTitleObj();
  const level = Math.floor(state.totalXp / 150) + 1;
  const nextLevelXp = level * 150;
  const prevLevelXp = (level - 1) * 150;
  const pct = Math.min(100, Math.round(((state.totalXp - prevLevelXp) / 150) * 100));

  // Header & Dashboard text
  document.getElementById('headerWizardName').textContent = state.wizardName;
  document.getElementById('headerEquippedTitle').textContent = `${equipped.icon} ${equipped.name}`;
  document.getElementById('headerXpCoins').textContent = `${state.xpCoins.toLocaleString()} XP`;

  document.getElementById('dashWizardName').textContent = state.wizardName;
  document.getElementById('dashEquippedTitle').textContent = `${equipped.icon} ${equipped.name}`;
  document.getElementById('dashStreak').textContent = `${state.streak}-Day Streak`;
  document.getElementById('dashXpLevel').textContent = `${state.totalXp.toLocaleString()} / ${nextLevelXp.toLocaleString()} XP`;
  document.getElementById('dashLevelText').textContent = `Level ${level} Scholar`;

  const completedQuests = state.quests.filter(q => q.done).length;
  document.getElementById('dashQuestsCount').textContent = `${completedQuests} / ${state.quests.length} Quests`;
  document.getElementById('dashFocusHours').textContent = `${state.focusHours.toFixed(1)}h`;

  document.getElementById('levelProgressHeading').textContent = `📜 Level ${level} Progress`;
  document.getElementById('xpToNextBadge').textContent = `${nextLevelXp - state.totalXp} XP to Level ${level + 1}`;
  document.getElementById('levelProgressBar').style.width = pct + '%';
  document.getElementById('levelCurrentXp').textContent = `${state.totalXp.toLocaleString()} XP`;
  document.getElementById('levelTargetXp').textContent = `${nextLevelXp.toLocaleString()} XP`;

  document.getElementById('rewardsWalletCoins').textContent = state.xpCoins.toLocaleString();

  renderWeeklyChart();
  renderSubjects();
  renderQuests();
  renderCalendar();
  renderEvents();
  renderTitles();
  renderLeaderboard();
}

function renderWeeklyChart() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const maxH = Math.max(...state.weeklyHours, 4);
  const chart = document.getElementById('weeklyChart');
  chart.innerHTML = state.weeklyHours.map((hrs, idx) => {
    const heightPct = Math.round((hrs / maxH) * 100);
    return `
      <div class="bar-col">
        <div class="bar-val">${hrs}h</div>
        <div class="bar-fill" style="height: ${heightPct}%;"></div>
        <div class="bar-day">${days[idx]}</div>
      </div>
    `;
  }).join('');
}

function renderSubjects() {
  const list = document.getElementById('subjectProgressList');
  list.innerHTML = state.subjects.map((sub, idx) => `
    <div>
      <div class="subject-item-top">
        <span>${sub.name}</span>
        <span>
          ${sub.progress}%
          <button class="mini-plus" onclick="boostSubject(${idx})">+5%</button>
        </span>
      </div>
      <div class="mini-track">
        <div class="mini-fill" style="width: ${sub.progress}%;"></div>
      </div>
    </div>
  `).join('');
}

function boostSubject(idx) {
  if (state.subjects[idx].progress < 100) {
    state.subjects[idx].progress = Math.min(100, state.subjects[idx].progress + 5);
    state.xpCoins += 10;
    state.totalXp += 10;
    saveState();
    renderAll();
    showToast(`📚 +5% in ${state.subjects[idx].name} (+10 XP)`);
  }
}

function renderQuests() {
  const container = document.getElementById('questsList');
  container.innerHTML = state.quests.map(q => `
    <div class="parchment-card quest-card ${q.done ? 'completed' : ''}">
      <div>
        <h4>${q.subject}</h4>
        <p class="muted-small">${q.task}</p>
      </div>
      <div style="display:flex; align-items:center; gap:10px;">
        <span class="quest-xp-tag">+${q.xp} XP</span>
        <button class="${q.done ? 'btn-outline-dark' : 'btn-gold-sm'}" onclick="toggleQuest(${q.id})">
          ${q.done ? '✓ Completed' : 'Complete Quest'}
        </button>
      </div>
    </div>
  `).join('');
}

function toggleQuest(id) {
  const quest = state.quests.find(q => q.id === id);
  if (!quest) return;
  quest.done = !quest.done;
  if (quest.done) {
    state.xpCoins += quest.xp;
    state.totalXp += quest.xp;
    showToast(`⚔️ Quest Complete! Earned +${quest.xp} XP`);
  } else {
    state.xpCoins = Math.max(0, state.xpCoins - quest.xp);
    state.totalXp = Math.max(0, state.totalXp - quest.xp);
  }
  saveState();
  renderAll();
}

function handleAddQuest(e) {
  e.preventDefault();
  const subject = document.getElementById('questSubjectInput').value.trim();
  const task = document.getElementById('questTaskInput').value.trim();
  const xp = parseInt(document.getElementById('questXpInput').value, 10);
  state.quests.unshift({ id: Date.now(), subject, task, xp, done: false });
  saveState();
  renderAll();
  e.target.reset();
  closeModal('questModal');
  showToast('📜 New Study Quest added!');
}

// Focus Timer Logic
function updateTimerDisplay() {
  const mins = String(Math.floor(timerRemaining / 60)).padStart(2, '0');
  const secs = String(timerRemaining % 60).padStart(2, '0');
  document.getElementById('timerDisplay').textContent = `${mins}:${secs}`;
}

function setTimerPreset(minutes, btn) {
  clearInterval(timerInterval);
  timerInterval = null;
  document.getElementById('startTimerBtn').textContent = '▶ Start Focus';
  document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  timerDuration = minutes * 60;
  timerRemaining = timerDuration;
  document.getElementById('timerStatus').textContent = 'Ready to cast focus spell';
  updateTimerDisplay();
}

function toggleTimer() {
  const btn = document.getElementById('startTimerBtn');
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    btn.textContent = '▶ Resume Focus';
    document.getElementById('timerStatus').textContent = 'Spell paused';
  } else {
    btn.textContent = '⏸ Pause';
    document.getElementById('timerStatus').textContent = 'Channeling deep focus...';
    timerInterval = setInterval(() => {
      if (timerRemaining > 0) {
        timerRemaining--;
        updateTimerDisplay();
      } else {
        completeFocusSession();
      }
    }, 1000);
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRemaining = timerDuration;
  document.getElementById('startTimerBtn').textContent = '▶ Start Focus';
  document.getElementById('timerStatus').textContent = 'Ready to cast focus spell';
  updateTimerDisplay();
}

function completeFocusSession() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRemaining = timerDuration;
  document.getElementById('startTimerBtn').textContent = '▶ Start Focus';
  document.getElementById('timerStatus').textContent = 'Session complete! +25 XP awarded';
  state.xpCoins += 25;
  state.totalXp += 25;
  state.focusHours += 0.5;
  saveState();
  renderAll();
  updateTimerDisplay();
  showToast('⏳ Focus Session Complete! +25 XP Coins');
}

// Calendar & Events
function renderCalendar() {
  const year = currentCalDate.getFullYear();
  const month = currentCalDate.getMonth();
  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  document.getElementById('calendarMonthYear').textContent = `${monthNames[month]} ${year}`;

  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7; // Monday start
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const grid = document.getElementById('calendarGrid');
  let html = '';

  for (let i = 0; i < firstDay; i++) {
    html += '<div></div>';
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const hasEvent = state.events.some(ev => ev.date === dateStr);
    const isToday = day === 2 && month === 11 && year === 2026;
    html += `<div class="cal-day ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}">${day}</div>`;
  }
  grid.innerHTML = html;
}

function changeMonth(delta) {
  currentCalDate.setMonth(currentCalDate.getMonth() + delta);
  renderCalendar();
}

function renderEvents() {
  const list = document.getElementById('upcomingEventsList');
  list.innerHTML = state.events.map(ev => `
    <div class="event-item">
      <div>
        <strong>${ev.title}</strong>
        <div class="muted-small">${ev.date} ${ev.note ? '• ' + ev.note : ''}</div>
      </div>
      <span class="event-tag">${ev.type}</span>
    </div>
  `).join('');
}

function handleAddEvent(e) {
  e.preventDefault();
  const type = document.getElementById('eventTypeInput').value;
  const title = document.getElementById('eventTitleInput').value.trim();
  const date = document.getElementById('eventDateInput').value;
  const note = document.getElementById('eventNoteInput').value.trim();
  state.events.push({ id: Date.now(), type, title, date, note });
  saveState();
  renderAll();
  e.target.reset();
  closeModal('examModal');
  showToast('📅 Added to your Wizard Calendar!');
}

// Rewards & Titles
function renderTitles() {
  const categories = ['All', ...new Set(WIZARD_TITLES.map(t => t.category))];
  const filterBar = document.getElementById('titleCategoryFilters');
  filterBar.innerHTML = categories.map(cat => `
    <button class="filter-chip ${selectedCategory === cat ? 'active' : ''}" onclick="setTitleFilter('${cat}')">
      ${cat}
    </button>
  `).join('');

  const container = document.getElementById('titlesContainer');
  const visibleCats = selectedCategory === 'All' ? categories.slice(1) : [selectedCategory];

  container.innerHTML = visibleCats.map(cat => {
    const items = WIZARD_TITLES.filter(t => t.category === cat);
    return `
      <div class="category-block">
        <h3 class="category-title">✨ ${cat}</h3>
        <div class="titles-grid">
          ${items.map(t => {
            const unlocked = state.unlockedTitles.includes(t.id);
            const equipped = state.equippedTitle === t.id;
            let actionBtn = '';
            if (equipped) {
              actionBtn = `<button class="btn-outline-dark" disabled>✓ Equipped</button>`;
            } else if (unlocked) {
              actionBtn = `<button class="btn-dark-sm" onclick="equipTitle('${t.id}')">Equip Title</button>`;
            } else {
              actionBtn = `<button class="btn-gold-sm" onclick="unlockTitle('${t.id}')">🔓 Unlock (${t.cost} XP)</button>`;
            }
            return `
              <div class="title-card ${unlocked ? '' : 'locked'} ${equipped ? 'equipped' : ''}">
                <div>
                  <div class="title-top">
                    <span class="title-icon">${t.icon}</span>
                    <span class="title-cost">${unlocked ? 'UNLOCKED' : t.cost + ' XP'}</span>
                  </div>
                  <div class="title-name" style="margin-top:8px;">${t.name}</div>
                  <div class="title-req">${t.req}</div>
                </div>
                ${actionBtn}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function setTitleFilter(cat) {
  selectedCategory = cat;
  renderTitles();
}

function unlockTitle(id) {
  const title = WIZARD_TITLES.find(t => t.id === id);
  if (!title) return;
  if (state.xpCoins < title.cost) {
    showToast(`❌ Need ${title.cost - state.xpCoins} more XP Coins!`);
    return;
  }
  state.xpCoins -= title.cost;
  state.unlockedTitles.push(id);
  state.equippedTitle = id;
  saveState();
  renderAll();
  showToast(`🎉 Unlocked & Equipped "${title.name}"!`);
}

function equipTitle(id) {
  state.equippedTitle = id;
  const title = getEquippedTitleObj();
  saveState();
  renderAll();
  showToast(`✨ Equipped "${title.name}"!`);
}

function earnDemoXp() {
  state.xpCoins += 250;
  state.totalXp += 250;
  saveState();
  renderAll();
  showToast('🪙 +250 Demo XP Coins added!');
}

// Leaderboard
function renderLeaderboard() {
  const equipped = getEquippedTitleObj();
  const players = [
    { name: 'Aurelia Blackthorn', title: 'Legend of Study', xp: 12450, streak: 14, avatar: '🧙‍♀️' },
    { name: 'Cedric Thornfield', title: 'Potion Master', xp: 11980, streak: 9, avatar: '🧑‍🎓' },
    { name: 'Luna Greengrove', title: 'Ravenclaw Genius', xp: 11210, streak: 7, avatar: '👩‍🎓' },
    { name: state.wizardName + ' (You)', title: equipped.name, xp: state.totalXp, streak: state.streak, avatar: '🧙‍♂️', isUser: true },
    { name: 'Finn Olliver', title: 'Exam Warrior', xp: 1640, streak: 5, avatar: '👦' },
    { name: 'Maeve Whitlock', title: 'Scroll Finisher', xp: 1420, streak: 4, avatar: '👧' }
  ].sort((a, b) => b.xp - a.xp);

  const podium = document.getElementById('podiumGrid');
  podium.innerHTML = players.slice(0, 3).map((p, idx) => `
    <div class="parchment-card podium-card">
      <div class="podium-rank">#${idx + 1}</div>
      <div class="podium-avatar">${p.avatar}</div>
      <h3>${p.name}</h3>
      <div class="podium-title">✨ ${p.title}</div>
      <div class="muted-small">⭐ ${p.xp.toLocaleString()} XP • 🔥 ${p.streak}-day streak</div>
    </div>
  `).join('');

  const list = document.getElementById('leaderboardList');
  list.innerHTML = players.slice(3).map((p, idx) => `
    <div class="parchment-card lb-row" style="${p.isUser ? 'border-color:#2e7d32;' : ''}">
      <div class="lb-left">
        <div class="lb-rank-num">${idx + 4}</div>
        <span style="font-size:24px;">${p.avatar}</span>
        <div>
          <strong>${p.name}</strong>
          <div class="muted-small">✨ ${p.title}</div>
        </div>
      </div>
      <div style="text-align:right;">
        <strong>${p.xp.toLocaleString()} XP</strong>
        <div class="muted-small">🔥 ${p.streak}d streak</div>
      </div>
    </div>
  `).join('');
}

// Wizard Login
function handleWizardLogin(e) {
  e.preventDefault();
  state.wizardName = document.getElementById('loginNameInput').value.trim() || 'Wizard Student';
  state.house = document.getElementById('loginHouseInput').value;
  saveState();
  renderAll();
  closeModal('loginModal');
  switchView('dashboard');
  showToast(`🧙‍♂️ Welcome to Study Quest, ${state.wizardName}!`);
}

// Initialize App
initSparkles();
updateTimerDisplay();
renderAll();