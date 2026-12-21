export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 3,
    "kind": "research",
    "en": "Complete Camunda's product tour: open the 30-day Camunda 8 trial, model a BPMN process, create an IDP extraction template in Camunda Hub and run a hello-world RPA script on the RPA worker.",
    "ko": "캠운다 제품 투어를 끝낸다. 30일 캠운다 8 트라이얼을 열어 BPMN 프로세스를 모델링하고, 캠운다 허브에서 IDP 추출 템플릿을 만들고, RPA 워커에서 헬로월드 RPA 스크립트를 실행한다.",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Activate the Camunda 8 SaaS trial and follow the IDP 'Get started' docs end to end.",
      "Create one extraction template for a sample invoice, publish it from Camunda Hub and use it in a process."
    ],
    "stepsKo": [
      "캠운다 8 SaaS 트라이얼을 활성화하고 IDP 'Get started' 문서를 끝까지 따라 한다.",
      "샘플 인보이스용 추출 템플릿 1개를 만들어 캠운다 허브에서 게시하고 프로세스에서 써 본다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "build-loop-setup",
    "phase": 0,
    "start": 2,
    "end": 16,
    "kind": "building",
    "en": "Set up the pod's AI-assisted build loop: repo conventions, preview environment, prompt and eval scripts, and a review routine so AI output is improved rather than accepted.",
    "ko": "팟의 AI 기반 빌드 루프를 세팅한다. 저장소 규칙, 프리뷰 환경, 프롬프트·평가 스크립트, 그리고 AI 산출물을 그대로 받아들이지 않고 다듬는 리뷰 루틴까지.",
    "channels": [
      "github",
      "claude",
      "chatgpt"
    ],
    "steps": [
      "Wire one spec-to-preview path with AI coding tools and note where the tools fail.",
      "Write a one-page review checklist for AI-generated code, prompts and tests."
    ],
    "stepsKo": [
      "AI 코딩 도구로 스펙에서 프리뷰까지 가는 경로 하나를 연결하고 도구가 실패하는 지점을 적는다.",
      "AI가 만든 코드·프롬프트·테스트를 검토하는 1페이지 체크리스트를 만든다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "funnel-baseline",
    "phase": 0,
    "start": 10,
    "end": 28,
    "kind": "analytics",
    "en": "Define the IDP & RPA adoption funnel and capture a day-1 baseline: trial start, IDP project, template created, template published, process run with an IDP task, plus RPA script runs.",
    "ko": "IDP·RPA 도입 퍼널을 정의하고 1일차 기준선을 잡는다. 트라이얼 시작, IDP 프로젝트, 템플릿 생성, 템플릿 게시, IDP 작업이 포함된 프로세스 실행, 그리고 RPA 스크립트 실행.",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Agree event names and properties for the five funnel steps with the pod and the data owners.",
      "Pull the last 90 days of usage data and save the baseline snapshot for later ship-vs-outcome reviews."
    ],
    "stepsKo": [
      "퍼널 5단계의 이벤트 이름과 속성을 팟과 데이터 담당자와 맞춘다.",
      "최근 90일 사용 데이터를 뽑아 기준선 스냅샷으로 저장해 두고, 나중에 출시 대비 성과를 비교한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "customer-calls",
    "phase": 0,
    "start": 6,
    "end": 26,
    "kind": "research",
    "en": "Talk to 10 customers plus support and customer success colleagues about how IDP is used and where it breaks, using one shared interview guide.",
    "ko": "고객 10명과 지원·CS 동료를 인터뷰해 IDP가 실제로 어떻게 쓰이고 어디서 깨지는지 공통 인터뷰 가이드로 정리한다.",
    "channels": [
      "gmail",
      "slack"
    ],
    "steps": [
      "Run 10 thirty-minute calls (customers, support, CS) and record verbatim pain quotes.",
      "Code each call into failure themes such as extraction quality, model and prompt choice, and testing and trust."
    ],
    "stepsKo": [
      "고객·지원·CS와 30분 통화 10건을 진행하고 원문 그대로의 불편 인용을 기록한다.",
      "각 통화를 추출 품질, 모델·프롬프트 선택, 테스팅과 신뢰 같은 실패 테마로 코딩한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "feedback-scorecard",
    "phase": 0,
    "start": 20,
    "end": 36,
    "kind": "analytics",
    "en": "Combine customer input, usage data and field feedback into one scored IDP & RPA opportunity list (frequency x severity x usage evidence).",
    "ko": "고객 입력, 사용 데이터, 필드 피드백을 하나의 점수화된 IDP·RPA 기회 목록으로 합친다(빈도 × 심각도 × 사용 근거).",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Merge interview themes, incident root causes and funnel drop-offs into a single sheet.",
      "Score and rank the top 15 problems and share the list with the pod and product strategy."
    ],
    "stepsKo": [
      "인터뷰 테마, 인시던트 근본 원인, 퍼널 이탈 지점을 한 시트로 합친다.",
      "상위 15개 문제에 점수를 매겨 순위를 정하고 팟과 제품 전략에 공유한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline",
      "customer-calls",
      "incident-traces"
    ]
  },
  {
    "id": "incident-traces",
    "phase": 0,
    "start": 4,
    "end": 18,
    "kind": "monitoring",
    "en": "Pick up 10 customer incidents and trace each one across Camunda Hub, the connectors and the customer's deployed process, writing down where context is lost.",
    "ko": "고객 인시던트 10건을 잡아 캠운다 허브, 커넥터, 고객이 배포한 프로세스까지 건건이 추적하며 맥락이 끊기는 지점을 적는다.",
    "channels": [
      "product",
      "slack"
    ],
    "steps": [
      "Build a step-by-step trace playbook (Hub, connector, deployed process, logs).",
      "Log the root cause and the hand-off gap for each of the 10 incidents."
    ],
    "stepsKo": [
      "허브, 커넥터, 배포된 프로세스, 로그 순서의 추적 플레이북을 만든다.",
      "인시던트 10건 각각의 근본 원인과 핸드오프 공백을 기록한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "prototype-ship",
    "phase": 1,
    "start": 30,
    "end": 56,
    "kind": "building",
    "en": "Build and ship the first prototype to the IDP experience behind a flag, using AI tools from spec to production-ready code and reviewing the output yourself.",
    "ko": "AI 도구로 스펙부터 프로덕션 수준 코드까지 작성하되 산출물을 직접 리뷰하며, IDP 경험 개선 프로토타입 1호를 플래그 뒤에 출시한다.",
    "channels": [
      "github",
      "product"
    ],
    "steps": [
      "Take the approved proposal from sketch to a working prototype used by 5 design partners.",
      "Trace errors and iterate with the pod until the prototype is ready to ship as a real change."
    ],
    "stepsKo": [
      "승인된 제안을 스케치에서 디자인 파트너 5개 계정이 쓰는 동작하는 프로토타입으로 만든다.",
      "오류를 추적하며 팟과 반복해 실제 변경으로 출시할 수준까지 올린다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "problem-proposals",
      "extraction-bakeoff",
      "build-loop-setup"
    ]
  },
  {
    "id": "competitor-teardown",
    "phase": 1,
    "start": 14,
    "end": 36,
    "kind": "monitoring",
    "en": "Teardown how 3-5 IDP and RPA vendors present extraction quality, testing and trust, and write a one-page note on where Camunda IDP & RPA wins or loses.",
    "ko": "IDP·RPA 벤더 3~5곳이 추출 품질, 테스팅, 신뢰를 어떻게 내세우는지 뜯어보고, 캠운다 IDP·RPA가 이기고 지는 지점을 한 장으로 정리한다.",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Capture vendor claims on accuracy, model choice and human review from public pages and docs.",
      "Map each claim to a Camunda IDP or RPA capability or to a gap the pod should close."
    ],
    "stepsKo": [
      "공개 페이지와 문서에서 정확도, 모델 선택, 사람 검토에 대한 벤더 주장을 수집한다.",
      "각 주장을 캠운다 IDP·RPA 기능 또는 팟이 메워야 할 갭에 대응시킨다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "feedback-scorecard"
    ]
  },
  {
    "id": "docs-release-notes",
    "phase": 1,
    "start": 44,
    "end": 60,
    "kind": "documentation",
    "en": "Document the shipped change the way IDP customers read it: a docs page, a release note and an in-product entry that points to the new capability.",
    "ko": "출시한 변경을 IDP 고객이 읽는 방식으로 문서화한다. 문서 페이지, 릴리스 노트, 그리고 새 기능으로 안내하는 제품 내 진입점.",
    "channels": [
      "docs",
      "product"
    ],
    "steps": [
      "Write the docs page and the release note in the same terms the UI uses.",
      "Add the in-product entry point in Hub or Modeler and check the wording with support."
    ],
    "stepsKo": [
      "UI가 쓰는 용어 그대로 문서 페이지와 릴리스 노트를 쓴다.",
      "허브나 모델러에 제품 내 진입점을 추가하고 지원팀과 문구를 맞춘다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "prototype-ship"
    ]
  },
  {
    "id": "extraction-bakeoff",
    "phase": 1,
    "start": 22,
    "end": 44,
    "kind": "testing",
    "en": "Run a model and prompt bake-off for invoice extraction on a 100-document golden set and compare field-level accuracy, latency and cost.",
    "ko": "인보이스 100건 골든 세트로 모델·프롬프트 베이크오프를 돌려 필드 단위 정확도, 지연 시간, 비용을 비교한다.",
    "channels": [
      "product",
      "claude",
      "analytics"
    ],
    "steps": [
      "Build the golden set with labelled fields and a repeatable scoring script.",
      "Test the shortlisted model and prompt combinations and publish the accuracy, latency and cost table."
    ],
    "stepsKo": [
      "라벨링된 필드가 있는 골든 세트와 반복 실행 가능한 채점 스크립트를 만든다.",
      "후보 모델·프롬프트 조합을 테스트하고 정확도·지연·비용 표를 공유한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "feedback-scorecard",
      "incident-traces"
    ]
  },
  {
    "id": "demo-video",
    "phase": 1,
    "start": 34,
    "end": 46,
    "kind": "video",
    "en": "Record a 3-minute walkthrough of the prototype: a document goes in, a published template comes out, and a human reviews a low-confidence field.",
    "ko": "프로토타입 3분 워크스루를 녹화한다. 문서를 넣으면 게시된 템플릿이 나오고, 신뢰도가 낮은 필드를 사람이 검토하는 지점까지 보여준다.",
    "channels": [
      "youtube"
    ],
    "steps": [
      "Script the demo around one invoice-to-structured-data story and record it.",
      "Publish the video with the docs page and link it from the release note."
    ],
    "stepsKo": [
      "인보이스 하나가 구조화 데이터가 되는 이야기로 데모를 구성해 녹화한다.",
      "문서 페이지와 함께 영상을 공개하고 릴리스 노트에서 링크한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "prototype-ship"
    ]
  },
  {
    "id": "problem-proposals",
    "phase": 1,
    "start": 24,
    "end": 40,
    "kind": "documentation",
    "en": "Write three short written proposals that turn the top scored problems into a scope, a prototype sketch and a success measure for the pod.",
    "ko": "점수 상위 문제를 범위, 프로토타입 스케치, 성공 지표로 바꾸는 짧은 서면 제안서 3장을 쓴다.",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Draft one page per problem: evidence, what we would build, how we would know it worked.",
      "Review with the other builders and product strategy and pick one proposal to prototype."
    ],
    "stepsKo": [
      "문제마다 1페이지씩 근거, 만들 것, 성공 여부를 판단할 방법을 적는다.",
      "다른 빌더와 제품 전략과 리뷰하고 프로토타입으로 갈 제안 1건을 고른다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "feedback-scorecard"
    ]
  },
  {
    "id": "activation-instrument",
    "phase": 2,
    "start": 26,
    "end": 52,
    "kind": "conversion",
    "en": "Instrument the template-publish funnel end to end (project, template, publish, process run) so time-to-first-published-template can be measured by cohort.",
    "ko": "템플릿 게시 퍼널(프로젝트, 템플릿, 게시, 프로세스 실행)을 끝까지 계측해 첫 템플릿 게시까지 걸린 시간을 코호트별로 잴 수 있게 한다.",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Add the missing client and server events from the event dictionary.",
      "Build one cohort dashboard for time-to-first-published-template and extraction correction rate."
    ],
    "stepsKo": [
      "이벤트 사전에서 빠진 클라이언트·서버 이벤트를 추가한다.",
      "첫 템플릿 게시까지 걸린 시간과 추출 수정률을 보여주는 코호트 대시보드 1개를 만든다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline",
      "prototype-ship"
    ]
  },
  {
    "id": "design-partner-loop",
    "phase": 2,
    "start": 46,
    "end": 74,
    "kind": "partner",
    "en": "Stand up a 5-account design partner loop that reviews extraction quality monthly and feeds concrete failures back into the pod.",
    "ko": "5개 계정 디자인 파트너 루프를 만들어 매달 추출 품질을 리뷰하고 구체적인 실패 사례를 팟에 되먹인다.",
    "channels": [
      "gmail",
      "slack"
    ],
    "steps": [
      "Recruit 5 accounts from customer calls and CS and agree a monthly 30-minute review.",
      "Log each failure example with the document type, model and prompt used."
    ],
    "stepsKo": [
      "고객 인터뷰와 CS에서 계정 5곳을 섭외해 월 1회 30분 리뷰를 합의한다.",
      "실패 사례마다 문서 유형, 사용한 모델과 프롬프트를 함께 기록한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "customer-calls",
      "template-usability-test"
    ],
    "repeatEvery": 30
  },
  {
    "id": "template-usability-test",
    "phase": 2,
    "start": 44,
    "end": 58,
    "kind": "testing",
    "en": "Run a moderated usability test with 5 customers: upload a document, build an extraction template in Camunda Hub, publish it and use it in a process.",
    "ko": "고객 5명을 대상으로 조정된 사용성 테스트를 진행한다. 문서 업로드, 캠운다 허브에서 추출 템플릿 생성, 게시, 프로세스에서 사용까지.",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Run 5 sessions and log task success, time on task and every point of confusion.",
      "Turn the findings into a ranked fix list and feed it back into the prototype."
    ],
    "stepsKo": [
      "세션 5건을 진행하며 과업 성공 여부, 소요 시간, 헷갈린 지점을 모두 기록한다.",
      "결과를 우선순위 수정 목록으로 정리해 프로토타입에 되먹인다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "prototype-ship",
      "demo-video"
    ]
  },
  {
    "id": "ai-search-brief",
    "phase": 3,
    "start": 16,
    "end": 36,
    "kind": "research",
    "en": "Map search demand for IDP and RPA terms (documents, invoices, templates, RPA worker) against the docs and landing pages Camunda already has, and check what an AI assistant answers for the same questions.",
    "ko": "IDP·RPA 검색 수요(문서, 인보이스, 템플릿, RPA 워커)와 캠운다가 이미 가진 문서·랜딩 페이지를 맞춰 보고, 같은 질문에 AI 도우미가 내는 답도 함께 확인한다.",
    "channels": [
      "searchconsole",
      "analytics"
    ],
    "steps": [
      "Pull the queries that lead to the IDP and RPA docs and landing pages.",
      "List gaps where no Camunda page answers the question and rank them by demand."
    ],
    "stepsKo": [
      "IDP·RPA 문서와 랜딩 페이지로 유입되는 검색어를 뽑는다.",
      "캠운다 페이지 중 답이 없는 질문을 찾아 수요 순으로 정리한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "docs-release-notes",
      "competitor-teardown"
    ]
  },
  {
    "id": "outcome-review",
    "phase": 3,
    "start": 50,
    "end": 74,
    "kind": "monitoring",
    "en": "Track what shipped against real outcomes: extraction correction rate, time-to-first-published-template and documents processed, then adjust or kill what does not move.",
    "ko": "출시한 것을 실제 결과와 맞춰 본다. 추출 수정률, 첫 템플릿 게시까지 걸린 시간, 처리 문서량을 보고 움직이지 않는 것은 조정하거나 접는다.",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Compare the post-ship cohort with the baseline snapshot on the agreed measures.",
      "Write a one-page outcome memo with adjust, keep or kill decisions."
    ],
    "stepsKo": [
      "출시 후 코호트를 기준선 스냅샷과 합의된 지표로 비교한다.",
      "조정·유지·중단 결정을 담은 1페이지 성과 메모를 쓴다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "activation-instrument",
      "prototype-ship"
    ]
  },
  {
    "id": "experiment-backlog",
    "phase": 3,
    "start": 50,
    "end": 68,
    "kind": "campaign",
    "en": "Turn the gaps into a ranked backlog of 3 growth experiments for IDP and RPA, each with a hypothesis, a single metric and a stop condition.",
    "ko": "발견한 갭을 IDP·RPA 성장 실험 3건의 우선순위 백로그로 바꾼다. 각 실험은 가설, 단일 지표, 중단 조건을 갖는다.",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Score each experiment idea on expected impact, effort and evidence strength.",
      "Hand the top 3 to the pod with a one-week test window each."
    ],
    "stepsKo": [
      "실험 아이디어마다 기대 효과, 공수, 근거 강도를 점수화한다.",
      "상위 3건을 각 1주 테스트 기간과 함께 팟에 넘긴다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "activation-instrument",
      "outcome-review"
    ]
  },
  {
    "id": "weekly-pod-review",
    "phase": 3,
    "start": 5,
    "end": 90,
    "kind": "monitoring",
    "en": "Weekly 30-minute review: funnel dashboard, open incidents, newest customer quotes, and the status of everything the pod shipped.",
    "ko": "주간 30분 리뷰: 퍼널 대시보드, 열린 인시던트, 최신 고객 인용문, 팟이 출시한 것들의 상태를 한 번에 본다.",
    "channels": [
      "slack",
      "analytics"
    ],
    "steps": [
      "Refresh the funnel snapshot and the incident list before the meeting.",
      "Log one decision and one next action per shipped change."
    ],
    "stepsKo": [
      "회의 전에 퍼널 스냅샷과 인시던트 목록을 갱신한다.",
      "출시한 변경마다 결정 1개와 다음 행동 1개를 기록한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "monthly-rerank",
    "phase": 3,
    "start": 30,
    "end": 90,
    "kind": "analytics",
    "en": "Monthly loop: re-rank the IDP & RPA opportunity list with new usage data, field feedback and AI-tool output, and rewrite the proposals that fell.",
    "ko": "월간 루프: 새 사용 데이터, 필드 피드백, AI 도구 산출물로 IDP·RPA 기회 목록의 순위를 다시 매기고, 순위가 빠진 제안서를 고쳐 쓴다.",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Re-score the open problems with the latest data.",
      "Update or retire proposals and share what changed with stakeholders."
    ],
    "stepsKo": [
      "열린 문제들을 최신 데이터로 다시 채점한다.",
      "제안서를 갱신하거나 폐기하고 바뀐 내용을 이해관계자와 공유한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "feedback-scorecard"
    ],
    "repeatEvery": 30
  }
];

const roadmapVersion = "20261221-camunda-v2";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'camunda-growth-strategy-v1';
    const revisionKey = 'camunda-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Day-1 orientation. Experience the IDP & RPA pod's own product the way a customer would, so every later proposal is grounded in the real trial path.",
    "briefKo": "1일차 오리엔테이션. 고객 입장에서 IDP·RPA 팟이 만드는 제품을 직접 써 봐서, 이후 모든 제안이 실제 체험 경로에 근거하게 한다.",
    "kpi": "Trial account active; 1 IDP extraction template published from Camunda Hub; 1 RPA script run.",
    "kpiKo": "트라이얼 계정 활성화, 캠운다 허브에서 IDP 추출 템플릿 1개 게시, RPA 스크립트 1회 실행.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "build-loop-setup": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Stand up the AI-assisted workflow the posting expects: spec to prototype to production-ready code, with review instead of blind acceptance.",
    "briefKo": "공고가 요구하는 AI 활용 루프를 세운다. 스펙에서 프로토타입, 프로덕션 수준 코드까지 가되 그대로 받아들이지 않고 리뷰한다.",
    "kpi": "One idea moves from written spec to a staging preview in under 5 working days.",
    "kpiKo": "서면 스펙에서 스테이징 프리뷰까지 5 영업일 이내 도달.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "funnel-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define the five IDP & RPA adoption steps and freeze a day-1 baseline snapshot before anything ships.",
    "briefKo": "IDP·RPA 도입 5단계를 정의하고, 아무것도 출시하기 전에 1일차 기준선 스냅샷을 고정한다.",
    "kpi": "Baseline snapshot for 5 funnel steps; event dictionary with names and properties documented.",
    "kpiKo": "퍼널 5단계 기준선 스냅샷, 이벤트 이름·속성을 담은 이벤트 사전 문서화.",
    "gate": "Go/no-go: event dictionary agreed with data owners before new IDP instrumentation ships.",
    "gateKo": "판정: 새 IDP 계측을 배포하기 전에 데이터 담당자와 이벤트 사전 합의.",
    "url": "/"
  },
  "customer-calls": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Talk to customers, support and customer success about how IDP is used and where it breaks, and turn the calls into coded failure themes.",
    "briefKo": "고객·지원·CS와 IDP 사용처와 실패 지점을 이야기하고, 통화 내용을 실패 테마로 코딩한다.",
    "kpi": "10 interviews coded into a ranked list of failure themes with verbatim quotes.",
    "kpiKo": "인터뷰 10건을 원문 인용과 함께 실패 테마 순위 목록으로 코딩.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "feedback-scorecard": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Merge customer input, usage data and field feedback into one scored opportunity list the pod can actually prioritize from.",
    "briefKo": "고객 입력, 사용 데이터, 필드 피드백을 팟이 실제로 우선순위를 정할 수 있는 하나의 점수 목록으로 합친다.",
    "kpi": "One ranked list of 15 problems, each with an evidence link.",
    "kpiKo": "근거 링크가 붙은 문제 15개 순위 목록 1부.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "incident-traces": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Trace 10 customer incidents across Hub, connectors and the customer's deployed process and write down where context is lost.",
    "briefKo": "고객 인시던트 10건을 허브, 커넥터, 고객 배포 프로세스까지 추적하며 맥락이 끊기는 지점을 기록한다.",
    "kpi": "10 incidents traced end to end; top 3 recurring root causes documented with a trace playbook.",
    "kpiKo": "인시던트 10건 끝까지 추적, 반복 근본 원인 상위 3개와 추적 플레이북 문서화.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "prototype-ship": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Take the approved proposal from sketch to a working, flagged IDP experience change, reading errors and tracing issues far enough to give the pod useful context.",
    "briefKo": "승인된 제안을 스케치에서 플래그가 걸린 동작하는 IDP 경험 변경으로 끌어올리고, 오류를 추적해 팟에 쓸 만한 맥락을 제공한다.",
    "kpi": "Prototype live behind a flag and used in a real process by 5 design partner accounts.",
    "kpiKo": "플래그 뒤 프로토타입 라이브, 디자인 파트너 5개 계정이 실제 프로세스에서 사용.",
    "gate": "Go/no-go: prototype passes the extraction quality gate and 5 design partners complete the task unaided.",
    "gateKo": "판정: 추출 품질 기준 통과, 디자인 파트너 5곳이 도움 없이 과업 완료.",
    "url": "/"
  },
  "competitor-teardown": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "See how IDP and RPA vendors frame extraction quality, testing and trust, and note where Camunda IDP & RPA wins or loses.",
    "briefKo": "IDP·RPA 벤더들이 추출 품질·테스팅·신뢰를 어떻게 프레이밍하는지 보고 캠운다의 강점과 약점을 정리한다.",
    "kpi": "1-page teardown of 3-5 vendors with a list of proof gaps to close.",
    "kpiKo": "벤더 3~5곳 1페이지 분석과 메워야 할 증거 갭 목록.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "docs-release-notes": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Ship the written half of the change: docs page, release note and an in-product entry, in the same words the UI uses.",
    "briefKo": "변경의 문서 절반을 출시한다. UI와 같은 용어로 쓴 문서 페이지, 릴리스 노트, 제품 내 진입점.",
    "kpi": "Docs page, release note and in-product entry live on the ship date.",
    "kpiKo": "출시일 당일 문서 페이지, 릴리스 노트, 제품 내 진입점 공개.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "extraction-bakeoff": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Compare model and prompt choices on a labelled invoice set so extraction quality, latency and cost are decided with numbers, not opinions.",
    "briefKo": "라벨링된 인보이스 세트로 모델·프롬프트 선택을 비교해 추출 품질, 지연, 비용을 숫자로 결정한다.",
    "kpi": "Accuracy, latency and cost per 100 documents for each option; one recommended default per document type.",
    "kpiKo": "옵션별 정확도·지연·100건당 비용, 문서 유형별 권장 기본값 1개.",
    "gate": "Ship gate: chosen option must beat the current default on field accuracy without raising cost per 100 documents.",
    "gateKo": "출시 기준: 필드 정확도에서 현재 기본값을 이기고 100건당 비용은 오르지 않아야 함.",
    "url": "/market-research/competitors"
  },
  "demo-video": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Record one 3-minute walkthrough of the prototype showing the document-to-published-template path and the human review point.",
    "briefKo": "문서에서 게시된 템플릿까지 가는 경로와 사람 검토 지점을 보여주는 3분 워크스루 1편을 녹화한다.",
    "kpi": "Video published with the docs page; 50% average view-through on the first 200 plays.",
    "kpiKo": "문서 페이지와 함께 영상 공개, 첫 200회 재생에서 평균 시청 지속률 50%.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "problem-proposals": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the top scored problems into short written proposals with scope, prototype sketch and success measure, to align early with other builders and product strategy.",
    "briefKo": "점수 상위 문제를 범위, 프로토타입 스케치, 성공 지표가 담긴 짧은 서면 제안으로 바꿔 다른 빌더·제품 전략과 일찍 정렬한다.",
    "kpi": "3 proposals reviewed; 1 approved to prototype.",
    "kpiKo": "제안서 3장 리뷰 완료, 그중 1건 프로토타입 승인.",
    "gate": "Go/no-go: at least one proposal approved by other builders and product strategy to start building.",
    "gateKo": "판정: 다른 빌더와 제품 전략이 승인한 제안이 1건 이상 있어야 구현 착수.",
    "url": "/market-research/opportunities"
  },
  "activation-instrument": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Instrument the template-publish funnel end to end so time-to-first-published-template and extraction correction rate can be read by cohort.",
    "briefKo": "템플릿 게시 퍼널을 끝까지 계측해 첫 템플릿 게시까지 걸린 시간과 추출 수정률을 코호트별로 읽을 수 있게 한다.",
    "kpi": "Dashboard shows time-to-first-published-template by signup week and extraction correction rate.",
    "kpiKo": "가입 주차별 첫 템플릿 게시까지 걸린 시간과 추출 수정률을 보여주는 대시보드.",
    "gate": "Data QA: events match the baseline definitions before any result is quoted.",
    "gateKo": "데이터 QA: 어떤 수치를 인용하기 전에 이벤트가 기준선 정의와 일치하는지 확인.",
    "url": "/"
  },
  "design-partner-loop": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Create a recurring monthly loop with 5 design partner accounts that reviews extraction quality and returns concrete failures to the pod.",
    "briefKo": "디자인 파트너 5개 계정과 매달 추출 품질을 리뷰하고 구체적 실패 사례를 팟에 돌려주는 반복 루프를 만든다.",
    "kpi": "5 design partners active; monthly review completed 2 months in a row.",
    "kpiKo": "디자인 파트너 5곳 활성, 월간 리뷰 2개월 연속 완료.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "template-usability-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Watch 5 customers upload a document, build an extraction template in Camunda Hub, publish it and use it in a process.",
    "briefKo": "고객 5명이 문서를 올리고 캠운다 허브에서 추출 템플릿을 만들어 게시하고 프로세스에서 쓰는 과정을 지켜본다.",
    "kpi": "Task success rate, time to publish and a ranked fix list from 5 sessions.",
    "kpiKo": "세션 5건의 과업 성공률, 게시까지 걸린 시간, 우선순위 수정 목록.",
    "gate": "Stop line: if fewer than 3 of 5 publish unaided, the next iteration fixes the template flow before any new scope.",
    "gateKo": "중단선: 5명 중 3명 미만이 도움 없이 게시하면 새 범위보다 템플릿 흐름 수정을 먼저.",
    "url": "/market-research/opportunities"
  },
  "ai-search-brief": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Match IDP and RPA search demand with existing Camunda docs and landing pages, and list the questions no Camunda page answers.",
    "briefKo": "IDP·RPA 검색 수요를 캠운다의 기존 문서·랜딩 페이지와 맞춰 보고, 캠운다 페이지가 답하지 못하는 질문을 정리한다.",
    "kpi": "Top 20 demand gaps ranked, owned and linked to a docs page or proposal.",
    "kpiKo": "수요 갭 상위 20개 순위화, 담당 지정, 문서 페이지나 제안서에 연결.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "outcome-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Hold the pod to real outcomes: compare the post-ship cohort with the day-1 baseline and make adjust, keep or kill calls.",
    "briefKo": "팟을 실제 성과에 묶어 둔다. 출시 후 코호트를 1일차 기준선과 비교하고 조정·유지·중단을 결정한다.",
    "kpi": "One outcome memo with adjust, keep or kill decisions for every shipped change.",
    "kpiKo": "출시한 모든 변경에 대해 조정·유지·중단 결정을 담은 성과 메모 1장.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "experiment-backlog": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Convert the gaps into 3 ranked growth experiments for IDP and RPA, each with a hypothesis, one metric and a stop condition.",
    "briefKo": "발견한 갭을 가설, 단일 지표, 중단 조건이 붙은 IDP·RPA 성장 실험 3건으로 바꾼다.",
    "kpi": "3 experiments approved with a named owner and a metric.",
    "kpiKo": "담당자와 지표가 지정된 실험 3건 승인.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "weekly-pod-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A recurring 30-minute review that keeps the funnel, open incidents and shipped changes in one place every week.",
    "briefKo": "퍼널, 열린 인시던트, 출시한 변경을 매주 한자리에서 보는 반복 30분 리뷰.",
    "kpi": "Review held every week; every shipped change has a status and a next action.",
    "kpiKo": "매주 리뷰 진행, 출시한 모든 변경에 상태와 다음 행동 기록.",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "monthly-rerank": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A recurring monthly pass that re-ranks the opportunity list with new data and field feedback and refreshes the written proposals.",
    "briefKo": "새 데이터와 현장 피드백으로 기회 목록 순위를 다시 매기고 서면 제안서를 갱신하는 월간 반복 작업.",
    "kpi": "Ranked list refreshed monthly; every priority change has a one-line reason.",
    "kpiKo": "매달 순위 목록 갱신, 모든 순위 변동에 한 줄 사유 기록.",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  }
};
