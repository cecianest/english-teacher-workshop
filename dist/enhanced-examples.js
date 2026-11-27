const activityMeta=[
['Can I? 상황 미션','5개 상황 · 단어 조립','상황을 읽고 문장을 조립합니다. 선택한 단어를 되돌리며 어순을 점검해 보세요.'],
['Sentence Studio','5개 문장 · because','주절과 이유를 연결하고, 오답 힌트를 활용해 문장을 다시 구성합니다.'],
['Word Sprint','6개 단어 · 연습 / 30초','문맥으로 떠올리는 철자 연습. 시간 제한 없이 익히거나 30초에 도전하세요.'],
['Context Detective','5개 문항 · 문맥 추론','문장 속 단서를 찾고, 선택한 어휘가 알맞은 이유를 확인합니다.'],
['Grammar Repair Lab','5개 문항 · 오류 수정','틀린 문장을 고치고 규칙을 확인합니다. 다시 생각할 문항만 재도전할 수 있어요.'],
['Conversation Choices','5개 상황 · 응답 고르기','상황에 맞게 대화를 이어 가고, 표현을 바꿔 짝과 실제로 말해 봅니다.'],
['Reading Compass','5개 지문 · 근거 찾기','중심 내용과 세부 정보를 찾습니다. 답을 뒷받침하는 문장까지 확인하세요.'],
['My Sentence Workshop','3개 주제 · 쓰기 3단계','생각 모으기, 초안 다듬기, 자기 점검. 완성한 글을 TXT로 저장하세요.'],
['Pair Talk Studio','5개 미션 · 역할 교대','역할 카드와 표현 도움말, 60초 타이머로 짝 대화를 진행합니다.']
];
const previews=[
'<span class="mini-label">At school</span><strong>Can I <em>borrow</em><br>your pencil?</strong><div class="mini-words"><span>Can</span><span>I</span><span>borrow</span></div>',
'<span class="mini-label">Make it make sense</span><strong>I stayed home<br><em>because…</em></strong><div class="mini-words"><span>it</span><span>was</span><span>raining</span></div>',
'<span class="mini-label">Word Sprint</span><strong class="digital">00:30</strong><div class="mini-words"><span>b</span><span>o</span><span>r</span><span>r</span><span>o</span><span>w</span></div>',
'<span class="mini-label">Find the clue</span><strong>She always<br><em>tells the truth.</em></strong><span class="mini-note">honest · noisy · sleepy</span>',
'<span class="mini-label">Repair the sentence</span><strong>Yesterday, I<br><del>go</del> <em>went</em></strong><span class="mini-note">한 번 고치고, 이유까지.</span>',
'<span class="mini-label">Keep it going</span><strong>Why don’t we…?</strong><span class="bubble">Sounds great!</span>',
'<span class="mini-label">Read with a purpose</span><div class="mini-lines"><i></i><i></i><i></i></div><strong><em>근거는 글 속에.</em></strong>',
'<span class="mini-label">Your sentence, your voice</span><strong>I like ____<br><em>because ____.</em></strong><span class="mini-note">생각 → 초안 → 자기 점검</span>',
'<span class="mini-label">Switch roles</span><div class="mini-roles"><b>A</b><b>B</b></div><span class="mini-note">같은 미션, 바뀐 역할.</span>'
];
examples.forEach((e,i)=>{e.title=activityMeta[i][0];e.desc=activityMeta[i][2];e.note=i<3?'제공해 주신 원본 아이디어를 바탕으로 새롭게 만든 개선본입니다. 원본 HTML도 아래에서 내려받을 수 있습니다.':'여러 미션과 결과 확인을 갖춘 연수용 체험 앱입니다. 교과서의 표현과 난이도로 바꾸어 활용해 보세요.'});
const beforeExamplesPage=pages[1];pages[1]=()=>beforeExamplesPage().replace('원본 게임 3종 + 연수용 미니 예시 6종. 미니 예시는 핵심 상호작용을 보여 주는 소규모 데모입니다. 원본 게임의 외부 글꼴·스타일에는 인터넷 연결이 필요합니다.','9개 체험 앱을 수업 활동에 맞게 구성했습니다. 개선본은 외부 API 없이 실행됩니다. 제공된 원본 3종도 수업 팁에서 별도로 내려받을 수 있습니다.');
renderCards=function(){$('#example-grid').innerHTML=examples.map((e,i)=>({e,i})).filter(({e})=>filter==='전체'||filter===e.cat).map(({e,i})=>'<article class="card activity-card"><div class="activity-preview preview-'+i+'" aria-hidden="true">'+previews[i]+'</div><div class="activity-body"><div class="tag">'+e.cat+' · '+activityMeta[i][1]+'</div><h3>'+e.title+'</h3><p>'+e.desc+'</p><div class="actions"><button class="primary" data-demo="'+i+'">체험하기</button><button data-example="'+i+'">프롬프트·수업 팁</button></div></div></article>').join('')};
demo=function(i){activeExample=i;const e=examples[i];show(e.title,'<iframe class="activity-frame" title="'+e.title+' 개선본 체험" src="activities/index.html?app='+i+'"></iframe><div class="activity-links"><a href="activities/index.html?app='+i+'" target="_blank" rel="noopener">새 창에서 크게 열기</a><a href="activities/downloads/activity-'+i+'.html" download>개선본 HTML 다운로드</a></div>',true)};
const oldExampleInfo=exampleInfo;exampleInfo=function(i){oldExampleInfo(i);$('#modal-body').insertAdjacentHTML('beforeend','<div class="actions"><a class="button primary" href="activities/downloads/activity-'+i+'.html" download>개선본 HTML 다운로드</a></div>')};
render();

