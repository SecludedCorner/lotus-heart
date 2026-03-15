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

// ===== 七喻介紹資料（供首頁彈窗使用）=====
const parableIntro = {
  'burning-house': {
    icon: '🔥', name: '火宅喻', chapter: '譬喻品第三',
    sutra: '「三界無安，猶如火宅，眾苦充滿，甚可怖畏。」',
    sutraSource: '《妙法蓮華經・譬喻品第三》',
    story: '有一位長者的大宅起了火，孩子們還在屋裡玩耍，完全沒有意識到危險。長者用三種車引誘孩子出來，最後給了他們更好的大白牛車。',
    meaning: '火宅比喻三界——我們身處其中，為貪瞋癡三毒之火所焚燒，卻不自知危險。三車比喻三乘教法，大白牛車比喻一佛乘。佛陀先以方便法引導眾生出離苦海，最終令一切眾生同歸一佛乘。',
    theme: '放下執著、走出舒適圈、覺醒。覺醒的第一步，不是獲得什麼新的東西，而是看見自己正身處火宅之中。',
    facets: [
      { type: 'ITJ', hint: '你早就知道該走，卻在等一個完美計畫' },
      { type: 'ITP', hint: '你把火宅當成思想實驗來分析' },
      { type: 'IFJ', hint: '你捨不得丟下屋裡的人先走' },
      { type: 'IFP', hint: '你寧可待在已知的痛苦裡，不敢面對未知' },
      { type: 'ETJ', hint: '你忙著指揮別人逃跑，忘了自己也在火場' },
      { type: 'ETP', hint: '你覺得火沒什麼大不了，低估了危險' },
      { type: 'EFJ', hint: '你想手牽手帶所有人一起走' },
      { type: 'EFP', hint: '太多感受湧進來，讓你動不了' }
    ]
  },
  'prodigal-son': {
    icon: '👤', name: '窮子喻', chapter: '信解品第四',
    sutra: '「我等今日，真是聲聞，以佛道聲，令一切聞。」',
    sutraSource: '《妙法蓮華經・信解品第四》',
    story: '有人年幼時離家，流浪數十年淪為乞丐。其父為大富長者，多年尋子。父子重逢，兒子卻因自卑不敢相認。長者耐心引導，最終令其認回身份，繼承家業。',
    meaning: '窮子比喻眾生——本具佛性卻不自知，猶如繼承人不知自己擁有無量財富。長者比喻佛陀，以無盡耐心漸次引導。不是你不夠好，而是你忘了自己有多好。',
    theme: '自我價值、找回自信、認識真正的自己。療癒自卑不是去「變成」更好的人，而是「認回」一直都在的自己。',
    facets: [
      { type: 'ITJ', hint: '你用嚴格的評分系統打量自己，從不及格' },
      { type: 'ITP', hint: '你一直向外尋找答案，卻沒往心裡看' },
      { type: 'IFJ', hint: '你把所有人都看得比自己重要' },
      { type: 'IFP', hint: '你一直在尋找「真正的自己」' },
      { type: 'ETJ', hint: '你用成就來證明自己的價值' },
      { type: 'ETP', hint: '你用幽默和灑脫包裝你的自卑' },
      { type: 'EFJ', hint: '你的價值感建立在別人的回應上' },
      { type: 'EFP', hint: '你讓所有人開心，卻不確定自己是誰' }
    ]
  },
  'medicinal-herbs': {
    icon: '🌿', name: '藥草喻', chapter: '藥草喻品第五',
    sutra: '「一雲所雨，稱其種性而得生長，華果敷實。」',
    sutraSource: '《妙法蓮華經・藥草喻品第五》',
    story: '天降大雨，普潤大地。山川草木——小草、大樹——各隨種類大小，吸取雨水，各取所需。然而那場雨，自始至終是同一場雨，從未分別。',
    meaning: '雨水比喻佛法，平等無差別地滋潤一切眾生。草木比喻眾生根器之差異。真正的平等，不是給所有人一樣的東西，而是讓每個人都得到最適合自己的滋養。',
    theme: '接受不同、包容自己與他人。小草不必羨慕大樹，大樹亦不必嘲笑小草，每一種存在都有其位置。',
    facets: [
      { type: 'ITJ', hint: '你心裡有一套「正確」的標準，難以接受例外' },
      { type: 'ITP', hint: '你理性上懂包容，情感上卻做不到' },
      { type: 'IFJ', hint: '你對別人包容，卻對自己嚴苛' },
      { type: 'IFP', hint: '你一直在和別人比較' },
      { type: 'ETJ', hint: '你的方法論有時變成了標準答案' },
      { type: 'ETP', hint: '你以為自己很開放，其實有隱性標準' },
      { type: 'EFJ', hint: '你的包容變成了不敢設界線' },
      { type: 'EFP', hint: '你接受一切差異，卻接受不了自己的不足' }
    ]
  },
  'phantom-city': {
    icon: '🏰', name: '化城喻', chapter: '化城喻品第七',
    sutra: '「以方便力，於險道中，過三百由旬，化作一城。」',
    sutraSource: '《妙法蓮華經・化城喻品第七》',
    story: '一群人前往藏有珍寶的遠方，道路險阻，眾人身心俱疲想要放棄。導師以神通力在前方變出一座城池，讓眾人休息恢復後，再繼續前行直達寶所。',
    meaning: '化城比喻二乘涅槃——佛陀為疲倦的修行者設立的暫時歇腳處。寶所比喻究竟佛果。佛陀從不責備走累的人，而是為他們變出一座城來休息。',
    theme: '休息是為了走更長的路。允許自己停下來，不等於放棄目標。真正的堅持，是休息之後依然願意再次出發。',
    facets: [
      { type: 'ITJ', hint: '你被自己的完美計畫壓得喘不過氣' },
      { type: 'ITP', hint: '你走了很遠，卻開始質疑這條路對不對' },
      { type: 'IFJ', hint: '你累了卻不允許自己停下來' },
      { type: 'IFP', hint: '你的累不是做太多事，而是感受太多' },
      { type: 'ETJ', hint: '你不習慣承認自己累了' },
      { type: 'ETP', hint: '你靠新鮮感驅動自己，刺激用完了' },
      { type: 'EFJ', hint: '你照顧所有人的疲憊，卻忘了自己的' },
      { type: 'EFP', hint: '你的熱情被慢慢消磨殆盡' }
    ]
  },
  'hidden-gem': {
    icon: '💎', name: '衣珠喻', chapter: '五百弟子受記品第八',
    sutra: '「以小志樂，不自覺知。」',
    sutraSource: '《妙法蓮華經・五百弟子受記品第八》',
    story: '有人到親友家作客，飲酒而醉。親友臨行前將一顆無價寶珠縫在他衣中。醉者醒後不知衣中有珠，流浪受苦。直到重逢，才知寶珠一直在身上。',
    meaning: '寶珠比喻佛性——眾生本有之覺悟智慧，就在我們之內，從未離去。醉酒不知比喻無明覆蔽，流浪受苦比喻在輪迴中追逐外物，不知向內觀照。',
    theme: '內在覺察、發現被遺忘的力量。你一直在尋找的東西，其實從未離開過你。答案不在遠方，就在你的衣裡。',
    facets: [
      { type: 'ITJ', hint: '你很會分析外在世界，卻忽略了內在' },
      { type: 'ITP', hint: '你一直在探索，答案卻不在書裡' },
      { type: 'IFJ', hint: '你看見所有人的光芒，唯獨看不見自己的' },
      { type: 'IFP', hint: '你在尋找一種「對的感覺」' },
      { type: 'ETJ', hint: '你是行動派，卻忘了停下來看看自己' },
      { type: 'ETP', hint: '你體驗了很多，卻沒有真正沉澱' },
      { type: 'EFJ', hint: '你忙著照顧別人，忘了自己也有寶珠' },
      { type: 'EFP', hint: '你的感受力很強，卻沒用在自己身上' }
    ]
  },
  'topknot-gem': {
    icon: '👑', name: '髻珠喻', chapter: '安樂行品第十四',
    sutra: '「解髻中明珠，與之。」',
    sutraSource: '《妙法蓮華經・安樂行品第十四》',
    story: '轉輪聖王征戰四方，有功者賞賜田地金銀。然而髮髻中最殊勝的明珠，從不輕易賜人，直到面對功德最卓越之人，才解髻取珠，欣然相贈。',
    meaning: '轉輪聖王比喻如來，髻中明珠比喻《法華經》所說之一佛乘究竟教法。最珍貴的禮物，需要最合適的時機。佛陀不是吝嗇，而是慈悲。',
    theme: '付出與自我照顧的平衡。學會在對的時機給出對的東西，也學會保留屬於自己的明珠。慈悲不是無底線的犧牲。',
    facets: [
      { type: 'ITJ', hint: '你對付出有嚴格標準，有時錯過了給予的時機' },
      { type: 'ITP', hint: '你理解慈悲的道理，卻習慣在旁邊觀察' },
      { type: 'IFJ', hint: '你的付出已經掏空了你自己' },
      { type: 'IFP', hint: '你的心太軟，別人的痛苦都變成了你的' },
      { type: 'ETJ', hint: '你的慈悲帶有力量，但有時變成控制' },
      { type: 'ETP', hint: '你比表現出來的更慈悲，只是不好意思展現' },
      { type: 'EFJ', hint: '你的善良需要界線' },
      { type: 'EFP', hint: '你用付出來確認自己的價值' }
    ]
  },
  'physician-sons': {
    icon: '🏥', name: '醫子喻', chapter: '如來壽量品第十六',
    sutra: '「為治狂子，而作是言，我今留此良藥，汝可取服。」',
    sutraSource: '《妙法蓮華經・如來壽量品第十六》',
    story: '良醫之子誤飲毒藥，中毒深重者拒絕服藥。良醫留下解藥後假稱離世，諸子悲慟中終於服藥而癒。良醫重新現身，父子團聚。',
    meaning: '良醫比喻佛陀，毒藥比喻無明煩惱，解藥比喻佛法。佛陀示現涅槃，是令眾生生起珍惜之心。佛陀從未真正離開，只是以不同方式陪伴眾生。',
    theme: '信心與療癒。療癒始於相信——相信藥是有效的，相信自己值得被治癒，相信即使在最深的黑暗中，良藥也從未消失。',
    facets: [
      { type: 'ITJ', hint: '你分析過良藥的成分，但不肯服用' },
      { type: 'ITP', hint: '你質疑一切，包括能治好你的藥' },
      { type: 'IFJ', hint: '你鼓勵別人吃藥，自己卻不肯' },
      { type: 'IFP', hint: '你不相信自己配得上被療癒' },
      { type: 'ETJ', hint: '你相信自己的力量，覺得不需要藥' },
      { type: 'ETP', hint: '你不是不信藥，是不想承諾一個療程' },
      { type: 'EFJ', hint: '你忙著照顧別人吃藥，忘了自己也中毒了' },
      { type: 'EFP', hint: '你知道藥在那裡，卻遲遲不敢伸手' }
    ]
  }
};

// ===== 前端 UI =====

// ===== 字體大小控制 =====
const fontSizer = {
  levels: [
    { scale: 0.9,  label: '較小' },
    { scale: 1,    label: '標準' },
    { scale: 1.15, label: '較大' },
    { scale: 1.3,  label: '大' },
    { scale: 1.5,  label: '特大' },
  ],
  currentLevel: 1, // 預設「標準」

  init() {
    // 讀取上次的設定
    const saved = localStorage.getItem('fontLevel');
    if (saved !== null) {
      this.currentLevel = parseInt(saved, 10);
      if (this.currentLevel < 0 || this.currentLevel >= this.levels.length) this.currentLevel = 1;
    }
    this.apply();

    document.getElementById('btn-font-up').addEventListener('click', () => this.change(1));
    document.getElementById('btn-font-down').addEventListener('click', () => this.change(-1));
  },

  change(dir) {
    this.currentLevel = Math.max(0, Math.min(this.levels.length - 1, this.currentLevel + dir));
    this.apply();
    localStorage.setItem('fontLevel', this.currentLevel);
  },

  apply() {
    const lv = this.levels[this.currentLevel];
    document.documentElement.style.setProperty('--font-scale', lv.scale);
    document.getElementById('font-level').textContent = lv.label;
    // 更新按鈕狀態
    document.getElementById('btn-font-down').style.opacity = this.currentLevel === 0 ? '0.3' : '1';
    document.getElementById('btn-font-up').style.opacity = this.currentLevel === this.levels.length - 1 ? '0.3' : '1';
  }
};

const app = {
  questions: [],
  currentIndex: 0,
  answers: [],

  init() {
    fontSizer.init();
    document.getElementById('btn-start').addEventListener('click', () => this.startQuiz());
    document.getElementById('btn-restart').addEventListener('click', () => this.restart());

    // 七喻卡片彈窗
    this.initParableModal();

    // 註冊 Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js');
    }
  },

  initParableModal() {
    const modal = document.getElementById('parable-modal');
    const closeBtn = document.getElementById('modal-close');

    // 綁定每張卡片
    document.querySelectorAll('.preview-card[data-id]').forEach(card => {
      card.style.cursor = 'pointer';
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        const info = parableIntro[id];
        if (!info) return;

        document.getElementById('modal-icon').textContent = info.icon;
        document.getElementById('modal-name').textContent = info.name;
        document.getElementById('modal-chapter').textContent = info.chapter;
        document.getElementById('modal-sutra').textContent = info.sutra;
        document.getElementById('modal-sutra-source').textContent = '── ' + info.sutraSource;
        document.getElementById('modal-story').textContent = info.story;
        document.getElementById('modal-meaning').textContent = info.meaning;
        document.getElementById('modal-theme').textContent = info.theme;

        // 渲染八種面向卡片（含各面向專屬經文）
        const facetsEl = document.getElementById('modal-facets');
        facetsEl.innerHTML = '';
        // 從 parables (data.js) 找到對應譬喻，取得各面向的專屬經文
        const parableData = parables.find(p => p.id === id);
        if (info.facets) {
          info.facets.forEach(f => {
            const card = document.createElement('div');
            card.className = 'facet-card';

            // 取得該面向在 data.js 中的專屬經文
            let facetSutra = '';
            if (parableData) {
              const dataFacet = parableData.facets.find(df => df.type === f.type);
              if (dataFacet) {
                const sutraText = dataFacet.sutra || parableData.sutra;
                // 只在面向經文與譬喻預設不同時才顯示
                if (sutraText !== parableData.sutra) {
                  facetSutra = sutraText;
                }
              }
            }

            card.innerHTML =
              '<span class="facet-type">' + f.type + '</span>' +
              '<span class="facet-hint">' + f.hint + '</span>' +
              (facetSutra ? '<span class="facet-sutra">' + facetSutra + '</span>' : '');
            facetsEl.appendChild(card);
          });
        }

        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      });
    });

    // 關閉彈窗
    closeBtn.addEventListener('click', () => this.closeModal());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) this.closeModal();
    });
  },

  closeModal() {
    document.getElementById('parable-modal').style.display = 'none';
    document.body.style.overflow = '';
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
