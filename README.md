# Faruk Islam — Professional Portfolio

A responsive, static GitHub Pages portfolio built from the professional information in Faruk Islam's two-page resume. The supplied portrait is displayed without cropping in the profile card and used as the social sharing image. A resume preview is generated in the browser from the portfolio's resume data; visitors can print it or save it as PDF without a PDF/DOCX resume being stored in the repository.

## Resume-based content
- Current position: Officer – Store & Inventory, ALLEX FURNITURE (05 February 2022–Present)
- Work focus: material and finished-goods receiving, physical inspection, inventory operations involving 1,000+ items, Odoo ERP, regular physical stock counts and reconciliation, staff supervision, ledger and register maintenance, product distribution, store requisitions, purchase indents, receiving notes, and operational reporting
- Education: BA in Philosophy (2024), HSC Humanities (2017), SSC Science (2015)
- Listed tools: Odoo Enterprise Resource Planning; Microsoft Word, Excel and PowerPoint; Adobe Illustrator and Photoshop
- Other listed skills: data entry and documentation, internet research and online tools, email, social media management, and team collaboration
- Career preference: mid-level, full-time opportunities in store / warehouse management / manufacturing in Dhaka, Bangladesh

## Project structure
```
.
├── index.html
├── css/style.css
├── js/main.js
├── assets/Faruk Islam.png
├── assets/favicon.svg
├── manifest.json
├── sw.js
├── robots.txt
├── sitemap.xml
└── package.json
```

## Dynamic resume
The View Resume controls open an in-page resume assembled from the portfolio data in `js/main.js`. The Download PDF control opens the browser print dialog; choose Save as PDF. No resume PDF or Word document is committed to this repository.

## Search visibility
The site includes a canonical URL, social-sharing metadata, Person structured data with verified profile links (`sameAs`), `robots.txt`, and `sitemap.xml`. After publishing, submit or re-submit `https://farukislamyt.github.io/sitemap.xml` in Google Search Console to request a fresh crawl.

## Run locally
```bash
python -m http.server 8000
```
Then open http://localhost:8000.

## Privacy and accuracy
The site is limited to resume-supported professional information. National ID, date of birth, parents' names, religion, marital status, and private/permanent address are intentionally excluded. No invented metrics, projects, certifications, endorsements, or employers are presented. Contact details appear as professional contact information from the resume.
