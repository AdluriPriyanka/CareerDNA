const state = {
  user: {
    name: '',
    email: '',
    role: 'student',
    college: '',
    branch: '',
    year: '3rd Year',
    semester: 'Semester 6',
    target: 'Software Developer',
    skills: [],
    resumeScore: 0,
    skillScore: 0
  },
  assessment: false,
  resume: false,
  resumeName: '',
  job: false,
  career: 'Software Developer',
  roadmapDone: new Set(),
  bookmarks: new Set()
};

const experiences = [
  {
    id: 'e1',
    title: 'How I cracked my Software Developer placement',
    author: 'Nandini • CSE • 2025',
    category: 'Placement Experiences',
    tags: ['Java', 'DSA', 'Projects', 'Interviews'],
    summary: 'A six-month preparation system that turned Java fundamentals into placement confidence.',
    detail: 'I focused on 2 DSA patterns each week, built a REST API project, and kept every interview answer grounded in a real project decision.'
  },
  {
    id: 'e2',
    title: 'The backend project that made my resume memorable',
    author: 'Rohit • CSE • 2024',
    category: 'Project Guidance',
    tags: ['Spring Boot', 'SQL', 'Git'],
    summary: 'Why one well-documented backend project is stronger than five unfinished clones.',
    detail: 'Use REST APIs, meaningful data models, tests, deployment notes, and measurable outcomes in your project description.'
  },
  {
    id: 'e3',
    title: 'My top 10 Java interview questions',
    author: 'Meghana • IT • 2025',
    category: 'Interview Questions',
    tags: ['Java', 'OOP', 'Collections'],
    summary: 'The concepts I was asked more than once across product and service companies.',
    detail: 'Revise OOP, exception handling, collections, JVM memory, threads, and how you would design a clean API.'
  }
];

const questions = [
  { q: 'What will be the output?  int x = 5; System.out.println(x++ + ++x);', opts: ['11', '12', '13', '10'], a: 1, topic: 'Java fundamentals' },
  { q: 'Which Java collection does not allow duplicate values?', opts: ['List', 'Set', 'Queue', 'Map'], a: 1, topic: 'Collections' },
  { q: 'Which keyword prevents a class from being inherited?', opts: ['static', 'private', 'final', 'public'], a: 2, topic: 'OOP' },
  { q: 'What is the purpose of try-catch?', opts: ['Looping', 'Exception handling', 'Inheritance', 'Compilation'], a: 1, topic: 'Exceptions' },
  { q: 'Which is best for LIFO behavior?', opts: ['Queue', 'ArrayList', 'Stack', 'HashSet'], a: 2, topic: 'DSA' }
];

const ai = {
  analyzeResume: () => ({
    score: 82,
    skills: ['Java', 'Python', 'SQL', 'React', 'Git', 'DSA', 'OOP'],
    strengths: ['Strong technical skills', 'Good project section', 'Relevant internship experience'],
    improvements: ['Add measurable project impact', 'Improve DSA keywords', 'Add Spring Boot and REST API exposure', 'Strengthen achievement section']
  }),
  calculateCareerMatch: (role) => {
    const map = {
      'Software Developer': 92,
      'Frontend Developer': 87,
      'Backend Developer': 84,
      'Data Analyst': 81,
      'AI/ML Engineer': 69,
      'Cybersecurity Analyst': 61
    };
    let v = map[role] || 72;
    if (state.assessment && role === 'Software Developer') v = 95;
    return v;
  },
  analyzeJobDescription: (text) => ({
    match: text.length > 20 ? 81 : 74,
    matched: ['Java', 'SQL', 'Git', 'OOP'],
    gaps: ['Spring Boot', 'AWS', 'Microservices']
  }),
  generateSkillInsight: () => state.assessment
    ? 'You demonstrate strong Java and OOP fundamentals. Your clearest next edge is advanced DSA and multithreading.'
    : 'Complete a short assessment to convert claimed skills into demonstrated skill evidence.',
  generateCareerRoadmap: () => ['Advanced DSA', 'Spring Boot', 'REST APIs', 'Build a backend project', 'Practice interviews'],
  summarizeSeniorExperience: (t) => t.length > 120 ? t.slice(0, 130) + '…' : 'A practical placement lesson contributed by an alumnus.',
  searchMemoryCapsule: (term) => experiences.filter(x => (x.title + x.summary + x.tags.join(' ')).toLowerCase().includes(term.toLowerCase()))
};

function toast(message) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 2800);
}

function icons() {
  if (window.lucide) lucide.createIcons();
}

function updateTopBarUser() {
  const name = state.user.name.trim();
  const firstName = name ? name.split(' ')[0] : 'User';
  const initials = name
    ? name.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase()
    : 'US';
    
  const topNameEl = document.getElementById('top-name');
  const avatarEl = document.getElementById('avatar');
  if (topNameEl) topNameEl.textContent = firstName;
  if (avatarEl) avatarEl.textContent = initials;
}

function route(view) {
  ['landing-page', 'access-page', 'onboarding-page'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });
  
  const appShell = document.getElementById('app-shell');
  const publicView = document.getElementById('public-view');
  
  if (view === 'landing' || view === 'access' || view === 'onboarding') {
    if (appShell) appShell.classList.add('hidden');
    if (publicView) publicView.classList.remove('hidden');
    const pageEl = document.getElementById(view + '-page');
    if (pageEl) pageEl.classList.remove('hidden');
    icons();
    return;
  }
  
  if (publicView) publicView.classList.add('hidden');
  if (appShell) appShell.classList.remove('hidden');
  
  document.querySelectorAll('[data-nav]').forEach(x => x.classList.toggle('active', x.dataset.nav === view));
  
  const pages = {
    dashboard: dashboardPage,
    skill: skillPage,
    resume: resumePage,
    careers: careersPage,
    careerDetail: careerDetailPage,
    job: jobPage,
    memory: memoryPage,
    roadmap: roadmapPage,
    profile: profilePage,
    settings: settingsPage,
    senior: seniorPage
  };
  
  const pagesContainer = document.getElementById('pages');
  if (pagesContainer) {
    pagesContainer.innerHTML = (pages[view] || dashboardPage)();
  }
  
  icons();
  window.scrollTo(0, 0);
}

function pageHead(k, title, copy, action = '') {
  return `<section class="page fade">
    <p class="eyebrow">${k}</p>
    <div class="flex flex-wrap justify-between gap-4 items-end mt-2">
      <div>
        <h1 class="text-3xl lg:text-4xl font-bold tracking-tight">${title}</h1>
        <p class="muted mt-2 max-w-2xl">${copy}</p>
      </div>
      ${action}
    </div>`;
}

function dashboardPage() {
  const firstName = state.user.name ? state.user.name.split(' ')[0] : 'User';
  const userSkills = state.user.skills.length ? state.user.skills : ['Skill DNA', 'Career Analysis'];
  const skillBadges = userSkills.slice(0, 4).map(s => `<span class="tag">${s}</span>`).join('');
  
  let cards = [
    ['Skill DNA', 'Discover your strengths through real challenges.', 'Analyze Skills', 'skill', 'dna'],
    ['Resume AI', 'Upload your resume and discover how job-ready it is.', 'Analyze Resume', 'resume', 'file-text'],
    ['Career Recommendations', 'Careers matched to your demonstrated strengths.', 'Explore Careers', 'careers', 'target'],
    ['Job Match', 'Compare your profile against a target job.', 'Analyze Job', 'job', 'briefcase-business'],
    ['Memory Capsule', 'Learn from seniors who already walked the path.', 'Explore Experiences', 'memory', 'brain-circuit'],
    ['Career Roadmap', 'Your personalized next steps.', 'View Roadmap', 'roadmap', 'map']
  ];
  
  return pageHead('Command centre', `Good Morning, ${firstName} 👋`, `Let's build your Career DNA.`) +
    `<div class="grid lg:grid-cols-3 gap-4 mt-8">
      <section class="glass card lg:col-span-2 relative overflow-hidden">
        <div class="absolute w-48 h-48 rounded-full bg-violet-500/15 blur-3xl right-0 top-0"></div>
        <p class="eyebrow">CAREER DNA PROFILE</p>
        <div class="flex flex-wrap items-center gap-6 mt-4">
          <div class="score-ring" style="--score:${state.assessment ? 82 : (state.user.name ? 72 : 50)}%">
            <strong>${state.assessment ? 82 : (state.user.name ? 72 : 50)}%</strong>
            <small>complete</small>
          </div>
          <div>
            <h2 class="text-xl font-bold">Your signal is getting sharper.</h2>
            <p class="muted text-sm mt-1">Skill proof, resume evidence and market alignment form one profile.</p>
            <div class="flex flex-wrap gap-2 mt-4">${skillBadges}</div>
          </div>
        </div>
      </section>
      <section class="glass card">
        <p class="eyebrow">CURRENT READINESS</p>
        <strong class="metric block text-4xl text-lime-300 mt-4">${state.assessment ? 85 : 81}%</strong>
        <p class="muted text-sm mt-2">toward ${state.career}</p>
        <button class="btn btn-ghost mt-4" onclick="route('roadmap')">Open roadmap <i data-lucide="arrow-right" width="15"></i></button>
      </section>
    </div>
    <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-4 mt-5">
      ${cards.map((c, i) => `<article class="glass card hover:border-violet-400/40 transition">
        <div class="flex justify-between">
          <span class="grid place-items-center h-10 w-10 rounded-xl ${i % 2 ? 'bg-cyan-400/10 text-cyan-300' : 'bg-violet-500/15 text-violet-300'}">
            <i data-lucide="${c[4]}" width="19"></i>
          </span>
          <span class="text-xs metric muted">0${i + 1}</span>
        </div>
        <h2 class="font-bold mt-5">${c[0]}</h2>
        <p class="muted text-sm leading-6 mt-2 h-12">${c[1]}</p>
        <button class="btn btn-ghost mt-4 w-full" onclick="route('${c[3]}')">${c[2]} <i data-lucide="arrow-right" width="15"></i></button>
      </article>`).join('')}
    </div></section>`;
}

function skillPage() {
  if (state.assessment) return skillResult();
  return pageHead('Demonstrated intelligence', 'Skill DNA', 'Your skills should be measured by what you can demonstrate — not just what you claim.') +
    `<div class="glass card mt-7">
      <h2 class="font-bold">Choose a skill signal to measure</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
        ${['Java', 'C++', 'Python', 'JavaScript', 'Data Structures & Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks', 'OOP', 'Problem Solving', 'Logical Reasoning', 'UI/UX'].map((x, i) => `
          <button class="text-left p-4 rounded-xl border border-white/10 bg-white/[.03] hover:border-violet-400 hover:bg-violet-500/10 transition" onclick="${i === 0 ? 'startAssessment()' : `toast('${x} assessment is ready in the extended question bank.')`}">
            <span class="tag">${i < 4 ? 'Programming' : 'Core signal'}</span>
            <strong class="block mt-3">${x}</strong>
            <span class="muted text-sm">Assessment available <i data-lucide="arrow-up-right" width="14" class="inline"></i></span>
          </button>
        `).join('')}
      </div>
    </div></section>`;
}

let qIndex = 0, answers = {};

function startAssessment() {
  qIndex = 0;
  answers = {};
  route('assessment');
}

function assessmentPage() {
  let q = questions[qIndex];
  return pageHead('Java skill assessment', 'Demonstrate your Java foundation', 'A focused diagnostic across fundamentals, OOP, collections and problem solving.', `<div class="metric text-cyan-300 text-lg" id="timer">15:00</div>`) +
    `<div class="grid lg:grid-cols-4 gap-5 mt-7">
      <section class="glass card lg:col-span-3">
        <div class="flex justify-between text-sm muted">
          <span>Question ${qIndex + 1} of ${questions.length}</span>
          <span>${q.topic}</span>
        </div>
        <div class="bar mt-3"><span style="width:${((qIndex + 1) / questions.length) * 100}%"></span></div>
        <h2 class="text-xl font-bold leading-8 mt-8">${q.q}</h2>
        <div class="grid gap-3 mt-6">
          ${q.opts.map((o, i) => `
            <label class="p-4 rounded-xl border ${answers[qIndex] === i ? 'border-violet-400 bg-violet-500/15' : 'border-white/10 bg-white/[.02]'} cursor-pointer hover:border-violet-400">
              <input class="sr-only" type="radio" name="answer" ${answers[qIndex] === i ? 'checked' : ''} onchange="answers[${qIndex}]=${i};route('assessment')">
              <span class="inline-grid place-items-center w-6 h-6 mr-3 rounded-full bg-white/10 text-xs">${'ABCD'[i]}</span>${o}
            </label>
          `).join('')}
        </div>
        <div class="flex justify-between mt-8">
          <button class="btn btn-ghost" onclick="prevQuestion()" ${qIndex === 0 ? 'disabled' : ''}>Previous</button>
          <div class="flex gap-2">
            <button class="btn btn-ghost" onclick="toast('Question marked for review.')">Mark for Review</button>
            ${qIndex === questions.length - 1 ? '<button class="btn btn-primary" onclick="submitAssessment()">Submit Test</button>' : '<button class="btn btn-primary" onclick="nextQuestion()">Next</button>'}
          </div>
        </div>
      </section>
      <aside class="glass card">
        <p class="eyebrow">QUESTION MAP</p>
        <div class="grid grid-cols-5 gap-2 mt-4">
          ${questions.map((_, i) => `
            <button onclick="qIndex=${i};route('assessment')" class="aspect-square rounded-lg text-sm ${i === qIndex ? 'bg-violet-500' : answers[i] !== undefined ? 'bg-cyan-500/30' : 'bg-white/10'}">${i + 1}</button>
          `).join('')}
        </div>
        <p class="muted text-xs mt-6">Your answers update as you move through the assessment.</p>
      </aside>
    </div></section>`;
}

function nextQuestion() {
  qIndex = Math.min(qIndex + 1, questions.length - 1);
  route('assessment');
}

function prevQuestion() {
  qIndex = Math.max(qIndex - 1, 0);
  route('assessment');
}

function submitAssessment() {
  state.assessment = true;
  state.user.skillScore = 82;
  toast('Assessment submitted successfully. Skill DNA updated.');
  route('skill');
}

function skillResult() {
  return pageHead('Skill intelligence', 'Java Skill Analysis', 'Your skill profile combines assessment performance with practical next steps.', `<button class="btn btn-primary" onclick="state.assessment=false;route('skill')">Take another assessment</button>`) +
    `<div class="grid lg:grid-cols-3 gap-5 mt-7">
      <section class="glass card lg:col-span-2">
        <div class="flex items-center gap-6">
          <div class="score-ring" style="--score:82%"><strong>82%</strong><small>overall</small></div>
          <div>
            <h2 class="font-bold text-xl">Intermediate Java</h2>
            <p class="muted mt-1">Accuracy 84% · Time efficiency 78% · Medium difficulty strength</p>
          </div>
        </div>
        <div class="grid sm:grid-cols-2 gap-4 mt-8">
          <div class="rounded-xl bg-lime-400/10 border border-lime-300/15 p-4">
            <h3 class="font-bold text-lime-300">Strong signals</h3>
            <p class="muted text-sm mt-3">✓ OOP<br>✓ Collections<br>✓ Exception Handling</p>
          </div>
          <div class="rounded-xl bg-orange-400/10 border border-orange-300/15 p-4">
            <h3 class="font-bold text-orange-300">Build next</h3>
            <p class="muted text-sm mt-3">• Multithreading<br>• JVM internals<br>• Advanced collections</p>
          </div>
        </div>
      </section>
      <aside class="glass card">
        <p class="eyebrow">AI SKILL INSIGHT</p>
        <p class="leading-7 mt-4">${ai.generateSkillInsight()}</p>
      </aside>
    </div>
    <section class="glass card mt-5">
      <h2 class="font-bold">Visual skill profile</h2>
      <div class="grid md:grid-cols-2 gap-5 mt-5">
        ${[['Java', 82], ['Problem Solving', 88], ['OOP', 91], ['DSA', 76]].map(x => `
          <div>
            <div class="flex justify-between text-sm"><span>${x[0]}</span><b class="text-cyan-300">${x[1]}%</b></div>
            <div class="bar mt-2"><span style="width:${x[1]}%"></span></div>
          </div>
        `).join('')}
      </div>
    </section></section>`;
}

function resumePage() {
  let a = ai.analyzeResume();
  return pageHead('Evidence extraction', 'AI Resume Analyzer', 'Upload your resume and understand how well your profile matches real career opportunities.') +
    `<section class="glass card mt-7">
      <input id="resume-file" type="file" accept=".pdf,application/pdf" class="hidden" onchange="fileChosen(this)">
      <label for="resume-file" class="block cursor-pointer rounded-2xl border-2 border-dashed ${state.resume ? 'border-lime-400/50 bg-lime-400/5' : 'border-violet-400/35 bg-violet-500/5'} p-10 text-center">
        <i data-lucide="${state.resume ? 'file-check-2' : 'upload-cloud'}" class="${state.resume ? 'text-lime-300' : 'text-violet-300'} mx-auto" width="34" height="34"></i>
        <strong class="block mt-3">${state.resume ? `${state.resumeName || 'Resume'} uploaded successfully ✓` : 'Drop your resume here'}</strong>
        <span class="muted text-sm block mt-1">${state.resume ? '248 KB · PDF ready for analysis' : 'or select a PDF from your device'}</span>
      </label>
      <div class="flex justify-center mt-5">
        ${state.resume ? `<button class="btn btn-primary" onclick="runResumeAnalysis()">Analyze Resume <i data-lucide="sparkles" width="15"></i></button>` : `<span class="muted text-sm">PDF only · Your file stays in this demo session</span>`}
      </div>
    </section>
    ${state.resume === 'analyzing' ? `<section class="glass card mt-5 pulse"><p class="eyebrow">AI PROCESSING</p><h2 class="font-bold text-xl mt-2">Mapping resume evidence to career signals…</h2><div class="grid grid-cols-3 gap-3 mt-5">${[1, 2, 3].map(() => '<div class="h-16 rounded-xl bg-white/10"></div>').join('')}</div></section>` : state.resume === true ? resumeAnalysis(a) : ''}</section>`;
}

function fileChosen(input) {
  if (!input.files[0]) return;
  if (!input.files[0].name.toLowerCase().endsWith('.pdf')) {
    toast('Please choose a PDF document.');
    return;
  }
  state.resume = 'ready';
  state.resumeName = input.files[0].name;
  toast('Resume uploaded successfully ✓');
  route('resume');
}

function runResumeAnalysis() {
  state.resume = 'analyzing';
  route('resume');
  setTimeout(() => {
    state.resume = true;
    state.user.resumeScore = 82;
    state.user.skills = [...new Set([...state.user.skills, ...ai.analyzeResume().skills])];
    toast('Analysis complete! Career profile updated.');
    route('resume');
  }, 1300);
}

function resumeAnalysis(a) {
  return `<div class="grid lg:grid-cols-3 gap-5 mt-5">
    <section class="glass card">
      <p class="eyebrow">RESUME SCORE</p>
      <div class="score-ring mt-4" style="--score:82%"><strong>82</strong><small>/ 100</small></div>
      <p class="text-sm text-lime-300 mt-4">Strong technical baseline</p>
    </section>
    <section class="glass card lg:col-span-2">
      <h2 class="font-bold">Score composition</h2>
      <div class="grid sm:grid-cols-2 gap-4 mt-5">
        ${[['ATS Compatibility', 88], ['Skills', 84], ['Projects', 78], ['Impact', 73], ['Formatting', 90]].map(x => `
          <div>
            <div class="flex justify-between text-sm"><span>${x[0]}</span><b>${x[1]}%</b></div>
            <div class="bar mt-2"><span style="width:${x[1]}%"></span></div>
          </div>
        `).join('')}
      </div>
    </section>
  </div>
  <div class="grid lg:grid-cols-2 gap-5 mt-5">
    <section class="glass card">
      <h2 class="font-bold text-lime-300">Strengths</h2>
      ${a.strengths.map(x => `<p class="mt-3 text-sm">✓ ${x}</p>`).join('')}
      <h3 class="font-bold mt-6">Skills detected from your resume</h3>
      <div class="flex flex-wrap gap-2 mt-3">${a.skills.map(x => `<span class="tag">${x}</span>`).join('')}</div>
    </section>
    <section class="glass card">
      <h2 class="font-bold text-orange-300">Improvements</h2>
      ${a.improvements.map(x => `<p class="mt-3 text-sm">⚠ ${x}</p>`).join('')}
      <button class="btn btn-primary mt-6" onclick="route('careers')">View Career Fit <i data-lucide="arrow-right" width="15"></i></button>
    </section>
  </div>`;
}

function careersPage() {
  let roles = ['Software Developer', 'Frontend Developer', 'Backend Developer', 'Data Analyst', 'AI/ML Engineer', 'Cybersecurity Analyst'];
  return pageHead('Signal to direction', 'Career Recommendations', 'Careers matched to your demonstrated strengths, resume evidence and target interests.') +
    `<div class="grid md:grid-cols-2 xl:grid-cols-3 gap-4 mt-7">
      ${roles.map((r, i) => {
        let n = ai.calculateCareerMatch(r);
        return `<article class="glass card">
          <div class="flex justify-between items-start">
            <span class="tag">${i < 3 ? 'Top match' : 'Explore'}</span>
            <strong class="metric text-2xl ${i === 0 ? 'text-lime-300' : 'text-cyan-300'}">${n}%</strong>
          </div>
          <h2 class="font-bold text-lg mt-5">${r}</h2>
          <p class="muted text-sm mt-2">Strong ${r === 'Frontend Developer' ? 'React and UI interest' : r === 'Data Analyst' ? 'SQL and analysis foundation' : 'Java, OOP and problem-solving signals'}.</p>
          <div class="mt-4">
            <p class="text-xs muted">Missing next signal</p>
            <p class="text-sm mt-1">${r === 'Software Developer' ? 'Spring Boot · System design' : 'Portfolio evidence · focused tools'}</p>
          </div>
          <button class="btn btn-ghost w-full mt-5" onclick="state.career='${r}';route('careerDetail')">View Career <i data-lucide="arrow-right" width="15"></i></button>
        </article>`;
      }).join('')}
    </div></section>`;
}

function careerDetailPage() {
  let r = state.career, n = ai.calculateCareerMatch(r);
  return pageHead('Career intelligence', r, 'A transparent explanation of how your present evidence aligns with this path.', `<button class="btn btn-primary" onclick="addCareerRoadmap()">Add to My Roadmap</button>`) +
    `<div class="grid lg:grid-cols-3 gap-5 mt-7">
      <section class="glass card">
        <p class="eyebrow">CAREER MATCH</p>
        <div class="score-ring mt-4" style="--score:${n}%"><strong>${n}%</strong><small>match</small></div>
      </section>
      <section class="glass card lg:col-span-2">
        <h2 class="font-bold">Why this career fits you</h2>
        <div class="grid sm:grid-cols-2 gap-3 mt-4">
          ${['Strong Java', 'Good DSA', 'Strong problem solving', 'Relevant project foundation'].map(x => `<p class="p-3 rounded-xl bg-lime-400/8 text-sm text-lime-100">✓ ${x}</p>`).join('')}
        </div>
      </section>
    </div>
    <div class="grid lg:grid-cols-3 gap-5 mt-5">
      <section class="glass card lg:col-span-2">
        <h2 class="font-bold">Required skills</h2>
        <div class="flex flex-wrap gap-2 mt-4">${['Java', 'DSA', 'OOP', 'SQL', 'Git', 'Spring Boot', 'REST APIs'].map(x => `<span class="tag">${x}</span>`).join('')}</div>
        <h3 class="font-bold mt-7">Recommended learning path</h3>
        <ol class="space-y-3 mt-4">${ai.generateCareerRoadmap().map((x, i) => `<li class="flex gap-3"><span class="grid place-items-center rounded-full bg-violet-500/20 text-violet-200 h-6 w-6 text-xs">${i + 1}</span>${x}</li>`).join('')}</ol>
      </section>
      <aside class="glass card">
        <h2 class="font-bold">Your gaps</h2>
        <p class="text-orange-200 text-sm mt-4">⚠ Spring Boot</p>
        <p class="text-orange-200 text-sm mt-3">⚠ REST APIs</p>
        <p class="muted text-sm mt-6">Build one production-style backend project to close both gaps together.</p>
      </aside>
    </div></section>`;
}

function addCareerRoadmap() {
  toast(`${state.career} learning path added to your roadmap.`);
  route('roadmap');
}

function jobPage() {
  let data = state.job && ai.analyzeJobDescription(document.getElementById('jd-text')?.value || 'Java Spring Boot AWS Microservices REST APIs SQL Git');
  return pageHead('Target role analysis', 'Job Match Analyzer', 'Compare a target job requirement with your Skill DNA and resume evidence.') +
    `<section class="glass card mt-7">
      <label class="block font-bold" for="jd-text">Paste job description</label>
      <textarea id="jd-text" class="field mt-3 min-h-44" placeholder="Paste a Software Developer job description…">We are looking for a Software Developer with Java, Spring Boot, REST APIs, SQL, Git, AWS and microservices knowledge. Strong OOP and communication skills required.</textarea>
      <button class="btn btn-primary mt-4" onclick="analyzeJD()">Analyze Job Match <i data-lucide="sparkles" width="15"></i></button>
    </section>
    ${state.job ? jobResult(data) : ''}</section>`;
}

function analyzeJD() {
  state.job = true;
  toast('AI compared the job requirements with your Career DNA.');
  route('job');
}

function jobResult(d) {
  return `<div class="grid lg:grid-cols-3 gap-5 mt-5">
    <section class="glass card">
      <p class="eyebrow">OVERALL MATCH</p>
      <div class="score-ring mt-4" style="--score:${d.match}%"><strong>${d.match}%</strong><small>match</small></div>
    </section>
    <section class="glass card lg:col-span-2">
      <h2 class="font-bold">Match composition</h2>
      <div class="grid sm:grid-cols-3 gap-4 mt-5">
        ${[['Skill Match', 85], ['Resume Match', 78], ['Experience Match', 76]].map(x => `<div class="rounded-xl bg-white/[.04] p-4"><strong class="text-2xl text-cyan-300">${x[1]}%</strong><p class="muted text-sm mt-1">${x[0]}</p></div>`).join('')}
      </div>
    </section>
  </div>
  <div class="grid md:grid-cols-2 gap-5 mt-5">
    <section class="glass card">
      <h2 class="font-bold text-lime-300">Matched skills</h2>
      ${d.matched.map(x => `<p class="mt-3">✓ ${x}</p>`).join('')}
    </section>
    <section class="glass card">
      <h2 class="font-bold text-orange-300">Skill gaps</h2>
      ${d.gaps.map(x => `<p class="mt-3">⚠ ${x}</p>`).join('')}
      <h3 class="font-bold mt-6">Recommended actions</h3>
      <p class="muted text-sm leading-7 mt-2">1. Learn Spring Boot<br>2. Build a REST API<br>3. Practice AWS basics</p>
    </section>
  </div>`;
}

function memoryPage() {
  return pageHead('Institutional intelligence', 'Digital Memory Capsule', "Don't let valuable senior knowledge graduate.", `<button class="btn btn-ghost" onclick="route('senior')">Senior Portal <i data-lucide="arrow-right" width="15"></i></button>`) +
    `<section class="mt-7">
      <label class="sr-only" for="memory-search">Search experiences</label>
      <div class="glass rounded-xl flex items-center gap-3 p-3">
        <i data-lucide="search" class="text-cyan-300" width="18"></i>
        <input id="memory-search" class="w-full bg-transparent outline-none" placeholder="Search placement experiences, interview questions, projects…" oninput="renderExperiences(this.value)">
      </div>
      <div class="flex flex-wrap gap-2 mt-4">
        ${['All', 'Placement Experiences', 'Interview Questions', 'Project Guidance', 'Internship Experiences', 'Resume Tips'].map(x => `<button class="tag hover:bg-violet-500/30" onclick="filterExperience('${x}')">${x}</button>`).join('')}
      </div>
      <div id="experience-list" class="grid lg:grid-cols-2 gap-4 mt-5"></div>
    </section></section>`;
}

function renderExperiences(q = '', cat = 'All') {
  let list = (q ? ai.searchMemoryCapsule(q) : experiences).filter(x => cat === 'All' || x.category === cat);
  let el = document.getElementById('experience-list');
  if (!el) return;
  el.innerHTML = list.length ? list.map(x => `
    <article class="glass card" data-exp="${x.id}">
      <div class="flex justify-between gap-3">
        <span class="tag">${x.category}</span>
        <button aria-label="Bookmark experience" onclick="bookmark('${x.id}')">
          <i data-lucide="bookmark" width="18" class="${state.bookmarks.has(x.id) ? 'text-lime-300 fill-lime-300' : 'text-violet-300'}"></i>
        </button>
      </div>
      <h2 class="font-bold mt-4">${x.title}</h2>
      <p class="text-xs text-cyan-200 mt-2">${x.author}</p>
      <p class="muted text-sm leading-6 mt-4">${x.summary}</p>
      <div class="flex flex-wrap gap-2 mt-4">${x.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <details class="mt-4">
        <summary class="text-sm cursor-pointer text-violet-200">Read senior insight</summary>
        <p class="muted text-sm leading-6 mt-3">${x.detail}</p>
      </details>
    </article>
  `).join('') : '<div class="glass card text-center py-12 text-muted">No experience matches that search. Try “Software Developer placement”.</div>';
  icons();
}

function filterExperience(c) {
  renderExperiences('', c);
}

function bookmark(id) {
  state.bookmarks.has(id) ? state.bookmarks.delete(id) : state.bookmarks.add(id);
  toast(state.bookmarks.has(id) ? 'Experience saved to your bookmarks.' : 'Bookmark removed.');
  renderExperiences();
}

function roadmapPage() {
  let steps = ai.generateCareerRoadmap();
  return pageHead('Personal direction', 'My Career Roadmap', 'A practical plan synthesized from Skill DNA, resume evidence, job gaps and senior lessons.') +
    `<div class="grid lg:grid-cols-3 gap-5 mt-7">
      <section class="glass card">
        <p class="eyebrow">TARGET</p>
        <h2 class="font-bold text-xl mt-3">${state.career}</h2>
        <p class="eyebrow mt-7">CURRENT READINESS</p>
        <strong class="metric text-4xl text-lime-300 block mt-3">${state.assessment ? 85 : 81}%</strong>
      </section>
      <section class="glass card lg:col-span-2">
        <p class="eyebrow">ROADMAP SIGNAL</p>
        <h2 class="font-bold text-xl mt-3">Build proof, then tell the story.</h2>
        <p class="muted mt-2">The highest impact move is a Spring Boot project that proves your Java, SQL, Git and REST API capability together.</p>
      </section>
    </div>
    <div class="space-y-4 mt-5">
      ${[['PHASE 1 — SKILLS', steps.slice(0, 3)], ['PHASE 2 — PROJECTS', ['Build a backend project', 'Build a full-stack project']], ['PHASE 3 — RESUME', ['Add measurable achievements', 'Improve project descriptions']], ['PHASE 4 — INTERVIEW', ['Mock interviews', 'Java interview questions', 'DSA practice']]].map((p, pi) => `
        <section class="glass card">
          <div class="flex justify-between">
            <h2 class="font-bold">${p[0]}</h2>
            <span class="tag">${p[1].filter((_, i) => state.roadmapDone.has(pi + '-' + i)).length}/${p[1].length} complete</span>
          </div>
          <div class="grid md:grid-cols-3 gap-3 mt-4">
            ${p[1].map((x, i) => `
              <button onclick="toggleRoadmap('${pi}-${i}')" class="text-left rounded-xl p-4 border ${state.roadmapDone.has(pi + '-' + i) ? 'border-lime-400/40 bg-lime-400/10' : 'border-white/10 bg-white/[.025]'}">
                <span class="text-${state.roadmapDone.has(pi + '-' + i) ? 'lime-300' : 'violet-300'}">${state.roadmapDone.has(pi + '-' + i) ? '✓ Complete' : '○ Mark complete'}</span>
                <strong class="block mt-2">${x}</strong>
              </button>
            `).join('')}
          </div>
        </section>
      `).join('')}
    </div></section>`;
}

function toggleRoadmap(id) {
  state.roadmapDone.has(id) ? state.roadmapDone.delete(id) : state.roadmapDone.add(id);
  toast(state.roadmapDone.has(id) ? 'Roadmap step marked complete.' : 'Roadmap step reopened.');
  route('roadmap');
}

function profilePage() {
  const name = state.user.name || 'User Profile';
  const initials = state.user.name
    ? state.user.name.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase()
    : 'US';
  const college = state.user.college || 'Not specified';
  const branch = state.user.branch || 'Not specified';
  const year = state.user.year || 'Not specified';
  const semester = state.user.semester || 'Not specified';
  const skillsList = state.user.skills.length ? state.user.skills : ['Java', 'SQL', 'Problem Solving'];
  const resumeScore = state.user.resumeScore || 75;

  return pageHead('Career identity', 'My Career DNA', 'A snapshot of the evidence shaping your career direction.') +
    `<div class="grid lg:grid-cols-3 gap-5 mt-7">
      <section class="glass card">
        <div class="w-16 h-16 rounded-2xl grid place-items-center text-xl bg-gradient-to-br from-violet-500 to-cyan-400 font-bold">${initials}</div>
        <h2 class="font-bold text-xl mt-4">${name}</h2>
        <p class="muted text-sm mt-1">${college}</p>
        <div class="text-sm space-y-2 mt-6">
          <p>Branch <b class="float-right">${branch}</b></p>
          <p>Year <b class="float-right">${year}</b></p>
          <p>Semester <b class="float-right">${semester}</b></p>
        </div>
      </section>
      <section class="glass card lg:col-span-2">
        <h2 class="font-bold">Top strengths</h2>
        <div class="grid sm:grid-cols-2 gap-4 mt-5">
          ${skillsList.slice(0, 4).map((s, idx) => {
            const score = 90 - idx * 4;
            return `<div>
              <div class="flex justify-between"><span>${s}</span><b class="text-cyan-300">${score}%</b></div>
              <div class="bar mt-2"><span style="width:${score}%"></span></div>
            </div>`;
          }).join('')}
        </div>
        <div class="grid sm:grid-cols-2 gap-4 mt-8">
          <div>
            <p class="eyebrow">CAREER MATCH</p>
            <strong class="text-2xl text-lime-300">${ai.calculateCareerMatch(state.career)}%</strong>
            <p class="muted text-sm">${state.career}</p>
          </div>
          <div>
            <p class="eyebrow">RESUME SCORE</p>
            <strong class="text-2xl text-violet-300">${resumeScore}%</strong>
            <p class="muted text-sm">Resume readiness</p>
          </div>
        </div>
      </section>
    </div></section>`;
}

function settingsPage() {
  return pageHead('Workspace preferences', 'Settings', 'Manage your workspace preferences.') +
    `<section class="glass card mt-7 max-w-2xl">
      <h2 class="font-bold">Experience preferences</h2>
      <label class="flex items-center justify-between mt-6">
        <span><b>Career insight notifications</b><small class="block muted mt-1">Show relevant roadmap nudges.</small></span>
        <input type="checkbox" checked onchange="toast('Preference saved.')">
      </label>
      <label class="flex items-center justify-between mt-6">
        <span><b>Compact dashboard cards</b><small class="block muted mt-1">Keep your command centre focused.</small></span>
        <input type="checkbox" onchange="toast('Preference saved.')">
      </label>
    </section></section>`;
}

function seniorPage() {
  return pageHead('Give knowledge forward', 'Senior / Alumni Portal', 'Share your experience with the next generation.') +
    `<form id="senior-form" class="glass card mt-7 max-w-4xl">
      <div class="grid md:grid-cols-2 gap-4">
        <div>
          <label class="text-sm block mb-2" for="story-title">Placement story title</label>
          <input id="story-title" required class="field" placeholder="How I prepared for…">
        </div>
        <div>
          <label class="text-sm block mb-2" for="story-company">Company and role</label>
          <input id="story-company" required class="field" placeholder="Company · Software Developer">
        </div>
      </div>
      <div class="grid md:grid-cols-2 gap-4 mt-4">
        <div>
          <label class="text-sm block mb-2" for="story-category">Category</label>
          <select id="story-category" class="field">
            <option>Placement Experiences</option>
            <option>Interview Questions</option>
            <option>Project Guidance</option>
            <option>Internship Experiences</option>
            <option>Resume Tips</option>
          </select>
        </div>
        <div>
          <label class="text-sm block mb-2" for="story-skills">Skills required</label>
          <input id="story-skills" class="field" placeholder="Java, DSA, SQL">
        </div>
      </div>
      <div class="mt-4">
        <label class="text-sm block mb-2" for="story-detail">Preparation strategy, lessons and advice</label>
        <textarea id="story-detail" class="field min-h-36" required placeholder="Share the useful details you wish you knew earlier…"></textarea>
      </div>
      <button class="btn btn-primary mt-5" type="submit">Add Experience <i data-lucide="send" width="15"></i></button>
      <p class="muted text-xs mt-3">Career DNA will create a concise summary, category and search tags.</p>
    </form></section>`;
}

function logout() {
  state.user = {
    name: '',
    email: '',
    role: 'student',
    college: '',
    branch: '',
    year: '3rd Year',
    semester: 'Semester 6',
    target: 'Software Developer',
    skills: [],
    resumeScore: 0,
    skillScore: 0
  };
  state.assessment = false;
  state.resume = false;
  state.job = false;
  
  const appShell = document.getElementById('app-shell');
  const publicView = document.getElementById('public-view');
  if (appShell) appShell.classList.add('hidden');
  if (publicView) publicView.classList.remove('hidden');
  
  updateTopBarUser();
  route('landing');
  toast('You have exited the workspace.');
}

document.addEventListener('DOMContentLoaded', () => {
  const accessForm = document.getElementById('access-form');
  if (accessForm) {
    accessForm.addEventListener('submit', e => {
      e.preventDefault();
      const enteredName = document.getElementById('demo-name')?.value.trim() || '';
      state.user.name = enteredName || 'User';
      state.user.email = document.getElementById('demo-email')?.value.trim() || '';
      const roleChecked = document.querySelector('[name=role]:checked');
      state.user.role = roleChecked ? roleChecked.value : 'student';
      
      document.getElementById('public-view')?.classList.remove('hidden');
      updateTopBarUser();
      
      state.user.role === 'senior' ? route('senior') : route('onboarding');
    });
  }

  const onboardingForm = document.getElementById('onboarding-form');
  if (onboardingForm) {
    onboardingForm.addEventListener('submit', e => {
      e.preventDefault();
      state.user.college = document.getElementById('college')?.value.trim() || '';
      state.user.branch = document.getElementById('branch')?.value.trim() || '';
      state.user.year = document.getElementById('year')?.value || '3rd Year';
      state.user.semester = document.getElementById('semester')?.value || 'Semester 6';
      
      const exploreChecked = document.getElementById('explore')?.checked;
      const targetSelect = document.getElementById('target');
      state.user.target = exploreChecked ? 'Career Exploration' : (targetSelect ? targetSelect.value : 'Software Developer');
      state.career = state.user.target === 'Career Exploration' ? 'Software Developer' : state.user.target;
      
      const skillsInput = document.getElementById('skills')?.value || '';
      state.user.skills = skillsInput ? skillsInput.split(',').map(x => x.trim()).filter(Boolean) : [];
      
      updateTopBarUser();
      toast('Career DNA profile created.');
      route('dashboard');
    });
  }

  document.addEventListener('submit', e => {
    if (e.target && e.target.id === 'senior-form') {
      e.preventDefault();
      let title = document.getElementById('story-title').value;
      let company = document.getElementById('story-company').value;
      let detail = document.getElementById('story-detail').value;
      let skills = document.getElementById('story-skills').value;
      
      experiences.unshift({
        id: 'e' + Date.now(),
        title,
        author: `${state.user.name || 'Alumni'} • ${company || 'Alumni'}`,
        category: document.getElementById('story-category').value,
        tags: skills ? skills.split(',').map(x => x.trim()) : ['Career Advice'],
        summary: ai.summarizeSeniorExperience(detail),
        detail
      });
      
      toast('Experience added to the Memory Capsule.');
      route('memory');
    }
  });

  const oldRoute = route;
  window.route = function (v) {
    if (v === 'assessment') {
      document.getElementById('public-view')?.classList.add('hidden');
      document.getElementById('app-shell')?.classList.remove('hidden');
      const pagesContainer = document.getElementById('pages');
      if (pagesContainer) pagesContainer.innerHTML = assessmentPage();
      icons();
      return;
    }
    oldRoute(v);
    if (v === 'memory') renderExperiences();
  };

  icons();
});
