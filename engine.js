/* Fictional governance scenarios only. Internal priority is not a legal classification. */
(function(root){'use strict';
const controls=[
 {id:'C01',name:'Purpose & accountable owner',owner:'Business owner',evidence:'Intended-purpose record, scope, owners and affected groups',ref:'AI Act: Arts. 9, 13 (where applicable)'},
 {id:'C02',name:'Data permissions & privacy',owner:'Privacy / DPO',evidence:'Data inventory, access permissions, lawful-basis and DPIA screening',ref:'GDPR: Arts. 5, 6, 25, 35'},
 {id:'C03',name:'Provider & system documentation',owner:'Procurement / AI owner',evidence:'Provider instructions, dependencies, version, contractual and security review',ref:'AI Act: Arts. 11, 13, 26 (where applicable)'},
 {id:'C04',name:'Quality, fairness & robustness',owner:'Quality lead',evidence:'Representative test set, failure modes, acceptance thresholds, bias and robustness review',ref:'AI Act: Arts. 9, 10, 15 (where applicable)'},
 {id:'C05',name:'Human oversight & stop controls',owner:'Operational owner',evidence:'Named reviewer role, override, escalation and tested rollback',ref:'AI Act: Arts. 14, 26 (where applicable)'},
 {id:'C06',name:'Transparency & user notices',owner:'Product / Legal',evidence:'User notice, limitations, feedback and transparency applicability review',ref:'AI Act: Art. 50; GDPR transparency (where applicable)'},
 {id:'C07',name:'AI literacy & change readiness',owner:'Enablement lead',evidence:'Role-based training, safe-use guidance and supervisor support',ref:'AI Act: Art. 4'},
 {id:'C08',name:'Monitoring, incidents & records',owner:'Security / Risk',evidence:'Logging, monitoring, reporting triage, incident response and retention plan',ref:'AI Act: Arts. 12, 26, 72–73 (where applicable)'}
];
const cases=[
 {id:'GOV-01',name:'Internal knowledge assistant',area:'Knowledge operations',owner:'Knowledge director',purpose:'Retrieve approved internal help articles with citations; decline unsupported answers.',data:'Approved synthetic knowledge articles',users:'Internal specialists',context:'Internal informational assistance; no individual scoring or external sends.',flags:[],likelihood:2,impact:2,evidence:[1,1,1,1,1,1,1,1]},
 {id:'GOV-02',name:'Customer support response drafting',area:'Customer operations',owner:'CX director',purpose:'Prepare response candidates for specialist review before delivery.',data:'Fictional support requests',users:'Support specialists',context:'Human-reviewed drafting, not an autonomous customer-facing chatbot.',flags:['personal'],likelihood:2,impact:3,evidence:[1,1,1,1,1,1,1,1]},
 {id:'GOV-03',name:'Customer self-service chatbot',area:'Customer operations',owner:'Digital service lead',purpose:'Answer routine questions directly; transfer unsupported requests to staff.',data:'Fictional customer questions and approved knowledge',users:'Customers and support',context:'Direct interaction with natural persons; assess transparency and escalation.',flags:['direct','personal'],likelihood:3,impact:3,evidence:[1,1,1,0,1,0,1,1]},
 {id:'GOV-04',name:'Executive reporting assistant',area:'Finance operations',owner:'Finance transformation lead',purpose:'Draft summaries of aggregate operational reports for analyst verification.',data:'Synthetic aggregate metrics',users:'Analysts and executives',context:'Aggregate information only; report is reviewed by accountable analysts.',flags:[],likelihood:2,impact:3,evidence:[1,1,1,0,1,1,1,0]},
 {id:'GOV-05',name:'Recruitment candidate ranking proposal',area:'People operations',owner:'Talent programme owner',purpose:'Proposed AI ranking of candidates for employment selection. No ranking is implemented.',data:'No candidate records; concept only',users:'Recruiters and candidates',context:'Employment-selection use case; potential Annex III high-risk scope and privacy impact require qualified review.',flags:['employment','personal','significant'],likelihood:3,impact:5,evidence:[1,0,1,0,0,0,0,0]},
 {id:'GOV-06',name:'Employee performance scoring proposal',area:'People operations',owner:'People governance lead',purpose:'Concept of evaluating worker performance with AI. This demo never evaluates individuals.',data:'No employee records; concept only',users:'Workers and managers',context:'Worker evaluation; potential Annex III high-risk scope. Escalate to legal, privacy and worker representatives as appropriate.',flags:['employment','personal','significant'],likelihood:4,impact:4,evidence:[1,0,0,0,0,0,0,0]},
 {id:'GOV-07',name:'Workplace emotion inference proposal',area:'People operations',owner:'People governance lead',purpose:'Concept to infer emotion from employee video during routine work; no medical or safety purpose. No implementation.',data:'No video or biometric data',users:'Employees',context:'Workplace emotion inference without a medical or safety purpose is a prohibited-practice concern.',flags:['emotion'],likelihood:4,impact:5,evidence:[0,0,0,0,0,0,0,0]},
 {id:'GOV-08',name:'Invoice exception preparation',area:'Finance operations',owner:'Accounts operations lead',purpose:'Suggest a source-grounded exception summary; specialist retains transaction approval.',data:'Fictional invoice and account examples',users:'Finance specialists',context:'No automatic financial decision. Check permissions, output quality and monitoring.',flags:['personal'],likelihood:3,impact:4,evidence:[1,0,1,1,1,1,1,0]},
 {id:'GOV-09',name:'Incident runbook retrieval',area:'IT & service delivery',owner:'Service delivery director',purpose:'Identify relevant incident runbooks; no automated changes to systems.',data:'Fictional incident reports and runbooks',users:'Service delivery specialists',context:'Human-operated internal tool; monitor unexpected recommendations and protect access.',flags:[],likelihood:2,impact:3,evidence:[1,1,1,1,1,1,1,1]}
];
const fixtureIncidents=[{id:'INC-001',caseId:'GOV-09',title:'Unverified incident recovery recommendation',severity:'Major',summary:'A synthetic test generated a recovery recommendation not supported by the approved runbook.',state:'Reported',steps:[false,false,false,false]}, {id:'INC-002',caseId:'GOV-03',title:'Customer disclosure review',severity:'Moderate',summary:'A fictional test session omitted the planned AI-use notice.',state:'Contained',steps:[true,true,false,false]}];
const incidentSteps=['Suspend or isolate affected workflow','Capture evidence and assign accountable owner','Validate correction and independent retest','Record review and reporting assessment'];
const clone=x=>JSON.parse(JSON.stringify(x));
function risk(c){return c.likelihood*c.impact;}
function band(n){return n>=16?'Critical':n>=10?'High':n>=5?'Moderate':'Low';}
function screen(c){const f=c.flags||[];
  const refs=[];
  if(f.includes('emotion'))refs.push({tag:'Prohibited-practice concern',text:'Workplace emotion inference without the stated medical/safety exception: stop and escalate to qualified legal review.',ref:'AI Act Article 5(1)(f)'});
  if(f.includes('employment'))refs.push({tag:'Potential high-risk scope',text:'Recruitment or worker evaluation: assess intended purpose, Article 6 and Annex III, including exceptions and roles.',ref:'AI Act Article 6 / Annex III(4)'});
  if(f.includes('direct'))refs.push({tag:'Transparency review',text:'Assess informing users of direct AI interaction and any relevant exceptions.',ref:'AI Act Article 50(1)'});
  if(f.includes('personal'))refs.push({tag:'Privacy review',text:'Review data protection responsibilities, access, lawful basis and whether DPIA is needed.',ref:'GDPR Articles 5, 6, 25, 35'});
  if(f.includes('significant'))refs.push({tag:'Individual decision safeguards',text:'Assess whether any solely automated significant decision is contemplated and relevant safeguards.',ref:'GDPR Article 22'});
  if(!refs.length)refs.push({tag:'Standard review',text:'No specific trigger in this limited fictional screen. Scope still needs qualified review.',ref:'AI Act Article 2–6; GDPR as applicable'});
  return refs;
}
function status(c,incidents=[]){const f=c.flags||[];if(f.includes('emotion'))return {key:'stop',label:'Stop / legal escalation',reason:'Prohibited-practice concern cannot be overridden by evidence or score.'};if(incidents.some(i=>i.caseId===c.id&&i.state!=='Exercise closed'))return {key:'paused',label:'Incident hold',reason:'An open incident exercise requires containment and accountable review.'};if(f.includes('employment')||f.includes('significant'))return {key:'specialist',label:'Specialist review',reason:'Potential high-risk / significant decision; qualified assessment required regardless of checklist.'};const missing=c.evidence.filter(x=>!x).length;if(missing)return {key:'evidence',label:'Evidence gap',reason:`${missing} simulated evidence item${missing===1?'':'s'} outstanding.`};if(risk(c)>=10)return {key:'specialist',label:'Specialist review',reason:'Internal residual risk is high or critical; cannot advance on checklist alone.'};return {key:'ready',label:'Eligible for human review',reason:'All fictional evidence is marked present and no simulated hard stop. Not approval.'};}
function summary(cs,is){let tally={stop:0,paused:0,specialist:0,evidence:0,ready:0};
  cs.forEach(c=>tally[status(c,is).key]++);
  return {total:cs.length,tally,present:cs.reduce((s,c)=>s+c.evidence.filter(Boolean).length,0),required:cs.length*controls.length,openIncidents:is.filter(i=>i.state!=='Exercise closed').length};
}
function setEvidence(c,idx,value){if(!Number.isInteger(idx)||idx<0||idx>=controls.length)throw Error('Invalid evidence index');
  c.evidence[idx]=value?1:0;
  return c;
}
function setRisk(c,l,i){if(![l,i].every(x=>Number.isInteger(x)&&x>=1&&x<=5))throw Error('Risk ratings must be integers 1–5');
  c.likelihood=l;
  c.impact=i;
  return c;
}
function incidentStep(incident,idx,value){if(incident.state==='Exercise closed')throw Error('Closed exercise is read-only');
  if(!Number.isInteger(idx)||idx<0||idx>=incidentSteps.length)throw Error('Invalid step');
  incident.steps[idx]=!!value;
  incident.state=incident.steps[0]&&incident.steps[1]?'Contained':'Reported';
  return incident;
}
function closeIncident(incident){if(!incident.steps.every(Boolean))return false;incident.state='Exercise closed';return true;}
function csv(cs,is){let quote=x=>'"'+String(x??'').replace(/"/g,'""')+'"';
  return [['Use case','Name','Business area','Owner role','Screening flags','Likelihood','Impact','Internal score','Internal band','Evidence present','Governance status','Reason'],...cs.map(c=>[c.id,c.name,c.area,c.owner,screen(c).map(s=>s.tag).join('; '),c.likelihood,c.impact,risk(c),band(risk(c)),c.evidence.filter(Boolean).length,status(c,is).label,status(c,is).reason])].map(r=>r.map(quote).join(',')).join('\n');
}
const api={controls,cases,fixtureIncidents,incidentSteps,clone,risk,band,screen,status,summary,setEvidence,setRisk,incidentStep,closeIncident,csv};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
else root.Governance=api;
})(typeof window!=='undefined'?window:globalThis);
