1. Global / Shared Pages
1.1 App Shell & Navigation
1.1.1 Global Layout & Navigation Bar (Shell)

Purpose: Frame the whole app with consistent nav and identity.
Main elements:
Redrob + “NextMove Engine” branding.
Primary nav tabs (contextual per user type):
Dashboard
NextMove Hub
My Profile & Goals
History / Simulations
Settings
User avatar + role switcher (Student / Professional / Employer, depending on access).
Users: All.
1.2 Home & Hub
1.2.1 Home Dashboard

Purpose: First screen post‑login; shows “where I am now” and “what’s next”.
Content:
“Welcome back, [Name]” header.
Snapshot cards:
Current goal and status (e.g., “Goal: Product Backend in 2–3 years – On Track”).
Latest decision you’re working on (e.g., “Offer A vs B – in progress”).
Next suggested action (e.g., “Complete Pre‑Decision Plan”).
“Start a decision” panel with tailored CTAs:
For students: “What should I learn?”, “Compare offers”.
For professionals: “Simulate a move”.
For employers: “Compare final candidates”.
Users: All (variant per persona).
1.2.2 NextMove Hub

Purpose: Central entry to all NextMove tools and flows.
Content:
Three clear tiles:
“Student & Early Career” (Pre‑Decision Path, Offers).
“Professional Moves” (stay vs move).
“Hiring & HR” (Hire A vs B, retention).
Each tile: brief 1‑line description + “Start” button.
Users: All (role‑aware options shown).
1.3 Profile, Goals, and Account
1.3.1 Profile & Background Editor

Purpose: Capture “who I am right now” – the base of Decision DNA.
Sections:
Education: college, tier, branch, graduation year, CGPA band.
Skills & stacks: languages, frameworks, tools (with proficiency).
Experience: roles, companies, dates, promotions.
Constraints: preferred locations, remote, compensation expectations.
Users: Students, Professionals, partly for Employers (team context).
1.3.2 Goal Setup & Management

Purpose: Capture and manage career or hiring goals (central to every simulation).
Sections:
Current primary goal (e.g., “Backend engineer at product company within 2–3 years”).
Time horizon slider (1–5 years).
Secondary goals (optional: salary band, role level).
For employers: success definition (ramp time, retention horizon, promotion expectations).
Users: All.
1.3.3 Settings & Privacy

Purpose: Control data usage, notifications, and consent.
Sections:
Data sharing and tracking consent (for outcome logging).
Notification preferences (email / in‑app for nudges, check‑ins).
Account & security basics.
Users: All.
2. Student Experience (Campus)
2.1 Pre‑Decision Path (What to Learn / Stack / Market)
2.1.1 Pre‑Decision Onboarding Screen

Purpose: Explain what this module does and collect minimal inputs.
Content:
Short explainer: “We’ll show what to learn next, based on students like you who reached your goal.”
Quick interest selection: backend / data / ML / frontend / infra / product.
Confirm or set goal (role + timeline).
“Start my plan” button.
Users: Students (Year 1–3).
2.1.2 Pre‑Decision Action Plan Page

Purpose: Show ranked 90–180‑day learning/actions plan, customized to background + goal.
Content:
Top banner with:
Your background summary.
Your goal.
“Recommended actions” section:
2–4 action cards, each with:
Action description (e.g., “Build 2 production‑grade backend projects and deploy to AWS”).
Estimated time (e.g., 8–10 weeks @ 10 hrs/week).
Expected impact: e.g., “Students like you saw ~3.2× higher product SDE offer rate”.
Evidence snippet: “Based on 287 trajectories (Tier‑2 CS, 2022–2025)”.
Confidence tag.
“Add to my plan” and progress toggles.
Users: Students.
2.1.3 Skill & Stack Market View Page

Purpose: Show demand trends for skills/stacks for this student’s target role.
Content:
Filters: role (backend, data), region, experience level (entry‑level).
Sections:
Rising: e.g., “Backend + Cloud (Node/Java + AWS/GCP): +42% job postings YoY”.
Stable.
Declining: e.g., “Generic blockchain certs without projects: −28% YoY.”
Small call‑outs linking back to actions: “Learning X appears in your plan because it’s rising for your goal.”
Users: Students.
2.1.4 Progress Tracker Page

Purpose: Track completion of recommended actions over time.
Content:
Checklist of actions with completion toggles.
Progress bars per skill area.
Project links and uploads (GitHub, portfolio).
Users: Students.
2.2 Offer Decision Simulator (Offer A vs B)
2.2.1 Offer Entry Screen

Purpose: Capture offer details for A and B.
Content:
Two columns: Offer A and Offer B.
Fields for each:
Company (searchable from Redrob company DB).
Role/title.
CTC (base/fixed/variable).
Location (city/remote).
Employment type (product/service/startup – auto‑taggable).
Primary stack (dropdown or auto‑detected).
Confirm goal (shown at top).
Users: Final‑year students.
2.2.2 Offer Simulation Results Page

Purpose: Present simulated futures for Offer A vs B, aligned with goal.
Content:
Header: “Your goal: Product Backend in 3 years”.
Two large comparison cards (Offer A vs B):
Goal‑attainment probability (e.g., 22% vs 46%).
Retention probability (stay ≥2 years).
Promotion odds within 3 years.
Typical next role level and company type.
3‑year and 5‑year median salary band.
Early‑exit risk indicator (e.g., “8% risk of leaving <12 months”).
Short natural‑language summary:
“For your goal, Offer B is ~2.1× more likely to get you there in 3 years than Offer A, but has slightly higher early failure risk. Here’s why.”
Primary CTA: “See why (Evidence)”.
Secondary CTA: “Save this simulation”.
Users: Students.
2.2.3 Evidence Panel / Drawer (Offer)

Purpose: Deep transparency on which data backs the recommendation.
Content:
Trajectory count: “312 trajectories used”.
Cohort filters:
“Tier‑2 CS, CGPA 6–8, 0–1 internships”.
Time window (e.g., 2021–2025 cohorts).
Data sources:
Campus placement logs,
Job change feeds,
Partner HR retention data.
Observed effects:
“Students who joined product startups with similar profiles saw 3.2× higher promotion to Product SDE by Year 3.”
Confidence level explanation:
Why “High/Medium/Low”.
Users: Students (and later, Professionals/Employers – reused pattern).
2.2.4 Outcome Decision Confirmation Page (Post‑Choice)

Purpose: Let the student log which offer they accept; start learning loop.
Content:
Simple: “Which offer did you finally choose?”
Optional fields:
Start date.
“Would you let us check in at 6/12/24 months to see how it went?”
Users: Students.
3. Professional Experience (Post‑Campus)
3.1 Career Move Simulator
3.1.1 Move Decision Setup Page

Purpose: Capture current situation and intended options (stay / move).
Content:
Current role summary (pulled from profile).
Goal reminder/edit (e.g., “Senior Backend Engineer in 4–5 years”).
Options selection:
Stay in current team.
Move to a different team (list internal openings or domains).
Explore external move (optional).
Users: Professionals.
3.1.2 Move Simulation Results Page

Purpose: Show projected futures for stay vs internal move vs external move.
Content:
Up to three cards (Stay / Internal / External):
Promotion probability within chosen horizon.
Likely skill development (stack/domain).
Goal‑attainment probability.
Attrition risk.
Explanation text: “Internal move to Payments Team shows 1.7× chance of tech lead path vs staying.”
Evidence drawer structure identical to Offer Evidence Panel.
Users: Professionals.
3.2 Trajectory Health (Professional Dashboard)
3.2.1 Trajectory Health Dashboard

Purpose: Give a “where I stand” snapshot vs similar journeys.
Content:
Headline: “You are broadly on track / ahead / behind vs peers with your goal.”
Metrics vs peer cohort:
Role level,
Compensation band,
Years in current level,
Number of impactful moves.
Suggested “next best simulations”:
“Test a move to X”.
“Evaluate staying for 12 more months.”
Users: Professionals.
4. Employer / HR Experience
4.1 Hiring Decision Simulator
4.1.1 Candidate Comparison Setup Page

Purpose: Let HR select final candidates and define success criteria.
Content:
Role context:
Job/role,
Level,
Team,
Stack/environment.
Candidate selector:
Select 2–3 finalists from ATS pipeline.
Success criteria:
Priority between:
Ramp‑up speed,
Retention horizon,
Growth/promotion potential.
Users: Hiring managers, HR.
4.1.2 Candidate Simulation Results Page

Purpose: Show forecasted ramp, retention, growth for each candidate.
Content:
Candidate cards:
Ramp‑up probability tiers (e.g., “80% chance to hit full productivity in 3 months”).
Retention at 12/24 months.
Promotion likelihood in team/company context.
Risk flags (e.g., “high market demand profile, higher poach risk”).
Recommendation summary:
“Candidate B aligns better with your success criteria (retention + growth) given historical hires like them.”
Evidence drawer (similar to Offer Evidence but for hires).
Users: Hiring managers, HR.
4.2 Retention & Internal Moves
4.2.1 Retention & Risk Dashboard

Purpose: Provide overview of likely attrition risk and opportunities for intervention.
Content:
List or heatmap of current employees by risk class.
Key contributing factors from graph patterns.
Suggested interventions (e.g., “internal move to X historically reduces risk by Y%”).
Users: HR, People Analytics.
4.2.2 Internal Move Recommender Page

Purpose: Suggest internal roles that maximize retention and growth.
Content:
Employee dropdown (focus on at‑risk or “stuck” employees).
List of potential internal roles.
For each, simulated outcomes (promotion, retention, path to desired role).
Users: HR, managers.
5. Learning Loop & Feedback
5.1 Outcome Confirmation
5.1.1 Outcome Check‑In Survey Page (Students & Professionals)

Purpose: Collect actual outcomes at key intervals, feeding the graph.
Content:
Triggered at pre‑set times (e.g., 6/12/24 months post‑decision).
Questions:
“Are you still in the same role / company?”
“If you moved, what is your new role and company type?”
“Any promotion? New responsibilities?”
Optional:
Self‑reported satisfaction.
Users: Students (now early pros), Professionals.
5.1.2 Employer Outcome Logging Screen

Purpose: For HR to log known outcomes of hires.
Content:
Employee list & hire cohorts.
Quick update fields:
Still with company?,
Promoted? When?,
Performance band (if allowed).
Users: HR.
6. Transparency & Education
6.1 How NextMove Works
6.1.1 “How This Works” Explainer Page

Purpose: Build trust by clarifying architecture and limitations.
Content:
Visual steps:
“We build a Career Evolution Graph from anonymized data.”
“We create a Decision DNA for your situation.”
“We find similar trajectories and simulate futures.”
Explicit statements of:
What we do not use (protected attributes).
What the predictions mean (“probabilities, not guarantees”).
Users: All.
6.1.2 Data & Evidence Methodology Page

Purpose: Deeper dive for power users, execs, and judges.
Content:
Data sources overview (Campus, job data, HR feeds).
How sample size and confidence are computed.
Examples of bias controls and fairness checks.
Users: All (esp. evaluators).
7. History, Saved Simulations, and Reports
7.1 Simulation History
7.1.1 Past Simulations List Page

Purpose: Let users revisit previous decisions and see if reality matched forecasts.
Content:
Table of simulations:
Date, decision type (Offer, Move, Hire),
Options compared,
Outcome (if logged).
Status badges:
“Awaiting outcome”, “Outcome confirmed”.
“Re‑run with updated data” option.
Users: All.
7.1.2 Simulation Detail Page

Purpose: Deep detail of a single past simulation.
Content:
Original A vs B view.
Updated comparison with new data (if models re‑trained).
Tag showing if prediction aligned with reality (if outcome logged).
Users: All.
8. Support & Admin
8.1 Help & Support
8.1.1 Help Center / FAQ Page

Purpose: Self‑service understanding of features, issues.
Content:
Articles grouped by persona:
Students, Professionals, Employers.
Search bar.
Contact support link.
Users: All.
8.2 Internal Admin (Redrob Only – Optional for Hackathon)
8.2.1 Admin Console

Purpose: Internal monitoring and configuration.
Content:
Graph data status.
Simulation latency metrics.
Synthetic dataset configuration (for demo).
Users: Internal Redrob team.
9. Priority View (What’s Essential for MVP Demo)
For a hackathon MVP focused on telling the full story with one persona (e.g., Aarav) plus a brief employer view, you must design and build at least:

Global:
Global layout & nav.
Home Dashboard.
Profile & Background Editor.
Goal Setup.
Student:
Pre‑Decision Onboarding.
Pre‑Decision Action Plan.
Offer Entry Screen.
Offer Simulation Results (with Evidence Panel).
Outcome Decision Confirmation.
Employer:
Candidate Comparison Setup.
Candidate Simulation Results (with Evidence Panel).
Learning Loop:
Simple Outcome Check‑In page (mocked for demo).
Transparency:
“How This Works” one‑pager.
Everything else can be mocked as static screens or listed as “coming next” while still conveying the vision.