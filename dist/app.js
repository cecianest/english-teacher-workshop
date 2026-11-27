const $=s=>document.querySelector(s);
const chapters=[['시작하기','5분','00–05분'],['예시 체험','10분','05–15분'],['만드는 원리','10분','15–25분'],['프롬프트 실습','20분','25–45분'],['배포하기','10분','45–55분'],['수업으로 연결','5분','55–60분']];
const examples=[
 {title:'Can I 문장완성',cat:'문장',icon:'🧩',desc:'허락을 구하는 표현을 조합하며 문장의 구조를 익힙니다.',file:'can-i.html',goal:'중1 · Can I borrow your pencil? 등 허락 구하기',task:'상황 그림 대신 짧은 한국어 상황을 제시하고 Can I ~? 문장을 단어 버튼으로 완성하는 게임',note:'제공된 원본 예시입니다. 중학교에서는 Could I ~?와 공손함을 비교하는 활동으로 확장해 보세요.'},
 {title:'뒤죽박죽 문장 맞추기',cat:'문장',icon:'🔀',desc:'단어의 순서를 바꾸며 어순과 문장 구조를 확인합니다.',file:'sentence.html',goal:'중2 · 접속사 because를 포함한 문장 어순',task:'섞인 단어를 클릭하여 문장을 완성하는 어순 게임',note:'제공된 원본 예시입니다. because절을 문장 앞·뒤에 놓을 수 있는 경우, 복수 정답 처리 여부를 확인하세요.'},
 {title:'30초 스펠링 챌린지',cat:'어휘',icon:'⏱',desc:'짧은 제한 시간 안에 단어를 떠올리는 복습 게임입니다.',file:'spelling.html',goal:'중1 · 일상생활 어휘 철자 복습',task:'한국어 뜻을 보고 영어 철자를 입력하는 30초 게임. 시간 제한 해제 옵션도 제공',note:'제공된 원본 예시입니다. 속도보다 정확도가 필요한 학생을 위해 시간 제한을 끄는 수정 실습에 활용하세요.'},
 {title:'문맥 속 어휘 탐정',cat:'어휘',icon:'🔎',desc:'문맥을 읽고 가장 알맞은 단어를 고릅니다.',type:'vocab',goal:'중2 · 문맥 단서로 어휘 의미 추론',task:'짧은 영어 문장 속 빈칸에 들어갈 어휘를 고르고 문맥 단서 해설을 확인하는 퀴즈'},
 {title:'문법 클리닉',cat:'문장',icon:'🛠',desc:'틀린 문장을 고치고 수정 이유를 확인합니다.',type:'grammar',goal:'중2 · 과거시제와 동사 형태',task:'오류가 한 개 있는 영어 문장을 제시하고 올바른 수정 문장을 선택하는 활동'},
 {title:'대화의 다음 한마디',cat:'말하기',icon:'💬',desc:'상황에 맞는 응답을 선택하고 짝과 읽어 봅니다.',type:'dialogue',goal:'중1 · 제안하고 수락하는 대화',task:'두 사람의 일상 대화에서 상황에 적절한 다음 응답을 선택하는 분기형 대화 활동'},
 {title:'짧은 글, 핵심 찾기',cat:'읽기',icon:'📖',desc:'짧은 글의 중심 내용을 찾고 근거를 짚습니다.',type:'reading',goal:'중2 · 짧은 설명문의 중심 내용 파악',task:'짧은 영어 지문을 읽고 중심 내용을 선택한 뒤 본문 근거를 보여주는 읽기 활동'},
 {title:'한 문장 쓰기 발판',cat:'쓰기',icon:'✍',desc:'문장 틀에서 출발해 자신의 생각을 씁니다.',type:'writing',goal:'중1 · I like ~ because ~로 이유 표현',task:'문장 틀과 어휘 도움말을 제공하고 학생이 한 문장을 작성한 뒤 자기 점검하는 쓰기 도구. AI 자동 채점 없이 구현'},
 {title:'짝 대화 미션 카드',cat:'말하기',icon:'🎤',desc:'상황과 역할을 뽑아 짝 활동을 시작합니다.',type:'cards',goal:'중2 · 실제 상황에서 요청하고 응답하기',task:'도서관, 급식실, 길 안내 상황과 A/B 역할을 무작위로 제시하는 짝 대화 미션 카드'}
];
let current=0,filter='전체',activeExample=0;const modal=$('#modal');
function escapeHtml(t){return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function toast(t){$('#toast').textContent=t;$('#toast').style.display='block';clearTimeout(toast.id);toast.id=setTimeout(()=>$('#toast').style.display='none',2500)}
async function copy(t){try{await navigator.clipboard.writeText(t);toast('복사했습니다. 사용할 AI 도구에 붙여넣으세요.')}catch{show('직접 복사하기','<p>아래 내용을 선택해 Ctrl+C 또는 길게 눌러 복사하세요.</p><textarea id="fallback-copy" rows="12"></textarea>');$('#fallback-copy').value=t;$('#fallback-copy').select()}}
function show(title,html,wide=false){$('#modal-title').textContent=title;$('#modal-body').innerHTML=html;modal.classList.toggle('wide',wide);if(!modal.open)modal.showModal()}
function close(){modal.close();$('#modal-body').innerHTML=''}$('#close').onclick=close;modal.addEventListener('cancel',()=>{$('#modal-body').innerHTML=''});modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
function title(tag,heading,lead){return `<span class="pill">${tag}</span><h1>${heading}</h1><p class="lead">${lead}</p>`}
function go(n){current=Math.max(0,Math.min(5,n));location.hash=current;render();window.scrollTo(0,0)}
function render(){ $('#nav').innerHTML=chapters.map((c,i)=>`<button data-go="${i}" class="${i===current?'active':''}" ${i===current?'aria-current="step"':''}>${i+1}. ${c[0]}</button>`).join('');$('#progress').textContent=`${current+1} / 6 단계 · 총 60분`;$('#prev').disabled=current===0;$('#next').textContent=current===5?'처음으로':'다음 단계';$('#main').innerHTML=pages[current]();if(current===1)renderCards();if(current===3){restoreForm();updatePrompt()}if(current===5)restoreChecks();}
const lessonActivityTypes = [
  {
    "value": "writing",
    "title": "문장 쓰기·자기 점검",
    "task": "상황과 핵심 표현을 제시하고 학생이 자신의 문장을 작성한 뒤 예시와 점검 기준으로 확인하는 쓰기 활동"
  },
  {
    "value": "dialogue",
    "title": "상황 대화·역할 연습",
    "task": "상황별 대화의 빈칸을 알맞은 표현으로 이어 보고, 표현을 바꿔 짝과 역할을 바꿔 말하는 활동"
  },
  {
    "value": "ordering",
    "title": "단어 배열·문장 완성",
    "task": "섞인 단어나 의미 덩어리를 버튼으로 배열해 학습 목표에 맞는 문장을 완성하고 어순 힌트로 다시 도전하는 활동"
  },
  {
    "value": "reading",
    "title": "짧은 글 읽기·근거 찾기",
    "task": "짧은 글을 읽고 질문에 답한 뒤 정답을 뒷받침하는 구절을 확인하는 읽기 활동"
  },
  {
    "value": "quiz",
    "title": "표현 고르기·해설 퀴즈",
    "task": "학생이 상황에 알맞은 영어 표현을 고르고 정답과 오답의 이유를 확인하는 퀴즈"
  }
];

const gradeGoalExamples = {
  "중학교 1학년": [
    {
      "label": "과거시제 · 지난 주말",
      "goal": "일반동사의 과거형을 사용해 지난 주말에 한 일을 말하거나 쓸 수 있다.",
      "words": "I visited my grandma last Saturday.\nWe went to the park and played badminton.\nWhat did you do last weekend?",
      "activity": "writing"
    },
    {
      "label": "현재진행형 · 지금 하는 일",
      "goal": "현재진행형을 사용해 학교에서 사람들이 지금 하고 있는 일을 묻고 답할 수 있다.",
      "words": "What are they doing?\nThey are making posters for the school festival.\nMina is practicing the piano in the music room.",
      "activity": "dialogue"
    },
    {
      "label": "to부정사 · 하고 싶은 일",
      "goal": "want to와 hope to를 사용해 해 보고 싶은 활동이나 바람을 표현할 수 있다.",
      "words": "I want to join the photography club.\nI hope to take better pictures this year.\nWhat do you want to learn?",
      "activity": "writing"
    }
  ],
  "중학교 2학년": [
    {
      "label": "현재완료 · 경험 인터뷰",
      "goal": "현재완료를 사용해 해 본 경험이 있는지 묻고 답할 수 있다.",
      "words": "Have you ever made a short film?\nYes, I have. I made one last year.\nNo, I haven't, but I'd like to try.",
      "activity": "dialogue"
    },
    {
      "label": "관계대명사 · 인물·사물 설명",
      "goal": "주격 관계대명사 who 또는 that을 사용해 인물과 사물에 대한 정보를 한 문장으로 연결할 수 있다.",
      "words": "A volunteer is someone who helps others.\nThis is a lamp that uses solar energy.\nI know a student who designs games.",
      "activity": "ordering"
    },
    {
      "label": "이유 접속사 · 선택과 이유",
      "goal": "because를 사용해 선택이나 의견의 이유를 설명할 수 있다.",
      "words": "I chose the train because it is faster.\nBecause the sky was cloudy, we canceled the outdoor game.\nI like this story because the characters feel real.",
      "activity": "writing"
    }
  ],
  "중학교 3학년": [
    {
      "label": "간접의문문 · 정보 묻기",
      "goal": "의문사 뒤에 주어와 동사를 배열해 필요한 정보를 정중하게 물을 수 있다.",
      "words": "Could you tell me where the station is?\nDo you know when the museum closes?\nCould you tell me how I can get to the library?",
      "activity": "ordering"
    },
    {
      "label": "가정법 과거 · 상상과 제안",
      "goal": "If I were …, I would …를 사용해 현재와 다른 상황을 가정하고 제안할 수 있다.",
      "words": "If I were the class president, I would start a book club.\nIf I were in your place, I would talk to the teacher.\nWhat would you change if you were the principal?",
      "activity": "dialogue"
    },
    {
      "label": "so that · 행동의 목적",
      "goal": "so that으로 이어진 짧은 글을 읽고, 어떤 행동을 한 목적을 근거와 함께 설명할 수 있다.",
      "words": "We printed a large map so that visitors could find each classroom.\nMina spoke slowly so that everyone could understand her.\nThe club posts reminders so that students can join on time.",
      "activity": "reading"
    }
  ]
};

const pages=[
()=>`<section class="hero"><div><span class="pill">60분, 수업 아이디어를 화면으로</span><h1>나만의<br>영어 수업 웹앱</h1><p class="lead">코드를 외우는 시간 대신,<br>우리 반에 필요한 활동을 설계하는 시간.</p><div class="actions"><button class="primary" data-go="1">예시부터 체험하기</button><button data-info="goals">오늘 무엇을 만드나요?</button></div></div><div class="hero-art"><div class="specimen"><small>수업 속 한 장면 · 어순 연습</small><div class="english">Can I <span style="border-bottom:3px solid #3155d9">borrow</span><br>your pencil?</div><div><span class="word">Can I</span><span class="word selected">borrow</span><span class="word">your pencil?</span></div><div class="success">아이디어 한 문장 → 직접 쓰는 수업 도구</div></div></div></section><div class="strip"><div><h3>체험하고</h3><p>예시에서 내 수업에 맞는 활동 찾기</p></div><div><h3>만들고 고치고</h3><p>프롬프트로 구현하고 학생처럼 테스트하기</p></div><div><h3>링크로 나누기</h3><p>웹에 올려 동료와 함께 사용해 보기</p></div></div>`,
()=>title('체험 · 10분','어떤 활동을 우리 반에 가져갈까요?','')+`<div class="filters">${['전체','어휘','문장','말하기','읽기','쓰기'].map(t=>`<button data-filter="${t}" class="${filter===t?'active':''}">${t}</button>`).join('')}</div><div class="grid" id="example-grid"></div><p class="hint">원본 게임 3종 + 연수용 미니 예시 6종. 미니 예시는 핵심 상호작용을 보여 주는 소규모 데모입니다. 원본 게임의 외부 글꼴·스타일에는 인터넷 연결이 필요합니다.</p>`,
()=>title('원리 · 10분','AI에게 맡길 것은 구현,<br>교사가 정할 것은 학습.','대상, 학습 목표, 학생 행동, 피드백, 화면 조건을 구체적으로 알려 주세요.')+`<section class="panel ai-tools"><h2>평소 사용하는 AI로 시작하세요</h2><p>익숙한 도구 하나를 골라 새 대화를 열고 실습하세요.</p><div class="actions"><a class="button primary" href="https://gemini.google.com/" target="_blank" rel="noopener">제미나이</a><a class="button primary" href="https://chatgpt.com/" target="_blank" rel="noopener">챗지피티</a><a class="button primary" href="https://claude.ai/" target="_blank" rel="noopener">클로드</a><a class="button primary" href="https://aistudio.google.com/" target="_blank" rel="noopener">구글 AI 스튜디오</a></div></section><div class="split"><div class="panel"><h2>요청을 수업 설계로 바꾸기</h2><div class="step"><b class="number">1</b><div><h3>대상과 목표</h3><p>중2 · because를 사용해 이유를 말한다.</p></div></div><div class="step"><b class="number">2</b><div><h3>학생의 행동과 피드백</h3><p>단어를 눌러 문장 완성. 오답이면 힌트 후 재도전.</p></div></div><div class="step"><b class="number">3</b><div><h3>화면과 완료 조건</h3><p>한 화면 한 문제. 5문항 후 결과와 다시 하기.</p></div></div><button data-info="compare">막연한 요청과 구체적인 요청 비교</button></div><div class="panel blue"><h2>오늘 사용할 제작 경로</h2><p><b>선택한 AI 도구에서 미리보기 만들기</b><br>학생처럼 실행해 보고 수정 요청하기<br>완성한 뒤 단일 HTML로 받기<br>Netlify에 올려 링크 공유</p><div class="actions"><button class="primary" data-info="studio">AI 도구로 시작하기</button><button data-info="save">HTML 저장 방법</button></div><p class="hint">이번 연수의 완성품은 API 키나 실시간 AI 호출 없이 작동합니다. AI는 만드는 과정을 돕습니다.</p><button data-info="build">받은 파일 형식 확인하기</button></div></div>`,
()=>title('핵심 실습 · 20분','내 수업을 위한 첫 프롬프트','프롬프트를 보내 미리보기를 만들고, 학생처럼 눌러 보면서 고쳐 보세요.')+`<div class="split"><div class="panel"><h2>수업 조건 정하기</h2><label>대상 학년<select id="grade"><option>중학교 1학년</option><option>중학교 2학년</option><option>중학교 3학년</option></select></label><fieldset id="goal-examples" class="goal-examples"><legend>학년별 학습 목표 예시</legend><div id="goal-example-list" class="goal-example-list"></div><p class="hint">예시를 누르면 아래 목표·활동·표현이 채워집니다. 교과서마다 단원 순서는 다를 수 있어요.</p></fieldset><label>학습 목표<input id="goal"></label><label>활동 유형<select id="activity">${lessonActivityOptions()}</select></label><label>수업에 넣을 표현 / 단어<textarea id="words" rows="3"></textarea></label><label>우리 반을 위한 조건<input id="condition" value="기초 수준 학생을 위해 한국어 상황과 힌트 버튼을 제공"></label><p class="hint">입력은 이 브라우저에 저장됩니다. 학생 이름이나 개인정보는 넣지 마세요.</p></div><div class="panel blue"><h2>복사해서 바로 시작하기</h2><textarea id="prompt-output" aria-label="생성된 프롬프트"></textarea><div class="actions"><button id="copy-prompt" class="primary">프롬프트 복사</button><button id="save-prompt">TXT 저장</button><button data-info="studio">AI 도구로 시작하기</button></div><p class="hint">생성된 문구를 직접 수정할 수 있습니다. 왼쪽 조건을 바꾸면 다시 생성됩니다.</p></div></div><div class="timeline"><span><b>3분</b>조건 정하기</span><span><b>7분</b>미리보기 생성</span><span><b>7분</b>테스트·수정</span><span><b>3분</b>최종 HTML 받기</span></div><section class="panel blue finalize-panel"><h2>미리보기를 다 고쳤다면</h2><p>같은 AI 대화에 최종 요청을 보내 배포용 파일을 받으세요.</p><button class="primary" data-info="final-html">최종 HTML 요청 열기</button></section><div class="actions"><button data-info="save">HTML 저장 방법</button><button data-info="repair">수정 프롬프트 4종</button><button data-info="test">학생처럼 테스트하기</button><button data-info="rescue">생성이 막혔을 때</button></div>`,
()=>title('배포 · 10분','내 컴퓨터의 파일을<br>학생이 여는 링크로.','Netlify Drop으로 배포합니다. 오늘은 완성된 index.html이 들어 있는 폴더를 사용합니다.')+`<div class="split"><div class="panel"><div class="step"><b class="number">1</b><div><h3>폴더 준비</h3><p>english-app 폴더를 만들고 완성한 파일을<br><b>index.html</b>이라는 이름으로 넣습니다.</p><div class="actions"><button data-info="final-html">최종 HTML 요청 열기</button><button data-info="folder">폴더 구조 보기</button></div></div></div><div class="step"><b class="number">2</b><div><h3>Netlify 회원가입·로그인</h3><p>처음이라면 회원가입을 하고, 계정이 있다면 로그인하세요.</p><div class="actions"><a class="button primary" href="https://app.netlify.com/signup" target="_blank" rel="noopener">Netlify 회원가입</a><a class="button" href="https://app.netlify.com/login" target="_blank" rel="noopener">로그인</a></div></div></div><div class="step"><b class="number">3</b><div><h3>Netlify에 폴더 올리기</h3><p>가입·로그인을 마친 뒤 아래 Drop 화면을 열어 폴더를 끌어 놓습니다.</p><a class="button primary" href="https://app.netlify.com/drop" target="_blank" rel="noopener">Netlify Drop 열기</a></div></div><div class="step"><b class="number">4</b><div><h3>링크를 열고 공유</h3><p>발급된 주소를 다른 기기에서 열어 문제 풀이와 다시 하기를 확인합니다.</p></div></div></div><div class="panel blue"><h2>올리기 전, 이것만 확인</h2><label class="check"><input type="checkbox">첫 화면 파일 이름이 index.html인가요?</label><label class="check"><input type="checkbox">파일을 열어 정답·오답·다시 하기를 확인했나요?</label><label class="check"><input type="checkbox">개인정보와 API 키가 없는가요?</label><label class="check"><input type="checkbox">이미지가 있다면 같은 폴더 안에 있나요?</label><div class="actions"><button data-info="deployfix">화면이 안 나올 때</button><button data-info="update">수정한 파일 다시 올리기</button></div><p class="hint">내려받은 ZIP에 package.json이나 src 폴더가 있다면, 이번 단일 HTML 실습 파일과 다릅니다.</p><button data-info="build">프로젝트 파일을 받았다면</button></div></div><p class="hint">서비스 화면·정책은 바뀔 수 있습니다. 2026.11.27 공식 문서 확인 · <a href="https://docs.netlify.com/deploy/create-deploys/" target="_blank" rel="noopener">Netlify 배포 안내</a></p>`,
()=>title('마무리 · 5분','웹앱 하나보다 중요한 것,<br>수업 속 쓰임 하나.','완성한 링크를 짝과 나누고, 다음 수업에서 사용할 장면을 정해 보세요.')+`<div class="split"><div class="panel"><h2>오늘의 출구 티켓</h2><label>내 수업에서 사용할 때<textarea id="exit-note" rows="4" placeholder="예: 중1 허락 구하기 수업 도입에 5분 동안 사용하고, 짝에게 실제로 허락을 구하는 활동으로 연결한다."></textarea></label><label>완성한 웹앱 주소<input id="exit-url" type="url" placeholder="https://내-웹앱.netlify.app"></label><button id="download-note" class="primary">내 실습 기록 저장</button><p class="hint">기록은 이 브라우저에만 저장되며 강사에게 자동 제출되지 않습니다.</p></div><div class="panel blue"><h2>수업 투입 전 마지막 점검</h2>${['영어 표현과 정답을 교사가 검토했다.','오답을 배움으로 연결하는 설명이 있다.','휴대폰에서도 글씨와 버튼이 잘 보인다.','학생 정보 없이 활동할 수 있다.','접속이 안 될 때 사용할 대체 활동이 있다.'].map((t,i)=>`<label class="check"><input data-final-check="${i}" type="checkbox">${t}</label>`).join('')}<button data-info="resources">공식 안내와 다음 실습</button></div></div>`
];
function renderCards(){$('#example-grid').innerHTML=examples.map((e,i)=>({e,i})).filter(({e})=>filter==='전체'||filter===e.cat).map(({e,i})=>`<article class="card"><div class="tag">${e.cat} · ${e.file?'제공된 원본':'연수용 미니 예시'}</div><div class="icon" aria-hidden="true">${e.icon}</div><h3>${e.title}</h3><p>${e.desc}</p><div class="actions"><button class="primary" data-demo="${i}">체험하기</button><button data-example="${i}">프롬프트·수업 팁</button></div></article>`).join('')}
const info={
goals:['오늘의 목표',`<p>연수가 끝나면 <b>수업 목표에 맞는 프롬프트를 작성</b>하고, 생성된 웹앱의 오류를 고쳐 <b>학생에게 보낼 링크</b>를 만들 수 있습니다.</p><h3>미리 준비해 주세요</h3><ul><li>노트북, Chrome 또는 Edge, 인터넷</li><li>코드 생성을 요청할 AI 도구와 접속 가능한 계정</li><li>배포용 Netlify 계정과 수업에 사용할 표현 3~5개</li></ul><p>연수 전에 사용할 AI 도구에 접속할 수 있는지 확인하세요. 접속이 어려운 경우 예시 HTML로 배포 과정을 먼저 실습할 수 있습니다.</p>`],
compare:['요청을 구체화하기',`<h3>출발점</h3><pre>재미있는 영어 게임을 만들어 줘.</pre><h3>학습이 보이는 요청</h3><pre>중학교 2학년이 because로 이유를 설명하는 어순 게임을 만들어 줘. 5문항을 한 문제씩 제시하고, 단어 버튼을 눌러 문장을 완성하게 해 줘. 오답이면 정답을 즉시 보여 주지 말고 절의 위치에 대한 힌트를 줘. 글씨는 20px 이상, 시간 제한은 없이 만들어 줘.</pre><p>짝과 이야기: 어떤 조건이 바뀌면 학습 경험이 달라질까요?</p>`],
studio:['AI 도구로 미리보기 만들기',`<p>프롬프트를 붙여 넣기 전에 평소 쓰는 도구에서 미리보기를 만들 수 있는 모드를 여세요.</p><ul><li><b>제미나이</b>에서 Canvas를 선택하세요.</li><li><b>챗지피티</b>에서는 지원되는 코드의 Preview를 열거나 Canvas로 실행해 달라고 요청하세요.</li><li><b>클로드</b>에 실행 가능한 Artifact로 만들어 달라고 요청하세요.</li><li><b>구글 AI 스튜디오</b>에서 Build로 만들고 Preview를 확인하세요.</li></ul><p>미리보기에서 학생처럼 눌러 보고 같은 대화에서 한 가지씩 고쳐 달라고 요청하세요. 완성하면 <b>최종 HTML 요청</b>을 보내 파일을 받습니다.</p>`],
build:["받은 파일 형식 확인하기","<h3>오늘의 기본 경로: 단일 HTML</h3><p>HTML 안에 CSS와 JavaScript를 포함하고 외부 API 없이 작동하도록 요청합니다. 브라우저에서 열어 확인한 뒤, 폴더를 Netlify Drop에 올립니다.</p><h3>ZIP이나 여러 파일을 받았다면</h3><p>압축을 풀어 파일 구성을 확인하세요. <b>ZIP이라는 확장자만으로 배포 준비가 끝난 것은 아닙니다.</b> package.json, src, .tsx 등이 있다면 별도 빌드가 필요한 소스 프로젝트일 수 있습니다.</p><p>이번 연수에서는 다음과 같이 다시 요청해 단일 HTML로 실습을 이어갑니다.</p><pre>이 활동의 핵심 기능을 외부 API, React, npm 설치 없이 동작하는 단일 index.html로 다시 작성해 줘. CSS와 JavaScript를 파일 안에 포함하고 전체 코드를 출력해 줘.</pre><p>실시간 AI 호출이나 서버 기능이 있는 앱에는 별도 서버·키 관리가 필요합니다. 오늘은 교사가 정한 문항과 활동으로 실행되는 웹앱을 만듭니다.</p>"],
save:['HTML 파일로 저장하기',`<ol><li>AI가 준 <b>&lt;!DOCTYPE html&gt;부터 &lt;/html&gt;까지</b> 복사합니다. 코드 블록의 백틱은 제외합니다.</li><li>Windows 메모장에 붙여 넣고 ‘다른 이름으로 저장’을 선택합니다.</li><li>파일 이름은 <b>index.html</b>, 파일 형식은 <b>모든 파일</b>, 인코딩은 <b>UTF-8</b>로 저장합니다.</li><li>파일을 Chrome 또는 Edge로 열어 실제로 눌러 봅니다.</li></ol><p>파일 이름 확장자를 표시해서 index.html.txt가 아닌지 확인하세요. 수정할 때에는 메모장으로 열고, 기존 파일을 백업한 뒤 새 버전으로 저장합니다.</p>`],
repair:['수정은 한 번에 한 가지씩',`<p>전체 코드를 다시 붙이거나 같은 대화에서 이어서 요청하세요. 아래 문구를 내 오류 상황에 맞게 바꾸면 됩니다.</p>${[
['동작 오류','정답을 눌렀는데 다음 문제로 넘어가지 않아. 재현 순서는 시작 → 첫 문제 정답 선택 → 다음 버튼 클릭이야. 원인을 설명하고, 나머지 기능은 유지하며 고친 전체 HTML을 줘.'],
['학습 피드백','오답일 때 정답만 보여 주지 말고 학생이 다시 생각할 수 있는 한국어 힌트와 재도전 기회를 제공해 줘. 두 번째 오답 뒤에는 정답과 이유를 보여 줘.'],
['수준 조절','같은 학습 목표를 유지하되 기초 단계에는 한국어 상황과 핵심 단어 힌트를 제공하고, 도전 단계에는 힌트 없이 풀게 해 줘. 단계는 학생이 선택하게 해 줘.'],
['접근성 개선','휴대폰 가로 360px에서도 화면이 잘리지 않게 해 줘. 본문은 20px 이상, 버튼은 높이 44px 이상으로 하고, 시간 제한 끄기와 키보드 조작을 지원해 줘.']].map(([h,t])=>`<h3>${h}</h3><pre>${t}</pre><button data-copy-text="${escapeHtml(t)}">이 문구 복사</button><br><br>`).join('')}`],
test:['학생처럼 테스트하기',`<ol><li><b>일부러 틀리기:</b> 오답 힌트가 맞는지, 재도전이 가능한지 봅니다.</li><li><b>맞히기:</b> 다음 문제로 넘어가고 점수가 한 번만 오르는지 봅니다.</li><li><b>끝까지 풀기:</b> 마지막 문제 뒤에 결과가 나오나요?</li><li><b>다시 하기:</b> 점수, 입력, 타이머가 초기화되나요?</li><li><b>작은 화면:</b> 버튼과 글자가 겹치거나 잘리지 않나요?</li><li><b>영어 검토:</b> 자연스러운 표현인가요? 가능한 다른 정답을 오답 처리하지 않나요?</li></ol>`],
rescue:['생성이 막혀도 실습은 계속',`<p>먼저 요청 범위를 <b>문제 3개, 기능 한 가지</b>로 줄이세요. 미리보기가 안 뜨면 사용하는 도구에서 미리보기 모드를 열고 “직접 눌러 볼 수 있게 실행 화면으로 만들어 줘”라고 이어 보내세요.</p><p>접속이나 생성이 어렵다면 원본 예시 하나를 내려받아 index.html로 이름을 바꿔 배포 실습을 진행하세요. 원본 게임은 외부 스타일을 불러오므로 인터넷이 필요합니다.</p><div class="actions">${examples.slice(0,3).map(e=>`<a class="button" href="examples/${e.file}" download>${e.title} 다운로드</a>`).join('')}</div>`],
folder:['배포 폴더의 모습',`<pre>english-app/
  index.html
  images/          ← 직접 넣은 그림이 있을 때만
    classroom.png</pre><p>index.html이 폴더 바로 안에 있어야 합니다. 내 컴퓨터의 C:\\... 경로 대신 images/classroom.png 같은 상대 경로를 사용하세요.</p><p>가장 간단한 실습은 그림 파일 없이 글자와 버튼만 있는 단일 HTML입니다.</p>`],
deployfix:['배포 후 빈 화면 또는 404',`<ul><li><b>404:</b> 올린 폴더 바로 안에 index.html이 있는지 확인합니다.</li><li><b>코드가 글자로 보임:</b> 파일이 .txt인지, 코드 블록 기호까지 저장했는지 확인합니다.</li><li><b>그림·스타일 없음:</b> 파일 경로와 대소문자, 인터넷 연결을 확인합니다.</li><li><b>로컬에서도 동작 안 함:</b> 배포보다 코드 문제일 수 있습니다. 재현 순서를 적어 AI에게 수정 요청합니다.</li><li><b>package.json이 있음:</b> 별도 빌드가 필요한 프로젝트일 수 있습니다. 단일 HTML로 다시 요청하거나 프로젝트 지침에 따라 빌드합니다.</li></ul><a href="https://docs.netlify.com/resources/troubleshooting/page-not-found-error-guide/" target="_blank" rel="noopener">Netlify 404 도움말</a>`],
update:['같은 주소로 업데이트하기',`<ol><li>내 컴퓨터의 원본을 복사해 백업하고 내용을 수정합니다.</li><li>수정한 파일을 로컬 브라우저에서 다시 확인합니다.</li><li>Netlify에서 <b>기존 프로젝트</b>를 열고 Deploys의 수동 배포 영역에 수정한 전체 폴더를 올립니다.</li><li>배포 완료 후 기존 주소를 새로고침하고 변경 내용을 확인합니다.</li></ol><p>매번 새 프로젝트를 만들면 주소가 달라질 수 있습니다. 프로젝트를 관리할 수 있도록 계정에 로그인한 상태로 진행하세요.</p>`],
resources:['공식 안내와 다음 실습',`<a class="resource" href="https://docs.netlify.com/deploy/create-deploys/" target="_blank" rel="noopener">Netlify 배포 공식 안내</a><h3 style="margin-top:25px">다음에는 한 가지를 더해 보세요</h3><p>수준별 힌트, 교사가 문항을 바꾸는 입력창, 틀린 문제만 다시 풀기 중 하나를 골라 개선해 보세요. 학생 기록을 모으는 기능은 저장 위치와 개인정보 처리를 먼저 설계해야 합니다.</p>`]
};
const finalHtmlPrompt = [
  '미리보기에서 확인한 최신 버전을 배포할 수 있게 단일 index.html 파일로 만들어 줘.',
  '현재 미리보기의 문항, 디자인, 학습 활동과 피드백을 유지해 줘. CSS와 JavaScript는 HTML 안에 넣고, 여러 파일이 필요한 프로젝트라면 같은 기능을 브라우저 기본 기능으로 옮겨 줘.',
  '서버, npm 설치, 외부 라이브러리, API 키, AI 호출, 로그인, 개인정보 수집 없이 파일을 브라우저에서 바로 열 수 있게 해 줘.',
  'index.html 파일을 첨부해 줘. 파일 첨부를 지원하지 않으면 빠진 부분 없이 전체 HTML을 하나의 코드 블록으로 보여 줘.',
].join('\n');

info['final-html'] = [
  '완성한 미리보기를 HTML로 받기',
  '<p>미리보기를 눌러 보고 수정이 끝났다면, 아래 요청을 <b>같은 AI 대화</b>에 보내세요.</p>' +
  '<pre>' + escapeHtml(finalHtmlPrompt) + '</pre>' +
  '<button class="primary" data-copy-text="' + escapeHtml(finalHtmlPrompt) + '">최종 요청 복사</button>' +
  '<p>받은 파일을 저장하고 브라우저에서 한 번 더 실행해 보세요. 코드만 받았다면 <b>HTML 저장 방법</b>을 따라 파일로 저장하세요.</p>',
];

function promptFor(e,grade,goal,words,condition){return `너는 중학교 영어 수업용 웹앱 개발자야.\n\n[대상] ${grade}\n[학습 목표] ${goal}\n[활동] ${e.task}\n[학습 내용] ${words}\n[우리 반 조건] ${condition}\n\n[필수 동작]\n시작 안내, 활동 화면, 결과 또는 자기 점검, 다시 하기 버튼을 구현해 줘. 퀴즈라면 문항 5개를 만들고 한 화면에 하나씩 보여 줘. 정답·오답 모두 이유를 설명하고, 오답은 힌트 후 재도전하게 해 줘. 점수가 중복으로 오르지 않게 하고 다시 하기에서 상태를 초기화해 줘. 쓰기·말하기 활동은 정답을 임의로 자동 판정하지 말고 자기 점검 기준을 제시해 줘.\n\n[화면]\n한국어 안내, 자연스러운 영어 예문, 20px 이상 본문, 큰 버튼, 충분한 대비. 휴대폰과 PC에서 잘 보이게 해 줘. 키보드로 조작 가능하게 하고 효과음과 시간 제한은 필수가 아니야.\n\n[미리보기]\n이 도구에서 지원하는 웹앱 미리보기로, 버튼을 직접 눌러 볼 수 있는 첫 버전을 만들어 줘. 내가 시험해 본 뒤 같은 대화에서 수정할 수 있게 해 줘. 학생용 활동은 외부 AI API, 로그인, 개인정보 수집 없이 작동하게 해 줘. 교사가 문항을 바꾸기 쉽도록 데이터 부분에 주석을 달아 줘. 실제 영어 정답과 해설은 교사가 검토할 수 있게 명확히 제시해 줘.`}
function getSaved(){try{return JSON.parse(localStorage.getItem('english-workshop')||'{}')}catch{return {}}}function savePart(part){try{localStorage.setItem('english-workshop',JSON.stringify({...getSaved(),...part}))}catch{toast('이 환경에서는 자동 저장할 수 없습니다. TXT로 저장하세요.')}}
function lessonActivityOptions() {
  const types = lessonActivityTypes.map(({ value, title }) => `<option value="${value}">${title}</option>`).join('');
  const demos = examples.map((example, index) => `<option value="${index}">${example.title}</option>`).join('');
  return `<optgroup label="활동 방식">${types}</optgroup><optgroup label="체험 앱의 활동 사용">${demos}</optgroup>`;
}

function renderGradeGoalExamples() {
  const list = $('#goal-example-list');
  if (!list) return;
  const goals = gradeGoalExamples[$('#grade').value] || [];
  list.innerHTML = goals.map(({ label }, index) => `<button type="button" data-goal-example="${index}" aria-pressed="false">${label}</button>`).join('');
}

function setGradeGoalExample(example) {
  $('#goal').value = example.goal;
  $('#words').value = example.words;
  $('#activity').value = example.activity;
}

function matchingGoalIndex(form) {
  return (gradeGoalExamples[form?.grade] || []).findIndex(example =>
    example.goal === form.goal && example.words === form.words && example.activity === form.activity
  );
}

function restoreForm() {
  const form = getSaved().form;
  if (form) {
    for (const id of ['grade', 'goal', 'activity', 'words', 'condition']) {
      if (form[id] != null) $('#' + id).value = form[id];
    }
  }
  const legacyDefault = form?.activity === '0' &&
    form.goal === 'Can I ~?를 사용해 상황에 맞게 허락을 구할 수 있다.' &&
    form.words === 'Can I borrow your pencil? / Can I open the window? / Can I sit here?';
  if (!form || legacyDefault) setGradeGoalExample(gradeGoalExamples[$('#grade').value][0]);
  renderGradeGoalExamples();
}

function updatePrompt() {
  const form = {};
  for (const id of ['grade', 'goal', 'activity', 'words', 'condition']) form[id] = $('#' + id).value;
  const activity = lessonActivityTypes.find(type => type.value === form.activity) || examples[form.activity] || lessonActivityTypes[0];
  $('#prompt-output').value = promptFor(activity, form.grade, form.goal, form.words, form.condition);
  const selected = matchingGoalIndex(form);
  document.querySelectorAll('[data-goal-example]').forEach(button => {
    button.setAttribute('aria-pressed', String(Number(button.dataset.goalExample) === selected));
  });
  savePart({ form });
}

document.addEventListener('click', event => {
  const button = event.target.closest('button[data-goal-example]');
  if (!button) return;
  const goals = gradeGoalExamples[$('#grade').value];
  setGradeGoalExample(goals[Number(button.dataset.goalExample)]);
  updatePrompt();
});

function changeGradeGoalExamples() {
  const previousIndex = matchingGoalIndex(getSaved().form);
  if (previousIndex >= 0) setGradeGoalExample(gradeGoalExamples[$('#grade').value][previousIndex]);
  renderGradeGoalExamples();
}
function download(name,text){const u=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function exampleInfo(i){const e=examples[i];show(e.title+' · 수업 설계',`<span class="pill">${e.goal}</span><p>${e.note||'핵심 활동을 짧게 체험하는 미니 예시입니다. 수업용으로 만들 때에는 본문·문항 수·난이도를 교과서에 맞게 확장하세요.'}</p><h3>이 예시를 만드는 프롬프트</h3><pre>${escapeHtml(promptFor(e,'중학교 2학년',e.goal,'교사가 검토할 수 있는 쉬운 예문 5개','한 화면 한 활동, 한국어 힌트 제공'))}</pre><div class="actions"><button data-use="${i}" class="primary">이 활동으로 실습하기</button><button data-copy-example="${i}">예시 프롬프트 복사</button>${e.file?`<a class="button" href="examples/${e.file}" download>원본 HTML 다운로드</a>`:''}</div>`)}
const quizzes={vocab:{q:'Jina always tells the truth. She is _____.',a:['honest','noisy','sleepy'],correct:0,why:'tells the truth(진실을 말한다)가 단서입니다. honest는 정직한이라는 뜻입니다.'},grammar:{q:'Yesterday, I go to the library.\n올바르게 고친 문장을 고르세요.',a:['Yesterday, I goes to the library.','Yesterday, I went to the library.','Yesterday, I going to the library.'],correct:1,why:'Yesterday는 과거를 나타냅니다. go의 과거형 went를 씁니다.'},dialogue:{q:'A: Why don’t we play badminton after school?\nB: _____',a:['It is under the desk.','I was born in May.','Sounds great!'],correct:2,why:'Why don’t we ~?는 제안입니다. Sounds great!로 기쁘게 수락할 수 있습니다.'},reading:{q:'Mina walks to school every day. She brings a reusable bottle and turns off the lights when she leaves a room. Small actions can help our planet.\n\n이 글의 중심 내용은?',a:['학교 가는 길을 찾는 방법','환경을 지키는 작은 실천','새로운 운동을 배우는 방법'],correct:1,why:'걷기, 재사용 물병, 불 끄기는 환경을 위한 실천입니다. 마지막 문장이 중심 내용을 정리합니다.'}};
function demo(i){activeExample=i;const e=examples[i];if(e.file){show(e.title,`<iframe title="${e.title} 원본 체험" src="examples/${e.file}" sandbox="allow-scripts allow-downloads allow-modals"></iframe><p class="hint">제공된 원본 그대로의 체험입니다. <a href="examples/${e.file}" target="_blank" rel="noopener">새 창에서 크게 열기</a></p>`,true);return}if(quizzes[e.type]){let q=quizzes[e.type];show(e.title,`<p class="hint">연수용 미니 예시 · 1문항 체험</p><div class="demo-area"><h3 style="white-space:pre-line;line-height:1.9">${q.q}</h3><div style="display:grid;gap:10px;margin:20px 0">${q.a.map((a,j)=>`<button data-answer="${j}">${a}</button>`).join('')}</div><div class="feedback" id="feedback" role="status">답을 골라 보세요.</div><button data-demo="${i}">다시 풀기</button></div>`);return}if(e.type==='writing'){show(e.title,`<p>좋아하는 활동과 그 이유를 한 문장으로 써 보세요.</p><pre>I like ______ because ______.
도움말: reading / playing soccer / it is fun / it helps me relax</pre><label>나의 한 문장<textarea id="writing" rows="3" placeholder="I like reading because it is fun."></textarea></label><button id="writing-check" class="primary">자기 점검 열기</button><div id="feedback" role="status"></div>`);return}show(e.title,`<div class="demo-area"><span class="pill">짝과 30초씩 역할을 바꿔 말해요</span><h2 style="margin-top:25px" id="mission">도서관에서 책 빌리기</h2><p id="roles">A: 책을 빌려도 되는지 물어보세요.<br>B: 허락하고 반납 날짜를 알려 주세요.</p><pre id="support">Can I borrow this book?
Sure. Please return it by Friday.</pre><button id="draw-card" class="primary">다른 미션 뽑기</button></div>`)}
let mission=0;const missions=[['도서관에서 책 빌리기','A: 책을 빌려도 되는지 물어보세요.','B: 허락하고 반납 날짜를 알려 주세요.','Can I borrow this book?\nSure. Please return it by Friday.'],['급식실에서 부탁하기','A: 물을 건네 달라고 부탁하세요.','B: 부탁을 들어 주고 짧게 응답하세요.','Could you pass me the water?\nOf course. Here you are.'],['학교에서 길 안내하기','A: 음악실이 어디인지 물어보세요.','B: 2층에 있다고 안내하세요.','Where is the music room?\nIt is on the second floor.']];
let remaining=300,running=false,deadline=0;function displayTimer(){if($('#time-value'))$('#time-value').textContent=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0');if($('#toggle-timer'))$('#toggle-timer').textContent=running?'일시 정지':'시작';$('#timer').textContent=running?'◷ '+Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0'):'◷ 실습 타이머'}setInterval(()=>{if(running){remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(!remaining){running=false;toast('실습 시간이 끝났습니다.')}displayTimer()}},250);
function timerDialog(){show('실습 타이머',`<div class="demo-area"><div class="timer-value" id="time-value"></div><div class="actions" style="justify-content:center">${[3,5,7,10,20].map(n=>`<button data-minutes="${n}">${n}분</button>`).join('')}</div><div class="actions" style="justify-content:center"><button id="toggle-timer" class="primary"></button><button id="reset-timer">초기화</button></div><p class="hint">팝업을 닫아도 타이머는 계속됩니다.</p></div>`);displayTimer()}
function restoreChecks(){const s=getSaved();$('#exit-note').value=s.note||'';$('#exit-url').value=s.url||'';document.querySelectorAll('[data-final-check]').forEach(el=>el.checked=Boolean(s.checks?.[el.dataset.finalCheck]))}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset;if(d.go!=null)go(+d.go);if(d.filter){filter=d.filter;render()}if(d.info)show(...info[d.info]);if(d.demo!=null)demo(+d.demo);if(d.example!=null)exampleInfo(+d.example);if(d.copyText)copy(d.copyText);if(d.copyExample!=null){let ex=examples[+d.copyExample];copy(promptFor(ex,'중학교 2학년',ex.goal,'쉬운 예문 5개','한국어 힌트 제공'))}if(d.use!=null){close();go(3);$('#activity').value=d.use;$('#goal').value=examples[+d.use].goal;$('#words').value='교과서의 목표 표현을 여기에 입력하세요.';updatePrompt()}
if(d.answer!=null){const q=quizzes[examples[activeExample].type];$('#feedback').textContent=(+d.answer===q.correct?'정답입니다! ':'다시 살펴보세요. ')+q.why}
if(b.id==='writing-check'){$('#feedback').innerHTML=$('#writing').value.trim()?'<p>자동 채점 결과가 아닙니다. 내가 쓴 문장을 직접 확인하세요.</p><label class="check"><input type="checkbox">좋아하는 활동을 썼나요?</label><label class="check"><input type="checkbox">because 뒤에 주어와 동사가 있나요?</label><label class="check"><input type="checkbox">대문자로 시작하고 마침표로 끝냈나요?</label>':'<p>먼저 나의 한 문장을 써 주세요.</p>'}
if(b.id==='draw-card'){mission=(mission+1+Math.floor(Math.random()*2))%3;let m=missions[mission];$('#mission').textContent=m[0];$('#roles').innerHTML=m[1]+'<br>'+m[2];$('#support').textContent=m[3]}
if(b.id==='copy-prompt')copy($('#prompt-output').value);if(b.id==='save-prompt')download('내-수업-프롬프트.txt',$('#prompt-output').value);if(d.minutes){running=false;remaining=Number(d.minutes)*60;displayTimer()}if(b.id==='toggle-timer'){running=!running;if(running&&remaining===0)remaining=300;deadline=Date.now()+remaining*1000;displayTimer()}if(b.id==='reset-timer'){running=false;remaining=300;displayTimer()}if(b.id==='download-note')download('영어-웹앱-실습기록.txt','수업 적용 계획\n'+$('#exit-note').value+'\n\n웹앱 주소\n'+$('#exit-url').value+'\n\n점검\n'+[...document.querySelectorAll('[data-final-check]')].map(x=>(x.checked?'[완료] ':'[미완료] ')+x.parentElement.textContent).join('\n'));});
document.addEventListener('input',e=>{if(e.target.id==='grade')changeGradeGoalExamples();if(['grade','goal','activity','words','condition'].includes(e.target.id))updatePrompt();if(['exit-note','exit-url'].includes(e.target.id))savePart({note:$('#exit-note').value,url:$('#exit-url').value});if(e.target.dataset.finalCheck!=null){const checks={};document.querySelectorAll('[data-final-check]').forEach(x=>checks[x.dataset.finalCheck]=x.checked);savePart({checks})}});
$('#prev').onclick=()=>go(current-1);$('#next').onclick=()=>go(current===5?0:current+1);$('#timer').onclick=timerDialog;$('#present').onclick=()=>{document.body.classList.toggle('presenting');$('#present').textContent=document.body.classList.contains('presenting')?'기본 화면':'화면 확대'};
if($('#notes')) $('#notes').onclick=()=>show('강사 진행 메모',`<p><b>핵심 메시지:</b> 재미있는 효과보다 학습 목표와 피드백이 먼저입니다.</p>${chapters.map((c,i)=>`<div class="step"><b>${c[2]}</b><div><h3>${c[0]}</h3><p>${['오늘의 목표를 안내하고 참여자가 사용할 AI 도구의 접속 상태를 확인합니다.','예시 두 개만 골라 체험하게 하고 학습 목표를 말하게 합니다.','막연한 요청과 구체적인 요청을 비교합니다. 단일 HTML 경로를 시연합니다.','3분 설계, 7분 생성, 7분 수정, 3분 짝 체험. 생성이 늦으면 예시 다운로드로 배포 단계에 합류시킵니다.','강사가 폴더 준비부터 먼저 시연합니다. 로그인 지연은 짝과 함께 진행하게 합니다.','짝에게 링크를 보내고 수업 적용 한 문장을 작성합니다.'][i]}</p></div></div>`).join('')}<p>접속 제한이나 생성 지연에 대비해 원본 예시 HTML을 미리 내려받아 두세요. 전체 예시를 모두 설명하기보다 교사의 선택 시간을 확보하세요.</p>`);
window.addEventListener('hashchange',()=>{const n=Number(location.hash.slice(1));if(Number.isInteger(n)&&n>=0&&n<6&&n!==current){current=n;render()}});document.addEventListener('keydown',e=>{if(modal.open||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight')go(current+1);if(e.key==='ArrowLeft')go(current-1)});let initial=Number(location.hash.slice(1));current=Number.isInteger(initial)&&initial>=0&&initial<6?initial:0;render();

