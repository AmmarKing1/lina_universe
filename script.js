(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const STORAGE_KEY = "a-universe-for-lina-v3-2";
  const audio = $("#backgroundMusic");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const REVEAL_INTERVAL = reducedMotion ? 0 : 430;
  const STAR_LETTERS = ["L", "I", "N", "A", "A", "M", "M", "A", "R"];
  const EDITABLE = window.LINA_CONTENT || {};

  const constellationArt = `
    <svg class="constellation-art" viewBox="0 0 440 160" role="img" aria-label="Golden stars across a soft constellation">
      <path d="M30 112 L91 51 L155 91 L222 28 L292 83 L385 42 M91 51 L118 137 L222 28 L260 137 L292 83" />
      <circle cx="30" cy="112" r="4"/><circle cx="91" cy="51" r="5"/><circle cx="155" cy="91" r="4"/>
      <circle cx="222" cy="28" r="5.5"/><circle cx="292" cy="83" r="5"/><circle cx="385" cy="42" r="4.5"/>
      <circle cx="118" cy="137" r="3.5"/><circle cx="260" cy="137" r="3.5"/>
    </svg>`;

  const heartArt = `
    <svg class="heart-art" viewBox="0 0 100 92" role="img" aria-label="A softly glowing heart">
      <defs><linearGradient id="heartGlow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4d7df"/><stop offset=".52" stop-color="#d69ab6"/><stop offset="1" stop-color="#98618f"/></linearGradient></defs>
      <path d="M50 84 C40 75 9 53 9 29 C9 9 35 2 50 22 C65 2 91 9 91 29 C91 53 60 75 50 84Z" fill="url(#heartGlow)" stroke="#f3d6dc" stroke-width="1.1"/>
      <path d="M25 28 C29 17 40 17 46 26" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="3" stroke-linecap="round"/>
    </svg>`;

  const scenes = [
    {
      id: "beginning", label: "THE BEGINNING",
      title: "A little world, <em>made for you.</em>",
      lead: "Somewhere in this endless universe, one light has become impossible for me to overlook.",
      visual: "",
      paragraphs: [
        "Lina, I made this little universe because ordinary words did not feel big enough for what I wanted you to feel. Every scene carries a piece of what I admire about you, and every light is here to remind you that you are deeply appreciated and genuinely loved.",
        "I love the thought of you finding each detail: your beauty, your smile, your laugh, your mind, and all the little things that make you exactly who you are. You deserve to be reminded of how special you are, not just once, but in a hundred thoughtful ways."
      ],
      arabic: { text: "يا لينا، أنا عملت العالم ده علشان أقولك كلام أكبر من رسالة عادية. حبيت كل نجمة وكل تفصيلة فيه تكون شاهد على قد إيه إنتِ غالية، وقد إيه وجودك بيفرح قلبي. أنا بحبك، وبحب إن كل حاجة حلوة فيكي ليها مكان هنا." },
      notes: [{ text: "You are the kind of beautiful thought that can turn an ordinary day into something I want to remember." }],
      star: { index: 0, first: true }
    },
    {
      id: "constellation", label: "HER OWN CONSTELLATION",
      title: "A constellation <em>of your own.</em>",
      lead: "Your personality has a light of its own, and I love discovering every part of it.",
      visualClass: "scene-visual--constellation", visual: constellationArt,
      paragraphs: [
        "I love the way your mind works, the way you express yourself, and the little details in your point of view. You have a presence that makes me want to listen more closely, understand you better, and keep discovering the person behind your beautiful smile.",
        "Your personality is not an extra detail beside your beauty. It is part of what makes you so captivating. The way you think, the way you speak, and the way you carry yourself all belong to the picture I have come to adore.",
        "There is no one else whose combination of details is quite like yours. That is one of the many reasons my heart keeps choosing to notice you."
      ],
      arabic: { text: "أنا مش معجب بشكلك وبس؛ أنا بحب طريقتك، وأسلوبك، وطريقة تفكيرك، والحاجات اللي بتظهريها من غير ما تقصدي. فيكي شخصية ليها طابعها الخاص، وكل ما أعرف عنك تفصيلة جديدة بحس إن إعجابي بيكي بيكبر أكتر." },
      notes: [{ text: "The way you think is beautiful in its own right. I love the person your thoughts reveal." }],
      star: { index: 1 }
    },
    {
      id: "beauty", label: "THE BEAUTY IN THE DETAILS",
      title: "Beauty that <em>stays in my heart.</em>",
      lead: "Your beauty never feels like just a passing glance; it leaves a feeling behind.",
      visual: `<span class="scene-visual__orb" aria-hidden="true"></span>`,
      paragraphs: [
        "There is so much I find beautiful about you: your eyes, your expressions, the softness in your features, and the way your face changes with every emotion. I could notice a hundred little details and still feel that I have not finished admiring you.",
        "What makes your beauty unforgettable is that it belongs to you alone. It is in the way you look when you are happy, in the expression you make without noticing, and in the quiet confidence that makes you impossible to mistake for anyone else.",
        "I wish you could see the way I see you for just one moment. Then you would understand why even the thought of you can make me smile without warning."
      ],
      quote: { lines: ["عينُ المحبِّ إلى الحبيبِ سريعةٌ", "والعينُ تألفُ شخصَ من يَهواها"] },
      arabic: { text: "في جمالك تفاصيل كتير؛ ملامحك، عينيكي، تعبيرات وشك، وحتى اللحظات اللي بتكوني فيها على طبيعتك تمامًا. أنا بحب أتأمل الجمال ده، وبحب أكتر إنه جمالك إنتِ، حاجة مميزة ومش شبه حد." },
      notes: [{ text: "Among a million stars above, my favorite light is the one I love." }],
      star: { index: 2 }
    },
    {
      id: "smile", label: "YOUR SMILE, MY FAVORITE VIEW",
      title: "The way you <em>light up everything.</em>",
      lead: "Your smile is one of those little miracles I wish the world would give you a reason to share every day.",
      visualClass: "scene-visual--smile", visual: `<span class="scene-visual__symbol" aria-hidden="true">✧</span>`,
      paragraphs: [
        "Your smile has a way of changing the whole feeling of a moment. It is more than a pretty expression; it is warmth, brightness, and a reason to smile back. I can imagine a difficult day becoming softer just because I got to see you laugh.",
        "And your laugh deserves its own place in this universe. I love the thought of hearing it, the happiness that comes with it, and the way it makes everything around it feel more alive.",
        "Never underestimate what your smile does. It reaches further than you know, and it has found a very special place in my heart."
      ],
      arabic: { text: "ضحكتك من أكتر الحاجات اللي بحبها فيكي. مش بس علشان حلوة، لكن علشان ليها تأثير حقيقي في قلبي؛ بتفرّحني، وبتخلّي اللحظة أخف، وبتسيب جوايا إحساس جميل حتى بعد ما تخلص. نفسي أشوف ضحكتك دايمًا، وأكون سبب في واحدة منها كمان." },
      notes: [{ text: "If I could keep one sound close on every difficult day, it would be the sound of your laughter." }],
      star: { index: 3 }
    },
    {
      id: "eyes", label: "IF YOU COULD SEE YOURSELF THROUGH MY EYES",
      title: "If you could borrow <em>my eyes.</em>",
      lead: "I wish you could see how much there is to love in the person you already are.",
      visual: `<span class="scene-visual__symbol" aria-hidden="true">✦</span>`,
      paragraphs: [
        "If you could see yourself through my eyes, you would see a girl whose beauty can stop a thought in its tracks, whose smile makes a moment brighter, and whose presence can stay in someone's heart long after the conversation ends.",
        "You would notice the details you might overlook: the kindness in your expressions, the charm in the way you speak, and the quiet beauty of being yourself. I wish you could borrow my eyes whenever you doubt how wonderful you are.",
        "I hope you never measure your worth by one difficult day or one unkind thought. To me, you are beautiful in ways that do not fade when the light changes."
      ],
      arabic: { text: "نفسي تشوفي نفسك بعيني ولو للحظة واحدة؛ هتشوفي بنت جميلة بطريقة أكبر من الملامح، بنت وجودها له أثر، وكلامها له طابع، وضحكتها بتنوّر. هتشوفي إن فيكي حاجات كتير تستاهل الحب والتقدير، وإنك مش محتاجة تتغيري علشان تكوني كفاية." },
      notes: [{ text: "You never need to become someone else to be worthy of tenderness, admiration, and love." }],
      star: { index: 4 }
    },
    {
      id: "little-things", label: "THE LITTLE THINGS I NOTICE",
      title: "The little things <em>I keep close.</em>",
      lead: "Some of the reasons I adore you live in the smallest details.",
      visual: `<span class="scene-visual__symbol" aria-hidden="true">✧</span>`,
      paragraphs: [
        "I love the little things that make you unmistakably you: the way a message can carry your personality, the details you choose to share, the expressions that appear when you are amused, and the way one conversation can stay with me long after it ends.",
        "I notice how a simple exchange with you can become the part of my day I return to in my thoughts. I like hearing what is on your mind, what made you laugh, what you care about, and what you are excited to tell me.",
        "Those details may feel ordinary from where you stand. From where I stand, they are precious. They are part of the reason I feel lucky to know you."
      ],
      arabic: { text: "أنا باخد بالي من تفاصيل يمكن إنتِ متعتبريهاش مهمة: كلمة بتقوليها، طريقة ردك، حاجة صغيرة تحكيهالي، أو ضحكة وسط الكلام. التفاصيل دي بتفضل معايا، وبتخليني أبتسم لوحدي. بحب تفاصيلك، حتى اللي إنتِ مش واخدة بالك منها." },
      notes: [{ text: "A tiny message from you can become a memory I revisit with a smile." }, { text: "I love hearing about the things that make your eyes light up." }],
      star: { index: 5 }
    },
    {
      id: "confession", label: "THINGS I HAVEN'T TOLD YOU YET",
      title: "A few truths <em>from my heart.</em>",
      lead: "I want you to know just how much happiness and affection your presence brings me.",
      visual: `<span class="scene-visual__symbol" aria-hidden="true">♡</span>`,
      paragraphs: [
        "I look forward to hearing from you. I find myself smiling at the thought of you, remembering something you said, or wishing I could share a little moment with you. These are not passing compliments. They are honest feelings that have grown from the happiness I find in you.",
        "I love your beauty, your personality, your laughter, and the way you make even simple conversations feel special. I want you to feel admired without having to ask, appreciated without having to prove anything, and loved in a way that feels warm and unmistakable.",
        "You matter to me, Lina. More than I can fit into one scene, and more than a few pretty lines can ever fully explain."
      ],
      arabic: { text: "عايزك تعرفي إنك بقيتي غالية على قلبي بجد. بستنى كلامك، وبفرح لما أشوف رسالة منك، وبلاقي نفسي بفتكر تفاصيلك من غير ما أقصد. أنا بحبك، وبحب إحساسي وأنا بتكلم معاكي، وبحب إن مجرد وجودك في يومي يقدر يغيّر مزاجي للأحسن." },
      notes: [{ text: "You are not just someone I admire from a distance. You are someone I care for deeply and want to make feel cherished." }],
      star: { index: 6 }
    },
    {
      id: "letter", label: "A LETTER FROM MY HEART",
      title: "A letter, <em>made of everything I feel.</em>",
      lead: "Every star has brought you here. Now there are words I want you to hold close.",
      visual: "",
      special: "letter",
      star: { index: 7 }
    },
    {
      id: "heart", label: "THE HIDDEN HEART",
      title: "A heart full of <em>all I wish to share.</em>",
      lead: "There are so many beautiful moments I want to see you smile through.",
      visualClass: "scene-visual--heart", visual: heartArt,
      paragraphs: [
        "I think about the little memories we could make: conversations that stretch because neither of us wants them to end, laughter that arrives out of nowhere, and ordinary places that become special simply because we shared them.",
        "I want to celebrate your good days, make the heavy ones feel a little lighter, listen when you need to be heard, and keep finding new reasons to make you smile. You deserve affection that shows up in the little things, not only in beautiful words.",
        "There is so much warmth I wish for you, and so much happiness I hope we get to share. You have a very special place in my heart."
      ],
      poem: { lines: ["في القلب ليكي حكاية ونور،", "وفي كل يوم بيزيد الشعور،", "أحب تفاصيلك مهما تكون،", "وأدعي تفضلي دايمًا بخير وسرور."] },
      notes: [{ text: "I want the memories we make to feel as warm as the thought of you feels to me." }]
    },
    {
      id: "wish", label: "MAKE A WISH",
      title: "A wish beneath <em>the same sky.</em>",
      lead: "Close your eyes, take a breath, and let your heart make a wish that belongs only to you.",
      visual: `<div class="wish-star-scene" aria-hidden="true"><span class="wish-star-scene__star">✦</span><span class="wish-star-scene__ring"></span><span class="wish-star-scene__dust"></span></div>`,
      paragraphs: [
        "You do not need to write it down or tell anyone what it is. Keep it close, let the star carry the moment, and remember that your dreams deserve care, hope, and every chance to come true.",
        "May your heart receive the happiness it has been wishing for. May you find joy in unexpected places, and may life be gentle with every dream you hold."
      ],
      arabic: { text: "غمّضي عينيكي لحظة، وخدي نفس هادي، واتمني أمنية من قلبك. خليها سر جميل بينك وبين السما. يا رب أشوفك دايمًا مبسوطة، وكل حلم جواكي يلاقي طريقه للنور، وكل فرحة تستاهليها تيجي لحد عندك." },
      star: { index: 8 }
    },
    {
      id: "new-chapter", label: "A NEW YEAR, A NEW CHAPTER",
      title: "For every beautiful day <em>waiting for you.</em>",
      lead: "You deserve a life filled with joy, tenderness, and people who know how precious you are.",
      visual: `<span class="scene-visual__orb" aria-hidden="true"></span>`,
      paragraphs: [
        "I hope the days ahead bring you the kind of happiness that reaches your eyes before it reaches your words. I hope your dreams grow closer, your confidence grows stronger, and your laughter finds a reason to return every day.",
        "I want to be someone who adds kindness to your days, who celebrates your wins, who listens to your stories, and who reminds you how deeply you are admired. You deserve to feel cherished in the smallest moments as much as in the biggest ones.",
        "And when you look back at this little universe, I hope you remember one clear thing: you are loved, you are beautiful, and you mean so much to me."
      ],
      arabic: { text: "من قلبي بتمنالك أيام تليق بجمال روحك؛ أيام فيها ضحك كتير، وراحة بال، ونجاحات تفرحك، وناس تشوف قيمتك. وبتمنى أكون دايمًا إضافة حلوة لأيامك، وأفضل أقولك وأثبتلك إنك غالية ومحبوبة وتستاهلي كل خير." },
      notes: [{ text: "May the world be gentle with you, and may my words always remind you how loved you are." }]
    },
    {
      id: "final", label: "UNTIL THE STARS FADE",
      title: "Until the <em>stars fade.</em>",
      lead: "Nine stars have carried nine letters. Now let them tell you the names this universe was made for.",
      visual: "",
      special: "final"
    },
    {
      id: "replay", label: "REPLAY OUR UNIVERSE",
      title: "A little universe to <em>come back to.</em>",
      lead: "Every scene, every letter, and every star will be here whenever you want to feel them again.",
      visual: `<span class="scene-visual__symbol" aria-hidden="true">✧</span>`,
      paragraphs: [
        "You can return to the scenes that made you smile, open the letter again, or begin the journey from the first star. Every word was placed here for you, Lina."
      ],
      special: "replay"
    }
  ];

  function applyEditableContent() {
    const source = EDITABLE.scenes || {};
    scenes.forEach(scene => {
      const edit = source[scene.id];
      if (!edit) return;
      ["label", "title", "lead"].forEach(key => {
        if (typeof edit[key] === "string") scene[key] = edit[key];
      });
      if (Array.isArray(edit.paragraphs)) scene.paragraphs = edit.paragraphs.slice();
      if (typeof edit.arabic === "string") scene.arabic = edit.arabic.trim() ? { text: edit.arabic } : null;
      if (Array.isArray(edit.notes)) scene.notes = edit.notes.map(text => ({ text }));
      if (Array.isArray(edit.quoteLines)) scene.quote = edit.quoteLines.length ? { lines: edit.quoteLines.slice() } : null;
      if (Array.isArray(edit.poemLines)) scene.poem = edit.poemLines.length ? { lines: edit.poemLines.slice() } : null;
    });
  }
  applyEditableContent();

  function applyEditableUI() {
    const welcome = EDITABLE.welcome || {};
    const ui = EDITABLE.ui || {};
    const textMap = [
      [".welcome-screen__eyebrow", welcome.eyebrow],
      ["#welcomeTitle", welcome.titleHtml],
      [".welcome-copy", welcome.copy],
      ["#enterLabel", welcome.enterLabel],
      [".welcome-signoff", welcome.signoff],
      [".welcome-bottom-note", welcome.bottomNote],
      ["#previousButton span:last-child", ui.previous],
      ["#continueLabel", ui.continue]
    ];
    textMap.forEach(([selector, value]) => {
      const node = $(selector);
      if (node && typeof value === "string") {
        if (selector === "#welcomeTitle") node.innerHTML = value;
        else node.textContent = value;
      }
    });
  }
  applyEditableUI();

  let state = loadState();
  let currentScene = Math.max(0, Math.min(scenes.length - 1, Number(state.scene) || 0));
  let revealTimers = [];
  let toastTimer = 0;
  let readingTimer = 0;
  let sceneRun = 0;
  let sceneFlags = { contentReady: false, readingElapsed: false, reachedEnd: false, readingStarted: false, starAnimationRunning: false };
  let audioFadeTimer = 0;
  let audioFadeFrame = 0;
  let modalReturnFocus = null;
  let userMuted = false;

  function loadState() {
    const fallback = { scene: 0, visited: false, stars: [], letterOpened: false };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      const stars = Array.isArray(saved.stars) ? saved.stars.filter(n => Number.isInteger(n) && n >= 0 && n < 9) : [];
      return { ...fallback, ...saved, stars: [...new Set(stars)].sort((a, b) => a - b) };
    } catch { return fallback; }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* Local storage is optional. */ }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  function cancelMusicFade() {
    window.clearTimeout(audioFadeTimer);
    audioFadeTimer = 0;
    if (audioFadeFrame) cancelAnimationFrame(audioFadeFrame);
    audioFadeFrame = 0;
  }
  function rampMusic(target, seconds) {
    cancelAnimationFrame(audioFadeFrame);
    audioFadeFrame = 0;
    if (!audio) return false;
    const start = Number.isFinite(audio.volume) ? audio.volume : 0.24;
    const end = Math.max(0, Math.min(1, target));
    const duration = Math.max(0, seconds) * 1000;
    if (!duration) {
      try { audio.volume = end; return true; } catch { return false; }
    }
    const startedAt = performance.now();
    const tick = now => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = progress * progress * (3 - 2 * progress);
      try { audio.volume = start + (end - start) * eased; } catch { /* Some mobile browsers ignore programmatic volume. */ }
      if (progress < 1) audioFadeFrame = requestAnimationFrame(tick);
      else audioFadeFrame = 0;
    };
    audioFadeFrame = requestAnimationFrame(tick);
    return true;
  }
  function startMusicFromEntry(restart = false) {
    cancelMusicFade();
    if (!audio) return false;
    audio.muted = userMuted;
    try { audio.volume = 0.30; } catch { /* iOS may ignore script-set volume. */ }
    if (restart) {
      try { audio.currentTime = 0; } catch { /* Metadata may not be ready yet; it starts at zero by default. */ }
    }
    // Call play() immediately in the actual entry click handler. Do not wait for
    // AudioContext.resume(): a suspended graph was the reason some computers went silent.
    let playResult;
    try { playResult = audio.play(); }
    catch (error) {
      console.error("Background music could not start:", error);
      showToast((EDITABLE.ui || {}).musicError || "The music could not be loaded. Check the assets folder.");
      return false;
    }
    if (playResult && typeof playResult.then === "function") {
      playResult.then(() => {
        try { audio.volume = 0.30; } catch { /* Mobile device volume is controlled by the device. */ }
      }).catch(error => {
        console.error("Background music playback was rejected:", error);
        showToast((EDITABLE.ui || {}).musicError || "The music could not be loaded. Check the assets folder.");
      });
    }
    return true;
  }
  function fadeMusicOut(seconds = 11) {
    cancelMusicFade();
    rampMusic(0, seconds);
    audioFadeTimer = window.setTimeout(() => {
      audio.pause();
      audioFadeTimer = 0;
    }, seconds * 1000 + 180);
  }
  function makeNotes(notes = []) {
    if (!notes.length) return "";
    return `<div class="note-stack">${notes.map(note => `
      <article class="note-card ${notes.length === 1 ? "note-card--wide" : ""}" data-reveal>
        <p class="note-card__text">${escapeHTML(note.text)}</p>
      </article>`).join("")}</div>`;
  }

  function makeArabicCard(card) {
    if (!card) return "";
    return `<section class="arabic-card" dir="rtl" lang="ar" data-reveal><p class="arabic-card__text">${escapeHTML(card.text)}</p></section>`;
  }

  function makePoem(poem) {
    if (!poem) return "";
    return `<section class="poem-card" dir="rtl" lang="ar" data-reveal>${poem.lines.map(line => `<p class="poem-card__line">${escapeHTML(line)}</p>`).join("")}</section>`;
  }

  function makeQuote(quote) {
    if (!quote) return "";
    return `<blockquote class="heritage-quote" dir="rtl" lang="ar" data-reveal>${quote.lines.map(line => `<p>${escapeHTML(line)}</p>`).join("")}</blockquote>`;
  }

  function makeStarParticles() {
    const positions = [
      [-76, -38, -38, -24], [-48, -68, -25, -37], [0, -82, 0, -42], [48, -67, 25, -36],
      [76, -34, 39, -20], [82, 20, 40, 11], [44, 70, 22, 34], [0, 82, 0, 40],
      [-48, 70, -24, 34], [-82, 20, -40, 11], [-35, 2, -18, 1], [37, 0, 18, 0]
    ];
    return positions.map(([sx, sy, tx, ty], i) => `<i class="star-particle" style="--sx:${sx}px;--sy:${sy}px;--tx:${tx}px;--ty:${ty}px;--particle-delay:${(i % 4) * 55}ms" aria-hidden="true"></i>`).join("");
  }

  function makeJourneyConstellation() {
    const nodes = STAR_LETTERS.map((letter, index) => `<span class="journey-sky__star ${state.stars.includes(index) ? "is-found" : ""}" data-journey-star="${index}" aria-hidden="true">✦</span>`).join("");
    return `<div class="journey-sky ${state.stars.length ? "has-stars" : ""}" id="journeySky" aria-hidden="true">
      <svg viewBox="0 0 360 72" preserveAspectRatio="none"><path d="M18 46 L58 16 L98 45 L138 18 L182 50 L222 18 L262 45 L302 16 L342 46"/></svg>
      <div class="journey-sky__stars">${nodes}</div>
    </div>`;
  }

  function makeStarMoment(star) {
    if (!star) return "";
    const index = star.index;
    const letter = STAR_LETTERS[index];
    const first = Boolean(star.first);
    const starCopy = EDITABLE.star || {};
    const copy = first ? (starCopy.firstMessage || "I'm the first of nine stars. Tap me and see what I carry.")
      : (starCopy.nextMessage || "A little star is waiting for your touch. Let its light reveal the letter it carries.");
    const suffix = starCopy.resultSuffix || "— a little light from our universe.";
    const isFound = state.stars.includes(index);
    return `<section class="star-moment ${first ? "star-moment--first" : ""} ${isFound ? "is-collected" : ""}" data-reveal data-star-index="${index}" data-star-letter="${letter}">
      <button class="star-trigger" type="button" aria-label="${isFound ? "Replay" : "Reveal"} the star carrying the next letter">
        <svg viewBox="0 0 100 100" class="star-trigger__shape" aria-hidden="true"><defs><linearGradient id="starGoldGradient-${index}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2c9"/><stop offset=".52" stop-color="#e9bf78"/><stop offset="1" stop-color="#ad774c"/></linearGradient></defs><polygon fill="url(#starGoldGradient-${index})" points="50,4 61,36 95,37 68,58 78,92 50,72 22,92 32,58 5,37 39,36"/></svg>
        <span class="star-trigger__halo" aria-hidden="true"></span>
      </button>
      <p class="star-moment__copy" dir="ltr">${escapeHTML(copy)}</p>
      <div class="star-magic" aria-live="polite" aria-atomic="true">
        <div class="star-magic__particles" aria-hidden="true">${makeStarParticles()}</div>
        <svg class="star-magic__heart" viewBox="0 0 100 92" aria-hidden="true"><path d="M50 84 C40 75 9 53 9 29 C9 9 35 2 50 22 C65 2 91 9 91 29 C91 53 60 75 50 84Z"/></svg>
        <span class="star-magic__letter">${letter}</span>
      </div>
      <p class="star-moment__after" ${isFound ? "" : "hidden"}>${letter} <span>${escapeHTML(suffix)}</span></p>
    </section>`;
  }
  function makeLetterContent() {
    const letter = (EDITABLE.scenes || {}).letter || {};
    const paragraphs = Array.isArray(letter.paragraphs) ? letter.paragraphs : [];
    const body = paragraphs.map(text => `<p class="letter-sheet__body" data-reveal>${escapeHTML(text)}</p>`).join("");
    const arabic = letter.arabic ? `<p class="letter-sheet__body letter-sheet__body--arabic" data-reveal dir="rtl" lang="ar">${escapeHTML(letter.arabic)}</p>` : "";
    return `<article class="letter-sheet letter-sheet--opened" aria-label="A letter from the heart">
      <h2 class="letter-sheet__heading" data-reveal>${escapeHTML(letter.greeting || "Dear Lina,")}</h2>
      ${body}${arabic}
      <p class="letter-sheet__signature" data-reveal>${escapeHTML(letter.signoff || "With all my love,")}</p>
      <p class="letter-sheet__signature-mark" data-reveal>${escapeHTML(letter.signature || "The heart behind this little universe.")}</p>
      <div class="letter-sheet__bottomline" aria-hidden="true"><span>✦</span></div>
    </article>`;
  }
  function makeEnvelope() {
    const ui = EDITABLE.ui || {};
    return `<div class="letter-interaction" data-reveal>
      <button class="letter-trigger" id="openLetterButton" type="button" aria-label="Open the letter from my heart">
        <span class="letter-envelope" aria-hidden="true">
          <span class="letter-envelope__back"></span><span class="letter-envelope__paper"></span>
          <span class="letter-envelope__front"></span><span class="letter-envelope__flap"></span>
          <span class="letter-envelope__seal">✦</span>
        </span>
        <span class="letter-trigger__label">${escapeHTML(ui.envelopeLabel || "A letter, sealed with love")}</span>
        <span class="letter-trigger__hint">${escapeHTML(ui.envelopeHint || "Open your letter")}</span>
      </button>
      <div class="letter-slot" id="letterSlot" aria-live="polite"></div>
    </div>`;
  }
  function makeFinalConstellation() {
    // The star coordinates use the exact same 520 x 150 viewBox as the SVG paths.
    const coords = [
      [35, 95], [84, 40], [132, 93], [180, 48],
      [270, 92], [320, 42], [370, 93], [420, 43], [478, 92]
    ];
    const allFound = STAR_LETTERS.every((_, index) => state.stars.includes(index));
    const stars = STAR_LETTERS.map((letter, index) => {
      const [x, y] = coords[index];
      const left = (x / 520 * 100).toFixed(3);
      const top = (y / 150 * 100).toFixed(3);
      return `<span class="final-star ${state.stars.includes(index) ? "is-found" : ""}" style="--star-left:${left}%;--star-top:${top}%;--star-delay:${0.3 + index * 0.42}s" aria-hidden="true">✦</span>`;
    }).join("");
    const finalCopy = EDITABLE.final || {};
    return `<div class="final-constellation ${allFound ? "all-found" : "not-complete"}" data-reveal aria-label="Nine stars forming the names Lina and Ammar">
      <svg class="final-constellation__lines" viewBox="0 0 520 150" aria-hidden="true"><path class="final-constellation__path final-constellation__path--lina" d="M35 95 L84 40 L132 93 L180 48"/><path class="final-constellation__path final-constellation__path--ammar" d="M270 92 L320 42 L370 93 L420 43 L478 92"/></svg>
      <div class="final-constellation__stars">${stars}</div>
    </div>
    <div class="final-names" data-reveal>
      <p class="final-names__lina">${escapeHTML(finalCopy.lina || "LINA")}</p>
      <p class="final-names__ampersand">&amp;</p>
      <p class="final-names__ammar">${escapeHTML(finalCopy.ammar || "AMMAR")}</p>
      <p class="final-names__forever">${escapeHTML(finalCopy.forever || "Together Forever.")}</p>
      <p class="final-names__caption">${escapeHTML(finalCopy.caption || "Two names. Nine stars. One beautiful universe.")}</p>
    </div>`;
  }
  function makeFinalMessage() {
    const finalCopy = EDITABLE.final || {};
    const englishLines = Array.isArray(finalCopy.englishLines) ? finalCopy.englishLines : [];
    const coupletLines = Array.isArray(finalCopy.coupletLines) ? finalCopy.coupletLines : [];
    // The editable poem may contain more or fewer lines; calculate reveal delays
    // from its actual length so no added line is left invisible.
    const lineStart = 9.6;
    const lineStep = 0.85;
    const afterLines = lineStart + englishLines.length * lineStep;
    const style = `--arabic-delay:${afterLines.toFixed(2)}s;--signoff-delay:${(afterLines + 0.9).toFixed(2)}s;--couplet-delay:${(afterLines + 1.8).toFixed(2)}s`;
    return `<div class="final-letter" data-reveal aria-label="A final written message for Lina" style="${style}">
      ${englishLines.map((line, index) => `<p class="final-letter__line ${index === 2 || index === 4 ? "final-letter__line--gold" : ""}" style="--line-delay:${(lineStart + index * lineStep).toFixed(2)}s">${escapeHTML(line)}</p>`).join("")}
      ${finalCopy.arabic ? `<p class="final-letter__arabic" dir="rtl" lang="ar">${escapeHTML(finalCopy.arabic)}</p>` : ""}
      ${finalCopy.signoff ? `<p class="final-letter__signoff">${escapeHTML(finalCopy.signoff)}</p>` : ""}
      ${coupletLines.length ? `<p class="final-letter__couplet">${coupletLines.map(escapeHTML).join("<br>")}</p>` : ""}
    </div>`;
  }
  function makeReplayMarkup() {
    const replay = EDITABLE.replay || {};
    const moments = Array.isArray(replay.cards) ? replay.cards : [];
    return `<div class="replay-grid" aria-label="Moments from the story">${moments.map(moment => `
      <button class="replay-moment" type="button" data-replay-scene="${escapeHTML(moment.target)}" aria-label="Revisit: ${escapeHTML(moment.text)}"><span class="replay-moment__symbol" aria-hidden="true">${escapeHTML(moment.icon || "✦")}</span><p class="replay-moment__copy">${escapeHTML(moment.text)}</p></button>`).join("")}</div>
      <div class="replay-actions" data-reveal><button class="button button--quiet" id="replayLetterButton" type="button">${escapeHTML(replay.letterButton || "Read the letter again")} <span aria-hidden="true">✉</span></button></div>`;
  }
  function makeSceneMarkup(scene) {
    const visual = scene.visual ? `<div class="scene-visual ${scene.visualClass || ""}" data-reveal aria-hidden="false">${scene.visual}</div>` : "";
    const eyebrow = `<p class="scene-eyebrow" data-reveal>${escapeHTML(scene.label)}</p>`;
    const title = `<h1 class="scene-title" data-reveal>${scene.title}</h1>`;
    const lead = `<p class="scene-lead" data-reveal>${escapeHTML(scene.lead)}</p>`;
    const divider = `<div class="scene-divider" data-reveal aria-hidden="true"></div>`;
    const isLetter = scene.special === "letter";
    const paragraphs = (isLetter ? [] : scene.paragraphs || []).map(paragraph => `<p data-reveal>${escapeHTML(paragraph)}</p>`).join("");
    const copy = paragraphs ? `<div class="scene-copy">${paragraphs}</div>` : "";
    let special = "";
    let starMarkup = makeStarMoment(scene.star);
    if (scene.special === "letter") {
      if (state.letterOpened) special = makeLetterContent();
      else special = makeEnvelope();
      // The letter's star must not be displayed before the envelope is opened.
      starMarkup = state.letterOpened ? makeStarMoment(scene.star) : "";
    } else if (scene.special === "final") special = `${makeFinalConstellation()}${makeFinalMessage()}`;
    else if (scene.special === "replay") special = makeReplayMarkup();

    return `<article class="story-scene ${scene.special === "final" ? "is-final" : ""} ${scene.special === "letter" ? "is-master-scene" : ""}" data-scene-id="${scene.id}">
      ${visual}${eyebrow}${title}${lead}${divider}${copy}${makeQuote(scene.quote)}${makePoem(scene.poem)}${isLetter ? "" : makeArabicCard(scene.arabic)}${makeNotes(scene.notes)}${special}${starMarkup}${makeJourneyConstellation()}<div class="scene-end-marker" id="sceneEndMarker" aria-hidden="true"></div>
    </article>`;
  }
  function clearTimers() {
    revealTimers.forEach(timer => window.clearTimeout(timer));
    revealTimers = [];
    window.clearTimeout(readingTimer);
    readingTimer = 0;
  }

  function updateJourneyConstellation() {
    const sky = $("#journeySky");
    if (!sky) return;
    sky.classList.toggle("has-stars", state.stars.length > 0);
    sky.querySelectorAll("[data-journey-star]").forEach(node => {
      node.classList.toggle("is-found", state.stars.includes(Number(node.dataset.journeyStar)));
    });
  }

  function markStarFound(index) {
    if (!Number.isInteger(index) || index < 0 || index >= STAR_LETTERS.length) return;
    if (!state.stars.includes(index)) {
      state.stars.push(index);
      state.stars.sort((a, b) => a - b);
      saveState();
      updateJourneyConstellation();
    }
  }

  function flyStarToJourneySky(index, moment, done) {
    const letter = $(".star-magic__letter", moment);
    const destination = document.querySelector(`[data-journey-star="${index}"]`);
    if (!letter || !destination || reducedMotion) { done(); return; }
    let targetRect = destination.getBoundingClientRect();
    if (targetRect.bottom > window.innerHeight - 18) {
      window.scrollBy({ top: targetRect.bottom - window.innerHeight + 34, behavior: "auto" });
    }
    const from = letter.getBoundingClientRect();
    const to = destination.getBoundingClientRect();
    const flight = document.createElement("span");
    flight.className = "star-flight";
    flight.textContent = "✦";
    flight.setAttribute("aria-hidden", "true");
    flight.style.left = `${from.left + from.width / 2}px`;
    flight.style.top = `${from.top + from.height / 2}px`;
    document.body.appendChild(flight);
    const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
    const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
    requestAnimationFrame(() => {
      flight.classList.add("is-flying");
      flight.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(.38) rotate(24deg)`;
      flight.style.opacity = ".12";
    });
    window.setTimeout(() => {
      flight.remove();
      done();
    }, 900);
  }

  function updateContinuationHint() {
    const hint = $("#continuationHint");
    const text = $("#continuationHintText");
    if (!hint || !text || !sceneFlags.contentReady) return;
    const scene = scenes[currentScene];
    const hints = (EDITABLE.ui || {}).hints || {};
    hint.hidden = false;
    if (scene.special === "letter" && !state.letterOpened) {
      text.textContent = hints.openLetter || "Your letter is waiting to be opened. There is something from my heart inside.";
    } else if (sceneFlags.starAnimationRunning) {
      text.textContent = hints.starAnimating || "A little heart of light is forming...";
    } else if (scene.star && !state.stars.includes(scene.star.index)) {
      text.textContent = hints.openStar || "Touch the glowing star to let its light reveal the letter it carries.";
    } else if (!sceneFlags.reachedEnd) {
      text.textContent = hints.moreBelow || "There's still a little more magic waiting below. Take your time.";
    } else if (!sceneFlags.readingElapsed) {
      text.textContent = hints.reading || "There's still a little more magic waiting for you...";
    } else {
      text.textContent = hints.lastMoment || "One last moment is finding its place.";
    }
  }
  function tryShowNavigation(runId) {
    if (runId !== sceneRun || !sceneFlags.contentReady || !sceneFlags.reachedEnd) return;
    // On star scenes, the completed heart/letter animation is the reading-complete
    // action requested by the user; Continue appears immediately when it finishes.
    if (!sceneFlags.readingElapsed) return;
    const scene = scenes[currentScene];
    if (scene.special === "letter" && !state.letterOpened) return;
    if (scene.star && !state.stars.includes(scene.star.index)) return;
    showNavigation(scene, runId);
  }

  function checkSceneEnd() {
    if (!sceneFlags.contentReady || sceneFlags.reachedEnd) return;
    const marker = $("#sceneEndMarker");
    if (!marker) return;
    const rect = marker.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 24 && rect.bottom >= -24) {
      sceneFlags.reachedEnd = true;
      updateContinuationHint();
      tryShowNavigation(sceneRun);
    }
  }

  function estimateReadingDelay(scene) {
    const root = $("#sceneContent");
    const selectors = [".scene-title", ".scene-lead", ".scene-copy", ".arabic-card__text", ".note-card__text", ".poem-card__line", ".heritage-quote p", ".letter-sheet p", ".final-letter p", ".final-names p"];
    const nodes = root ? [...root.querySelectorAll(selectors.join(","))] : [];
    let englishWords = 0;
    let arabicWords = 0;
    nodes.forEach(node => {
      if (node.closest(".star-moment") || node.closest(".replay-grid")) return;
      const words = (node.textContent || "").trim().split(/\s+/).filter(Boolean).length;
      if (node.closest('[lang="ar"]') || node.classList.contains("arabic-card__text") || node.classList.contains("final-letter__arabic")) arabicWords += words;
      else englishWords += words;
    });
    const seconds = 7 + englishWords / 2.55 + arabicWords / 2.0;
    // Keep the wait short. The finale needs longer so its animation can finish.
    if (scene.special === "final") return 18;
    return Math.min(10, Math.max(8, Math.ceil(seconds)));
  }

  function showNavigation(scene, runId) {
    if (runId !== sceneRun || currentScene !== scenes.indexOf(scene)) return;
    const nav = $("#sceneNavigation");
    const previous = $("#previousButton");
    const next = $("#continueButton");
    const hint = $("#continuationHint");
    if (hint) hint.hidden = true;
    nav.hidden = false;
    previous.hidden = currentScene === 0;
    next.hidden = false;
    const label = $("#continueLabel");
    const arrow = $(".button__arrow", next);
    if (scene.id === "final") {
      label.textContent = (EDITABLE.ui || {}).replay || "Replay Our Universe";
      arrow.textContent = "✧";
      fadeMusicOut(11);
    } else if (scene.id === "replay") {
      label.textContent = (EDITABLE.ui || {}).startAgain || "Start Again";
      arrow.textContent = "↻";
    } else {
      label.textContent = (EDITABLE.ui || {}).continue || "Continue";
      arrow.textContent = "→";
    }
    nav.classList.remove("is-arriving");
    void nav.offsetWidth;
    nav.classList.add("is-arriving");
  }

  function finishScene(scene, runId) {
    if (runId !== sceneRun) return;
    sceneFlags.contentReady = true;
    $("#sceneNavigation").hidden = true;
    updateContinuationHint();
    if (scene.special === "letter" && !state.letterOpened) return;
    if (sceneFlags.readingStarted) return;
    sceneFlags.readingStarted = true;
    const wait = estimateReadingDelay(scene);
    readingTimer = window.setTimeout(() => {
      if (runId !== sceneRun) return;
      sceneFlags.readingElapsed = true;
      updateContinuationHint();
      tryShowNavigation(runId);
    }, wait * 1000);
    checkSceneEnd();
  }

  function revealItemsInOrder(items, onComplete) {
    clearTimers();
    if (!items.length) { onComplete(); return; }
    if (reducedMotion) {
      items.forEach(item => item.classList.add("is-visible"));
      onComplete();
      return;
    }
    let cumulativeDelay = 240;
    items.forEach((item, index) => {
      const extraDelay = Number(item.dataset.revealDelay) || 0;
      const timer = window.setTimeout(() => {
        item.classList.add("is-visible");
        if (index === items.length - 1) onComplete();
      }, cumulativeDelay + extraDelay);
      revealTimers.push(timer);
      cumulativeDelay += REVEAL_INTERVAL + extraDelay;
    });
  }

  function revealScene(scene, runId) {
    const items = [...$("#sceneContent").querySelectorAll("[data-reveal]")];
    revealItemsInOrder(items, () => finishScene(scene, runId));
  }

  function renderScene(index, options = {}) {
    const safeIndex = Math.max(0, Math.min(scenes.length - 1, index));
    currentScene = safeIndex;
    state.scene = safeIndex;
    state.visited = true;
    saveState();
    clearTimers();
    sceneRun += 1;
    const runId = sceneRun;
    sceneFlags = { contentReady: false, readingElapsed: false, reachedEnd: false, readingStarted: false, starAnimationRunning: false };
    const scene = scenes[safeIndex];
    document.body.dataset.scene = scene.id;
    $("#sceneContent").innerHTML = makeSceneMarkup(scene);
    $("#experience").hidden = false;
    $("#welcome").classList.remove("is-active");
    $("#welcome").hidden = true;
    $("#sceneNavigation").hidden = true;
    $("#continuationHint").hidden = true;

    const wash = $("#transitionWash");
    if (!options.first) {
      wash.classList.remove("is-active");
      void wash.offsetWidth;
      wash.classList.add("is-active");
      window.setTimeout(() => wash.classList.remove("is-active"), 1000);
    }
    revealScene(scene, runId);
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    window.setTimeout(checkSceneEnd, reducedMotion ? 0 : 650);
  }

  function beginStarReveal(moment) {
    if (!moment || moment.classList.contains("is-transforming")) return;
    const index = Number(moment.dataset.starIndex);
    const trigger = $(".star-trigger", moment);
    const after = $(".star-moment__after", moment);
    if (!trigger || !after) return;
    // Hide any visible navigation while the heart, letter and flight animation play.
    $("#sceneNavigation").hidden = true;
    moment.classList.remove("is-collected");
    after.hidden = true;
    moment.classList.add("is-transforming");
    trigger.disabled = true;
    sceneFlags.starAnimationRunning = true;
    sceneFlags.reachedEnd = false;
    updateContinuationHint();
    const duration = reducedMotion ? 40 : 2750;
    const timer = window.setTimeout(() => {
      if (moment !== $(`.star-moment[data-star-index="${index}"]`)) return;
      moment.classList.remove("is-transforming");
      moment.classList.add("is-collected");
      trigger.disabled = false;
      after.hidden = false;
      flyStarToJourneySky(index, moment, () => {
        if (moment !== $(`.star-moment[data-star-index="${index}"]`)) return;
        markStarFound(index);
        sceneFlags.starAnimationRunning = false;
        // No extra reading timer after she has opened the star: the animation is
        // the final interaction for this scene, so Continue appears immediately.
        window.clearTimeout(readingTimer);
        readingTimer = 0;
        sceneFlags.readingElapsed = true;
        sceneFlags.reachedEnd = true;
        updateContinuationHint();
        tryShowNavigation(sceneRun);
      });
    }, duration);
    revealTimers.push(timer);
  }
  function openLetter() {
    const trigger = $("#openLetterButton");
    const slot = $("#letterSlot");
    if (!trigger || !slot || state.letterOpened) return;
    state.letterOpened = true;
    saveState();
    trigger.disabled = true;
    trigger.classList.add("is-opening");
    const runId = sceneRun;
    const openDelay = reducedMotion ? 0 : 1350;
    const timer = window.setTimeout(() => {
      if (runId !== sceneRun) return;
      trigger.classList.add("is-open");
      slot.innerHTML = makeLetterContent() + makeStarMoment(scenes[currentScene].star);
      slot.classList.add("is-visible");
      sceneFlags.reachedEnd = false;
      sceneFlags.readingStarted = false;
      sceneFlags.readingElapsed = false;
      const items = [...slot.querySelectorAll("[data-reveal]")];
      revealItemsInOrder(items, () => finishScene(scenes[currentScene], runId));
      slot.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    }, openDelay);
    revealTimers.push(timer);
  }

  function updateMusicButton() {
    const button = $("#musicButton");
    const off = audio.paused || audio.muted;
    button.classList.toggle("is-off", off);
    button.setAttribute("aria-label", off ? "Turn music on" : "Turn music off");
  }
  function toggleMusic() {
    userMuted = !(audio.paused || audio.muted);
    if (userMuted) audio.muted = true;
    else startMusicFromEntry(false);
    updateMusicButton();
  }
  ["play", "pause", "volumechange"].forEach(name => audio.addEventListener(name, updateMusicButton));
  $("#musicButton").addEventListener("click", toggleMusic);

  function startExperience() {
    $("#musicButton").hidden = false;
    state.visited = true;
    saveState();
    startMusicFromEntry(true);
    renderScene(currentScene, { first: true });
  }

  function replayUniverse() {
    currentScene = 0;
    state.scene = 0;
    state.letterOpened = false;
    state.stars = [];
    saveState();
    cancelMusicFade();
    startMusicFromEntry(true);
    renderScene(0);
  }

  function openLetterModal() {
    const modal = $("#letterReplayModal");
    if (!modal) return;
    modalReturnFocus = document.activeElement;
    modal.innerHTML = `<div class="letter-replay-modal__backdrop" data-close-letter></div><section class="letter-replay-modal__dialog" role="dialog" aria-modal="true" aria-label="A letter from the heart" tabindex="-1"><button class="letter-replay-modal__close" type="button" aria-label="Close letter" data-close-letter>×</button>${makeEnvelope()}</section>`;
    modal.hidden = false;
    document.body.classList.add("has-letter-modal");
    $("#mainContent").inert = true;
    const modalEnvelope = $(".letter-interaction", modal);
    if (modalEnvelope) modalEnvelope.classList.add("is-visible");
    $(".letter-replay-modal__close", modal).focus();
  }
  function openLetterInsideModal() {
    const modal = $("#letterReplayModal");
    const trigger = $("#openLetterButton", modal);
    const slot = $("#letterSlot", modal);
    if (!trigger || !slot || trigger.disabled) return;
    trigger.disabled = true;
    trigger.classList.add("is-opening");
    const delay = reducedMotion ? 0 : 1350;
    window.setTimeout(() => {
      if (modal.hidden) return;
      trigger.classList.add("is-open");
      slot.innerHTML = makeLetterContent();
      slot.classList.add("is-visible");
      const items = [...slot.querySelectorAll("[data-reveal]")];
      if (reducedMotion) items.forEach(item => item.classList.add("is-visible"));
      else items.forEach((item, index) => window.setTimeout(() => {
        if (!modal.hidden) item.classList.add("is-visible");
      }, 180 + index * 210));
      slot.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    }, delay);
  }

  function closeLetterModal() {
    const modal = $("#letterReplayModal");
    if (!modal) return;
    modal.hidden = true;
    modal.innerHTML = "";
    document.body.classList.remove("has-letter-modal");
    $("#mainContent").inert = false;
    if (modalReturnFocus && typeof modalReturnFocus.focus === "function") modalReturnFocus.focus();
  }

  audio.addEventListener("error", () => {
    showToast((EDITABLE.ui || {}).musicError || "The music could not be loaded. Check the assets folder.");
  });

  $("#enterButton").addEventListener("click", startExperience);
  $("#sceneContent").addEventListener("click", event => {
    const starTrigger = event.target.closest(".star-trigger");
    if (starTrigger) beginStarReveal(starTrigger.closest(".star-moment"));
    if (event.target.closest("#openLetterButton")) openLetter();
    const replayTarget = event.target.closest("[data-replay-scene]");
    if (replayTarget) {
      if (audio.paused) startMusicFromEntry(false);
      else { cancelMusicFade(); rampMusic(0.30, 1.6); }
      renderScene(scenes.findIndex(scene => scene.id === replayTarget.dataset.replayScene));
    }
    if (event.target.closest("#replayLetterButton")) openLetterModal();
  });
  function restoreMusicAfterFinale() {
    cancelMusicFade();
    if (audio.paused) startMusicFromEntry(false);
    else rampMusic(0.30, 1.6);
  }

  $("#previousButton").addEventListener("click", () => {
    if (currentScene > 0) {
      if (scenes[currentScene].id === "final" || scenes[currentScene].id === "replay") restoreMusicAfterFinale();
      renderScene(currentScene - 1);
    }
  });
  $("#continueButton").addEventListener("click", () => {
    const scene = scenes[currentScene];
    if (scene.id === "final") renderScene(scenes.findIndex(item => item.id === "replay"));
    else if (scene.id === "replay") replayUniverse();
    else renderScene(currentScene + 1);
  });
  $("#letterReplayModal").addEventListener("click", event => {
    if (event.target.closest("[data-close-letter]")) closeLetterModal();
    if (event.target.closest("#openLetterButton")) openLetterInsideModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeLetterModal();
    if (event.key === "Tab" && !$("#letterReplayModal").hidden) {
      const focusable = [...$("#letterReplayModal").querySelectorAll('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener("scroll", checkSceneEnd, { passive: true });
  window.addEventListener("resize", checkSceneEnd, { passive: true });

  if (state.visited && currentScene > 0) {
    $("#enterLabel").textContent = (EDITABLE.welcome || {}).resumeLabel || "Continue Our Story";
    $(".welcome-signoff").textContent = (EDITABLE.welcome || {}).resumeSignoff || "The universe is happy to see you again, Lina.";
  }
})();
// Start Again button
(function () {
  const startAgainButton = document.getElementById("startAgainButton");
  if (!startAgainButton) return;

  const KEY = "a-universe-for-lina-v3-2";
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch (error) {
    saved = {};
  }

  const hasProgress =
    saved.visited === true ||
    (saved.scene && saved.scene !== "welcome") ||
    (Array.isArray(saved.stars) && saved.stars.length > 0) ||
    saved.letterOpened === true;

  if (!hasProgress) return;

  startAgainButton.hidden = false;

  startAgainButton.addEventListener("click", () => {
    localStorage.setItem(KEY, JSON.stringify({
      visited: true,
      scene: "welcome",
      stars: [],
      letterOpened: false
    }));
    location.reload();
  });
})();