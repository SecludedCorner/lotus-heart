// ===== 演算法（從 server.js 搬過來）=====

// Fisher-Yates shuffle
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 建立 id → question 快速查詢表
const questionById = {};
for (const g of questionGroups) {
  for (const q of g.questions) {
    questionById[q.id] = q;
  }
}

// 從每組隨機抽 1 題，共 7 題；選項順序隨機
function getQuestions() {
  const selected = questionGroups.map(g => {
    const q = g.questions[Math.floor(Math.random() * g.questions.length)];
    const indexed = q.options.map((opt, i) => ({ ...opt, originalIndex: i }));
    return { ...q, options: shuffle(indexed) };
  });
  return shuffle(selected);
}

function calculateScores(answers) {
  const scores = {};
  for (const ans of answers) {
    const q = questionById[ans.questionId];
    if (!q) continue;
    const option = q.options[ans.optionIndex];
    if (!option) continue;
    for (const [dim, score] of Object.entries(option.scores)) {
      scores[dim] = (scores[dim] || 0) + score;
    }
  }
  return scores;
}

const normFactors = {
  attachment: 3, 'self-doubt': 4.5, acceptance: 3,
  weariness: 3, awareness: 5.75, compassion: 4, faith: 3
};
const themeMap = {
  'burning-house': 'attachment', 'prodigal-son': 'self-doubt',
  'medicinal-herbs': 'acceptance', 'phantom-city': 'weariness',
  'hidden-gem': 'awareness', 'topknot-gem': 'compassion',
  'physician-sons': 'faith'
};

// Stage 1: 正規化主題分數 → 加權隨機選譬喻
// Stage 2: MBTI 分類 → 選面向
function matchParable(scores) {
  const parableScores = parables.map(p => {
    const dim = themeMap[p.id];
    return { parable: p, score: (scores[dim] || 0) / normFactors[dim] };
  });
  parableScores.sort((a, b) => b.score - a.score);

  // Top-5 加權隨機（最小權重 0.3）
  const top = parableScores.slice(0, 5);
  const minS = Math.max(top[top.length - 1].score, 0);
  const weights = top.map(c => Math.max(c.score - minS + 0.3, 0.3));
  const totalWeight = weights.reduce((a, b) => a + b, 0);

  let roll = Math.random() * totalWeight;
  let picked = top[0];
  for (let i = 0; i < top.length; i++) {
    roll -= weights[i];
    if (roll <= 0) { picked = top[i]; break; }
  }

  const bestParable = picked.parable;
  const mbti = getMBTI(scores);
  const bestFacet = bestParable.facets.find(f => f.type === mbti);
  const tone = getTone(scores);

  return {
    id: bestParable.id,
    name: bestParable.name,
    chapter: bestParable.chapter,
    sutra: bestFacet.sutra || bestParable.sutra,
    sutraSource: bestFacet.sutraSource || bestParable.sutraSource,
    story: bestParable.story,
    meaning: bestFacet.meaning,
    advice: bestFacet.advices[tone],
    keywords: bestParable.keywords,
    icon: bestParable.icon
  };
}

function getMBTI(scores) {
  const s = (dim) => scores[dim] || 0;
  const ie = s('self-doubt') / 4.5 >= s('acceptance') / 3 ? 'I' : 'E';
  const tf = s('awareness') / 5.75 >= s('compassion') / 4 ? 'T' : 'F';
  const jp = s('faith') / 3 >= s('weariness') / 3 ? 'J' : 'P';
  return ie + tf + jp;
}

function getTone(scores) {
  const s = (dim) => scores[dim] || 0;
  const tScore = s('awareness') + s('self-doubt');
  const fScore = s('acceptance') + s('compassion');
  const jScore = s('faith') + (7 - s('weariness'));
  if (tScore >= fScore && tScore >= jScore) return 'T';
  if (fScore >= tScore && fScore >= jScore) return 'F';
  return 'J';
}

// ===== 前端 UI =====

const app = {
  questions: [],
  currentIndex: 0,
  answers: [],

  init() {
    document.getElementById('btn-start').addEventListener('click', () => this.startQuiz());
    document.getElementById('btn-restart').addEventListener('click', () => this.restart());

    // 註冊 Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js');
    }
  },

  showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  },

  startQuiz() {
    this.questions = getQuestions();
    this.currentIndex = 0;
    this.answers = [];
    this.showPage('page-quiz');
    this.renderQuestion();
  },

  renderQuestion() {
    const q = this.questions[this.currentIndex];
    const total = this.questions.length;

    document.getElementById('progress-fill').style.width = `${((this.currentIndex) / total) * 100}%`;
    document.getElementById('progress-text').textContent = `第 ${this.currentIndex + 1} / ${total} 題`;

    const questionArea = document.getElementById('question-area');
    questionArea.style.animation = 'none';
    questionArea.offsetHeight;
    questionArea.style.animation = 'fadeIn 0.4s ease';

    document.getElementById('question-text').textContent = q.text;

    const optionsEl = document.getElementById('options');
    optionsEl.innerHTML = '';

    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt.text;
      const oi = opt.originalIndex != null ? opt.originalIndex : idx;
      btn.addEventListener('click', () => this.selectOption(q.id, oi, idx));
      optionsEl.appendChild(btn);
    });
  },

  selectOption(questionId, optionIndex, displayIndex) {
    const btns = document.querySelectorAll('.option-btn');
    btns.forEach(b => b.classList.remove('selected'));
    btns[displayIndex].classList.add('selected');
    btns.forEach(b => b.style.pointerEvents = 'none');

    this.answers.push({ questionId, optionIndex });

    setTimeout(() => {
      this.currentIndex++;
      if (this.currentIndex < this.questions.length) {
        this.renderQuestion();
      } else {
        this.showResult();
      }
    }, 400);
  },

  showResult() {
    this.showPage('page-loading');

    const scores = calculateScores(this.answers);
    const result = matchParable(scores);

    // 等待動畫至少顯示 2.5 秒
    setTimeout(() => {
      document.getElementById('result-icon').textContent = result.icon;
      document.getElementById('result-name').textContent = result.name;
      document.getElementById('result-chapter').textContent = result.chapter;

      const keywordsEl = document.getElementById('result-keywords');
      keywordsEl.innerHTML = result.keywords.split('、').map(k =>
        `<span class="keyword-tag">${k}</span>`
      ).join('');

      document.getElementById('result-sutra').textContent = result.sutra;
      document.getElementById('result-sutra-source').textContent = `-- ${result.sutraSource}`;
      document.getElementById('result-story').textContent = result.story;
      document.getElementById('result-meaning').textContent = result.meaning;
      document.getElementById('result-advice').textContent = result.advice;

      this.showPage('page-result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2500);
  },

  restart() {
    this.showPage('page-home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

document.addEventListener('DOMContentLoaded', () => app.init());
