type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "problem-to-proposal",
    "name": [
      "Problem to proposal",
      "문제 발굴에서 제안까지"
    ],
    "steps": [
      "Collect customer calls, usage data and field feedback, score the problems, and write a one-page proposal with a prototype sketch and success measure. Review the proposal with the other builders and product strategy and record the decision (approve, park or drop).",
      "문제 신호를 고객 통화, 사용 데이터, 필드 피드백에서 모아 점수화하고, 프로토타입 스케치와 성공 지표가 담긴 1페이지 제안서를 쓴다. 다른 빌더와 제품 전략과 리뷰하고 승인·보류·폐기 결정을 기록한다."
    ],
    "measurement": [
      "Proposal cycle time and share of proposals approved to prototype.",
      "제안 소요 기간과 프로토타입 승인 비율."
    ],
    "channels": [
      "analytics",
      "docs",
      "slack"
    ]
  },
  {
    "id": "incident-trace",
    "name": [
      "Incident trace loop",
      "인시던트 추적 루프"
    ],
    "steps": [
      "Take a customer incident and trace it across Camunda Hub, the connectors and the deployed process of the customer until the root cause is clear. Log the root cause, the context gap and the follow-up change, then feed it into the scored opportunity list.",
      "고객 인시던트를 캠운다 허브, 커넥터, 고객이 배포한 프로세스까지 추적해 근본 원인을 찾는다. 근본 원인, 맥락 공백, 후속 변경을 기록하고 점수화된 기회 목록에 넣는다."
    ],
    "measurement": [
      "Incidents traced per week and time from report to root cause.",
      "주당 추적 인시던트 수와 신고에서 근본 원인까지 걸린 시간."
    ],
    "channels": [
      "product",
      "slack"
    ]
  },
  {
    "id": "extraction-eval",
    "name": [
      "Extraction quality eval",
      "추출 품질 평가"
    ],
    "steps": [
      "Run the candidate model and prompt on the labelled golden set and score field-level accuracy, latency and cost. Compare the result with the current default and publish the table before any extraction change ships.",
      "라벨링된 골든 세트에 후보 모델·프롬프트를 돌려 필드 단위 정확도, 지연, 비용을 채점한다. 현재 기본값과 비교해 표를 공유한 뒤에만 추출 변경을 출시한다."
    ],
    "measurement": [
      "Field-level accuracy, latency and cost per 100 documents per option.",
      "옵션별 필드 정확도, 지연 시간, 100건당 비용."
    ],
    "channels": [
      "product",
      "claude",
      "analytics"
    ]
  },
  {
    "id": "ship-to-docs",
    "name": [
      "Ship, document, demo",
      "출시·문서·데모"
    ],
    "steps": [
      "Move the change from prototype to flagged release, then ship the docs page, release note, in-product entry and a 3-minute demo video together. Check the wording against the UI and support, and log the ship date in the outcome review.",
      "변경을 프로토타입에서 플래그 걸린 릴리스로 옮기고, 문서 페이지, 릴리스 노트, 제품 내 진입점, 3분 데모 영상을 함께 출시한다. 문구를 UI·지원팀과 맞추고 출시일을 성과 리뷰에 기록한다."
    ],
    "measurement": [
      "Time-to-first-published-template for new cohorts and docs page views on the IDP/RPA pages.",
      "신규 코호트의 첫 템플릿 게시까지 걸린 시간과 IDP·RPA 문서 페이지 조회수."
    ],
    "channels": [
      "github",
      "docs",
      "youtube"
    ]
  },
  {
    "id": "outcome-review",
    "name": [
      "Weekly outcome review",
      "주간 성과 리뷰"
    ],
    "steps": [
      "Every week, refresh the funnel dashboard, open incidents and newest customer quotes, then review what shipped against the baseline. Every month, re-rank the opportunity list with the new data and update or retire the written proposals.",
      "매주 퍼널 대시보드, 열린 인시던트, 최신 고객 인용문을 갱신하고 출시한 것을 기준선과 비교한다. 매달 새 데이터로 기회 목록 순위를 다시 매기고 서면 제안서를 갱신하거나 폐기한다."
    ],
    "measurement": [
      "Time-to-first-published-template, extraction correction rate, documents processed, RPA script runs.",
      "첫 템플릿 게시까지 걸린 시간, 추출 수정률, 처리 문서량, RPA 스크립트 실행 수."
    ],
    "channels": [
      "analytics",
      "slack"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "customer-calls": "problem-to-proposal",
  "competitor-teardown": "problem-to-proposal",
  "problem-proposals": "problem-to-proposal",
  "design-partner-loop": "problem-to-proposal",
  "ai-search-brief": "problem-to-proposal",
  "incident-traces": "incident-trace",
  "extraction-bakeoff": "extraction-eval",
  "build-loop-setup": "ship-to-docs",
  "prototype-ship": "ship-to-docs",
  "docs-release-notes": "ship-to-docs",
  "demo-video": "ship-to-docs",
  "template-usability-test": "ship-to-docs",
  "funnel-baseline": "outcome-review",
  "feedback-scorecard": "outcome-review",
  "activation-instrument": "outcome-review",
  "outcome-review": "outcome-review",
  "experiment-backlog": "outcome-review",
  "weekly-pod-review": "outcome-review",
  "monthly-rerank": "outcome-review"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
