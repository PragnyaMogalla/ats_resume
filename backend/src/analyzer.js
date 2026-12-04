const TECH_KEYWORDS = {
  'Programming Languages': ['python','java','javascript','typescript','c','c++','c#','go','golang','ruby','php','kotlin','swift','r','scala','rust','dart','bash','powershell'],
  'Frontend Engineering': ['html','css','react','angular','vue','next.js','svelte','redux','webpack','vite','tailwind','bootstrap','responsive design','accessibility','web performance'],
  'Backend Engineering': ['node.js','express','spring','spring boot','django','flask','fastapi','asp.net','laravel','rest api','graphql','microservices','authentication','authorization','api design','websocket'],
  'Mobile Engineering': ['android','ios','flutter','react native','kotlin','swift','dart','jetpack compose','swiftui','firebase','mobile app'],
  'Data Analytics': ['sql','excel','power bi','tableau','looker','pandas','numpy','matplotlib','seaborn','statistics','data visualization','eda','data cleaning','reporting'],
  'Data Science & ML': ['machine learning','deep learning','scikit-learn','tensorflow','pytorch','feature engineering','model evaluation','nlp','computer vision','transformers','llm','neural networks','xgboost','opencv'],
  'Data Engineering': ['etl','elt','apache spark','pyspark','hadoop','airflow','kafka',' dbt','data pipeline','data warehouse','data lake','snowflake','databricks','flink'],
  'Cloud & DevOps': ['aws','azure','gcp','google cloud','docker','kubernetes','jenkins','github actions','gitlab ci','ci/cd','terraform','ansible','linux','helm','prometheus','grafana'],
  'Cybersecurity': ['cybersecurity','penetration testing','ethical hacking','owasp','siem','splunk','wireshark','burp suite','nmap','vulnerability assessment','incident response','cryptography','firewall','iam'],
  'Networking & Systems': ['tcp/ip','dns','dhcp','http','https','networking','routing','switching','linux administration','windows server','active directory','load balancing','virtualization'],
  'Database Engineering': ['mysql','postgresql','mongodb','redis','oracle','sqlite','dynamodb','cassandra','database design','query optimization','indexing','sql server'],
  'QA & Test Automation': ['software testing','manual testing','automation testing','selenium','cypress','playwright','junit','pytest','postman','api testing','performance testing','load testing','testng'],
  'Embedded & IoT': ['embedded systems','arduino','raspberry pi','esp32','rtos','microcontrollers','firmware','i2c','spi','uart','mqtt','iot'],
  'Blockchain & Web3': ['solidity','ethereum','smart contracts','web3','hardhat','foundry','hyperledger','blockchain','metamask'],
  'Game Development': ['unity','unreal engine','godot','c#','c++','game physics','3d graphics','opengl','vulkan'],
  'Product & Technical Analysis': ['requirements analysis','user stories','jira','confluence','agile','scrum','uml','use cases','acceptance criteria','technical documentation','system design'],
  'UI/UX Engineering': ['figma','wireframing','prototyping','user research','usability testing','design systems','interaction design','information architecture'],
  'IT Support & Administration': ['help desk','troubleshooting','service desk','itil','ticketing','hardware support','software installation','endpoint management','intune','microsoft 365'],
  'Software Architecture': ['system design','design patterns','distributed systems','scalability','high availability','fault tolerance','event-driven architecture','domain-driven design','caching'],
  'ERP & Enterprise Technology': ['sap','salesforce','servicenow','oracle erp','dynamics 365','abap','salesforce apex','crm','erp']
};

const DOMAIN_PROFILES = [
 {domain:'Frontend Development',department:'Product Engineering / Web Experience',roles:['Frontend Developer','React Developer','Web UI Engineer'],skills:['javascript','typescript','html','css','react','angular','vue','next.js','redux','responsive design','accessibility','web performance','rest api','git']},
 {domain:'Backend Development',department:'Backend / Platform Engineering',roles:['Backend Developer','API Engineer','Java/Python Developer'],skills:['java','python','node.js','express','spring boot','django','fastapi','rest api','graphql','sql','postgresql','microservices','authentication','redis','git']},
 {domain:'Full-Stack Development',department:'Full-Stack Product Engineering',roles:['Full-Stack Developer','Software Engineer','Web Application Developer'],skills:['javascript','typescript','react','html','css','node.js','express','rest api','sql','mongodb','git','authentication','docker']},
 {domain:'Data Analytics & Business Intelligence',department:'Data Analytics / BI',roles:['Data Analyst','BI Developer','Reporting Analyst'],skills:['sql','excel','python','pandas','power bi','tableau','statistics','data visualization','data cleaning','reporting','matplotlib']},
 {domain:'Data Science',department:'Data Science / Applied Research',roles:['Data Scientist','Applied Scientist','Decision Scientist'],skills:['python','r','statistics','machine learning','pandas','numpy','scikit-learn','feature engineering','model evaluation','data visualization','sql']},
 {domain:'AI & Machine Learning',department:'AI Engineering / ML Research',roles:['ML Engineer','AI Engineer','NLP Engineer'],skills:['python','machine learning','deep learning','tensorflow','pytorch','scikit-learn','nlp','computer vision','transformers','llm','model evaluation']},
 {domain:'Data Engineering & Big Data',department:'Data Platform / Engineering',roles:['Data Engineer','ETL Developer','Big Data Engineer'],skills:['python','sql','etl','apache spark','pyspark','hadoop','kafka','airflow','data pipeline','data warehouse','databricks','aws']},
 {domain:'Cloud Engineering',department:'Cloud Infrastructure',roles:['Cloud Engineer','AWS/Azure/GCP Engineer'],skills:['aws','azure','gcp','linux','networking','docker','terraform','iam','monitoring','scripting','kubernetes']},
 {domain:'DevOps & Platform Engineering',department:'DevOps / Platform / SRE',roles:['DevOps Engineer','Platform Engineer','Site Reliability Engineer'],skills:['docker','kubernetes','jenkins','github actions','ci/cd','terraform','ansible','linux','prometheus','grafana','bash','git']},
 {domain:'Cybersecurity',department:'Information Security / SOC',roles:['Security Analyst','SOC Analyst','Security Engineer'],skills:['cybersecurity','network security','siem','splunk','wireshark','owasp','penetration testing','vulnerability assessment','incident response','linux','firewall']},
 {domain:'Network Engineering',department:'IT Infrastructure / Network Operations',roles:['Network Engineer','Network Administrator','NOC Engineer'],skills:['tcp/ip','dns','dhcp','routing','switching','networking','firewall','linux','load balancing','wireshark']},
 {domain:'Database Administration',department:'Database / Data Operations',roles:['Database Administrator','SQL Developer','DB Engineer'],skills:['sql','mysql','postgresql','oracle','mongodb','redis','database design','query optimization','indexing','backup','performance tuning']},
 {domain:'QA & Test Automation',department:'Quality Engineering',roles:['QA Engineer','Automation Test Engineer','SDET'],skills:['software testing','automation testing','selenium','cypress','playwright','pytest','junit','postman','api testing','performance testing','test cases']},
 {domain:'Mobile Application Development',department:'Mobile Engineering',roles:['Android Developer','iOS Developer','Flutter Developer'],skills:['android','ios','kotlin','swift','flutter','dart','react native','firebase','rest api','mobile app']},
 {domain:'Embedded Systems & IoT',department:'Embedded / Firmware Engineering',roles:['Embedded Engineer','Firmware Developer','IoT Engineer'],skills:['embedded systems','c','c++','arduino','raspberry pi','esp32','rtos','microcontrollers','firmware','mqtt']},
 {domain:'Blockchain & Web3',department:'Blockchain Engineering',roles:['Blockchain Developer','Smart Contract Engineer'],skills:['solidity','ethereum','smart contracts','web3','hardhat','foundry','hyperledger','javascript','cryptography']},
 {domain:'Game Development & Graphics',department:'Game Engineering / Interactive Media',roles:['Game Developer','Unity Developer','Graphics Programmer'],skills:['unity','unreal engine','godot','c#','c++','game physics','3d graphics','opengl','vulkan']},
 {domain:'ERP & Enterprise Applications',department:'Enterprise Applications / Business Systems',roles:['SAP Developer','Salesforce Developer','ERP Technical Consultant'],skills:['sap','salesforce','servicenow','oracle erp','dynamics 365','abap','crm','erp','sql']},
 {domain:'IT Support & Systems Administration',department:'IT Operations / End User Computing',roles:['IT Support Engineer','System Administrator','Service Desk Analyst'],skills:['help desk','troubleshooting','service desk','itil','ticketing','windows server','active directory','linux administration','microsoft 365','intune']},
 {domain:'Technical Product & Systems Analysis',department:'Technical Product / Systems Analysis',roles:['Technical Business Analyst','Systems Analyst','Product Analyst - Technology'],skills:['requirements analysis','user stories','jira','confluence','agile','scrum','uml','acceptance criteria','system design','technical documentation']}
];

const ACTION_VERBS = ['built','developed','designed','implemented','created','led','optimized','automated','delivered','launched','improved','engineered','analyzed','managed','reduced','increased','deployed','integrated','maintained','migrated','architected','scaled','debugged','refactored','tested'];
const WEAK_PHRASES = ['hardworking','team player','good communication','responsible for','worked on','helped with','self motivated','quick learner','duties included','various tasks'];
const SECTION_PATTERNS = {
 Summary:/\b(summary|professional profile|profile|objective|about me)\b/i,
 Skills:/\b(technical skills|skills|technologies|core competencies|tech stack)\b/i,
 Experience:/\b(experience|employment|work history|internship|professional experience)\b/i,
 Education:/\b(education|academic|qualification)\b/i,
 Projects:/\b(projects|personal projects|academic projects)\b/i,
 Certifications:/\b(certifications|certificates|licenses)\b/i
};
const unique = (items) => [...new Set(items)];
function contains(text, term) { const escaped=term.trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); return new RegExp(`(^|[^a-z0-9+#.])${escaped}($|[^a-z0-9+#.])`,'i').test(text); }
function scoreBand(n) { return n>=90?'Exceptional':n>=80?'Strong':n>=70?'Competitive':n>=60?'Developing':'Needs substantial improvement'; }
function extractKeywords(text) { const found={}; for(const [group,terms] of Object.entries(TECH_KEYWORDS)) found[group]=terms.filter(t=>contains(text,t)); return found; }
function clamp(n,min=0,max=100){return Math.max(min,Math.min(max,n));}

function matchJobDescription(resumeText,jdText) {
 if(!jdText?.trim()) return null;
 const jd=jdText.toLowerCase(), resume=resumeText.toLowerCase();
 const allTech=unique(Object.values(TECH_KEYWORDS).flat());
 const techTerms=allTech.filter(t=>contains(jd,t));
 const softTerms=['problem solving','communication','collaboration','teamwork','leadership','agile','scrum','debugging','testing','documentation','stakeholder management','code review','technical design','troubleshooting','deployment','mentoring'];
 const soft=softTerms.filter(t=>contains(jd,t));
 const extra=unique((jd.match(/\b(?:[a-z][a-z0-9+#.-]{2,})(?:\s+[a-z][a-z0-9+#.-]{2,}){0,2}\b/g)||[])).filter(p=>p.split(/\s+/).length>1 && !/^(we are|you will|the role|years of|responsible for|experience with|looking for|work with|strong ability|good understanding)/.test(p));
 const requiredTerms=unique([...techTerms,...soft]);
 const preferredPattern=/\b(preferred|preferably|nice to have|bonus|plus|desirable|advantage)\b/i;
 const requiredPattern=/\b(required|must have|mandatory|essential|minimum|proficient|strong experience|expertise in)\b/i;
 const termRecords=requiredTerms.map(term=>{
   const idx=jd.indexOf(term); const context=jd.slice(Math.max(0,idx-90),Math.min(jd.length,idx+term.length+90));
   const preferred=preferredPattern.test(context) && !requiredPattern.test(context);
   const weight=preferred?1.2:(requiredPattern.test(context)?3:2);
   const occurrences=(resume.match(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'))||[]).length;
   const inEvidence=contains(resume,term) && /(experience|employment|project|built|developed|implemented|deployed|created|designed|optimized|engineered|internship)/i.test(resume.slice(Math.max(0,resume.indexOf(term)-240),Math.min(resume.length,resume.indexOf(term)+term.length+240)));
   const found=contains(resume,term);
   return {term,weight,found,evidence:inEvidence,occurrences};
 });
 const totalWeight=termRecords.reduce((s,r)=>s+r.weight,0);
 const earned=termRecords.reduce((s,r)=>s+(r.found?r.weight*(r.evidence?1:0.72):0),0);
 let weighted=totalWeight?earned/totalWeight*100:0;
 const missing=termRecords.filter(r=>!r.found).map(r=>r.term);
 const matched=termRecords.filter(r=>r.found).map(r=>r.term);
 const requiredMissing=termRecords.filter(r=>!r.found && r.weight>=2.8).length;
 const evidenceCount=termRecords.filter(r=>r.found&&r.evidence).length;
 const evidenceRate=matched.length?evidenceCount/matched.length:0;
 const roleSpecificity=termRecords.length>=5?1:termRecords.length>=2?0.85:0.65;
 const matchPct=clamp(Math.round(weighted*roleSpecificity - Math.min(10,requiredMissing*0.75)));
 const seniority=(jd.match(/\b(\d+)\+?\s+years?\b/i)||[])[1];
 let experienceGap=null;
 if(seniority){ const years=Number(seniority); const resumeYears=[...resume.matchAll(/\b(20\d{2})\s*(?:-|–|to)\s*(20\d{2}|present|current)\b/gi)].reduce((sum,m)=>sum+Math.max(0,(m[2].match(/20\d{2}/)?Number(m[2]):new Date().getFullYear())-Number(m[1])),0); if(resumeYears>0&&resumeYears<years) experienceGap=`JD asks for approximately ${years}+ years; visible date ranges suggest about ${resumeYears} years.`; }
 return {matchPct,matched,missing,totalKeywords:termRecords.length,requiredMissing,evidenceCount,evidenceRate:Math.round(evidenceRate*100),experienceGap,scoreLabel:matchPct>=85?'High alignment':matchPct>=70?'Good alignment':matchPct>=50?'Partial alignment':'Low alignment',note:'Weighted heuristic: mandatory skills carry more weight; skills evidenced in projects or work experience score higher than skills listed alone.'};
}

function recommendDomains(resumeText) {
 const text=resumeText.toLowerCase();
 return DOMAIN_PROFILES.map(profile=>{
   const matchedSkills=profile.skills.filter(skill=>contains(text,skill));
   const evidence=matchedSkills.filter(skill=>{const i=text.indexOf(skill);return /(experience|project|built|developed|implemented|deployed|created|designed|internship|work)/i.test(text.slice(Math.max(0,i-180),i+skill.length+180));});
   const breadth=matchedSkills.length/profile.skills.length;
   const score=clamp(Math.round(breadth*65+(evidence.length/Math.max(1,matchedSkills.length))*35));
   return {domain:profile.domain,department:profile.department,roles:profile.roles,score,matchedSkills,evidenceSkills:evidence,missingSkills:profile.skills.filter(s=>!matchedSkills.includes(s)).slice(0,7)};
 }).filter(p=>p.matchedSkills.length>=2).sort((a,b)=>b.score-a.score||b.matchedSkills.length-a.matchedSkills.length).slice(0,8);
}

function analyzeResume(resumeText,jdText='',formatSignals={}) {
 const text=resumeText.toLowerCase(), diagnostics=[];
 const add=(status,tag,msg,sug='')=>diagnostics.push({status,tag,msg,sug});
 const email=/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(resumeText);
 const phone=/(?:\+?\d[\d\s().-]{7,}\d)/.test(resumeText);
 const sections=Object.entries(SECTION_PATTERNS).filter(([,p])=>p.test(resumeText)).map(([n])=>n);
 const bullets=(resumeText.match(/(^|\n)\s*(?:[-•*▪]|\d+[.)])\s+/g)||[]).length;
 const lines=resumeText.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 const words=resumeText.trim().split(/\s+/).filter(Boolean);
 const numbers=(resumeText.match(/\b\d+(?:\.\d+)?\s*(?:%|x|k|m|users|clients|days|hours|seconds|ms|million|billion)?\b/gi)||[]).length;
 const actionHits=ACTION_VERBS.filter(v=>contains(text,v));
 const weakHits=WEAK_PHRASES.filter(p=>text.includes(p));
 const keywordGroups=extractKeywords(resumeText), kwTotal=Object.values(keywordGroups).reduce((s,a)=>s+a.length,0);
 const headingCount=sections.length;
 const datePattern=/\b(?:19|20)\d{2}\b/.test(resumeText);
 const hasLinkedIn=/linkedin\.com\//i.test(resumeText), hasGithub=/github\.com\//i.test(resumeText);
 const emailLine=lines.findIndex(l=>/@/.test(l));
 const contactNearTop=emailLine>=0&&emailLine<=4;
 const likelyColumns=(resumeText.match(/\t{2,}|\s{5,}\S/g)||[]).length;
 const decorativeSymbols=(resumeText.match(/[◆◇▶●■★✓➤]/g)||[]).length;
 const repeatedHeader=(resumeText.match(/(?:summary|skills|experience|education|projects)/gi)||[]).length;
 const formattingRisk=likelyColumns>=5||decorativeSymbols>=8;
 const visualLayoutScore=Number.isFinite(formatSignals.layoutScore)?clamp(formatSignals.layoutScore,0,10):clamp((formattingRisk?3:6)+(bullets>=5?2:0)+(headingCount>=4?2:0)+(contactNearTop?1:0),0,10);
 if(email&&phone&&contactNearTop)add('pass','CONTACT','Email and phone are present near the beginning of the resume.');
 else {if(!email)add('error','CONTACT','No valid email address was detected.','Place a professional email address in the top contact block.');if(!phone)add('warning','CONTACT','A clearly formatted phone number was not detected.','Add a reachable phone number in a simple text format.');if(!contactNearTop)add('warning','CONTACT','Contact details may not be placed in the opening lines.','Keep name, phone, email and profile links together at the top.');}
 if(headingCount>=5)add('pass','SECTIONS',`${headingCount} recognizable resume sections detected.`);else add('warning','SECTIONS',`Only ${headingCount} standard sections were detected.`,'Use conventional headings such as Summary, Skills, Experience, Projects, Education and Certifications.');
 if(bullets>=6)add('pass','BULLET STRUCTURE',`${bullets} structured achievement bullets detected.`);else add('warning','BULLET STRUCTURE',`Only ${bullets} bullet-style lines were detected.`,'Use concise, consistently formatted bullets for responsibilities and achievements.');
 if(numbers>=5)add('pass','MEASURABLE IMPACT',`${numbers} numeric or measurable details detected.`);else add('warning','MEASURABLE IMPACT',`Only ${numbers} measurable details detected.`,'Quantify scope, performance, users, latency, cost, reliability or delivery outcomes where truthful.');
 if(actionHits.length>=5)add('pass','ACTION LANGUAGE',`${actionHits.length} distinct action verbs detected.`);else add('warning','ACTION LANGUAGE',`Only ${actionHits.length} strong action verbs detected.`,'Start bullets with precise verbs such as engineered, automated, scaled, optimized or delivered.');
 if(weakHits.length)add('warning','VAGUE LANGUAGE',`Generic phrases detected: ${weakHits.join(', ')}.`,'Replace claims with specific technical actions, context and results.');
 if(kwTotal>=7)add('pass','TECHNICAL EVIDENCE',`${kwTotal} recognized technical terms across ${Object.values(keywordGroups).filter(a=>a.length).length} skill groups.`);else add('warning','TECHNICAL EVIDENCE',`Only ${kwTotal} recognized technical terms detected.`,'List relevant languages, frameworks, tools and platforms you can substantiate.');
 if(words.length>=250&&words.length<=850)add('pass','LENGTH',`Resume contains ${words.length} words.`);else add('warning','LENGTH',`Resume contains ${words.length} words.`,`A focused technical resume commonly benefits from roughly 250–850 words; tailor length to experience and role.`);
 if(hasLinkedIn||hasGithub)add('pass','PROFESSIONAL LINKS','At least one professional profile or code portfolio link was detected.');else add('warning','PROFESSIONAL LINKS','No LinkedIn or GitHub URL detected.','Add relevant professional or code portfolio links when available.');
 if(formattingRisk)add('warning','PARSER READABILITY','The extracted text contains possible column spacing or decorative-symbol patterns.','Prefer a single-column layout, standard bullets, selectable text and conventional headings.');else add('pass','PARSER READABILITY','No strong multi-column spacing or decorative-symbol warning was found in extracted text.','This is a text-extraction heuristic; it cannot certify visual layout or actual ATS parsing.');
 if(!datePattern)add('warning','TIMELINE','No recognizable year/date was found.','Add dates to education, employment and projects where applicable.');

 // Tougher, evidence-oriented matrix: format, structure, proof and relevance are deliberately weighted.
 const sectionsPts=Math.round((Math.min(headingCount,6)/6)*12);
 const categories=[
  {name:'Contact accuracy & placement',score:(email?5:0)+(phone?3:0)+(contactNearTop?2:0),max:10},
  {name:'Standard sections & hierarchy',score:sectionsPts,max:12},
  {name:'ATS text readability & layout signals',score:Math.min(10,visualLayoutScore),max:10},
  {name:'Technical skills coverage',score:Math.min(12,kwTotal*0.75),max:12},
  {name:'Relevant experience & project evidence',score:Math.min(14,(bullets*0.7)+(datePattern?2:0)+(sections.includes('Experience')?2:0)+(sections.includes('Projects')?2:0)),max:14},
  {name:'Quantified outcomes',score:Math.min(12,numbers*1.5),max:12},
  {name:'Action verbs & specificity',score:Math.min(8,actionHits.length*0.65)+(weakHits.length?0:1),max:9},
  {name:'Professional completeness',score:(hasLinkedIn?2:0)+(hasGithub?2:0)+(sections.includes('Education')?2:0)+(sections.includes('Certifications')?1:0)+(datePattern?1:0),max:8},
  {name:'Conciseness & consistency',score:(words.length>=250&&words.length<=850?5:words.length>=150&&words.length<=1000?3:1)+(bullets>=6?2:0)+(weakHits.length?0:1),max:7},
  {name:'Technical depth & breadth',score:Math.min(6,Object.values(keywordGroups).filter(a=>a.length).length*1.0),max:6}
 ];
 categories.forEach(category=>{category.score=Math.round(Math.min(category.max,category.score));});
 const score=categories.reduce((s,c)=>s+c.score,0);
 const counts={error:diagnostics.filter(d=>d.status==='error').length,warning:diagnostics.filter(d=>d.status==='warning').length,pass:diagnostics.filter(d=>d.status==='pass').length};
 return {score,grade:scoreBand(score),counts,categories,diagnostics,kwFound:keywordGroups,kwTotal,jdMatch:matchJobDescription(resumeText,jdText),domainRecommendations:recommendDomains(resumeText),wordCount:words.length,formattingAssessment:{likelyColumns,decorativeSymbols,contactNearTop,layoutScore:visualLayoutScore,sourceType:formatSignals.sourceType||'pasted-text',likelyMultiColumn:!!formatSignals.likelyMultiColumn,tables:formatSignals.tables||0,headings:formatSignals.headings||0,lists:formatSignals.lists||0,limitations:'The analyzer evaluates extracted text and structural signals. It cannot reliably inspect font size, margins, color, visual columns or every PDF/DOCX layout feature. For a true visual-format check, upload the original file; pasted text cannot provide visual layout information.'}};
}
module.exports={analyzeResume,TECH_KEYWORDS,DOMAIN_PROFILES};
