import type {Entry} from './types';

// Creator Scout scoring for the workspace (creator records with scoutProgram = "camunda").
// Inputs are public data stored on the creator record plus its child `video` evidence rows.
// Unknown values stay unknown and are never scored.
export const perksProgram='camunda';
export const perksVersion='camunda-kol-v1';
const weights=[30,25,20,15,10];
const day=86400000;
const sampleWindow=270; // days of uploads used as evidence, counted back from the collection date
const activityWindow=90;

// Priority order: each upload counts for the first group it matches.
const groups=[
  ["BPMN·프로세스 모델링","BPMN & Process Modeling",/bpmn|process model\w*|process mapping|process maps?\b|process diagrams?|decision model|\bdmn\b|gateways?\b|process design|diagrams?\b|flowcharts?/i,"BPMN 모델링 빌드얼롱: 스폰서의 실제 프로세스 하나를 Camunda Modeler로 라이브 모델링하고, 다이어그램을 배포해 실행까지 보여주는 영상.","BPMN modeling build-along: model one of the sponsor's real processes live in Camunda Modeler, then deploy the diagram and run it.","core"],
  ["워크플로 오케스트레이션·프로세스 자동화","Workflow Orchestration & Process Automation",/camunda|zeebe|workflow engine|process orchestrat\w*|workflow orchestrat\w*|process automation|workflow automation|business process management|\bbpm\b|process engine|workflow management|orchestrat\w*/i,"Camunda 8 핸즈온 시리즈: Zeebe로 실제 워크플로를 만들고 Java 워커를 연결해 엔드투엔드로 실행되는 모습을 보여줍니다.","Hands-on Camunda 8 series: build a real workflow with Zeebe, wire a Java worker, and show it running end to end.","core"],
  ["Java·Spring Boot 개발","Java & Spring Boot Development",/\bjava\b|spring boot|spring ai|spring framework|microservices?|\bjvm\b|hibernate|maven|gradle|spring data|spring security/i,"Spring Boot + Camunda 8 튜토리얼: 프로세스 API를 열고 잡 워커를 붙여 전체 흐름을 테스트합니다.","Spring Boot + Camunda 8 tutorial: expose a process API, add job workers, and test the full flow.","strong"],
  ["AI 에이전트·노코드 자동화","AI Agents & Workflow Automation",/ai agents?|agentic|\bn8n\b|claude code|ai automation|automation agency|zapier|make\.com|ai workflow|\bmcp\b|llm|chatgpt|claude|gemini|openai/i,"에이전트 오케스트레이션 빌드얼롱: LLM 에이전트를 Camunda 8 서비스 태스크로 감싸고 사람 승인·재시도·감사 로그를 붙입니다.","Agent orchestration build-along: wrap an LLM agent as a Camunda 8 service task and add human approval, retries and audit.","strong"],
  ["비즈니스 분석·프로세스 개선","Business Analysis & Process Improvement",/business analyst|business analysis|requirements?\b|\bsop\b|process improvement|lean\b|six sigma|operations|systemiz\w*|delegat\w*|process consultant|process documentation|project management|project manager|stakeholders?|project planning|project delivery/i,"프로세스 맵에서 자동화로: BA가 정리한 AS-IS 프로세스가 실행 가능한 BPMN 워크플로가 되는 과정을 보여줍니다.","From process map to automation: take a BA's as-is process and show how it becomes an executable BPMN workflow.","adjacent"],
  ["프로세스 마이닝·인텔리전스","Process Mining & Process Intelligence",/process mining|process intelligence|celonis|process discovery|task mining|process analytics|process copilot/i,"프로세스 마이닝에서 오케스트레이션으로: 마이닝한 프로세스 데이터를 재생하고 Camunda 자동화로 루프를 닫는 콘텐츠.","Process mining to orchestration: replay mined process data and close the loop with a Camunda automation.","adjacent"],
  ["디지털 전환·로우코드 자동화","Digital Transformation & Low-Code Automation",/digital transformation|\berp\b|\bsap\b|dynamics 365|power automate|power apps|power platform|copilot studio|low-code|\brpa\b|uipath|business automation|automation platform/i,"공존 설명 영상: 기업의 Power Automate·RPA 플로우를 Camunda 오케스트레이션 레이어로 어떻게 옮기는지 보여줍니다.","Coexistence explainer: show how a company's Power Automate or RPA flows map onto a Camunda orchestration layer.","adjacent"],
  ["소프트웨어 아키텍처·시스템 설계","Software Architecture & System Design",/architecture|system design|event-driven|distributed|scalab\w*|\bapis?\b|backend|decoupl\w*|cqrs|domain-driven|resilien\w*|multi-tenant/i,"아키텍처 해설: 이벤트 기반 시스템에서 영속 워크플로 엔진(사가·보상·멱등성)이 들어갈 자리를 짚어봅니다.","Architecture teardown: where a durable workflow engine fits in an event-driven system (sagas, compensation, idempotency).","adjacent"],
] as const;
type Group=typeof groups[number];
const strength=(g:Group):number=>g[5]==='core'?15:g[5]==='strong'?12:10;
const direct=/camunda|zeebe\b|c8run/i;
const competitor=/servicenow|appian|pega|uipath|power automate|power apps|power platform|copilot studio|microsoft|temporal|flowable|activiti|bizagi|nintex|kissflow|processmaker|newgen|ibm|sap|signavio|celonis|n8n|zapier|make\.com|mulesoft|airflow|salesforce|oracle/i;

const paid=/#ad\b|#sponsored|paid partnership|paid promotion|sponsored by|thanks to .{0,40} for (?:sponsoring|the support)|brought to you by|제공|협찬|광고/i;
const format=/review|tutorial|walkthrough|comparison|\bvs\b|best \d|top \d|\d+ (?:ai |new )?(?:tools|apps)|how (?:to|i)|setup|guide|tested|trying|worth it|demo|roundup|stack|perks?|credits?|deals?|tips|prompts| 튜토리얼|사용법|活用|おすすめ|レビュー/i;
const platformBase:Record<string,number>={Substack:14,Podcast:14,Newsletter:14,Instagram:12,TikTok:12,Threads:11};

const coreMarkets=new Set(['US','CA','GB','AU','NZ','IE']);
const countryNames:Record<string,[string,string]>={US:['United States','미국'],CA:['Canada','캐나다'],GB:['United Kingdom','영국'],AU:['Australia','호주'],NZ:['New Zealand','뉴질랜드'],IE:['Ireland','아일랜드'],DE:['Germany','독일'],AT:['Austria','오스트리아'],CH:['Switzerland','스위스'],NL:['Netherlands','네덜란드'],BE:['Belgium','벨기에'],FR:['France','프랑스'],ES:['Spain','스페인'],IT:['Italy','이탈리아'],PT:['Portugal','포르투갈'],SE:['Sweden','스웨덴'],NO:['Norway','노르웨이'],DK:['Denmark','덴마크'],FI:['Finland','핀란드'],PL:['Poland','폴란드'],CZ:['Czechia','체코'],HU:['Hungary','헝가리'],RO:['Romania','루마니아'],UA:['Ukraine','우크라이나'],TR:['Turkey','튀르키예'],IL:['Israel','이스라엘'],AE:['United Arab Emirates','아랍에미리트'],SA:['Saudi Arabia','사우디아라비아'],EG:['Egypt','이집트'],ZA:['South Africa','남아프리카공화국'],NG:['Nigeria','나이지리아'],KE:['Kenya','케냐'],IN:['India','인도'],PK:['Pakistan','파키스탄'],BD:['Bangladesh','방글라데시'],LK:['Sri Lanka','스리랑카'],SG:['Singapore','싱가포르'],MY:['Malaysia','말레이시아'],PH:['Philippines','필리핀'],ID:['Indonesia','인도네시아'],VN:['Vietnam','베트남'],TH:['Thailand','태국'],JP:['Japan','일본'],KR:['South Korea','한국'],TW:['Taiwan','대만'],HK:['Hong Kong','홍콩'],CN:['China','중국'],MX:['Mexico','멕시코'],BR:['Brazil','브라질'],AR:['Argentina','아르헨티나'],CL:['Chile','칠레'],CO:['Colombia','콜롬비아'],PE:['Peru','페루'],RU:['Russia','러시아'],LT:['Lithuania','리투아니아'],EE:['Estonia','에스토니아'],MA:['Morocco','모로코'],GH:['Ghana','가나'],NP:['Nepal','네팔'],MM:['Myanmar','미얀마'],QA:['Qatar','카타르'],KZ:['Kazakhstan','카자흐스탄'],GE:['Georgia','조지아'],AZ:['Azerbaijan','아제르바이잔'],RS:['Serbia','세르비아'],BG:['Bulgaria','불가리아'],HR:['Croatia','크로아티아'],SK:['Slovakia','슬로바키아'],SI:['Slovenia','슬로베니아'],GR:['Greece','그리스'],LU:['Luxembourg','룩셈부르크'],IS:['Iceland','아이슬란드'],MT:['Malta','몰타'],CY:['Cyprus','키프로스']};
export function countryName(code:string,ko=false){const n=countryNames[code];return n?n[ko?1:0]:'';}

const numeric=(s?:string)=>s!=null&&s.trim()!==''&&Number.isFinite(+s)&&+s>=0?+s:null;
const round=(n:number)=>Math.round(n);
const validUrl=(s?:string)=>{try{const u=new URL(s||'');return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password}catch{return false}};
const median=(a:number[])=>{const s=[...a].sort((x,y)=>x-y),i=Math.floor(s.length/2);return s.length?(s.length%2?s[i]:(s[i-1]+s[i])/2):null;};
const text=(v:Entry)=>[v.fields.name,v.fields.description].filter(Boolean).join(' ');
const groupFor=(t:string)=>groups.find(g=>g[2].test(t));
const lastOf=(v:Entry[])=>v.map(x=>x.fields.published).filter(x=>Number.isFinite(Date.parse(x))).sort().at(-1)||'';

export function evaluatePerks(e:Entry,videos:Entry[],now=Date.now(),linked:Entry[]=[]){
 const f=e.fields;
 const anchor=Date.parse(f.collectedAt||'');
 const ref=Number.isFinite(anchor)?anchor:now;
 const subs=numeric(f.subscribers);
 const own=[...new Map(videos.filter(v=>v.parent===e.id&&!v.deleted&&validUrl(v.fields.url)&&v.fields.name).map(v=>[v.fields.sourceId||v.fields.url,v])).values()];
 const all=[...own,...linked.filter(v=>!v.deleted&&validUrl(v.fields.url)&&v.fields.name)];
 const dated=all.filter(v=>{const t=Date.parse(v.fields.published);return Number.isFinite(t)&&t<=ref&&t>=ref-sampleWindow*day;});
 const history=all.filter(v=>direct.test(text(v)));
 const sponsorship=history.filter(v=>/^yes$/i.test(v.fields.sponsored||'')||paid.test(text(v)));
 const recentPaid=sponsorship.some(v=>{const t=Date.parse(v.fields.published);return !Number.isFinite(t)||t>=ref-365*day;});
 const cap=sponsorship.length?(recentPaid?39:49):history.length?59:100;
 const titles=dated.map(v=>v.fields.name);
 const descriptions=dated.map(v=>(v.fields.description||'').slice(0,200));
 const hit=titles.map((t,i)=>{const g=groupFor(t+' '+descriptions[i]);return g?groups.indexOf(g):-1;});
 const counts=groups.map((_,i)=>hit.filter(h=>h===i).length);
 const top=counts.reduce((best,n,i)=>n>counts[best]?i:best,0);
 const bio=[f.biography,f.keywords,''].filter(Boolean).join(' ');
 const bioGroup=groupFor(bio);
 const curated=groups.find(g=>g[1]===f.category);
 const g=counts[top]>0?groups[top]:bioGroup||curated||groups[groups.length-1];
 const evidence=counts[top]>0;
 const relevant=counts.reduce((s,n)=>s+n,0);
 const tutorials=hit.reduce((s,h,i)=>s+(h>=0&&format.test(titles[i])?1:0),0);
 const dealContent=dated.some(v=>competitor.test(text(v)));
 const marketPts=coreMarkets.has(f.market)?4:f.market==='KR'?3:countryNames[f.market]?2:0;
 // Target fit: category strength + verified share of relevant uploads + core market.
 const target=Math.min(30,strength(g)+(evidence?Math.round(8*counts[top]/Math.max(1,titles.length))+Math.min(4,counts[top]):bioGroup?6:curated?4:0)+marketPts);
 // Content influence: median views of sampled uploads, or audience size when per-post views are not public.
 const samples=dated.filter(v=>v.fields.contentType!=='Livestream'&&numeric(v.fields.views)!==null).sort((a,b)=>Date.parse(b.fields.published)-Date.parse(a.fields.published)).slice(0,12);
 const vals=samples.map(v=>numeric(v.fields.views)!);
 const n=vals.length,md=median(vals),avg=n?round(vals.reduce((a,b)=>a+b,0)/n):null;
 const fromViews=n>=3&&md!==null;
 // Shorts lockups publish view counts but no dates; used only when dated long-form samples are insufficient and labelled as approximate.
 const shortsMedian=numeric(f.shortsMedianViews);
 const useShorts=!fromViews&&shortsMedian!==null&&shortsMedian>0;
 const byViews=fromViews||useShorts;
 const m=byViews?(fromViews?md:shortsMedian):subs;
 const reach=m===null?null:m>=1e6?15:m>=5e5?13:m>=1e5?11:m>=3e4?8:m>=1e4?6:m>=3e3?4:m>=1e3?2:m>0?1:0;
 const proxy=numeric(f.engagementRatio);
 let ratioPts=0,samplePts=0;
 if(fromViews){const r=md>=300&&subs!==null&&subs>=1000?md/subs:null;ratioPts=r===null?0:r>=.5?6:r>=.2?5:r>=.1?4:r>=.05?3:r>=.02?2:r>0?1:0;samplePts=n>=10?4:n>=5?3:2;}
 else if(useShorts){const r=subs!==null&&subs>0?shortsMedian/subs:null;ratioPts=r===null?0:r>=.5?6:r>=.2?5:r>=.1?4:r>=.05?3:r>=.02?2:r>0?1:0;const sn=numeric(f.shortsSample)||0;samplePts=sn>=10?4:sn>=5?3:2;}
 else if(proxy!==null&&m!==null){ratioPts=proxy>=.5?3:proxy>=.2?2:proxy>0?1:0;}
 const influence=reach===null?null:Math.min(25,reach+ratioPts+samplePts);
 // Use-case fit: review, tutorial and deal formats in recent uploads; profile positioning otherwise.
 const use=evidence?Math.min(20,(strength(g)>=15?7:6)+Math.min(10,tutorials*4)+Math.min(3,relevant)+(dealContent?4:0)):Math.min(15,(platformBase[f.platform]??8)+(format.test(bio)?3:0));
 // Execution readiness: public contact, recent activity, public rate.
 const last=lastOf(dated)||(Date.parse(f.lastPublished||'')<=ref?f.lastPublished||'':'');
 const contact=!!(f.contact||f.email||f.contactAvailable||f.bioContactAvailable||/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(f.biography||''));
 const active=!!(last&&Date.parse(last)>=ref-activityWindow*day);
 const execution=(contact?6:0)+(active?5:0)+(f.publicPrice||f.quote?4:0);
 // New acquisition opportunity: independent recent samples, reduced by prior Camunda content.
 const independent=dated.filter(v=>!history.includes(v));
 const novelty=history.length?0:independent.length>=10?10:independent.length>=5?7:independent.length>=3?4:null;
 const parts=[target,influence,use,execution,novelty];
 const coverage=parts.reduce<number>((s,x,i)=>s+(x===null?0:weights[i]??0),0),earned=parts.reduce<number>((s,x)=>s+(x??0),0);
 const valid=f.status==='Verified'&&validUrl(f.url)&&f.excluded!=='yes';
 const forcedScore=Number(f.outreachScore??f.scoreOverride); const qualified=evidence||!!bioGroup||!!curated||(Number.isFinite(forcedScore)&&forcedScore>0);
 // A profile whose reach is tiny on both signals cannot be an outreach priority regardless of fit.
 const reachCap=m!==null&&m<300&&(subs===null||subs<20000)?59:100;
 const computed=valid&&qualified&&target!==null&&influence!==null&&use!==null?Math.min(cap,reachCap,coverage===100?100:89,round(earned/coverage*100)):null; const score=Number.isFinite(forcedScore)&&forcedScore>0?Math.min(100,forcedScore):computed;
 const historyStatus=sponsorship.length?'paid':history.length?'covered':'not-found';
 const historyEn=sponsorship.length?'Prior Camunda sponsorship evidenced':history.length?'Prior Camunda content found':'No Camunda history found in collected content';
 const historyKo=sponsorship.length?'기존 Camunda 광고·협찬 근거 확인':history.length?'기존 Camunda 콘텐츠 확인':'수집 자료에서 Camunda 이력 미발견';
 const reasonEn=history.length?historyEn+' / Repeat outreach':dealContent?'Competitor deal content · comparison proposal':evidence||bioGroup?g[4]:'Related content unavailable';
 const reason=history.length?historyKo+' / 재협업 검토':dealContent?'경쟁 혜택 플랫폼 콘텐츠 · 비교 리뷰 제안':evidence||bioGroup?g[3]:'관련 콘텐츠를 확인할 수 없음';
 const related=[...history,...dated.filter((_,i)=>hit[i]>=0)].filter((v,i,a)=>a.findIndex(x=>x.id===v.id)===i).slice(0,3);
 return {version:perksVersion,qualified,qualificationReason:qualified?'':'Relevance to Camunda unverified',category:g[0],categoryEn:g[1],method:g[3],methodEn:g[4],avg:fromViews||!useShorts?avg:shortsMedian,median:m,ratio:byViews&&m!==null&&subs!==null&&subs>0?m/subs:proxy,n:fromViews?n:useShorts?(numeric(f.shortsSample)||0):n,format:fromViews?'Sampled recent uploads':useShorts?'Latest Shorts':'Audience size',approx:useShorts,last,subs,parts,coverage,earned,score,hasDirect:history.length>0,hasCompetitor:dealContent,dealVideos:dated.filter(v=>competitor.test(text(v))),related,reason,reasonEn,valid:valid&&qualified,titles:titles.join(' '),historyStatus,historyEn,historyKo,cap};
}
