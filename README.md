# AI Governance & Risk Lab

**Responsible AI · enterprise risk management · control evidence · European regulatory readiness**  
Liam Worthington-Eyre | Independent, AI-assisted portfolio prototype

[Open the interactive demonstration](https://liamwjeyre.github.io/ai-governance-risk-lab/)

## What I wanted to explore

A checklist is useful, but I would not want the presence of a tick to be mistaken for permission to deploy AI. This lab is my way of exploring the decisions a team needs to make before a pilot and when something goes wrong.

The risk matrix is separate from controls such as missing evidence, open incidents or hard stops. Even a low risk score cannot bypass those checks. I included an incident exercise and session-only review log so someone can follow the decision without treating the demo as an actual audit.

The example contains nine fictional use cases. Two are eligible for human review, seven are held or escalated, and 45 of 72 evidence markers are present. This is an educational design informed by my operational leadership experience, not a legal opinion, verified compliance assessment or production approval.

[Read the case study](https://liamwjeyre.github.io/ai-governance-risk-lab/case-study.html) · [Try the demo](https://liamwjeyre.github.io/ai-governance-risk-lab/)

## Business objective

Effective AI governance connects a proposed system to its intended purpose, accountable stakeholders, affected groups, operational risk, control evidence and human decisions before deployment. This educational prototype simulates those decisions for nine fictional enterprise use cases; it supports an interview discussion about responsible adoption, not a legal determination or production compliance system.

## Interactive walkthrough

- **Risk overview:** interactive 5×5 likelihood/impact matrix, governance routing, priority holds and evidence coverage.
- **Use-case register:** search and filter proposals, review context, owner, internal risk score and limited regulatory screening prompts. Change an illustrative risk rating to see how independent hard stops remain in place.
- **Control evidence:** mark fictional evidence present or missing against eight control areas. Inspect sample evidence expectations and owner roles. Checklists do not attest compliance.
- **Incident exercises:** complete a containment, evidence, corrective action/retest and reporting-assessment checklist. Open exercises place affected use cases on hold. Closing a fictional exercise never authorises deployment or restart.
- **Review log and exports:** trace session-only changes with UTC timestamps, export register CSV and a structured audit JSON snapshot. The audit is not tamper-proof or persistent.
- **Methodology and sources:** inspect transparent rules and links to primary law and Commission guidance.

## Default fictional scenario

| Measure | Fixture result |
|---|---:|
| Registered use cases | 9 |
| Eligible for human review (not approved) | 2 |
| Evidence gaps | 2 |
| Specialist review | 2 |
| Incident holds | 2 |
| Stop / legal escalation | 1 |
| Simulated evidence items present | 45 of 72 (62.5%) |
| Open tabletop incident exercises | 2 |

No AI model inference, real evidence review, employee evaluation, candidate ranking, biometric inference, legal authorisation, customer delivery or provider/deployer incident notification takes place.

## Architecture

```mermaid
flowchart LR
 A[Fictional use-case register] --> B[Limited regulatory prompts]
 A --> C[Internal risk score]
 A --> D[Eight evidence markers]
 I[Tabletop incidents] --> E[Independent policy gates]
 B --> E
 C --> E
 D --> E
 E --> F[Human review route / hold]
 E --> G[Session log and exports]
```

| File | Purpose |
|---|---|
| `index.html` | Standalone offline interactive demo |
| `engine.js` | Fictional fixtures, scoring, policy precedence, incident guards, evidence and CSV logic |
| `app.js` | Interactive views, matrix, filters, control markers, review log and exports |
| `template.html` | Responsive HTML/CSS interface shell |
| `build.js` | Reproducibly generates the standalone demo |
| `test.js` | Unit and invariant tests for risk, gates, controls, incident states and export |
| `test-browser.js` | Optional Playwright UI acceptance tests with a Chromium browser |

## Build and test

Open `index.html` in a browser without installation. To rebuild with Node.js 18+:

```sh
node build.js
node test.js
```

Local engine tests pass. Optional browser suite: install Playwright and its Chromium browser separately, or set `CHROMIUM_PATH` to an existing Chromium executable, then run `node test-browser.js`. The local browser binary is unavailable in this environment, so the automated browser suite was not executed. The browser demo can be manually verified after publication.

## Screening and operational risk model

Internal likelihood and impact each range from 1 to 5. Score = likelihood × impact. Low 1 to 4, moderate 5 to 9, high 10 to 15, critical 16 to 25. The ratings are fictional workshop inputs, not probabilities, validated residual risk or legal AI Act classifications.

Routing precedence (first matched):

1. Flagged workplace emotion inference without a medical or safety purpose: **Stop / legal escalation**, independent of checklist or rating.
2. Open tabletop incident: **Incident hold**.
3. Employment / significant-decision screening signals: **Specialist review**; legal classification and obligations are not determined by the app.
4. Any missing control marker: **Evidence gap**.
5. Internal score 10 or higher: **Specialist review**.
6. Otherwise: **Eligible for human review** only. Not authorisation, legal clearance, approval or deployment.

The deliberately limited hand-labelled screening flags are not NLP or an exhaustive rules engine. A real assessment depends on intended purpose, roles, system definition, territory, risk category, exceptions, transitional provisions, applicable rules, qualified reviewers and current law. No timeline or legal deadline is computed. A checklist cannot establish adequacy or conformity.

## EU regulatory readiness references

These are screening anchors, not a complete legal assessment. For actual application, consult official consolidated text, official guidance and qualified legal/privacy/security specialists.

- [Regulation (EU) 2024/1689: EU AI Act, EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689): Article 4 (AI literacy); Article 5(1)(f) (workplace/education emotion inference, with medical/safety exception); Article 6 and Annex III(4) (risk scope including employment); Articles 9 to 15 (risk, documentation, oversight and robustness for relevant systems); Article 26 (relevant deployer duties); Article 50 (transparency); Articles 72 to 73 (monitoring and incident reporting, where applicable).
- [European Commission AI Act framework](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai): official overview of the risk-based approach.
- [Regulation (EU) 2016/679: GDPR, EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng): Articles 5 to 6 (processing and lawful basis), Article 22 (solely automated decisions producing legal/similarly significant effects), Article 25 (privacy by design), Article 35 (DPIA where required).

The control library borrows broad themes from these references. Controls are not an exhaustive set of legally required documents and applicability is context-dependent. EU regulatory references checked 25 December 2026; check current law before real use.

## Implementation plan for enterprise adoption

1. Agree intake ownership, scope, intended purpose and affected groups. Maintain an authorised inventory, classify with qualified stakeholders and stop/escalate prohibited-practice concerns.
2. Establish independent evidence ownership and validation, lawful data handling, provider documentation, quality acceptance, human override, transparency, AI literacy, monitoring and incident management appropriate to the system.
3. Verify tests with representative authorised data, document residual risks and accountable approval paths, and pilot only where permitted.
4. Monitor quality and unintended impacts, retain secure records, provide reporting escalation and reassess on meaningful change. Define containment, corrective action and reporting responsibilities with appropriate specialists.
5. Measure review lead time, overdue evidence, quality acceptance and incident resolution; ensure metrics never incentivise bypassing controls.

## Portfolio integrity

Independent AI-assisted prototype; all case descriptions, risks, owners, evidence markers and incidents are fictional. No actual Shopify code, employee information, customer records, biometrics, credentials or other sensitive material are included. No model calls, data ingestion, external service, persistent storage, employee scoring or automated consequential decisions. This is a demonstration of governance operating model design and responsible AI enablement, not legal advice or a compliance certification.

## Visual assets

The artwork, icons and sharing images live in the [portfolio assets folder](https://github.com/liamwjeyre/liamwjeyre.github.io/tree/main/assets). For a local preview with the original styling, put that folder alongside this project so the relative `../assets/` paths work. The app logic does not need the artwork.
