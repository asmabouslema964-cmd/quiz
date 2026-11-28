/* =========================================================
   Nsibti L3ziza Quiz - script.js
   Vanilla JavaScript: question database, difficulty selection,
   timer, answer validation, score, navigation, emoji
   animations, results page and restart.
   ========================================================= */

(function () {
  'use strict';

  /* ---------------------------------------------------------
     1. CONFIGURATION
     --------------------------------------------------------- */
  var TIME_PER_QUESTION = 10;   // seconds for every question
  var FEEDBACK_DELAY = 1200;    // ms shown before moving to the next question

  // count        = number of questions in the quiz
  // maxDifficulty = hardest question tier that can appear (1, 2 or 3)
  var LEVELS = {
    easy:   { label: 'Easy',   count: 5,  maxDifficulty: 1 },
    medium: { label: 'Medium', count: 10, maxDifficulty: 2 },
    hard:   { label: 'Hard',   count: 15, maxDifficulty: 3 }
  };

  var HAPPY_EMOJIS = ['😊', '😍'];
  var SAD_EMOJIS = ['😡', '😢'];
  var GOOD_WORDS = ['Correct!', 'Bravo!', 'Well done!', 'You nailed it!'];
  var BAD_WORDS = ['Oops, not quite!', 'Not this time!', 'So close!'];

  /* ---------------------------------------------------------
     2. QUESTION DATABASE  (easy to edit / expand)
     ---------------------------------------------------------
     Each question:
       difficulty : 1 = easy, 2 = medium, 3 = hard
       question   : the text shown to the player
       options    : exactly 4 possible answers
       answer     : index (0-3) of the correct option in "options"
     The options are shuffled every time a question is displayed.

     Facts are limited to what could be cross-checked in public
     sources (Wikipedia pages of cast members, TVMaze, Mosaique FM,
     Tuniscope, Nessma coverage). Add new questions only if you can
     verify them.
     --------------------------------------------------------- */
  var QUESTIONS = [

    /* ---------- EASY (difficulty 1) ---------- */
    {
      difficulty: 1,
      question: 'Which Tunisian TV channel broadcast Nsibti L3ziza?',
      options: ['Nessma TV', 'Hannibal TV', 'Attessia TV', 'Wataniya 1'],
      answer: 0
    },
    {
      difficulty: 1,
      question: 'What does the title "Nsibti L3ziza" mean in English?',
      options: ['My Dear Mother-in-Law', 'My Lovely Neighbour', 'My Beloved Grandmother', 'My Dear Aunt'],
      answer: 0
    },
    {
      difficulty: 1,
      question: 'What kind of TV show is Nsibti L3ziza?',
      options: ['A comedy sitcom', 'A crime thriller', 'A historical drama', 'A cooking competition'],
      answer: 0
    },
    {
      difficulty: 1,
      question: 'What is Hassouna\'s job in the series?',
      options: ['Real estate agent', 'Taxi driver', 'Baker', 'Primary-school teacher'],
      answer: 0
    },
    {
      difficulty: 1,
      question: 'What is the name of Hassouna\'s wife?',
      options: ['Hayet', 'Najet', 'Sonia', 'Leila'],
      answer: 0
    },
    {
      difficulty: 1,
      question: 'Which actor played Hassouna in the first season?',
      options: ['Sofiene Chaari', 'Younes Ferhi', 'Khaled Bouzid', 'Hichem Rostom'],
      answer: 0
    },

    /* ---------- MEDIUM (difficulty 2) ---------- */
    {
      difficulty: 2,
      question: 'Who directed Nsibti L3ziza?',
      options: ['Slaheddine Essid', 'Sami Fehri', 'Naïm Ben Rhouma', 'Hamadi Arafa'],
      answer: 0
    },
    {
      difficulty: 2,
      question: 'Which actor plays Babboucha, Hassouna\'s friend who has a thrift store?',
      options: ['Younes Ferhi', 'Sofiene Chaari', 'Khaled Bouzid', 'Mohamed Akkari'],
      answer: 0
    },
    {
      difficulty: 2,
      question: 'Which actor plays the character El Fahem?',
      options: ['Khaled Bouzid', 'Younes Ferhi', 'Sofiene Chaari', 'Mohamed Akkari'],
      answer: 0
    },
    {
      difficulty: 2,
      question: 'Which Algerian star played Bariza in the cast of 2010?',
      options: ['Biyouna', 'Warda', 'Souad Massi', 'Amel Bent'],
      answer: 0
    },
    {
      difficulty: 2,
      question: 'How is Bariza related to Hassouna?',
      options: ['She is his aunt', 'She is his sister', 'She is his boss', 'She is his neighbour'],
      answer: 0
    },
    {
      difficulty: 2,
      question: 'In 2010, which regional accent, played by Mouna Noureddine, triggered a Facebook campaign against the series?',
      options: ['Sfaxian', 'Djerbian', 'Bizertine', 'Kairouani'],
      answer: 0
    },
    {
      difficulty: 2,
      question: 'According to the synopsis, where do Hassouna and Hayet live?',
      options: ['In a beautiful house in the old city', 'In a villa by the sea', 'On a farm in the countryside', 'In a flat in a tower block'],
      answer: 0
    },
    {
      difficulty: 2,
      question: 'In which year was Nsibti L3ziza first broadcast?',
      options: ['2010', '2006', '2013', '2016'],
      answer: 0
    },

    /* ---------- HARD (difficulty 3) ---------- */
    {
      difficulty: 3,
      question: 'Before Nsibti L3ziza, Sofiene Chaari was famous for which role in the sitcom Choufli Hal?',
      options: ['Sboui', 'Hassouna', 'Fadhila', 'Babboucha'],
      answer: 0
    },
    {
      difficulty: 3,
      question: 'In which year did Sofiene Chaari, the original Hassouna, pass away?',
      options: ['2011', '2010', '2012', '2014'],
      answer: 0
    },
    {
      difficulty: 3,
      question: 'According to a 2017 report on the seventh season, who wrote the series together with Younes Ferhi?',
      options: ['Farhat Hnena', 'Abdelkader Jerbi', 'Naïm Ben Rhouma', 'Hamadi Arafa'],
      answer: 0
    },
    {
      difficulty: 3,
      question: 'Which role did Mohamed Akkari play in the 2015–2016 seasons?',
      options: ['Doctor Ahmed Ben Hassena', 'Hassouna', 'El Fahem', 'Babboucha'],
      answer: 0
    },
    {
      difficulty: 3,
      question: 'Which character does Mouna Noureddine play?',
      options: ['Fatma, nicknamed Ftaïma', 'Bariza', 'Hayet', 'Fadhila'],
      answer: 0
    },
    {
      difficulty: 3,
      question: 'The seventh season was broadcast on Nessma during Ramadan of which year?',
      options: ['2017', '2015', '2016', '2018'],
      answer: 0
    },
    {
      difficulty: 3,
      question: 'According to her filmography, in which season did actress Maram Ben Aziza appear?',
      options: ['Season 1', 'Season 3', 'Season 5', 'Season 7'],
      answer: 0
    },
    {
      difficulty: 3,
      question: 'Before joining Nsibti L3ziza, which Ramadan series had made Biyouna a TV star?',
      options: ['Nass Mlah City', 'Choufli Hal', 'Maktoub', 'Bab El Hara'],
      answer: 0
    }
  ];

  /* ---------------------------------------------------------
     3. DOM REFERENCES
     --------------------------------------------------------- */
  function byId(id) { return document.getElementById(id); }

  var els = {
    welcome: byId('welcome-screen'),
    quiz: byId('quiz-screen'),
    result: byId('result-screen'),

    nameInput: byId('player-name'),
    levelButtons: Array.prototype.slice.call(document.querySelectorAll('.level-btn')),
    error: byId('welcome-error'),
    startBtn: byId('start-btn'),

    playerBadge: byId('player-badge'),
    timer: byId('timer'),
    timerValue: byId('timer-value'),
    counter: byId('question-counter'),
    progress: byId('progress'),
    progressFill: byId('progress-fill'),
    timeFill: byId('time-fill'),
    tv: byId('tv'),
    questionText: byId('question-text'),
    answerButtons: Array.prototype.slice.call(document.querySelectorAll('.answer')),
    feedbackEmoji: byId('feedback-emoji'),
    feedbackText: byId('feedback-text'),

    trophy: byId('trophy'),
    greeting: byId('result-greeting'),
    finalScore: byId('final-score'),
    finalPercent: byId('final-percent'),
    resultMessage: byId('result-message'),
    restartBtn: byId('restart-btn'),

    emojiLayer: byId('emoji-layer')
  };

  /* ---------------------------------------------------------
     4. STATE
     --------------------------------------------------------- */
  var state = {
    playerName: '',
    level: null,          // 'easy' | 'medium' | 'hard'
    questions: [],        // prepared questions of the current game
    current: 0,           // index of the current question
    score: 0,
    answered: false,      // true once the current question is resolved
    timeLeft: TIME_PER_QUESTION,
    timerId: null,        // the ONE interval used by the countdown
    nextId: null          // the timeout that moves to the next question
  };

  /* ---------------------------------------------------------
     5. HELPERS
     --------------------------------------------------------- */
  function shuffle(array) {
    var a = array.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function pick(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  // Restart a CSS animation on an element by toggling its class
  function replayClass(el, className) {
    el.classList.remove(className);
    void el.offsetWidth; // force reflow
    el.classList.add(className);
  }

  function showScreen(screen) {
    [els.welcome, els.quiz, els.result].forEach(function (s) {
      s.hidden = (s !== screen);
      s.classList.remove('screen-in');
    });
    void screen.offsetWidth;
    screen.classList.add('screen-in');
    window.scrollTo(0, 0);
  }

  /* Build the list of questions for a level:
     - keep questions up to the level's max difficulty
     - favour the hardest ones available, then shuffle within a tier
     - order them from easiest to hardest
     - shuffle the answer options of every question */
  function buildQuiz(levelKey) {
    var cfg = LEVELS[levelKey];
    var candidates = QUESTIONS.filter(function (q) {
      return q.difficulty <= cfg.maxDifficulty;
    });

    var chosen = shuffle(candidates)
      .sort(function (a, b) { return b.difficulty - a.difficulty; })
      .slice(0, cfg.count)
      .sort(function (a, b) { return a.difficulty - b.difficulty; });

    return chosen.map(function (q) {
      var options = q.options.map(function (text, i) {
        return { text: text, correct: i === q.answer };
      });
      return { text: q.question, options: shuffle(options) };
    });
  }

  /* ---------------------------------------------------------
     6. WELCOME SCREEN
     --------------------------------------------------------- */
  function showError(message) {
    els.error.textContent = message;
    replayClass(els.error, 'shake');
  }

  function clearError() {
    els.error.textContent = '';
  }

  function selectLevel(levelKey) {
    state.level = levelKey;
    els.levelButtons.forEach(function (btn) {
      btn.setAttribute('aria-checked', btn.dataset.level === levelKey ? 'true' : 'false');
    });
    clearError();
  }

  function tryStartQuiz() {
    var name = els.nameInput.value.trim();

    if (!name) {
      showError('Please enter your name to start.');
      els.nameInput.focus();
      return;
    }
    if (!state.level) {
      showError('Please choose a difficulty level.');
      return;
    }

    clearError();
    startQuiz(name, state.level);
  }

  /* ---------------------------------------------------------
     7. QUIZ FLOW
     --------------------------------------------------------- */
  function startQuiz(name, levelKey) {
    stopAllTimers();

    state.playerName = name;
    state.level = levelKey;
    state.questions = buildQuiz(levelKey);
    state.current = 0;
    state.score = 0;
    state.answered = false;

    els.playerBadge.textContent = name + ' · ' + LEVELS[levelKey].label;
    setProgress(0);

    showScreen(els.quiz);
    showQuestion();
  }

  function setProgress(doneCount) {
    var total = state.questions.length || 1;
    var percent = Math.round((doneCount / total) * 100);
    els.progressFill.style.width = percent + '%';
    els.progress.setAttribute('aria-valuenow', String(percent));
  }

  function showQuestion() {
    stopAllTimers();

    var q = state.questions[state.current];
    var total = state.questions.length;

    state.answered = false;

    els.counter.textContent = 'Question ' + (state.current + 1) + '/' + total;
    els.questionText.textContent = q.text;

    els.answerButtons.forEach(function (btn, i) {
      btn.classList.remove('correct', 'wrong', 'locked');
      btn.setAttribute('aria-disabled', 'false');
      btn.querySelector('.answer-text').textContent = q.options[i].text;
    });

    clearFeedback();
    replayClass(els.tv, 'enter');
    startTimer();
  }

  /* ---------------------------------------------------------
     8. TIMER (a single interval, always cleared before reuse)
     --------------------------------------------------------- */
  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function stopAllTimers() {
    stopTimer();
    if (state.nextId !== null) {
      clearTimeout(state.nextId);
      state.nextId = null;
    }
  }

  function renderTimer(reset) {
    els.timerValue.textContent = String(state.timeLeft);

    var danger = state.timeLeft <= 3;
    els.timer.classList.toggle('danger', danger);
    els.timeFill.classList.toggle('warn', danger);

    if (reset) {
      // jump back to full width without animating the refill
      els.timeFill.style.transition = 'none';
      els.timeFill.style.width = '100%';
      void els.timeFill.offsetWidth;
      els.timeFill.style.transition = '';
    } else {
      els.timeFill.style.width = ((state.timeLeft / TIME_PER_QUESTION) * 100) + '%';
    }
  }

  function startTimer() {
    stopTimer(); // guarantees no overlapping intervals
    state.timeLeft = TIME_PER_QUESTION;
    renderTimer(true);

    state.timerId = setInterval(function () {
      state.timeLeft -= 1;
      renderTimer(false);

      if (state.timeLeft <= 0) {
        handleTimeout();
      }
    }, 1000);
  }

  /* ---------------------------------------------------------
     9. ANSWER VALIDATION
     --------------------------------------------------------- */
  function lockAnswers() {
    els.answerButtons.forEach(function (btn) {
      btn.classList.add('locked');
      btn.setAttribute('aria-disabled', 'true');
    });
  }

  function correctIndex() {
    var options = state.questions[state.current].options;
    for (var i = 0; i < options.length; i++) {
      if (options[i].correct) { return i; }
    }
    return -1;
  }

  function selectAnswer(index) {
    if (state.answered) { return; }   // prevents double submission
    state.answered = true;
    stopTimer();                      // timer stays frozen during feedback
    lockAnswers();

    var right = correctIndex();

    if (index === right) {
      state.score += 1;
      els.answerButtons[index].classList.add('correct');
      showFeedback(true, pick(HAPPY_EMOJIS), pick(GOOD_WORDS));
      spawnParticles(['🎉', '✨', '😍', '⭐'], 14, 'up');
    } else {
      els.answerButtons[index].classList.add('wrong');
      els.answerButtons[right].classList.add('correct');
      showFeedback(false, pick(SAD_EMOJIS), pick(BAD_WORDS));
      replayClass(els.tv, 'shake');
    }

    scheduleNext();
  }

  function handleTimeout() {
    if (state.answered) { return; }
    state.answered = true;            // unanswered = incorrect, no point added
    stopTimer();
    lockAnswers();

    els.answerButtons[correctIndex()].classList.add('correct');
    showFeedback(false, '😢', 'Time\'s up!');
    replayClass(els.tv, 'shake');

    scheduleNext();
  }

  function scheduleNext() {
    setProgress(state.current + 1);

    if (state.nextId !== null) { clearTimeout(state.nextId); }
    state.nextId = setTimeout(function () {
      state.nextId = null;
      state.current += 1;

      if (state.current >= state.questions.length) {
        showResults();
      } else {
        showQuestion();
      }
    }, FEEDBACK_DELAY);
  }

  /* ---------------------------------------------------------
     10. FEEDBACK + EMOJI ANIMATIONS
     --------------------------------------------------------- */
  function clearFeedback() {
    els.feedbackEmoji.textContent = '';
    els.feedbackEmoji.classList.remove('pop-good', 'pop-bad');
    els.feedbackText.textContent = '';
    els.feedbackText.classList.remove('good', 'bad');
  }

  function showFeedback(isGood, emoji, text) {
    els.feedbackEmoji.textContent = emoji;
    els.feedbackEmoji.classList.remove('pop-good', 'pop-bad');
    void els.feedbackEmoji.offsetWidth;
    els.feedbackEmoji.classList.add(isGood ? 'pop-good' : 'pop-bad');

    els.feedbackText.textContent = text;
    els.feedbackText.classList.remove('good', 'bad');
    els.feedbackText.classList.add(isGood ? 'good' : 'bad');
  }

  // mode: 'up' (burst rising from the bottom) or 'fall' (confetti rain)
  function spawnParticles(emojiList, count, mode) {
    for (var i = 0; i < count; i++) {
      var p = document.createElement('span');
      p.className = 'particle ' + mode;
      p.textContent = pick(emojiList);
      p.style.left = (Math.random() * 96) + 'vw';
      p.style.fontSize = (1.2 + Math.random() * 1.6) + 'rem';
      p.style.setProperty('--dur', (mode === 'up' ? 1.2 + Math.random() * 0.8 : 2.4 + Math.random() * 2) + 's');
      p.style.setProperty('--delay', (Math.random() * (mode === 'up' ? 0.3 : 1.2)) + 's');
      p.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
      p.addEventListener('animationend', function (e) {
        if (e.target.parentNode) { e.target.parentNode.removeChild(e.target); }
      });
      els.emojiLayer.appendChild(p);
    }
  }

  function clearParticles() {
    els.emojiLayer.innerHTML = '';
  }

  /* ---------------------------------------------------------
     11. RESULTS
     --------------------------------------------------------- */
  function messageForPercent(percent) {
    if (percent <= 30) { return 'Oops! Looks like you need to watch the series again! 😂'; }
    if (percent <= 50) { return 'Not bad! You know a few things about Nsibti L3ziza!'; }
    if (percent <= 80) { return 'Great job! You\'re a true fan!'; }
    return 'Amazing! You\'re a Nsibti L3ziza expert! 🏆';
  }

  function showResults() {
    stopAllTimers();

    var total = state.questions.length;
    var percent = Math.round((state.score / total) * 100); // (correct / total) x 100

    els.greeting.textContent = 'Well played, ' + state.playerName + '!';
    els.finalScore.textContent = 'Your final score: ' + state.score + '/' + total;
    els.finalPercent.textContent = 'You got ' + percent + '% correct answers!';
    els.resultMessage.textContent = messageForPercent(percent);

    showScreen(els.result);

    if (percent > 50) {
      spawnParticles(['🎉', '🏆', '⭐', '🎊', '✨'], 36, 'fall');
    } else {
      spawnParticles(['😂', '📺', '🍿'], 20, 'fall');
    }
  }

  /* ---------------------------------------------------------
     12. RESTART
     --------------------------------------------------------- */
  function restartQuiz() {
    stopAllTimers();
    clearParticles();

    state.level = null;
    state.questions = [];
    state.current = 0;
    state.score = 0;
    state.answered = false;
    state.timeLeft = TIME_PER_QUESTION;

    els.levelButtons.forEach(function (btn) {
      btn.setAttribute('aria-checked', 'false');
    });
    clearError();
    clearFeedback();
    setProgress(0);
    renderTimer(true);

    showScreen(els.welcome);
    els.nameInput.focus();
    els.nameInput.select();
  }

  /* ---------------------------------------------------------
     13. EVENT LISTENERS
     --------------------------------------------------------- */
  els.levelButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectLevel(btn.dataset.level);
    });
  });

  els.nameInput.addEventListener('input', clearError);
  els.nameInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { tryStartQuiz(); }
  });

  els.startBtn.addEventListener('click', tryStartQuiz);
  els.restartBtn.addEventListener('click', restartQuiz);

  els.answerButtons.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      selectAnswer(i);
    });
  });

  // Keyboard shortcuts during the quiz: A-D or 1-4
  document.addEventListener('keydown', function (e) {
    if (els.quiz.hidden || state.answered || !e.key) { return; }
    var map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
    var index = map[e.key.toLowerCase()];
    if (index !== undefined) { selectAnswer(index); }
  });
})();