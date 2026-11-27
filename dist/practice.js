// PDF content is attached to the teacher's chosen AI tool, not uploaded here.
let practiceMode=getSaved().practiceMode||'template';
if(!['template','pdf','free'].includes(practiceMode))practiceMode='template';
const originalPracticePage=pages[3],originalUpdatePrompt=updatePrompt,originalRestoreForm=restoreForm;
const extraIds=['unit','pages-range','pdf-goal','free-brief'];
function modeTabs(){return '<div class="practice-tabs" aria-label="실습 시작 방법">'+[['template','예시에서 시작','활동과 조건을 직접 정하기'],['pdf','교과서 PDF로 시작','단원을 읽고 아이디어 제안받기'],['free','자유롭게 시작','내가 원하는 수업을 설명하기']].map(([k,h,t])=>'<button data-practice="'+k+'" aria-pressed="'+(practiceMode===k)+'"><b>'+h+'</b><span>'+t+'</span></button>').join('')+'</div>'}
pages[3]=()=>{let s=originalPracticePage();if(practiceMode==='pdf')s=s.replace('프롬프트를 보내 미리보기를 만들고, 학생처럼 눌러 보면서 고쳐 보세요.','교과서 PDF로 아이디어를 제안받고, 고른 아이디어의 미리보기를 만들어 보세요.');s=s.replace('<div class="split">',modeTabs()+'<div class="split">');s=s.replace('<fieldset id="goal-examples"','<div '+(practiceMode!=='template'?'hidden':'')+'><fieldset id="goal-examples"');s=s.replace('<label>우리 반을 위한 조건','</div>'+(
practiceMode==='pdf'?'<div class="pdf-guide"><strong>PDF는 사용할 AI 도구에 첨부하세요.</strong><p>이 웹앱에서는 PDF를 업로드하거나 분석하지 않습니다. 아래에서 요청문을 준비한 뒤, AI 대화창에 PDF와 함께 보내세요.</p><button data-info="pdf-guide">PDF 첨부부터 제작까지</button></div><label>단원 / 자료 이름<input id="unit" placeholder="예: Lesson 3 · Our Environment"></label><label>분석할 PDF 페이지 / 범위<input id="pages-range" placeholder="예: PDF 12~17쪽, 본문과 의사소통 활동"></label><label>수업에서 원하는 방향<textarea id="pdf-goal" rows="3" placeholder="예: 단원 복습용. 활동은 정하지 않았으니 아이디어부터 제안해 줘."></textarea></label>':
practiceMode==='free'?'<label>어떤 수업 도구를 만들고 싶나요?<textarea id="free-brief" rows="7" placeholder="예: 중2 학생들이 여행 계획을 영어로 소개하는 활동. 장소·교통수단·이유를 고르면 발표용 문장 틀이 나오고, 짝과 질문할 카드도 있으면 좋겠어."></textarea></label><p class="hint">게임, 협력 활동, 발표 준비, 읽기 보조 도구 등 자유롭게 적으세요. 아이디어가 막연해도 괜찮습니다.</p>':'')+'<label>우리 반을 위한 조건');s=s.replace('<h2>복사해서 바로 시작하기</h2>','<h2>'+(practiceMode==='pdf'?'먼저 아이디어를 제안받으세요':'복사해서 바로 시작하기')+'</h2>');s=s.replace('<p class="hint">생성된 문구를 직접 수정할 수 있습니다.',(practiceMode==='pdf'?'<div class="actions"><button data-info="pdf-next">아이디어 선택 후 제작 요청</button></div><p class="hint">PDF를 읽을 수 있는 AI 도구에서 첨부 파일 인식 여부를 확인하세요.</p>':'')+'<p class="hint">생성된 문구를 직접 수정할 수 있습니다.');return s.replace('<div class="timeline">',"<section class=\"panel html-preview-entry\"><div><h2>AI가 코드만 줬나요?</h2><p>HTML을 붙여넣고 실행 화면을 바로 확인하세요.</p></div><button type=\"button\" class=\"primary\" data-open-html-preview>HTML 미리보기</button></section><div class=\"timeline\">");};
restoreForm=function(){originalRestoreForm();const extra=getSaved().practiceExtras||{};for(const id of extraIds)if($('#'+id))$('#'+id).value=extra[id]||'';};
updatePrompt=function(){originalUpdatePrompt();if(!$('#prompt-output'))return;const extra={...(getSaved().practiceExtras||{})};for(const id of extraIds)if($('#'+id))extra[id]=$('#'+id).value;savePart({practiceMode,practiceExtras:extra});const grade=$('#grade').value,condition=$('#condition').value;
if(practiceMode==='pdf')$('#prompt-output').value=[
'첨부한 교과서 PDF를 바탕으로 '+grade+' 학생을 위한 이번 단원 학습용 웹앱을 만들고 싶어.',
'','[자료] '+(extra.unit||'첨부한 교과서 단원'),'[분석 범위] '+(extra['pages-range']||'첨부 PDF의 해당 단원'),
'[원하는 방향] '+(extra['pdf-goal']||'활동 형식은 아직 정하지 않았어. 단원에 맞는 아이디어부터 제안해 줘.'),'[우리 반 조건] '+condition,
'','지금은 코드를 바로 만들지 말고 다음 순서로 진행해 줘.',
'1. PDF를 실제로 읽을 수 있는지 확인해 줘. 읽을 수 없거나 불분명한 페이지는 추측하지 말고, 필요한 페이지나 텍스트를 요청해 줘.',
'2. 해당 단원의 핵심 어휘, 의사소통 기능, 문법, 학습 목표를 짧게 정리해 줘. 근거가 되는 PDF 페이지를 표시하고, 자료에 있는 내용과 네 제안을 구분해 줘.',
'3. 이 단원의 학습을 돕는 서로 다른 웹앱 아이디어 5개를 제안해 줘. 단순 퀴즈에 한정하지 말고 읽기·말하기·쓰기·협력 활동 등 목표에 맞게 제안해 줘.',
'4. 각 아이디어의 학습 목표, 학생 행동, 피드백 방식, 수업 활용 시간, 구현 난이도를 비교해 줘.',
'5. 20분 제작 실습에 적합한 안 하나를 추천하고 이유를 설명해 줘. 내가 고른 뒤에 실행되는 미리보기를 만들어 줘.',
'','학생용 활동은 외부 AI API, 로그인, 개인정보 수집 없이 실행되게 설계해 줘. 교과서 전체를 웹에 공개하지 말고 필요한 학습 내용을 중심으로 새로운 활동과 예문을 구성해 줘.'].join('\n');
if(practiceMode==='free')$('#prompt-output').value=[
'너는 중학교 영어 교사와 함께 수업용 웹앱을 설계하는 개발자야.','','[대상] '+grade,'[내가 만들고 싶은 수업 / 도구]',
extra['free-brief']||'아직 구체적인 형식을 정하지 않았어. 먼저 내가 가르칠 내용과 수업 상황을 물어보고 아이디어를 제안해 줘.',
'','[우리 반 조건] '+condition,'',
'내 요청을 특정 게임이나 퀴즈 형식에 억지로 맞추지 말아 줘. 학습 목표와 학생이 실제로 할 행동을 중심으로 설계해 줘.',
'필수 정보가 부족하면 중요한 질문을 최대 3개만 먼저 해 줘. 충분하면 구현 방향을 짧게 설명하고, 서로 다른 아이디어가 가능할 때에는 3가지를 제안해 내가 고르게 해 줘.',
'방향이 정해지면 시작 안내, 핵심 활동, 활동에 적합한 피드백 또는 자기 점검, 다시 하기를 구현해 줘. 쓰기·말하기를 단순 키워드 일치로 정답 판정하지 마.',
'본문 20px 이상, 큰 버튼, 충분한 대비, 모바일 대응, 키보드 조작을 지원해 줘. 긴 안내는 팝업으로 분리해 줘.',
'방향이 정해지면 이 도구에서 지원하는 웹앱 미리보기로, 버튼을 직접 눌러 볼 수 있는 첫 버전을 만들어 줘. 내가 시험해 본 뒤 같은 대화에서 수정할 수 있게 해 줘. 학생용 활동은 외부 AI API, 로그인, 개인정보 수집 없이 작동하게 해 줘.'].join('\n');
};
const pdfNext='앞서 제안한 아이디어 중 [선택한 번호 또는 이름]으로 만들어 줘. 첨부 PDF에서 확인한 학습 목표와 [사용할 범위]를 반영하고, 우리 반 조건은 [조건]이야. 학생이 할 활동과 피드백을 짧게 정리한 뒤, 이 도구에서 버튼을 직접 눌러 볼 수 있는 웹앱 미리보기를 만들어 줘. 내가 시험해 본 뒤 같은 대화에서 수정할 수 있게 해 줘. 외부 API·로그인·개인정보 수집 없이 작동하고, 시작 안내·다시 하기·모바일 대응·20px 이상 본문을 포함해 줘. 교과서 원문 전체를 복제하지 말고 목표에 맞는 새로운 활동으로 구성해 줘.';
info['pdf-guide']=['PDF로 아이디어부터 시작하기','<ol><li>활용할 교과서 단원과 페이지를 정합니다. 본문, 목표 표현, 활동 안내가 보이는 자료를 준비하세요.</li><li>이 화면에서 학년·단원·페이지·우리 반 조건을 적고 프롬프트를 복사합니다.</li><li><b>PDF 첨부를 지원하는 AI 도구</b>의 대화창에 PDF를 첨부하고 프롬프트를 붙여 넣습니다. 이 연수 웹앱에는 PDF가 전송되지 않습니다.</li><li>AI가 자료를 읽었는지, 요약과 페이지 근거가 맞는지 확인합니다. 읽지 못하면 필요한 부분을 텍스트로 전달하세요.</li><li>제안된 아이디어 중 하나를 고른 뒤 “아이디어 선택 후 제작 요청”을 이어 보냅니다.</li></ol><p>수업 자료로 사용할 권한이 있는 범위에서 첨부하고, 학생 개인정보가 있는 부분은 제외하세요. PDF 전체를 배포용 웹앱에 넣을 필요는 없습니다.</p>'];
info['pdf-next']=['아이디어를 골랐다면, 제작으로','<p>대괄호 부분을 내 수업에 맞게 바꿔 같은 AI 대화에서 이어 보내세요.</p><pre>'+escapeHtml(pdfNext)+'</pre><button data-copy-text="'+escapeHtml(pdfNext)+'" class="primary">제작 요청 복사</button>'];
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.practice){practiceMode=b.dataset.practice;savePart({practiceMode});render();}if(b.dataset.use!=null){practiceMode='template';savePart({practiceMode});}},true);
document.addEventListener('input',e=>{if(extraIds.includes(e.target.id))updatePrompt()});
render();


const previewHtmlRequest = '지금까지 만든 웹앱을 브라우저에서 시험해 볼 수 있도록, 현재 버전의 HTML·CSS·JavaScript를 한 파일에 담은 전체 HTML 코드를 보여 줘. 외부 파일, React 빌드, 서버, API 호출 없이 열리게 해 줘.';
let previewDraft = '';

function openHtmlPreview() {
  show('HTML 미리보기', `
    <div class="html-preview-workspace">
      <section class="html-preview-editor">
        <label for="preview-html-source">AI가 준 HTML 코드</label>
        <p id="preview-html-help" class="hint">CSS와 JavaScript가 포함된 HTML을 붙여넣으세요. 코드 블록째 복사해도 됩니다.</p>
        <textarea id="preview-html-source" rows="13" spellcheck="false" aria-describedby="preview-html-help" placeholder="&lt;!DOCTYPE html&gt; … &lt;/html&gt;">${escapeHtml(previewDraft)}</textarea>
        <div class="actions"><button type="button" class="primary" id="run-html-preview">미리보기 실행</button></div>
        <p class="hint">같은 칸에 수정한 코드를 붙여넣고 다시 실행하세요. 코드는 이 브라우저에서 실행됩니다.</p>
        <details class="html-preview-help">
          <summary>React 코드나 여러 파일을 받았다면</summary>
          <p>이 화면에서는 외부 파일 없이 열리는 HTML을 실행할 수 있어요. 같은 AI 대화에 미리보기용 HTML을 요청하세요.</p>
          <button type="button" data-copy-text="${escapeHtml(previewHtmlRequest)}">미리보기용 HTML 요청 복사</button>
        </details>
      </section>
      <section class="html-preview-result" aria-labelledby="html-preview-result-title">
        <h3 id="html-preview-result-title">실행 화면</h3>
        <p id="html-preview-status" role="status" class="hint">코드를 붙여넣고 미리보기 실행을 누르세요.</p>
        <iframe id="html-preview-frame" title="붙여넣은 웹앱 미리보기" sandbox="allow-scripts" referrerpolicy="no-referrer" hidden></iframe>
      </section>
    </div>`, true);
  $('#preview-html-source').focus();
}

function extractPreviewHtml(source) {
  const htmlBlock = source.match(/^[ \t]*```(?:html|htm)[ \t]*\r?\n([\s\S]*?)^[ \t]*```[ \t]*$/im);
  const plainBlock = source.trim().match(/^```[ \t]*\r?\n([\s\S]*?)\r?\n[ \t]*```$/);
  return (htmlBlock?.[1] ?? plainBlock?.[1] ?? source).trim();
}

function runHtmlPreview() {
  const source = $('#preview-html-source');
  const frame = $('#html-preview-frame');
  const status = $('#html-preview-status');
  previewDraft = source.value;
  const html = extractPreviewHtml(previewDraft);
  const content = html.replace(/^<!doctype\s+html\b[^>]*>\s*/i, '');
  const startsWithTag = /^(?:<!--[\s\S]*?-->\s*)*<[a-z][\w:-]*(?:\s|\/?>)/i.test(content);
  if (!startsWithTag) {
    frame.hidden = true;
    frame.removeAttribute('srcdoc');
    status.textContent = html ? 'HTML 코드를 붙여넣어 주세요. React나 여러 파일을 받은 경우 아래 도움말을 열어 보세요.' : 'AI가 준 HTML 코드를 먼저 붙여넣어 주세요.';
    source.focus();
    return;
  }

  const policy = [
    "default-src 'none'", "script-src 'unsafe-inline'", "style-src 'unsafe-inline'",
    'img-src data: blob:', 'font-src data:', 'media-src data: blob:',
    "base-uri 'none'", "form-action 'none'",
  ].join('; ');
  frame.srcdoc = `<!doctype html><meta http-equiv="Content-Security-Policy" content="${policy}">${content}`;
  frame.hidden = false;
  status.textContent = '학생처럼 버튼을 눌러 동작을 확인해 보세요.';
  if (window.matchMedia('(max-width: 720px)').matches) frame.scrollIntoView({ block: 'nearest' });
}

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button?.matches('[data-open-html-preview]')) openHtmlPreview();
  if (button?.id === 'run-html-preview') runHtmlPreview();
});
document.addEventListener('input', event => {
  if (event.target.id === 'preview-html-source') previewDraft = event.target.value;
});
