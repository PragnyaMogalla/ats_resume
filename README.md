# ResumeIQ — ATS Resume Analyzer

A full-width responsive resume analysis dashboard with general ATS-style scoring, optional multiple job-description comparisons, and heuristic career-domain recommendations.

## Project structure

```text
ats-resume-linter/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── src/
│       ├── analyzer.js
│       └── pdfExtract.js
└── frontend/
    ├── index.html
    ├── css/style.css
    └── js/
        ├── app.js
        └── config.js
```

## Run locally

1. Open a terminal in `ats-resume-linter/backend`.
2. Install dependencies and start the API:

   ```bash
   npm install
   npm start
   ```

3. Keep the backend terminal running. Open `ats-resume-linter/frontend/index.html` in a browser. If your browser blocks local-file API requests, serve the frontend from its folder:

   ```bash
   npx serve .
   ```

4. Visit the local URL printed by the static server.

The API defaults to `http://localhost:4000`. Change `frontend/js/config.js` if you deploy the backend elsewhere.

## Features

- Upload PDF, DOCX or TXT (10 MB limit), or paste resume text.
- Generate a general resume score without a job description.
- Add multiple preset job descriptions or paste custom descriptions. Each gets its own keyword-match percentage.
- Receive heuristic career-domain and department recommendations with possible roles, matched skills and related skills to develop.
- Review category scores, diagnostics, detected technical keywords and extracted text.

## Scoring notes

The analyzer deliberately separates three different evaluations:

- **General resume score (100):** independent of the selected JD. It evaluates contact accuracy, standard sections, ATS text/layout signals, technical skill evidence, experience/projects, measurable outcomes, action language, completeness, concision and technical breadth.
- **JD job-fit score (0–100):** recalculated independently for every selected job description. Required/must-have terms receive more weight than preferred terms. A skill evidenced in a work or project bullet receives more credit than a skill appearing only in a skills list. Missing mandatory requirements reduce the score. The general score is not overwritten by this role-specific score.
- **Technical domain fit:** compares skills and evidence against technical specializations only, including software engineering, data/AI, cloud/DevOps, cybersecurity, networking, databases, QA, mobile, embedded/IoT, blockchain, game engineering, ERP and IT operations.

The general scoring matrix is intentionally conservative. A large keyword list alone cannot produce a high score: measurable outcomes, project/work evidence, section hierarchy and parser-friendly structure all contribute. PDF layout signals use extracted text positions; DOCX checks inspect headings, lists and tables. Pasted text cannot reveal visual layout. These checks are heuristic and do not replicate any proprietary employer ATS or guarantee a particular vendor's score. No public scoring formula can be claimed to be equivalent to every commercial ATS.

Scanned/image-only PDFs may not contain extractable text; use the paste-text option for those files. No resume data is intentionally persisted by this application.
