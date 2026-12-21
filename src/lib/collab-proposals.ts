import type {Entry} from './types';

// Draft outreach ideas for Creator Scout. Every line proposes something to make with a creator;
// none of them describes finished or past work. The English topic names match the scoring groups.
const creatorProposals:Record<string,{en:string;ko:string}>={
  "UC2ojq-nuP8ceeHqiroeKhBA": {"en":"Build an AI agent workflow on camera, with a human approval step before the agent acts.","ko":"AI 에이전트가 행동하기 전에 사람 승인 단계를 넣은 에이전트 워크플로를 카메라 앞에서 만듭니다."}, // Nate Herk | AI Automation
  "UCbo-KbSjJDG6JWQ_MTZ_rNA": {"en":"Film a tutorial that connects an n8n agent to a BPMN process as a service task.","ko":"n8n 에이전트를 BPMN 프로세스의 서비스 태스크로 연결하는 튜토리얼을 촬영합니다."}, // Nick Saraev
  "UCH_Wi8MidUKGlQvep9T7t4g": {"en":"Record a Spring Boot series that turns an AI agent into a process worker.","ko":"AI 에이전트를 프로세스 워커로 만드는 Spring Boot 시리즈를 녹화합니다."}, // EmbarkX | Real Engineering | Faisal Memon
  "UCORuRdpN2QTCKnsuEaeK-kQ": {"en":"Create a step-by-step guide to orchestrating multi-agent AI in Java with BPMN.","ko":"BPMN으로 Java 멀티 에이전트 AI를 오케스트레이션하는 단계별 가이드를 제작합니다."}, // Java Techie
  "UC59K-uG2A5ogwIrHw4bmlEg": {"en":"Live-code a BPMN process in Java that calls an LLM agent and handles its retries.","ko":"LLM 에이전트를 호출하고 재시도를 처리하는 BPMN 프로세스를 Java로 라이브 코딩합니다."}, // Telusko
  "UC2KfmYEM4KCuA1ZurravgYw": {"en":"Film a backend architecture walkthrough showing where a workflow engine fits in microservices.","ko":"마이크로서비스에서 워크플로 엔진이 들어가는 자리를 보여 주는 백엔드 아키텍처 워크스루를 촬영합니다."}, // Amigoscode
  "UCxp8a-1M42zS_RSWfB3_diA": {"en":"Record a BA session turning an as-is process map into an executable BPMN workflow.","ko":"AS-IS 프로세스 맵을 실행 가능한 BPMN 워크플로로 옮기는 BA 세션을 녹화합니다."}, // Stefano - The Agile Business Analyst
  "UCZgt6AzoyjslHTC9dz0UoTw": {"en":"Produce a system design explainer on durable execution in event-driven architecture.","ko":"이벤트 기반 아키텍처에서 영속 실행이 어떻게 동작하는지 시스템 디자인 해설 영상을 만듭니다."}, // ByteByteGo
};
const topicProposals:Record<string,{en:string;ko:string}>={
  "BPMN & Process Modeling": {"en":"Model one of your real processes live in Camunda Modeler, then deploy and run it.","ko":"실제 프로세스 하나를 Camunda Modeler로 라이브 모델링하고 배포해 실행까지 보여 줍니다."},
  "Workflow Orchestration & Process Automation": {"en":"Build a real workflow with Zeebe, wire a Java worker, and show it running end to end.","ko":"Zeebe로 실제 워크플로를 만들고 Java 워커를 연결해 엔드투엔드로 실행해 봅니다."},
  "Java & Spring Boot Development": {"en":"Record a Spring Boot + Camunda 8 tutorial: expose a process API, add job workers, and test the flow.","ko":"Spring Boot + Camunda 8 튜토리얼을 녹화합니다: 프로세스 API를 열고 잡 워커를 붙여 흐름을 테스트합니다."},
  "AI Agents & Workflow Automation": {"en":"Wrap an LLM agent as a Camunda 8 service task and add human approval, retries, and audit.","ko":"LLM 에이전트를 Camunda 8 서비스 태스크로 감싸고 사람 승인, 재시도, 감사 로그를 붙입니다."},
  "Business Analysis & Process Improvement": {"en":"Take an as-is process map and show how it becomes an executable BPMN workflow.","ko":"AS-IS 프로세스 맵이 실행 가능한 BPMN 워크플로가 되는 과정을 보여 줍니다."},
  "Process Mining & Process Intelligence": {"en":"Replay mined process data and close the loop with a Camunda automation.","ko":"마이닝한 프로세스 데이터를 재생하고 Camunda 자동화로 루프를 닫는 콘텐츠를 만듭니다."},
  "Digital Transformation & Low-Code Automation": {"en":"Show how Power Automate or RPA flows map onto a Camunda orchestration layer.","ko":"Power Automate나 RPA 플로우를 Camunda 오케스트레이션 레이어로 옮기는 방법을 보여 줍니다."},
  "Software Architecture & System Design": {"en":"Explain where a durable workflow engine fits in an event-driven system: sagas, compensation, idempotency.","ko":"이벤트 기반 시스템에서 영속 워크플로 엔진이 들어갈 자리(사가, 보상, 멱등성)를 짚어 봅니다."},
};
const defaultProposal={en:'We would like to discuss a piece of content to make together.',ko:'함께 만들 콘텐츠를 논의하고 싶습니다.'};

export function collabProposal(e:Entry,categoryEn:string,ko:boolean):string{
 const pick=creatorProposals[e.fields.channelId||'']||topicProposals[categoryEn]||defaultProposal;
 return ko?pick.ko:pick.en;
}
export const outreachProposal={
 en:(name:string,brand:string,idea:string)=>`Hi ${name}, we would love to explore a creator collaboration with ${brand}. Proposal: ${idea} Please let us know your availability and collaboration terms.`,
 ko:(name:string,brand:string,idea:string)=>`안녕하세요, ${name}님. ${brand}의 크리에이터 협업을 제안드립니다. 제안: ${idea} 진행 가능 여부와 협업 조건을 알려주시면 감사하겠습니다.`,
};
export const proposalCreatorIds=Object.keys(creatorProposals);
