/* ══════════════════════════════════════════════════════════
   SmartCourse Kenya DSS — script.js
   KCSE Graduate University Course Advisory System
   ══════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════ DATA ═══════════════════════════════════ */

const UNIS = [
  // NAIROBI
  {name:'University of Nairobi',abbr:'UoN',region:'nairobi',type:'public',color:'#003d8f',emoji:'🦁',logo:'https://upload.wikimedia.org/wikipedia/en/thumb/b/b8/University_of_Nairobi_coat_of_arms.png/200px-University_of_Nairobi_coat_of_arms.png',location:'Nairobi, CBD',founded:'1970',programs:'250+',courses:'Medicine, Law, Engineering, Sciences, Architecture, Arts',tags:['Flagship','Research','National'],web:'uonbi.ac.ke'},
  {name:'Kenyatta University',abbr:'KU',region:'nairobi',type:'public',color:'#006B3F',emoji:'🌟',logo:'https://upload.wikimedia.org/wikipedia/en/thumb/2/2c/Kenyatta_University_logo.png/200px-Kenyatta_University_logo.png',location:'Kahawa, Nairobi',founded:'1985',programs:'180+',courses:'Education, Sciences, Engineering, Business, Arts',tags:['Education','National','Large']},
  {name:'JKUAT',abbr:'JKUAT',region:'nairobi',type:'public',color:'#C8102E',emoji:'⚙️',logo:'https://upload.wikimedia.org/wikipedia/en/thumb/2/21/Jkuat_logo.png/200px-Jkuat_logo.png',location:'Juja, Kiambu',founded:'1994',programs:'120+',courses:'Engineering, Technology, IT, Agriculture, Architecture',tags:['STEM','Technical','Research']},
  {name:'Strathmore University',abbr:'SU',region:'nairobi',type:'private',color:'#1a1a2e',emoji:'🏆',logo:'https://upload.wikimedia.org/wikipedia/en/thumb/0/06/Strathmore_University.png/200px-Strathmore_University.png',location:'Madaraka, Nairobi',founded:'2002',programs:'65+',courses:'Business, Finance, Law, Computing, Engineering',tags:['Private','Top Rated','CFA']},
  {name:'USIU-Africa',abbr:'USIU',region:'nairobi',type:'private',color:'#D4A017',emoji:'🌍',logo:'https://upload.wikimedia.org/wikipedia/en/thumb/e/e4/USIU_Africa.png/200px-USIU_Africa.png',location:'Kasarani, Nairobi',founded:'1969',programs:'45+',courses:'Business, International Relations, IT, Psychology',tags:['Private','International','Nairobi']},
  {name:'Technical University of Kenya',abbr:'TU-K',region:'nairobi',type:'public',color:'#0B9B7B',emoji:'🔧',logo:null,location:'Haile Selassie Ave, Nairobi',founded:'2013',programs:'80+',courses:'Engineering, Applied Sciences, Technology, Business',tags:['Technical','TVET','Practical']},
  {name:'KCA University',abbr:'KCAU',region:'nairobi',type:'private',color:'#374151',emoji:'📊',logo:null,location:'Ruaraka, Nairobi',founded:'2007',programs:'40+',courses:'Accountancy, Business, IT, Finance, Banking',tags:['Private','CPA','Finance']},
  {name:'Zetech University',abbr:'ZU',region:'nairobi',type:'private',color:'#E07B39',emoji:'💡',logo:null,location:'Ruiru, Kiambu',founded:'2015',programs:'35+',courses:'ICT, Business, Hospitality, Media, Engineering',tags:['Private','Growing','Affordable']},
  {name:'Africa Nazarene University',abbr:'ANU',region:'nairobi',type:'private',color:'#7c3aed',emoji:'✝️',logo:null,location:'Ongata Rongai',founded:'1994',programs:'30+',courses:'Business, Education, Theology, Social Work',tags:['Private','Faith-based','Rongai']},
  // RIFT VALLEY
  {name:'Moi University',abbr:'MU',region:'rift',type:'public',color:'#006B3F',emoji:'🌄',logo:'https://upload.wikimedia.org/wikipedia/en/thumb/d/d9/Moi_university_seal.png/200px-Moi_university_seal.png',location:'Eldoret, Uasin Gishu',founded:'1984',programs:'150+',courses:'Medicine, Engineering, Sciences, Arts, Law',tags:['National','Eldoret','Large']},
  {name:'Egerton University',abbr:'EU',region:'rift',type:'public',color:'#C8102E',emoji:'🌾',logo:'https://upload.wikimedia.org/wikipedia/en/thumb/8/8a/Egerton_university_coat_of_arms.png/200px-Egerton_university_coat_of_arms.png',location:'Njoro, Nakuru',founded:'1987',programs:'100+',courses:'Agriculture, Education, Sciences, Business, Veterinary',tags:['Agri','National','Njoro']},
  {name:'Kabarak University',abbr:'KabU',region:'rift',type:'private',color:'#1a1a2e',emoji:'⛪',logo:null,location:'Nakuru',founded:'2002',programs:'50+',courses:'Law, Business, Education, Sciences, Health',tags:['Private','Faith-based','Nakuru']},
  {name:'Laikipia University',abbr:'LU',region:'rift',type:'public',color:'#D4A017',emoji:'🦒',logo:null,location:'Nyahururu, Laikipia',founded:'2013',programs:'40+',courses:'Arts, Sciences, Education, Business',tags:['Public','Growing','Nyahururu']},
  {name:'University of Eldoret',abbr:'UoE',region:'rift',type:'public',color:'#0B9B7B',emoji:'🏃',logo:null,location:'Eldoret',founded:'2013',programs:'55+',courses:'Sciences, Engineering, Agriculture, Business',tags:['Public','Sports','Eldoret']},
  // WESTERN / NYANZA
  {name:'Maseno University',abbr:'MaSU',region:'western',type:'public',color:'#0B9B7B',emoji:'🌊',logo:'https://upload.wikimedia.org/wikipedia/en/thumb/7/76/Maseno_university_seal.png/200px-Maseno_university_seal.png',location:'Maseno, Kisumu',founded:'2001',programs:'90+',courses:'Sciences, Education, Arts, Medicine, Commerce',tags:['National','Kisumu','Lakeside']},
  {name:'Masinde Muliro University',abbr:'MMUST',region:'western',type:'public',color:'#D4A017',emoji:'🌿',logo:null,location:'Kakamega',founded:'2007',programs:'70+',courses:'Engineering, Sciences, Business, Education, Health',tags:['Western','Kakamega','Growing']},
  {name:'Jaramogi Oginga Odinga University',abbr:'JOOUST',region:'western',type:'public',color:'#E07B39',emoji:'🦅',logo:null,location:'Bondo, Siaya',founded:'2009',programs:'50+',courses:'Agriculture, Sciences, Education, Business',tags:['Public','Bondo','Nyanza']},
  {name:'Rongo University',abbr:'RU',region:'western',type:'public',color:'#374151',emoji:'🌱',logo:null,location:'Rongo, Migori',founded:'2016',programs:'30+',courses:'Agriculture, Sciences, Arts, Business',tags:['Public','Rongo','Emerging']},
  {name:'Kisii University',abbr:'KisU',region:'western',type:'public',color:'#C8102E',emoji:'⛰️',logo:null,location:'Kisii Town',founded:'2012',programs:'60+',courses:'Business, Education, Sciences, Law, Health',tags:['Public','Kisii','Growing']},
  // COAST
  {name:'Technical University of Mombasa',abbr:'TUM',region:'coast',type:'public',color:'#C8102E',emoji:'⚓',logo:null,location:'Mombasa Island',founded:'2013',programs:'55+',courses:'Engineering, Maritime, Business, IT, Hospitality',tags:['Technical','Mombasa','Maritime']},
  {name:'Pwani University',abbr:'PU',region:'coast',type:'public',color:'#0B9B7B',emoji:'🌊',logo:null,location:'Kilifi',founded:'2007',programs:'45+',courses:'Sciences, Business, Education, Arts, Marine',tags:['Public','Kilifi','Coastal']},
  {name:'Taita Taveta University',abbr:'TTU',region:'coast',type:'public',color:'#D4A017',emoji:'🦏',logo:null,location:'Voi, Taita Taveta',founded:'2013',programs:'35+',courses:'Sciences, Education, Mining, Business',tags:['Public','Voi','Mining']},
  // CENTRAL
  {name:'Dedan Kimathi University',abbr:'DeKUT',region:'central',type:'public',color:'#006B3F',emoji:'⚗️',logo:null,location:'Nyeri',founded:'2012',programs:'45+',courses:'Engineering, Sciences, Technology, Business',tags:['Technical','Nyeri','STEM']},
  {name:'Mount Kenya University',abbr:'MKU',region:'central',type:'private',color:'#C8102E',emoji:'🏔️',logo:null,location:'Thika, Kiambu',founded:'2008',programs:'80+',courses:'Business, Education, Health, IT, Agriculture',tags:['Private','Large','Affordable']},
  {name:'Karatina University',abbr:'KarU',region:'central',type:'public',color:'#E07B39',emoji:'🌿',logo:null,location:'Karatina, Nyeri',founded:'2013',programs:'35+',courses:'Business, Agri, Education, Sciences',tags:['Public','Growing','Karatina']},
  {name:'Chuka University',abbr:'ChU',region:'central',type:'public',color:'#7c3aed',emoji:'☕',logo:null,location:'Chuka, Tharaka-Nithi',founded:'2013',programs:'30+',courses:'Agriculture, Sciences, Education, Business',tags:['Public','Chuka','Emerging']},
  {name:"Murang'a University of Technology",abbr:'MUT',region:'central',type:'public',color:'#0B9B7B',emoji:'🔩',logo:null,location:"Murang'a Town",founded:'2016',programs:'40+',courses:'Engineering, IT, Business, Applied Sciences, Agriculture',web:'mut.ac.ke',tags:['Public','STEM','Murang\'a','Growing']},
  // ADDITIONAL PRIVATE
  {name:'Daystar University',abbr:'DU',region:'nairobi',type:'private',color:'#0B9B7B',emoji:'☀️',logo:null,location:'Athi River, Machakos',founded:'1994',programs:'40+',courses:'Communication, Business, Education, Theology',tags:['Private','Faith-based','Comm']},
  {name:'United States International University',abbr:'USIU',region:'nairobi',type:'private',color:'#D4A017',emoji:'🌐',logo:null,location:'Kasarani, Nairobi',founded:'1969',programs:'45+',courses:'Business, IR, IT, Psychology, Hospitality',tags:['Private','International','Top-tier']},
  {name:'Catholic University of Eastern Africa',abbr:'CUEA',region:'nairobi',type:'private',color:'#374151',emoji:'✝️',logo:null,location:'Langata, Nairobi',founded:'1984',programs:'50+',courses:'Philosophy, Law, Business, Education, Theology',tags:['Private','Faith-based','Langata']},
  {name:'Pan Africa Christian University',abbr:'PAC',region:'nairobi',type:'private',color:'#7c3aed',emoji:'🕊️',logo:null,location:'Kasarani, Nairobi',founded:'2004',programs:'25+',courses:'Theology, Business, Communication, Education',tags:['Private','Faith-based','Nairobi']},
  {name:'Scott Christian University',abbr:'SCU',region:'western',type:'private',color:'#006B3F',emoji:'📖',logo:null,location:'Machakos',founded:'2011',programs:'20+',courses:'Business, Theology, Education, Agriculture',tags:['Private','Faith-based','Machakos']},
  {name:'Great Lakes University',abbr:'GLUK',region:'western',type:'private',color:'#0B9B7B',emoji:'🏞️',logo:null,location:'Kisumu',founded:'2009',programs:'25+',courses:'Business, Health, IT, Education',tags:['Private','Kisumu','Growing']},
  {name:'Kenya Methodist University',abbr:'KeMU',region:'central',type:'private',color:'#C8102E',emoji:'⛪',logo:null,location:'Meru',founded:'2006',programs:'45+',courses:'Business, Health, Sciences, Education, Theology',tags:['Private','Faith-based','Meru']},
  {name:'Riara University',abbr:'RiU',region:'nairobi',type:'private',color:'#E07B39',emoji:'🎓',logo:null,location:'Nairobi',founded:'2011',programs:'20+',courses:'Law, Business, Communication, IT',tags:['Private','Law','Nairobi']},
  {name:'Multimedia University',abbr:'MMU',region:'nairobi',type:'public',color:'#D4A017',emoji:'📡',logo:null,location:'Nairobi',founded:'2013',programs:'30+',courses:'IT, Engineering, Business, Communication',tags:['Public','Tech','Media']},
];

const COURSES = [
  // SCIENCES
  {name:'Medicine & Surgery (MBChB)',cat:'sciences',field:'Health Sciences',uni:'UoN / Moi / MKU',color:'#006B3F',demand:92,salary:120,growth:'+18%',duration:'6 yrs',grade:'A Plain',tags:['High Demand','Govt','Internship'],careers:'Medical Officer, Surgeon, Specialist, Medical Researcher',detail:'Requires A Plain (12 pts), B+ in Biology, Chemistry, Physics. 1-year mandatory govt internship. Starting KES 80K–100K public service.'},
  {name:'Nursing (BScN)',cat:'sciences',field:'Health Sciences',uni:'UoN / KU / Moi',color:'#0B9B7B',demand:88,salary:70,growth:'+25%',duration:'4 yrs',grade:'B-',tags:['High Demand','Global','HELB'],careers:'Registered Nurse, ICU Nurse, Nurse Educator, Nurse Manager',detail:'Kenya & global demand very high. UK and Canada actively recruiting Kenyan nurses. Starting KES 45K–90K/month.'},
  {name:'Clinical Medicine',cat:'sciences',field:'Health Sciences',uni:'KMTC / KU / Moi',color:'#C8102E',demand:85,salary:65,growth:'+20%',duration:'3 yrs',grade:'C+',tags:['KMTC','County','Practical'],careers:'Clinical Officer, Community Health Officer, Public Health Officer',detail:'KMTC diploma most accessible. University degree pathway available. High demand in county hospitals and health centres.'},
  {name:'Pharmacy (BPharm)',cat:'sciences',field:'Health Sciences',uni:'UoN / KU / JKUAT',color:'#D4A017',demand:82,salary:80,growth:'+15%',duration:'4 yrs',grade:'B',tags:['Health','Science','Regulated'],careers:'Pharmacist, Clinical Pharmacist, Drug Inspector, Pharmaceutical Sales',detail:'PPB registration required after graduation. Growing private pharmacy sector and hospital demand.'},
  {name:'Medical Laboratory Sciences',cat:'sciences',field:'Health Sciences',uni:'JKUAT / KU / Moi',color:'#7c3aed',demand:78,salary:65,growth:'+17%',duration:'4 yrs',grade:'B-',tags:['Lab','Diagnostics','STEM'],careers:'Medical Lab Scientist, Pathologist Assistant, Lab Manager, Research Scientist',detail:'Diagnostic services growing rapidly. KHSSP equipment rollout driving lab expansion across Kenya.'},
  {name:'Public Health',cat:'sciences',field:'Health Sciences',uni:'KU / Moi / JKUAT',color:'#E07B39',demand:75,salary:60,growth:'+14%',duration:'4 yrs',grade:'C+',tags:['Community','NGO','Govt'],careers:'Public Health Officer, Epidemiologist, Health Promotion Officer, NGO Coordinator',detail:'County health departments and NGOs major employers. MSc Public Health adds significant career value.'},
  {name:'Physiotherapy',cat:'sciences',field:'Health Sciences',uni:'KU / KMTC / Moi',color:'#006B3F',demand:74,salary:62,growth:'+16%',duration:'4 yrs',grade:'B-',tags:['Rehab','Hospital','Growing'],careers:'Physiotherapist, Rehabilitation Specialist, Sports Physio, Occupational Therapist',detail:'Growing sports medicine, occupational health, and rehabilitation sectors. Good private practice potential.'},
  {name:'Nutrition & Dietetics',cat:'sciences',field:'Health Sciences',uni:'UoN / KU / Egerton',color:'#0B9B7B',demand:72,salary:58,growth:'+13%',duration:'4 yrs',grade:'C+',tags:['Health','NGO','Hospital'],careers:'Nutritionist, Dietitian, Food Security Analyst, Public Health Nutritionist',detail:'UNICEF, WFP, and county hospitals are major employers. Food security sector growing rapidly.'},

  // TECH
  {name:'Computer Science',cat:'tech',field:'Technology',uni:'UoN / JKUAT / Strathmore',color:'#0B9B7B',demand:95,salary:115,growth:'+32%',duration:'4 yrs',grade:'B',tags:['Top Demand','Silicon Savannah','HELB'],careers:'Software Engineer, Data Scientist, System Analyst, Tech Entrepreneur',detail:'Kenya\'s Silicon Savannah is Africa\'s leading tech hub. Safaricom, banks, startups driving demand. Median KES 90K–150K.'},
  {name:'Software Engineering',cat:'tech',field:'Technology',uni:'JKUAT / Strathmore / MKU',color:'#006B3F',demand:93,salary:110,growth:'+30%',duration:'4 yrs',grade:'B',tags:['Top Demand','Coding','Startup'],careers:'Software Developer, DevOps Engineer, Mobile Developer, CTO',detail:'Kenyan fintech (M-PESA ecosystem), e-commerce, and startup sector driving very high demand.'},
  {name:'Information Technology',cat:'tech',field:'Technology',uni:'UoN / JKUAT / Zetech',color:'#D4A017',demand:88,salary:90,growth:'+28%',duration:'4 yrs',grade:'C+',tags:['Broad','Versatile','Industry'],careers:'IT Manager, Network Engineer, Systems Administrator, Cybersecurity Analyst',detail:'Wide range of employers — banks, hospitals, government, NGOs all hiring IT professionals.'},
  {name:'Data Science & Analytics',cat:'tech',field:'Technology',uni:'Strathmore / UoN / JKUAT',color:'#C8102E',demand:90,salary:110,growth:'+35%',duration:'4 yrs',grade:'B',tags:['Fastest Growing','AI','Analytics'],careers:'Data Scientist, Business Analyst, Machine Learning Engineer, BI Developer',detail:'Safaricom, banks, government analytics departments driving massive demand. Average starting KES 80K–140K.'},
  {name:'Electrical & Electronic Engineering',cat:'tech',field:'Engineering',uni:'UoN / JKUAT / TU-K',color:'#E07B39',demand:85,salary:95,growth:'+18%',duration:'4 yrs',grade:'B',tags:['STEM','ERC','Infrastructure'],careers:'Electrical Engineer, Power Systems Engineer, Telecoms Engineer, Project Manager',detail:'Kenya Power, Safaricom, KETRACO, and renewable energy sector (geothermal, solar) driving demand.'},
  {name:'Civil Engineering',cat:'tech',field:'Engineering',uni:'UoN / JKUAT / TU-K',color:'#374151',demand:84,salary:90,growth:'+16%',duration:'4 yrs',grade:'B',tags:['Infrastructure','Govt','NCA'],careers:'Civil Engineer, Structural Engineer, Project Manager, Roads Engineer',detail:'Kenya roads, housing, and dam infrastructure programme driving sustained demand. NCA registration required.'},
  {name:'Mechanical Engineering',cat:'tech',field:'Engineering',uni:'UoN / JKUAT / Moi',color:'#006B3F',demand:80,salary:88,growth:'+15%',duration:'4 yrs',grade:'B',tags:['Industry','Manufacturing','STEM'],careers:'Mechanical Engineer, Production Manager, Manufacturing Engineer, Maintenance Engineer',detail:'EPZ manufacturing, automotive sector, and engineering consultancies are key employers.'},
  {name:'Architecture',cat:'tech',field:'Built Environment',uni:'UoN / TU-K / Kabarak',color:'#7c3aed',demand:76,salary:80,growth:'+13%',duration:'5 yrs',grade:'B',tags:['Creative+STEM','AAK','Portfolio'],careers:'Architect, Urban Planner, Interior Designer, Project Manager',detail:'Kenya housing boom and Nairobi urban development driving demand. AAK membership required for professional practice.'},
  {name:'Geospatial Engineering / GIS',cat:'tech',field:'Technology',uni:'UoN / JKUAT / DeKUT',color:'#0B9B7B',demand:75,salary:78,growth:'+20%',duration:'4 yrs',grade:'B-',tags:['Spatial','GIS','Survey'],careers:'GIS Analyst, Surveyor, Remote Sensing Specialist, Urban Planner',detail:'Ardhi House, county governments, and land developers major employers. Drone technology creating new opportunities.'},
  {name:'Telecommunications Engineering',cat:'tech',field:'Engineering',uni:'JKUAT / TU-K / Moi',color:'#C8102E',demand:82,salary:92,growth:'+22%',duration:'4 yrs',grade:'B',tags:['Telecoms','5G','Networks'],careers:'Telecoms Engineer, Network Architect, RF Engineer, IT Consultant',detail:'Safaricom, Airtel, and government ICT initiatives driving sustained demand in telecoms sector.'},

  // BUSINESS
  {name:'Bachelor of Commerce (BCom)',cat:'business',field:'Business',uni:'UoN / KU / Strathmore',color:'#D4A017',demand:80,salary:75,growth:'+10%',duration:'4 yrs',grade:'C+',tags:['CPA','Versatile','HELB'],careers:'Accountant, Finance Manager, Auditor, Business Analyst',detail:'CPA-K pathway adds significant earning potential. Big 4 accounting firms + banks are major employers.'},
  {name:'Actuarial Science',cat:'business',field:'Business & Math',uni:'UoN / Strathmore / JKUAT',color:'#006B3F',demand:85,salary:140,growth:'+14%',duration:'4 yrs',grade:'A-',tags:['Top Salary','Insurance','Quant'],careers:'Actuary, Risk Manager, Insurance Analyst, Pension Consultant',detail:'Highest median salary for Kenyan graduates. Insurance Regulatory Authority (IRA) and banks. Starting KES 100K–180K.'},
  {name:'Finance & Investment',cat:'business',field:'Business',uni:'Strathmore / UoN / KCAU',color:'#0B9B7B',demand:82,salary:90,growth:'+13%',duration:'4 yrs',grade:'B-',tags:['CFA','NSE','Banking'],careers:'Investment Analyst, Fund Manager, Financial Advisor, Banker',detail:'NSE, commercial banks, and investment firms. CFA designation greatly increases earning potential.'},
  {name:'Business Administration (MBA)',cat:'business',field:'Business',uni:'UoN / Strathmore / USIU',color:'#C8102E',demand:78,salary:80,growth:'+9%',duration:'4 yrs',grade:'C+',tags:['Management','Versatile','NGO'],careers:'Business Manager, Operations Manager, Entrepreneur, Management Consultant',detail:'Versatile degree accepted across all sectors. Entrepreneurship focus aligns well with Kenya\'s startup ecosystem.'},
  {name:'Marketing',cat:'business',field:'Business',uni:'KU / Strathmore / USIU',color:'#E07B39',demand:75,salary:72,growth:'+11%',duration:'4 yrs',grade:'C+',tags:['Digital','Brand','Creative'],careers:'Marketing Manager, Brand Strategist, Digital Marketer, Sales Director',detail:'Digital marketing boom in Kenya. Safaricom, FMCG companies, and agencies are major employers.'},
  {name:'Human Resource Management',cat:'business',field:'Business',uni:'KU / JKUAT / MKU',color:'#7c3aed',demand:72,salary:68,growth:'+8%',duration:'4 yrs',grade:'C+',tags:['HR','IHRM','People'],careers:'HR Manager, Recruitment Officer, Training & Dev Manager, Labour Relations',detail:'IHRM Kenya registration available. Growing corporate sector demanding qualified HR professionals.'},
  {name:'International Business',cat:'business',field:'Business',uni:'USIU / Strathmore / MKU',color:'#D4A017',demand:74,salary:75,growth:'+12%',duration:'4 yrs',grade:'C+',tags:['Trade','Diaspora','Export'],careers:'Trade Analyst, Export Manager, Diplomat, International Relations Officer',detail:'EAC integration and Kenya\'s trade hub status driving demand. Good entry point for diplomatic and trade careers.'},

  // SOCIAL SCIENCES / LAW
  {name:'Law (LLB)',cat:'social',field:'Law',uni:'UoN / Kabarak / Moi',color:'#C8102E',demand:80,salary:100,growth:'+12%',duration:'4 yrs + KSL',tags:['High Earning','KSL','Advocacy'],careers:'Advocate, State Counsel, Legal Advisor, Magistrate, Judge',detail:'4 yrs university + 1 yr Kenya School of Law (KSL). Bar exam required. Starting KES 60K–300K+ with experience.'},
  {name:'International Relations',cat:'social',field:'Social Sciences',uni:'USIU / UoN / KU',color:'#0B9B7B',demand:72,salary:75,growth:'+10%',duration:'4 yrs',grade:'B-',tags:['UN','Diplomacy','NGO'],careers:'Diplomat, UN Officer, NGO Programme Manager, Foreign Affairs Officer',detail:'UN agencies in Nairobi (UNEP, UN-Habitat), African Union, EAC are major employers. Nairobi as UN HQ hub.'},
  {name:'Political Science & Public Admin',cat:'social',field:'Social Sciences',uni:'UoN / Moi / Maseno',color:'#374151',demand:68,salary:65,growth:'+8%',duration:'4 yrs',grade:'C+',tags:['Govt','NGO','Policy'],careers:'Policy Analyst, County Officer, NGO Director, Civil Servant',detail:'County governments, national ministries, and development organisations are key employers.'},
  {name:'Social Work & Community Development',cat:'social',field:'Social Sciences',uni:'KU / Moi / MKU',color:'#D4A017',demand:70,salary:58,growth:'+11%',duration:'4 yrs',grade:'C+',tags:['NGO','Community','Govt'],careers:'Social Worker, Community Development Officer, Child Protection Officer, Counsellor',detail:'NCCS registration required. Large NGO sector in Kenya employs thousands of social workers.'},
  {name:'Psychology',cat:'social',field:'Social Sciences',uni:'USIU / UoN / MKU',color:'#7c3aed',demand:72,salary:65,growth:'+14%',duration:'4 yrs',grade:'C+',tags:['Mental Health','Counselling','HR'],careers:'Counselling Psychologist, Organizational Psychologist, HR Specialist, Therapist',detail:'Growing mental health awareness in Kenya driving demand. Kenya Psychological Association membership available.'},
  {name:'Journalism & Mass Communication',cat:'social',field:'Media',uni:'UoN / KU / USIU',color:'#E07B39',demand:70,salary:62,growth:'+10%',duration:'4 yrs',grade:'C+',tags:['Media','Digital','PR'],careers:'Journalist, PR Specialist, Digital Content Creator, Media Manager',detail:'Digital media transition creating new roles beyond traditional journalism. Brand/PR sector offers competitive salaries.'},
  {name:'Criminology & Security Studies',cat:'social',field:'Security',uni:'KU / Moi / USIU',color:'#374151',demand:74,salary:68,growth:'+15%',duration:'4 yrs',grade:'C+',tags:['Security','Police','Govt'],careers:'Criminologist, Police Officer, Security Analyst, Prison Officer, Intelligence Analyst',detail:'National Police Service, NIS, KDF and private security sector. Growing cybersecurity integration with security studies.'},

  // ARTS & EDUCATION
  {name:'Education (Arts/Science)',cat:'arts',field:'Education',uni:'KU / Maseno / Moi',color:'#0B9B7B',demand:78,salary:55,growth:'+8%',duration:'4 yrs',grade:'C+',tags:['TSC','Govt','Stable'],careers:'Secondary School Teacher, Curriculum Developer, Education Officer, Principal',detail:'TSC employs hundreds of thousands of teachers. BEd or P1 certificate needed. Job security and pension excellent.'},
  {name:'Early Childhood Development (ECDE)',cat:'arts',field:'Education',uni:'KU / MKU / Maseno',color:'#D4A017',demand:72,salary:50,growth:'+12%',duration:'4 yrs',grade:'C',tags:['Teaching','County','Community'],careers:'ECD Teacher, ECDE Centre Owner, Child Development Specialist',detail:'County governments mainstreaming ECDE. Entrepreneurship opportunity through private ECD centres.'},
  {name:'Special Needs Education',cat:'arts',field:'Education',uni:'KU / Maseno / Moi',color:'#C8102E',demand:70,salary:52,growth:'+10%',duration:'4 yrs',grade:'C+',tags:['Inclusive','TSC','NGO'],careers:'Special Needs Teacher, Disability Specialist, Rehab Officer, School Head',detail:'Government mandate for inclusive education increasing demand. MoE and NGOs are major employers.'},
  {name:'Fine Arts & Design',cat:'arts',field:'Arts & Creative',uni:'UoN / Kenyatta',color:'#D4A017',demand:58,salary:58,growth:'+10%',duration:'4 yrs',grade:'C+',tags:['Creative','Arts','Portfolio'],careers:'Graphic Designer, Animator, Fashion Designer, Art Director',detail:'Digital design skills dramatically increase earning potential. Freelance and agency markets growing.'},
  {name:'Music & Performing Arts',cat:'arts',field:'Arts & Culture',uni:'KU / UoN',color:'#7c3aed',demand:55,salary:55,growth:'+8%',duration:'4 yrs',grade:'C',tags:['Creative','Culture','Arts'],careers:'Music Teacher, Performer, Music Producer, Arts Manager',detail:'Digital streaming creating new revenue streams. Music education and church sector offer employment.'},
  {name:'Library & Information Science',cat:'arts',field:'Information Management',uni:'UoN / KU / Maseno',color:'#374151',demand:60,salary:58,growth:'+5%',duration:'4 yrs',grade:'C+',tags:['Information','Research','Academic'],careers:'Librarian, Records Manager, Archivist, Information Analyst',detail:'Digital records management creating new roles beyond traditional library positions.'},
  {name:'Gender & Development Studies',cat:'arts',field:'Social Sciences',uni:'KU / UoN / Maseno',color:'#E07B39',demand:62,salary:56,growth:'+9%',duration:'4 yrs',grade:'C+',tags:['NGO','Gender','Development'],careers:'Gender Officer, Programme Manager, Policy Analyst, NGO Director',detail:'UN agencies and NGOs in Nairobi employ Gender Studies graduates. Growing government gender mainstreaming roles.'},
  {name:'Hospitality & Tourism Management',cat:'arts',field:'Hospitality',uni:'Zetech / MKU / TUM',color:'#D4A017',demand:68,salary:60,growth:'+14%',duration:'4 yrs',grade:'C+',tags:['Tourism','Hotel','Export'],careers:'Hotel Manager, Tourism Officer, Event Planner, Airline Crew',detail:'Kenya tourism recovery post-COVID plus growing domestic tourism. Safari, beach, and conference tourism sectors.'},

  // AGRICULTURE
  {name:'Agriculture & Agri-Business',cat:'agri',field:'Agriculture',uni:'Egerton / UoN / JKUAT',color:'#006B3F',demand:70,salary:65,growth:'+14%',duration:'4 yrs',grade:'C+',tags:['Agriculture','Agri-Biz','Field'],careers:'Agronomist, Farm Manager, Agri-Business Analyst, Food Technologist',detail:'Kenya food security agenda + private agribusiness growth driving demand.'},
  {name:'Horticulture',cat:'agri',field:'Agriculture',uni:'Egerton / UoN / JOOUST',color:'#0B9B7B',demand:72,salary:62,growth:'+16%',duration:'4 yrs',grade:'C+',tags:['Export','Horticulture','Field'],careers:'Horticulturist, Export Coordinator, Quality Inspector, Farm Consultant',detail:'Kenya is Africa\'s largest exporter of cut flowers. High demand for horticulture professionals.'},
  {name:'Food Science & Technology',cat:'agri',field:'Agriculture & Science',uni:'UoN / JKUAT / Egerton',color:'#E07B39',demand:74,salary:66,growth:'+18%',duration:'4 yrs',grade:'C+',tags:['STEM+Agri','Food Safety','Lab'],careers:'Food Technologist, QA Manager, KEBS Inspector, Product Developer',detail:'Growing food processing industry and KEBS compliance requirements drive strong demand.'},
  {name:'Environmental Science',cat:'agri',field:'Environment',uni:'UoN / KU / Egerton',color:'#006B3F',demand:70,salary:64,growth:'+15%',duration:'4 yrs',grade:'C+',tags:['NEMA','Green','Field'],careers:'Environmentalist, NEMA Officer, EIA Consultant, Climate Analyst',detail:'NEMA mandatory compliance and international climate finance creating growing demand.'},
  {name:'Natural Resource Management',cat:'agri',field:'Environment & Agriculture',uni:'Egerton / Moi / TTU',color:'#D4A017',demand:68,salary:62,growth:'+12%',duration:'4 yrs',grade:'C+',tags:['Wildlife','Conservation','Field'],careers:'Wildlife Officer, KWS Ranger, Water Resource Manager, Forest Officer',detail:'KWS, KFS, WRMA are major employers. Wildlife conservation and eco-tourism integration growing.'},
  {name:'Veterinary Medicine',cat:'agri',field:'Agriculture & Health',uni:'UoN / Egerton / Moi',color:'#C8102E',demand:75,salary:72,growth:'+13%',duration:'5 yrs',grade:'B',tags:['Livestock','Wildlife','Health'],careers:'Veterinary Officer, Livestock Inspector, Zoo Vet, Veterinary Researcher',detail:'KVB registration required. Livestock sector, wildlife conservation, and growing pet industry drive demand.'},

  // SCIENCES (additional)
  {name:'Biochemistry',cat:'sciences',field:'Health Sciences',uni:'UoN / JKUAT / Moi',color:'#7c3aed',demand:76,salary:68,growth:'+14%',duration:'4 yrs',grade:'B-',tags:['Research','Lab','Health'],careers:'Biochemist, Pharmaceutical Researcher, Clinical Biochemist, Biotech Analyst',detail:'Growing pharmaceutical and biotech industry in Kenya. Research institutes and hospitals are major employers.'},
  {name:'Radiography & Imaging',cat:'sciences',field:'Health Sciences',uni:'KU / Moi / KMTC',color:'#006B3F',demand:77,salary:65,growth:'+18%',duration:'4 yrs',grade:'B-',tags:['Health','Diagnostics','Imaging'],careers:'Radiographer, Radiology Technician, MRI Technician, Sonographer',detail:'Growing diagnostics sector with modern hospital equipment expansion across Kenya. High international demand.'},
  {name:'Optometry',cat:'sciences',field:'Health Sciences',uni:'MMUST / KU',color:'#0B9B7B',demand:70,salary:60,growth:'+13%',duration:'4 yrs',grade:'B-',tags:['Eyes','Health','Clinical'],careers:'Optometrist, Optical Dispenser, Vision Therapist, Eye Clinic Manager',detail:'Underpenetrated market with strong growth in eyecare. Urban centres and NGO vision programmes are major employers.'},
  {name:'Dentistry (BDS)',cat:'sciences',field:'Health Sciences',uni:'UoN / Moi',color:'#C8102E',demand:78,salary:110,growth:'+15%',duration:'5 yrs',grade:'A-',tags:['Health','High Earning','Clinical'],careers:'Dentist, Oral Surgeon, Dental Specialist, Lecturer',detail:'Very high earning potential in private practice. Public sector salaries are modest but growing. KDA registration required.'},
  {name:'Health Records & Information Management',cat:'sciences',field:'Health Sciences',uni:'KU / KMTC / Moi',color:'#D4A017',demand:70,salary:55,growth:'+12%',duration:'3 yrs',grade:'C+',tags:['Health IT','Records','Govt'],careers:'Health Records Officer, Hospital Administrator, Medical Coder, HIS Manager',detail:'Digital health records expansion across county hospitals creating strong demand.'},
  {name:'Community Health',cat:'sciences',field:'Health Sciences',uni:'KU / JKUAT / Moi',color:'#E07B39',demand:72,salary:55,growth:'+15%',duration:'3 yrs',grade:'C+',tags:['NGO','Community','Govt'],careers:'Community Health Officer, Village Health Promoter, NGO Health Worker',detail:'County health systems and NGOs employing many community health workers. Govt policy mandates community health coverage.'},
  {name:'Biomedical Engineering',cat:'sciences',field:'Health Sciences & Engineering',uni:'JKUAT / UoN / MUT',color:'#374151',demand:80,salary:88,growth:'+22%',duration:'4 yrs',grade:'B',tags:['Health','Engineering','Innovation'],careers:'Biomedical Engineer, Medical Device Technician, Hospital Equipment Manager, Researcher',detail:'Bridges health and engineering. Growing hospital equipment maintenance and medical device industry in Kenya.'},
  {name:'Epidemiology & Disease Control',cat:'sciences',field:'Health Sciences',uni:'UoN / KU / Moi',color:'#0B9B7B',demand:74,salary:65,growth:'+17%',duration:'4 yrs',grade:'B-',tags:['Research','Public Health','WHO'],careers:'Epidemiologist, Disease Surveillance Officer, WHO/CDC Researcher, Ministry of Health Officer',detail:'Post-pandemic demand for epidemiologists has grown significantly. MoH, WHO, CDC Africa are key employers.'},
  {name:'Occupational Therapy',cat:'sciences',field:'Health Sciences',uni:'KU / Moi',color:'#7c3aed',demand:68,salary:58,growth:'+12%',duration:'4 yrs',grade:'B-',tags:['Rehabilitation','Health','NGO'],careers:'Occupational Therapist, Rehabilitation Specialist, Disability Advisor, School Therapist',detail:'Growing disability inclusion mandate and rehabilitation sector across Kenya. NGOs and county hospitals hire OTs.'},

  // TECH (additional)
  {name:'Cybersecurity',cat:'tech',field:'Technology',uni:'Strathmore / JKUAT / UoN',color:'#C8102E',demand:92,salary:120,growth:'+38%',duration:'4 yrs',grade:'B',tags:['Security','Fastest Growing','Banking'],careers:'Cybersecurity Analyst, Ethical Hacker, SOC Analyst, CISO',detail:'Banks, telcos, and government critical infrastructure driving massive demand. Certified Ethical Hacker (CEH) and CISSP highly valued. Starting KES 100K–180K.'},
  {name:'Artificial Intelligence & Machine Learning',cat:'tech',field:'Technology',uni:'Strathmore / JKUAT / UoN',color:'#006B3F',demand:93,salary:130,growth:'+42%',duration:'4 yrs',grade:'B+',tags:['AI','Fastest Growing','Top Salary'],careers:'AI Engineer, ML Researcher, NLP Developer, AI Product Manager',detail:'Fastest-growing niche in Kenya\'s tech sector. Safaricom, banks, and international remote roles available. Starting KES 120K–200K+.'},
  {name:'Cloud Computing & DevOps',cat:'tech',field:'Technology',uni:'JKUAT / Strathmore / DeKUT',color:'#0B9B7B',demand:88,salary:115,growth:'+35%',duration:'4 yrs',grade:'B',tags:['AWS','Cloud','DevOps'],careers:'Cloud Architect, DevOps Engineer, Site Reliability Engineer, Platform Engineer',detail:'AWS, Azure, and GCP certifications complement this degree. Remote work opportunities with international companies very common.'},
  {name:'Environmental Engineering',cat:'tech',field:'Engineering',uni:'UoN / JKUAT / TU-K',color:'#006B3F',demand:74,salary:82,growth:'+16%',duration:'4 yrs',grade:'B',tags:['Green','Environment','NEMA'],careers:'Environmental Engineer, Waste Management Engineer, EIA Specialist, Water Engineer',detail:'NEMA compliance requirements and Kenya\'s Affordable Housing Programme driving demand for environmental engineers.'},
  {name:'Chemical Engineering',cat:'tech',field:'Engineering',uni:'UoN / JKUAT / Moi',color:'#D4A017',demand:76,salary:85,growth:'+14%',duration:'4 yrs',grade:'B',tags:['Industry','Manufacturing','Chemical'],careers:'Chemical Engineer, Process Engineer, Petroleum Chemist, Production Manager',detail:'EPZ industries, petroleum sector, and food/beverage manufacturing firms employ chemical engineers.'},
  {name:'Petroleum & Mining Engineering',cat:'tech',field:'Engineering',uni:'UoN / Moi / DeKUT',color:'#E07B39',demand:72,salary:100,growth:'+11%',duration:'4 yrs',grade:'B',tags:['Energy','Mining','High Earning'],careers:'Petroleum Engineer, Mining Engineer, Geologist, Energy Consultant',detail:'Kenya oil exploration (Turkana basin) and mining sector. High earning potential especially with international energy firms.'},
  {name:'Agricultural Engineering',cat:'tech',field:'Engineering & Agriculture',uni:'JKUAT / Egerton / MUT',color:'#7c3aed',demand:70,salary:75,growth:'+14%',duration:'4 yrs',grade:'B-',tags:['Agri','Engineering','Irrigation'],careers:'Agricultural Engineer, Irrigation Specialist, Farm Machinery Engineer, Agri-Tech Developer',detail:'Kenya irrigation schemes, mechanised farming, and agri-tech startups driving demand.'},
  {name:'Urban & Regional Planning',cat:'tech',field:'Built Environment',uni:'UoN / TU-K / DeKUT',color:'#374151',demand:72,salary:75,growth:'+13%',duration:'4 yrs',grade:'B-',tags:['Planning','County','Urban'],careers:'Urban Planner, County Spatial Planner, Real Estate Developer, Infrastructure Analyst',detail:'Nairobi urbanisation, Affordable Housing Programme, and county devolution driving strong demand for urban planners.'},
  {name:'Quantity Surveying',cat:'tech',field:'Built Environment',uni:'UoN / TU-K / KabU',color:'#0B9B7B',demand:74,salary:80,growth:'+14%',duration:'4 yrs',grade:'B-',tags:['Construction','BOQ','NCA'],careers:'Quantity Surveyor, Cost Engineer, Contracts Manager, Project Estimator',detail:'Booming construction sector and Affordable Housing Programme driving very high demand. AQSK membership required.'},
  {name:'Marine Engineering',cat:'tech',field:'Engineering',uni:'TUM / KU / Pwani',color:'#C8102E',demand:68,salary:85,growth:'+12%',duration:'4 yrs',grade:'B',tags:['Maritime','Shipping','Coast'],careers:'Marine Engineer, Ship Officer, Port Engineer, Offshore Engineer',detail:'Kenya Ports Authority, shipping companies, and Lamu Port Special Economic Zone creating opportunities. High international mobility.'},
  {name:'Aeronautical Engineering',cat:'tech',field:'Engineering',uni:'UoN / TU-K',color:'#374151',demand:70,salary:95,growth:'+13%',duration:'4 yrs',grade:'B+',tags:['Aviation','KCAA','High Earning'],careers:'Aeronautical Engineer, Aircraft Maintenance Engineer, Aviation Safety Officer, Air Traffic Systems',detail:'Kenya Airways, KCAA, and the growing aviation sector employ aeronautical engineers. International opportunities very high.'},
  {name:'Renewable Energy Engineering',cat:'tech',field:'Engineering',uni:'JKUAT / UoN / DeKUT / MUT',color:'#006B3F',demand:84,salary:90,growth:'+28%',duration:'4 yrs',grade:'B',tags:['Green Energy','Solar','Geothermal'],careers:'Renewable Energy Engineer, Solar Systems Designer, Geothermal Engineer, Energy Auditor',detail:'Kenya geothermal (KenGen), solar, and wind energy sectors booming. Vision 2030 green energy targets driving major investment.'},
  {name:'Blockchain & FinTech',cat:'tech',field:'Technology',uni:'Strathmore / JKUAT / UoN',color:'#7c3aed',demand:82,salary:108,growth:'+33%',duration:'4 yrs',grade:'B',tags:['FinTech','Crypto','Innovation'],careers:'Blockchain Developer, Smart Contract Engineer, DeFi Analyst, FinTech Product Manager',detail:'M-PESA ecosystem and growing FinTech scene in Nairobi. Regional leadership in mobile money creating demand.'},
  {name:'Game Development & Animation',cat:'tech',field:'Technology & Creative',uni:'Zetech / Strathmore / MMU',color:'#E07B39',demand:65,salary:75,growth:'+22%',duration:'4 yrs',grade:'C+',tags:['Gaming','Animation','Creative'],careers:'Game Developer, 3D Animator, VFX Artist, AR/VR Developer',detail:'Emerging African gaming market and global outsourcing of animation work. Remote freelance opportunities very significant.'},

  // BUSINESS (additional)
  {name:'Accounting & CPA',cat:'business',field:'Business',uni:'KCA / UoN / Strathmore',color:'#374151',demand:82,salary:80,growth:'+10%',duration:'4 yrs',grade:'C+',tags:['CPA','Big 4','Audit'],careers:'Auditor, Tax Accountant, Forensic Accountant, Finance Director',detail:'CPA-K certification is mandatory for senior accounting roles. Big 4 firms (Deloitte, PwC, EY, KPMG) actively recruit. Starting KES 50K–90K.'},
  {name:'Supply Chain & Logistics',cat:'business',field:'Business',uni:'KU / JKUAT / Strathmore',color:'#C8102E',demand:80,salary:78,growth:'+15%',duration:'4 yrs',grade:'C+',tags:['Logistics','SGS','Trade'],careers:'Supply Chain Manager, Procurement Officer, Logistics Coordinator, Warehouse Manager',detail:'Kenya as East Africa\'s logistics hub driving demand. CIPS certification adds significant value.'},
  {name:'Insurance & Risk Management',cat:'business',field:'Business',uni:'UoN / Strathmore / KCAU',color:'#D4A017',demand:76,salary:80,growth:'+13%',duration:'4 yrs',grade:'C+',tags:['Insurance','IRA','Risk'],careers:'Insurance Underwriter, Risk Analyst, Claims Manager, Actuary (entry)',detail:'IRA-regulated sector growing rapidly. AIIK membership available. Pension and insurance industry employ thousands.'},
  {name:'Real Estate & Property Management',cat:'business',field:'Business',uni:'UoN / KU / Strathmore',color:'#0B9B7B',demand:78,salary:82,growth:'+18%',duration:'4 yrs',grade:'C+',tags:['Property','Real Estate','Valuation'],careers:'Property Manager, Land Economist, Real Estate Agent, Valuer',detail:'Kenya housing boom and Nairobi\'s growing real estate market. Registration with ISK (Institution of Surveyors of Kenya) required.'},
  {name:'Project Management',cat:'business',field:'Business',uni:'USIU / Strathmore / MKU',color:'#E07B39',demand:80,salary:85,growth:'+14%',duration:'4 yrs',grade:'C+',tags:['PMP','NGO','Versatile'],careers:'Project Manager, Programme Director, Agile Scrum Master, PMO Analyst',detail:'PMP certification adds great value. NGOs, government, and corporates all require project managers. Very versatile.'},
  {name:'Economics',cat:'business',field:'Business & Social Sciences',uni:'UoN / KU / Maseno',color:'#374151',demand:76,salary:75,growth:'+11%',duration:'4 yrs',grade:'B-',tags:['Policy','Research','Govt'],careers:'Economist, Policy Analyst, Research Analyst, World Bank Consultant',detail:'World Bank, IMF, Treasury, CBK, and research institutions employ economists. Quantitative skills are valued highly.'},
  {name:'Banking & Financial Services',cat:'business',field:'Business',uni:'KCAU / Strathmore / UoN',color:'#006B3F',demand:78,salary:80,growth:'+11%',duration:'4 yrs',grade:'C+',tags:['Banking','CBK','Fintech'],careers:'Bank Officer, Credit Analyst, Relationship Manager, Digital Banking Specialist',detail:'Kenya\'s vibrant banking sector (KCB, Equity, Co-op, Absa, Standard Bank) employing thousands each year.'},
  {name:'Entrepreneurship & Innovation',cat:'business',field:'Business',uni:'Strathmore / USIU / KU',color:'#7c3aed',demand:72,salary:70,growth:'+16%',duration:'4 yrs',grade:'C+',tags:['Startup','Biashara','Innovation'],careers:'Entrepreneur, Business Incubator Manager, Venture Capital Analyst, Startup Mentor',detail:'Kenya\'s startup ecosystem (Nairobi Silicon Savannah) is Africa\'s most vibrant. iHub, Mara Mentor, Antler Kenya support graduates.'},

  // SOCIAL SCIENCES (additional)
  {name:'Diplomacy & International Studies',cat:'social',field:'Social Sciences',uni:'USIU / UoN / MKU',color:'#7c3aed',demand:70,salary:80,growth:'+11%',duration:'4 yrs',grade:'B-',tags:['UN','Diplomacy','Foreign Affairs'],careers:'Diplomat, Foreign Affairs Officer, UN Programme Officer, Trade Attaché',detail:'Nairobi as UN HQ for Africa (UNEP, UN-Habitat). Ministry of Foreign Affairs, EAC Secretariat hire diplomacy graduates.'},
  {name:'Sociology',cat:'social',field:'Social Sciences',uni:'UoN / KU / Maseno',color:'#E07B39',demand:65,salary:58,growth:'+9%',duration:'4 yrs',grade:'C+',tags:['Research','NGO','Social'],careers:'Sociologist, Community Researcher, NGO Coordinator, County Officer',detail:'Research firms, county governments, and UN agencies employ sociologists for evidence-based programme design.'},
  {name:'Criminology & Forensic Science',cat:'social',field:'Security & Science',uni:'KU / Moi / USIU',color:'#374151',demand:76,salary:72,growth:'+17%',duration:'4 yrs',grade:'B-',tags:['Forensics','Crime','Police'],careers:'Forensic Scientist, Crime Scene Analyst, Intelligence Analyst, Forensic Accountant',detail:'Forensic lab expansion, NIS, DCI and Kenya Police driving demand. Cybercrime investigation is fast-growing niche.'},
  {name:'Peace & Conflict Studies',cat:'social',field:'Social Sciences',uni:'UoN / USIU / Maseno',color:'#0B9B7B',demand:65,salary:62,growth:'+10%',duration:'4 yrs',grade:'C+',tags:['NGO','UN','Peacebuilding'],careers:'Peace Officer, Conflict Mediator, UN Field Officer, Humanitarian Aid Worker',detail:'UN peace missions, NGOs in conflict regions, and Kenya\'s role in regional peacekeeping create career opportunities.'},
  {name:'Development Studies',cat:'social',field:'Social Sciences',uni:'UoN / KU / Maseno',color:'#D4A017',demand:68,salary:62,growth:'+9%',duration:'4 yrs',grade:'C+',tags:['NGO','Development','Policy'],careers:'Development Officer, Aid Worker, M&E Specialist, Donor Relations Manager',detail:'NGOs, USAID, UK Aid, World Bank project offices in Nairobi employ development studies graduates extensively.'},
  {name:'Counselling & Psychotherapy',cat:'social',field:'Social Sciences',uni:'USIU / KU / PAC',color:'#C8102E',demand:74,salary:65,growth:'+18%',duration:'4 yrs',grade:'C+',tags:['Mental Health','Counselling','Clinical'],careers:'Counselling Psychologist, Family Therapist, Trauma Counsellor, School Counsellor',detail:'Growing mental health awareness in Kenya driving demand. KPA registration required. Private practice viable.'},
  {name:'Public Relations & Communication',cat:'social',field:'Media & Communication',uni:'KU / USIU / UoN',color:'#E07B39',demand:72,salary:68,growth:'+13%',duration:'4 yrs',grade:'C+',tags:['PR','Corporate','Media'],careers:'PR Manager, Corporate Communications Officer, Brand Manager, Crisis Communications Specialist',detail:'Corporate sector, NGOs, and government communications departments employ PR professionals across Kenya.'},
  {name:'Film & Media Production',cat:'social',field:'Media',uni:'UoN / KU / MMU',color:'#7c3aed',demand:65,salary:62,growth:'+14%',duration:'4 yrs',grade:'C+',tags:['Film','Video','Digital'],careers:'Film Director, Video Producer, Content Creator, Broadcast Journalist, Documentary Filmmaker',detail:'Growing Kenyan film industry and digital content economy. YouTube and streaming platforms creating viable freelance careers.'},

  // ARTS & EDUCATION (additional)
  {name:'Physical Education & Sports Science',cat:'arts',field:'Education & Sports',uni:'KU / UoN / Maseno',color:'#006B3F',demand:65,salary:55,growth:'+11%',duration:'4 yrs',grade:'C+',tags:['Sports','TSC','Fitness'],careers:'PE Teacher, Sports Coach, Fitness Trainer, Sports Administrator',detail:'TSC employing PE teachers across all secondary schools. Growing sports industry, KPL clubs, and fitness sector.'},
  {name:'Fashion Design & Textile Technology',cat:'arts',field:'Arts & Creative',uni:'UoN / TU-K / Zetech',color:'#D4A017',demand:60,salary:58,growth:'+12%',duration:'4 yrs',grade:'C+',tags:['Fashion','Creative','Entrepreneurship'],careers:'Fashion Designer, Textile Technologist, Boutique Owner, Wardrobe Stylist',detail:'Kenya\'s fashion industry is growing with Nairobi Fashion Week and African fashion exports. Entrepreneurship potential very high.'},
  {name:'Interior Design',cat:'arts',field:'Arts & Creative',uni:'UoN / TU-K / Zetech',color:'#E07B39',demand:65,salary:65,growth:'+14%',duration:'4 yrs',grade:'C+',tags:['Design','Creative','Real Estate'],careers:'Interior Designer, Space Planner, Furniture Designer, Property Staging Specialist',detail:'Nairobi real estate boom and growing hospitality sector driving demand for interior design professionals.'},
  {name:'Theatre & Performing Arts',cat:'arts',field:'Arts & Culture',uni:'KU / UoN',color:'#C8102E',demand:52,salary:52,growth:'+8%',duration:'4 yrs',grade:'C',tags:['Arts','Performance','Culture'],careers:'Actor, Theatre Director, Drama Teacher, Events Entertainer',detail:'Growing entertainment industry and corporate event management. Teaching arts in TSC schools provides stability.'},
  {name:'Adult & Continuing Education',cat:'arts',field:'Education',uni:'UoN / KU / Maseno',color:'#374151',demand:60,salary:52,growth:'+8%',duration:'4 yrs',grade:'C+',tags:['Education','Adult','Community'],careers:'Adult Education Trainer, Literacy Programme Officer, NGO Education Manager',detail:'Government adult literacy programmes and NGO education initiatives employ adult education specialists.'},
  {name:'Guidance & Counselling (Education)',cat:'arts',field:'Education',uni:'KU / Maseno / Moi',color:'#7c3aed',demand:68,salary:54,growth:'+10%',duration:'4 yrs',grade:'C+',tags:['TSC','Counselling','School'],careers:'School Counsellor, Career Guidance Advisor, Education Psychologist, TSC Officer',detail:'Every secondary school required to have a guidance and counselling teacher. TSC employment stable.'},
  {name:'Linguistics & Language Studies',cat:'arts',field:'Humanities',uni:'UoN / KU / Maseno',color:'#0B9B7B',demand:60,salary:58,growth:'+9%',duration:'4 yrs',grade:'C+',tags:['Languages','Translation','Humanities'],careers:'Linguist, Translator, Language Teacher, Foreign Affairs Officer',detail:'UN translation services, diplomatic missions, and multilingual media organisations in Nairobi employ linguists.'},
  {name:'Tourism Management',cat:'arts',field:'Hospitality',uni:'Zetech / TUM / MKU',color:'#C8102E',demand:70,salary:62,growth:'+16%',duration:'4 yrs',grade:'C+',tags:['Tourism','Travel','Safari'],careers:'Tourism Manager, Tour Operator, Safari Guide Trainer, KTDC Officer',detail:'Kenya Tourism Board, tour operators, safari companies and airlines employ tourism graduates. Recovery post-COVID strong.'},
  {name:'Event Management & Hospitality',cat:'arts',field:'Hospitality',uni:'Zetech / USIU / Daystar',color:'#D4A017',demand:68,salary:62,growth:'+15%',duration:'4 yrs',grade:'C+',tags:['Events','Hotel','Creative'],careers:'Event Planner, Wedding Coordinator, Hotel Manager, Conference Organiser',detail:'Growing MICE (Meetings, Incentives, Conferences, Events) industry in Nairobi and Mombasa. Kenya as East Africa events hub.'},
  {name:'Religion & Philosophy',cat:'arts',field:'Humanities',uni:'CUEA / PAC / Daystar',color:'#374151',demand:50,salary:50,growth:'+5%',duration:'4 yrs',grade:'C',tags:['Theology','Philosophy','Faith'],careers:'Theologian, Philosopher, Religious Education Teacher, Church Administrator',detail:'Faith-based organisations, seminaries, and religious education in schools employ theology and philosophy graduates.'},

  // AGRICULTURE (additional)
  {name:'Agri-Biotechnology',cat:'agri',field:'Agriculture & Science',uni:'UoN / JKUAT / Egerton',color:'#006B3F',demand:75,salary:70,growth:'+18%',duration:'4 yrs',grade:'B-',tags:['Biotech','GMO','Research'],careers:'Biotech Researcher, Seed Technologist, Plant Geneticist, Lab Scientist',detail:'KEPHIS, CGIAR research centres, and agri-biotech companies employ graduates. GMO regulations creating research opportunities.'},
  {name:'Fisheries & Aquatic Sciences',cat:'agri',field:'Agriculture',uni:'Maseno / JOOUST / UoN',color:'#0B9B7B',demand:68,salary:60,growth:'+12%',duration:'4 yrs',grade:'C+',tags:['Fishing','Aquaculture','Lake'],careers:'Fisheries Officer, Aquaculture Specialist, Marine Biologist, Fish Processor',detail:'Lake Victoria fishing industry, Kenya blue economy, and aquaculture growth driving demand. KMFRI major employer.'},
  {name:'Range Management & Livestock',cat:'agri',field:'Agriculture',uni:'Egerton / Moi / UoE',color:'#D4A017',demand:65,salary:58,growth:'+10%',duration:'4 yrs',grade:'C+',tags:['Livestock','Pastoralist','Field'],careers:'Range Manager, Livestock Officer, Pastoralist Community Advisor, KVB Officer',detail:'Arid and semi-arid lands livestock sector and county governments in pastoral areas employ range management specialists.'},
  {name:'Soil Science',cat:'agri',field:'Agriculture',uni:'UoN / Egerton / JKUAT',color:'#E07B39',demand:66,salary:62,growth:'+11%',duration:'4 yrs',grade:'C+',tags:['Soil','Agri','Research'],careers:'Soil Scientist, Land Use Planner, Agronomist, Fertiliser Specialist',detail:'Kenya food security agenda, fertiliser subsidy programmes, and large-scale farming drive demand for soil scientists.'},
  {name:'Forestry & Wildlife Management',cat:'agri',field:'Environment',uni:'Egerton / UoN / JOOUST',color:'#006B3F',demand:67,salary:63,growth:'+12%',duration:'4 yrs',grade:'C+',tags:['Wildlife','KFS','Conservation'],careers:'Forest Officer, Wildlife Manager, KWS Ranger, Eco-tourism Manager',detail:'KFS, KWS, KENGEN water catchment areas, and international conservation NGOs employ forestry graduates.'},
  {name:'Landscape Architecture',cat:'agri',field:'Environment & Built',uni:'UoN / DeKUT',color:'#7c3aed',demand:62,salary:70,growth:'+13%',duration:'4 yrs',grade:'B-',tags:['Landscape','Design','Green'],careers:'Landscape Architect, Garden Designer, Urban Greening Specialist, Park Manager',detail:'Nairobi green spaces initiative, county parks, and private estates driving demand for landscape architects.'},
];

const DASH_TABLE = [
  {name:'Computer Science / IT', growth:'+32%', gColor:true, salary:'KES 90K–150K/mo', demand:95},
  {name:'Medicine & Surgery', growth:'+18%', gColor:true, salary:'KES 80K–200K/mo', demand:92},
  {name:'Data Science & Analytics', growth:'+35%', gColor:true, salary:'KES 80K–140K/mo', demand:90},
  {name:'Nursing', growth:'+25%', gColor:true, salary:'KES 45K–90K/mo', demand:88},
  {name:'Electrical Engineering', growth:'+18%', gColor:true, salary:'KES 70K–130K/mo', demand:85},
  {name:'Finance & Accounting', growth:'+10%', gColor:false, salary:'KES 55K–110K/mo', demand:80},
];

/* ═══════════════════════════════════ CLUSTER SUBJECT INFO ═══════════════════════════════════ */
const CLUSTER_INFO = {
  'sciences-bio-chem-phy':'Biology, Chemistry, Physics — leads to Medicine, Nursing, Pharmacy, Biochemistry, Environmental Science.',
  'sciences-bio-chem-math':'Biology, Chemistry, Mathematics — leads to Medicine, Pharmacy, Food Science, Agricultural Sciences.',
  'sciences-phy-math-chem':'Physics, Mathematics, Chemistry — leads to Engineering, Architecture, Actuarial Science, Data Science.',
  'sciences-phy-math-draw':'Physics, Mathematics, Technical Drawing — leads to Mechanical/Civil/Structural Engineering, Architecture.',
  'maths-tech':'Mathematics, Physics, Computer Studies — leads to Computer Science, Software Engineering, Data Science, IT.',
  'business-econ':'Business Studies, Economics, Mathematics — leads to Finance, Accounting, Actuarial Science, Economics.',
  'humanities-eng-lit':'English, Literature, History/CRE — leads to Law, Journalism, International Relations, Education (Arts).',
  'languages':'English, Kiswahili, French/German/Arabic — leads to Translation, Diplomacy, Communication, Education (Languages).',
  'social':'History, Geography, CRE — leads to Social Work, Community Dev, Education, Sociology, Political Science.',
  'agri':'Agriculture, Biology, Chemistry — leads to Agricultural Science, Horticulture, Food Science, Veterinary Medicine.',
  'arts-draw':'Art & Design, Technical Drawing — leads to Fine Arts, Architecture, Graphic Design, Interior Design.',
  'ict-math':'Computer Studies, Mathematics, Physics — leads to IT, Software Engineering, Cybersecurity, Data Science.',
};

/* ═══════════════════════════════════ APP STATE ═══════════════════════════════════ */
let studentData = {};
let wzStep = 1;
let selectedInterests = new Set();
let sidebarCollapsed = false;
const WZ_LABELS = ['KCSE Academic Profile','Interests & Personality','Career Goals','Financial Profile'];
const PAGE_META = {
  dashboard:    ['Dashboard', 'SmartCourse Kenya · Overview'],
  courses:      ['All Courses', 'SmartCourse Kenya · Explore Courses'],
  universities: ['Universities', 'SmartCourse Kenya · Kenyan Universities'],
  assessment:   ['My Assessment', 'SmartCourse Kenya · KCSE Graduate Profile'],
  results:      ['My Results', 'SmartCourse Kenya · Recommendations'],
  research:     ['Research & Weights', 'SmartCourse Kenya · Methodology'],
  validation:   ['System Validation', 'SmartCourse Kenya · Validation Study'],
  advisory:     ['Course Advisory', 'SmartCourse Kenya · Counsellor'],
};

/* ═══════════════════════════════════ INIT ═══════════════════════════════════ */
document.getElementById('tbDate').textContent = new Date().toLocaleDateString('en-KE',{weekday:'short',day:'numeric',month:'short',year:'numeric'});

/* ═══════════════════════════════════ BACKEND ═══════════════════════════════════ */
const API_BASE = window.SMARTCOURSE_API || 'http://localhost:5000/api';

async function apiPost(endpoint, data) {
  try {
    const res = await fetch(API_BASE + endpoint, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch(e) {
    console.warn('API call failed:', e.message, '— running in offline mode');
    return null;
  }
}

async function apiGet(endpoint) {
  try {
    const res = await fetch(API_BASE + endpoint, {headers:{'Accept':'application/json'}});
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch(e) {
    console.warn('API call failed:', e.message, '— running in offline mode');
    return null;
  }
}

async function checkBackendStatus() {
  const el = document.getElementById('backendStatus');
  if (!el) return;
  el.className = 'backend-status checking';
  el.innerHTML = '<span class="bs-dot"></span>Checking...';
  const result = await apiGet('/health');
  if (result && result.status === 'ok') {
    el.className = 'backend-status online';
    el.innerHTML = '<span class="bs-dot"></span>Backend Online';
  } else {
    el.className = 'backend-status offline';
    el.innerHTML = '<span class="bs-dot"></span>Offline Mode';
  }
}

/* ═══════════════════════════════════ LOGIN ═══════════════════════════════════ */
function doLogin(){
  const name = document.getElementById('loginName').value.trim();
  const county = document.getElementById('loginCounty').value;
  if(!name || !county){alert('Please enter your name and select your county.');return;}
  studentData = {name, level:'KCSE Graduate', county};

  // Attempt to register/login with backend
  apiPost('/auth/login', {name, level:'KCSE Graduate', county}).then(res => {
    if (res && res.token) {
      localStorage.setItem('sc_token', res.token);
      studentData.userId = res.userId;
    }
  });

  document.getElementById('loginPage').style.display = 'none';
  document.getElementById('appShell').style.display = 'block';
  document.getElementById('sbAv').textContent = name.charAt(0).toUpperCase();
  document.getElementById('sbName').textContent = name;
  document.getElementById('sbLevel').textContent = '🎓 KCSE Graduate';
  document.getElementById('wbName').textContent = name.split(' ')[0];
  document.getElementById('cpGreet').textContent = `Karibu ${name.split(' ')[0]}! 👋 Mimi ni mshauri wako wa kozi. Ask me about any course, KCSE cutoffs, HELB, career paths, university comparisons, or anything about campus life!`;
  buildDashTable();
  renderCoursesGrid('all');
  renderUnisGrid('all');
  initWeightObserver();
  checkBackendStatus();
}

/* ═══════════════════════════════════ SIDEBAR ═══════════════════════════════════ */
function toggleSidebar(){
  sidebarCollapsed = !sidebarCollapsed;
  document.getElementById('sidebar').classList.toggle('collapsed', sidebarCollapsed);
  const ca = document.getElementById('contentArea');
  const tb = document.getElementById('topbar');
  ca.style.marginLeft = sidebarCollapsed ? '60px' : 'var(--sidebar-w)';
  tb.style.left = sidebarCollapsed ? '60px' : 'var(--sidebar-w)';
}

function toggleGroup(headerEl){
  const arrow = headerEl.querySelector('.sb-gh-arrow');
  const children = headerEl.nextElementSibling;
  const isOpen = children.classList.contains('open');
  children.classList.toggle('open', !isOpen);
  arrow.classList.toggle('open', !isOpen);
}

/* ═══════════════════════════════════ PAGE NAV ═══════════════════════════════════ */
function showPage(id, linkEl){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('pg-'+id).classList.add('active');
  document.querySelectorAll('.sb-link').forEach(l=>l.classList.remove('active'));
  if(linkEl) linkEl.classList.add('active');
  else { document.querySelectorAll('[data-page="'+id+'"]').forEach(l=>l.classList.add('active')); }
  const meta = PAGE_META[id]||[id,''];
  document.getElementById('tbTitle').textContent = meta[0];
  document.getElementById('tbCrumb').textContent = meta[1];
  if(id==='results') renderResultsPage();
  window.scrollTo(0,0);
}

function showSubpage(pageId, filter){
  showPage(pageId, null);
  document.querySelectorAll('.sb-sublink').forEach(l=>l.classList.remove('active'));
  document.querySelectorAll('.sb-sublink').forEach(l=>{
    if(l.getAttribute('onclick')?.includes(filter)) l.classList.add('active');
  });
  if(pageId==='courses'){
    const catMap = {'cat-sciences':'sciences','cat-tech':'tech','cat-business':'business','cat-social':'social','cat-arts':'arts','cat-agri':'agri'};
    const cf = catMap[filter]||'all';
    document.querySelectorAll('#cFilterBar .cfbtn').forEach(b=>{b.classList.toggle('on', b.getAttribute('onclick')?.includes("'"+cf+"'"));});
    renderCoursesGrid(cf);
  } else if(pageId==='universities'){
    const regMap = {'ureg-nairobi':'nairobi','ureg-rift':'rift','ureg-western':'western','ureg-coast':'coast','ureg-central':'central','ureg-private':'private'};
    const rf = regMap[filter]||'all';
    document.querySelectorAll('.uni-filter-bar .cfbtn').forEach(b=>{b.classList.toggle('on', b.getAttribute('onclick')?.includes("'"+rf+"'"));});
    renderUnisGrid(rf);
  }
}

/* ═══════════════════════════════════ DASHBOARD ═══════════════════════════════════ */
function buildDashTable(){
  const tbody = document.getElementById('dashTblBody');
  tbody.innerHTML = DASH_TABLE.map(r=>`
    <tr style="border-bottom:1px solid #f9fafb">
      <td style="padding:.6rem 1rem;font-size:.8rem;font-weight:600">${r.name}</td>
      <td style="padding:.6rem 1rem;font-size:.8rem;font-weight:700;color:${r.gColor?'var(--green)':'var(--gold)'}">${r.growth}</td>
      <td style="padding:.6rem 1rem;font-size:.8rem">${r.salary}</td>
      <td style="padding:.6rem 1rem"><span style="display:inline-flex;align-items:center;justify-content:center;width:40px;height:20px;border-radius:20px;font-family:'JetBrains Mono',monospace;font-size:.7rem;font-weight:700;background:${r.demand>=85?'rgba(0,107,63,.12)':'rgba(212,160,23,.12)'};color:${r.demand>=85?'var(--green)':'var(--gold)'}">${r.demand}</span></td>
    </tr>`).join('');
}

/* ═══════════════════════════════════ COURSES ═══════════════════════════════════ */
function filterCourses(cat, btn){
  document.querySelectorAll('#cFilterBar .cfbtn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  renderCoursesGrid(cat);
}

function renderCoursesGrid(cat){
  const grid = document.getElementById('coursesGrid');
  const list = cat==='all' ? COURSES : COURSES.filter(c=>c.cat===cat);
  grid.innerHTML = list.map(c=>`
    <div class="cc" onclick="toggleCourse(this)">
      <div class="cc-top" style="background:${c.color}"></div>
      <div class="cc-body">
        <div class="cc-field" style="color:${c.color}">${c.field}</div>
        <div class="cc-name">${c.name}</div>
        <div class="cc-uni">🏛️ ${c.uni}</div>
        <div class="cc-tags">${c.tags.map(t=>`<span class="cc-tag">${t}</span>`).join('')}</div>
        <div class="cc-row">
          <div class="cc-score" style="color:${c.color}">Demand: ${c.demand}/100</div>
          <div class="cc-dur">⏱️ ${c.duration} · Entry: ${c.grade}</div>
        </div>
        <div style="font-size:.7rem;margin-top:.4rem;color:var(--teal);font-weight:600">📈 Kenya growth: ${c.growth}</div>
      </div>
      <div class="cc-expand">
        <b style="color:${c.color};display:block;margin-bottom:.4rem">📋 Course Details</b>
        <b>Careers:</b> ${c.careers}<br>
        <b>Salary Range:</b> KES ${Math.round(c.salary*.8)}K–${Math.round(c.salary*1.3)}K/mo<br>
        <b>Minimum KCSE Grade:</b> ${c.grade}<br>
        <b>Notes:</b> ${c.detail}
      </div>
    </div>`).join('');
}

function toggleCourse(el){
  const wasOpen = el.classList.contains('expanded');
  document.querySelectorAll('.cc.expanded').forEach(c=>c.classList.remove('expanded'));
  if(!wasOpen) el.classList.add('expanded');
}

/* ═══════════════════════════════════ UNIVERSITIES ═══════════════════════════════════ */
function filterUnis(reg, btn){
  document.querySelectorAll('.uni-filter-bar .cfbtn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  renderUnisGrid(reg);
}

function renderUnisGrid(reg){
  const grid = document.getElementById('unisGrid');
  let seen = new Set(), list = [];
  const all = reg==='all' ? UNIS : reg==='private' ? UNIS.filter(u=>u.type==='private') : UNIS.filter(u=>u.region===reg);
  all.forEach(u=>{ if(!seen.has(u.name)){ seen.add(u.name); list.push(u); } });
  grid.innerHTML = list.map(u=>`
    <div class="uc">
      <div class="uc-logo-area" style="background:${u.color}15;border-bottom:3px solid ${u.color}">
        ${u.logo ? `<img class="uc-logo-img" src="${u.logo}" alt="${u.abbr}" onerror="this.style.display='none';this.nextSibling.style.display='flex'">` : ''}
        <div class="uc-logo-fallback" style="background:${u.color};${u.logo?'display:none':''}">${u.abbr.charAt(0)}</div>
      </div>
      <div class="uc-body">
        <div class="uc-name">${u.name}</div>
        <div class="uc-loc">📍 ${u.location} · Est. ${u.founded}</div>
        <div class="uc-stats">
          <div class="ucs"><strong>${u.programs}</strong>Programmes</div>
          <div class="ucs"><strong>${u.type==='private'?'Private':'Public'}</strong>Type</div>
        </div>
        <div class="uc-tags">${u.tags.map(t=>`<span class="uc-tag" style="background:${u.color}18;color:${u.color}">${t}</span>`).join('')}</div>
      </div>
      <button class="uc-detail-toggle" onclick="toggleUni(this.parentElement)">
        <span>View Courses & Details</span><span class="uc-arrow">▼</span>
      </button>
      <div class="uc-detail">
        <b>📚 Key Courses:</b> ${u.courses}<br>
        <b>🌐 Website:</b> ${u.web?`<a href="https://${u.web}" target="_blank" style="color:var(--green)">${u.web}</a>`:'Contact admissions office'}<br>
        <b>📍 Location:</b> ${u.location}<br>
        <b>🎓 Type:</b> ${u.type==='private'?'Private University':'Public University (Government Chartered)'}<br>
        <b>📅 Established:</b> ${u.founded}
      </div>
    </div>`).join('');
}

function toggleUni(cardEl){
  const wasOpen = cardEl.classList.contains('expanded');
  document.querySelectorAll('.uc.expanded').forEach(u=>u.classList.remove('expanded'));
  if(!wasOpen) cardEl.classList.add('expanded');
}

/* ═══════════════════════════════════ CLUSTER HELPER ═══════════════════════════════════ */
function updateClusterInfo(){
  const val = document.getElementById('a_subject').value;
  const box = document.getElementById('clusterInfoBox');
  if (box) {
    if (val && CLUSTER_INFO[val]) {
      box.style.display = 'block';
      box.innerHTML = `<strong>📌 What this cluster leads to:</strong><br>${CLUSTER_INFO[val]}`;
    } else {
      box.style.display = 'none';
    }
  }
}

/* ═══════════════════════════════════ WIZARD ═══════════════════════════════════ */
function gotoWzStep(n){
  document.getElementById('wp'+wzStep).classList.remove('active');
  document.getElementById('ws'+wzStep).classList.remove('active');
  document.getElementById('ws'+wzStep).classList.add('done');
  wzStep = n;
  document.getElementById('wp'+wzStep).classList.add('active');
  document.getElementById('ws'+wzStep).classList.remove('done');
  document.getElementById('ws'+wzStep).classList.add('active');
  document.getElementById('wzBack').style.visibility = wzStep>1?'visible':'hidden';
  document.getElementById('wzNext').textContent = wzStep===4?'Compute Results ✓':'Next Step →';
  document.getElementById('wzInd').textContent = `Step ${wzStep} of 4 — ${WZ_LABELS[wzStep-1]}`;
}

function validateWz(s){
  if(s===1 && !document.getElementById('a_grade').value){alert('Please select your KCSE Mean Grade.');return false;}
  if(s===1 && !document.getElementById('a_subject').value){alert('Please select your strongest cluster subjects.');return false;}
  if(s===2 && selectedInterests.size===0){alert('Please select at least one interest area.');return false;}
  if(s===3 && !document.getElementById('a_career').value){alert('Please select your primary career goal.');return false;}
  return true;
}

function wz_next(){
  if(!validateWz(wzStep)) return;
  if(wzStep===4){computeWSM();return;}
  gotoWzStep(wzStep+1);
}
function wz_back(){if(wzStep>1) gotoWzStep(wzStep-1);}

function toggleChip(el, key){
  el.classList.toggle('on');
  if(selectedInterests.has(key)) selectedInterests.delete(key); else selectedInterests.add(key);
}

/* ═══════════════════════════════════ WSM ═══════════════════════════════════ */
function showResultsLoading(){
  const noRes = document.getElementById('noRes');
  const hasRes = document.getElementById('hasRes');
  noRes.style.display='';
  hasRes.style.display='none';
  noRes.innerHTML = `
    <div class="results-loading">
      <div class="rl-spinner"></div>
      <div class="rl-title">Analysing Your Profile…</div>
      <div class="rl-steps" id="rlSteps">
        <div class="rl-step active" id="rlS1">📋 Reading KCSE academic data…</div>
        <div class="rl-step" id="rlS2">💡 Matching interests & personality…</div>
        <div class="rl-step" id="rlS3">📊 Applying Kenya labour market weights…</div>
        <div class="rl-step" id="rlS4">🏛️ Matching to universities…</div>
        <div class="rl-step" id="rlS5">✅ Ranking 350+ courses by WSM score…</div>
      </div>
    </div>`;
  showPage('results', null);
}

function computeWSM(){
  showResultsLoading();
  // Animate loading steps
  const steps = ['rlS1','rlS2','rlS3','rlS4','rlS5'];
  steps.forEach((id,i)=>{
    setTimeout(()=>{
      document.querySelectorAll('.rl-step').forEach(s=>s.classList.remove('active'));
      const el = document.getElementById(id);
      if(el) el.classList.add('active');
    }, i*400);
  });
  setTimeout(()=> _doComputeWSM(), steps.length*400 + 300);
}

function _doComputeWSM(){
  const gpa = parseFloat(document.getElementById('a_grade').value)||2.5;
  const subjectCluster = document.getElementById('a_subject').value||'';
  const career = document.getElementById('a_career').value||'stability';
  const duration = parseInt(document.getElementById('a_duration').value)||4;
  const income = document.getElementById('a_income').value||'mid';
  const helb = document.getElementById('a_helb').value||'yes';
  const fin = parseInt(document.getElementById('sl_fin').value)||5;
  const personality = document.getElementById('a_personality').value||'';
  const workenv = document.getElementById('a_workenv').value||'';
  const familyExpect = document.getElementById('a_family').value||'';

  const scored = COURSES.map(c=>{
    const gpaS=(gpa/4)*100;
    // Cluster alignment bonus (expanded)
    let clusterBonus = 0;
    if(subjectCluster.includes('bio-chem-phy') && c.cat==='sciences') clusterBonus=22;
    if(subjectCluster.includes('bio-chem-math') && c.cat==='sciences') clusterBonus=20;
    if(subjectCluster.includes('phy-math-chem') && c.cat==='tech') clusterBonus=20;
    if(subjectCluster.includes('phy-math-draw') && (c.cat==='tech'||c.name.includes('Architecture')||c.name.includes('Civil')||c.name.includes('Mechanical'))) clusterBonus=22;
    if(subjectCluster.includes('maths-tech') && (c.cat==='tech')) clusterBonus=22;
    if(subjectCluster.includes('ict-math') && (c.cat==='tech')) clusterBonus=22;
    if(subjectCluster.includes('business-econ') && c.cat==='business') clusterBonus=22;
    if(subjectCluster.includes('humanities') && (c.cat==='social'||c.cat==='arts')) clusterBonus=20;
    if(subjectCluster.includes('agri') && (c.cat==='agri')) clusterBonus=22;
    if(subjectCluster.includes('languages') && (c.cat==='social'||c.cat==='arts'||c.name.toLowerCase().includes('lingui')||c.name.toLowerCase().includes('comm'))) clusterBonus=18;
    if(subjectCluster.includes('social') && (c.cat==='social'||c.cat==='arts')) clusterBonus=18;
    if(subjectCluster.includes('arts-draw') && (c.cat==='arts'||c.name.includes('Architecture')||c.name.includes('Interior')||c.name.includes('Fashion'))) clusterBonus=20;
    const academic=(Math.min(100, gpaS + clusterBonus))*.28;

    const demandS=c.demand*.22;

    // Interest matching — comprehensive alignment
    let fit=0;
    selectedInterests.forEach(i=>{
      if(i==='tech' && c.cat==='tech') fit+=45;
      if(i==='tech' && c.name.toLowerCase().includes('computer')) fit+=10;
      if(i==='health' && c.cat==='sciences') fit+=45;
      if(i==='business' && c.cat==='business') fit+=45;
      if(i==='business' && (c.name.includes('Entrepreneurship')||c.name.includes('Management'))) fit+=10;
      if(i==='education' && c.cat==='arts' && (c.name.includes('Education')||c.name.includes('Teaching')||c.name.includes('ECDE')||c.name.includes('Special')||c.name.includes('Guidance')||c.name.includes('Physical Ed')||c.name.includes('Adult'))) fit+=45;
      if(i==='agri' && c.cat==='agri') fit+=45;
      if(i==='law' && (c.name.includes('Law')||c.name.includes('Legal')||c.name.includes('Criminology'))) fit+=45;
      if(i==='law' && c.cat==='social') fit+=10;
      if(i==='social' && c.cat==='social') fit+=38;
      if(i==='creative' && c.cat==='arts') fit+=42;
      if(i==='creative' && (c.name.includes('Architecture')||c.name.includes('Interior')||c.name.includes('Fashion')||c.name.includes('Game')||c.name.includes('Animation')||c.name.includes('Film')||c.name.includes('Media'))) fit+=20;
      if(i==='nature' && c.cat==='agri') fit+=40;
      if(i==='nature' && (c.name.includes('Environment')||c.name.includes('Forest')||c.name.includes('Wildlife')||c.name.includes('Marine')||c.name.includes('Landscape'))) fit+=20;
      if(i==='data' && (c.name.toLowerCase().includes('data')||c.name.includes('Actuarial')||c.name.includes('Statistics')||c.name.includes('Analytics')||c.name.includes('AI')||c.name.includes('Machine'))) fit+=45;
      if(i==='data' && c.cat==='tech') fit+=10;
      if(i==='finance' && c.cat==='business' && (c.name.includes('Finance')||c.name.includes('Account')||c.name.includes('Actuarial')||c.name.includes('Banking')||c.name.includes('Insurance')||c.name.includes('Economics'))) fit+=45;
      if(i==='engineering' && c.cat==='tech' && (c.name.includes('Engineering')||c.name.includes('Engineer'))) fit+=45;
      if(i==='engineering' && c.cat==='tech') fit+=15;
      if(i==='security' && (c.name.includes('Criminology')||c.name.includes('Security')||c.name.includes('Forensic')||c.name.includes('Cybersecurity')||c.name.includes('Intelligence')||c.name.includes('Peace'))) fit+=45;
      if(i==='hospitality' && (c.name.includes('Hospitality')||c.name.includes('Tourism')||c.name.includes('Hotel')||c.name.includes('Event'))) fit+=45;
      if(i==='media' && (c.name.includes('Journalism')||c.name.includes('Communication')||c.name.includes('Film')||c.name.includes('Media')||c.name.includes('PR')||c.name.includes('Public Relations'))) fit+=45;
      if(i==='science' && (c.cat==='sciences'||c.name.includes('Biochemistry')||c.name.includes('Chemistry')||c.name.includes('Physics')||c.name.includes('Biology')||c.name.includes('Epidemiology'))) fit+=45;
      if(i==='public' && (c.cat==='social'||c.name.includes('Public Admin')||c.name.includes('Political')||c.name.includes('Policy')||c.name.includes('Development Studies')||c.name.includes('Diplomacy'))) fit+=42;
      if(i==='people' && (c.cat==='sciences'&&(c.name.includes('Nursing')||c.name.includes('Counselling')||c.name.includes('Social Work')||c.name.includes('Psychology')||c.name.includes('Community')||c.name.includes('Education')))) fit+=30;
      if(i==='people' && c.cat==='social') fit+=20;
    });

    // Personality (RIASEC) alignment bonus
    if(personality==='R' && (c.name.includes('Engineering')||c.cat==='agri'||c.name.includes('Architecture')||c.name.includes('Quantity')||c.name.includes('Marine')||c.name.includes('Aeronautical')||c.name.includes('Biomedical'))) fit+=15;
    if(personality==='I' && (c.cat==='sciences'||c.cat==='tech'||c.name.includes('Research')||c.name.includes('Science')||c.name.includes('Data')||c.name.includes('AI'))) fit+=15;
    if(personality==='A' && (c.cat==='arts'||c.name.includes('Architecture')||c.name.includes('Design')||c.name.includes('Film')||c.name.includes('Fashion')||c.name.includes('Music')||c.name.includes('Theatre'))) fit+=15;
    if(personality==='S' && (c.cat==='social'||c.name.includes('Nursing')||c.name.includes('Education')||c.name.includes('Social Work')||c.name.includes('Counselling')||c.name.includes('Community')||c.name.includes('Psychology'))) fit+=15;
    if(personality==='E' && (c.cat==='business'||c.name.includes('Law')||c.name.includes('Management')||c.name.includes('Entrepreneur')||c.name.includes('Project')||c.name.includes('PR')||c.name.includes('International'))) fit+=15;
    if(personality==='C' && (c.cat==='business'||c.name.includes('Accounting')||c.name.includes('Finance')||c.name.includes('Actuarial')||c.name.includes('Records')||c.name.includes('Supply Chain')||c.name.includes('Logistics'))) fit+=15;

    // Work environment bonus
    if(workenv==='lab' && (c.cat==='sciences'||c.name.includes('Biochemistry')||c.name.includes('Forensic')||c.name.includes('Biomedical')||c.name.includes('Food Science'))) fit+=10;
    if(workenv==='hospital' && (c.cat==='sciences')) fit+=10;
    if(workenv==='studio' && (c.cat==='arts'||c.name.includes('Film')||c.name.includes('Game')||c.name.includes('Animation')||c.name.includes('Fashion')||c.name.includes('Music'))) fit+=10;
    if(workenv==='classroom' && (c.cat==='arts'&&(c.name.includes('Education')||c.name.includes('Teaching')||c.name.includes('ECDE')))) fit+=10;
    if(workenv==='field' && (c.cat==='agri'||c.name.includes('Environment')||c.name.includes('Wildlife')||c.name.includes('Forestry')||c.name.includes('Range')||c.name.includes('Soil')||c.name.includes('Geospatial'))) fit+=10;
    if(workenv==='remote' && (c.cat==='tech')) fit+=10;
    if(workenv==='office' && (c.cat==='business'||c.cat==='social')) fit+=5;

    // Family expectation bonus (soft factor)
    if(familyExpect==='medicine' && c.cat==='sciences') fit+=8;
    if(familyExpect==='engineering' && (c.cat==='tech')) fit+=8;
    if(familyExpect==='law' && (c.name.includes('Law')||c.name.includes('Legal'))) fit+=8;
    if(familyExpect==='business' && c.cat==='business') fit+=8;
    if(familyExpect==='teacher' && (c.cat==='arts'&&c.name.includes('Education'))) fit+=8;
    if(familyExpect==='govt' && (c.cat==='social'||c.name.includes('Public Admin')||c.name.includes('Political'))) fit+=8;

    const fitS=Math.min(100,fit)*.18;

    // Career goal alignment (expanded)
    let intS=50;
    if(career==='highsalary'){
      if(c.salary>=120) intS=100;
      else if(c.salary>=90) intS=88;
      else if(c.salary>=70) intS=72;
      else intS=50;
    }
    if(career==='impact' && (c.cat==='sciences'||c.cat==='social'||c.name.includes('Education')||c.name.includes('Community')||c.name.includes('Development')||c.name.includes('NGO')||c.name.includes('Peace'))) intS=90;
    if(career==='creative' && (c.cat==='arts'||c.name.includes('Design')||c.name.includes('Architecture')||c.name.includes('Film')||c.name.includes('Fashion')||c.name.includes('Animation')||c.name.includes('Game')||c.name.includes('Music'))) intS=100;
    if(career==='research' && (c.cat==='tech'||c.cat==='sciences'||c.name.includes('Science')||c.name.includes('Research')||c.name.includes('Data')||c.name.includes('AI')||c.name.includes('Epidemiology')||c.name.includes('Biotech'))) intS=92;
    if(career==='entrepreneur' && (c.cat==='business'||c.name.includes('Entrepreneur')||c.name.includes('Business')||c.name.includes('Marketing')||c.name.includes('Real Estate'))) intS=95;
    if(career==='public' && (c.cat==='social'||c.name.includes('Public Admin')||c.name.includes('Political')||c.name.includes('Law')||c.name.includes('Education')||c.name.includes('Diplomacy')||c.name.includes('Peace')||c.name.includes('Development'))) intS=92;
    if(career==='stability') intS=c.demand>=85?92:c.demand>=70?75:60;
    if(career==='diaspora' && (c.cat==='sciences'||c.cat==='tech'||c.name.includes('Nursing')||c.name.includes('Medicine')||c.name.includes('Engineering')||c.name.includes('Finance')||c.name.includes('Aviation')||c.name.includes('Marine'))) intS=92;
    const passS=intS*.14;

    let finScore=70;
    if(income==='high'||income==='upper_mid') finScore=95;
    if(income==='low'&&(parseInt(c.duration)>=5)) finScore=30;
    if(income==='low'&&c.duration==='3 yrs') finScore=Math.min(finScore+15,90);
    if(helb==='yes') finScore=Math.min(100,finScore+10);
    if(fin>=8) finScore=Math.min(100,finScore+10);
    const financialS=finScore*.10;

    const socialS=70*.08;
    const total=academic+demandS+fitS+passS+financialS+socialS;
    return {...c,score:Math.round(Math.min(99,total)),bk:{academic:Math.round(academic),demand:Math.round(demandS),fit:Math.round(fitS),passion:Math.round(passS),financial:Math.round(financialS),social:Math.round(socialS)}};
  });

  scored.sort((a,b)=>b.score-a.score);
  studentData.results = scored.slice(0,8);
  studentData.top = scored[0];

  // Post results to backend if available
  apiPost('/assessment/submit', {
    studentId: studentData.userId,
    grade: document.getElementById('a_grade').value,
    subjectCluster: document.getElementById('a_subject').value,
    schoolType: document.getElementById('a_school').value,
    interests: [...selectedInterests],
    career: document.getElementById('a_career').value,
    income: document.getElementById('a_income').value,
    helb: document.getElementById('a_helb').value,
    topResult: scored[0].name,
    topScore: scored[0].score
  });

  document.getElementById('wbScore').textContent = scored[0].score;
  document.getElementById('wbProg').textContent = 'complete ✓';
  document.getElementById('m1').textContent = '100%';
  document.getElementById('m1n').textContent = '✅ All 4 steps done';
  document.getElementById('m2').textContent = scored[0].score+'/100';
  document.getElementById('m2n').textContent = scored[0].name.split('(')[0].trim();
  document.getElementById('resBadge').style.display = '';

  // Reset noRes to original state, then render
  const noRes = document.getElementById('noRes');
  noRes.style.display='none';
  noRes.innerHTML = `<div style="font-size:3rem;margin-bottom:.8rem">📋</div>
    <h3 style="font-family:'Lora',serif;font-size:1.3rem;margin-bottom:.4rem">No Assessment Yet</h3>
    <p style="color:var(--muted);font-size:.84rem;margin-bottom:1.4rem">Complete your KCSE Graduate profile to see personalised university course recommendations.</p>
    <button class="btn btn-g" onclick="showPage('assessment',null)">Start Assessment →</button>`;

  renderResultsPage();
}

/* ═══════════════════════════════════ RESULTS ═══════════════════════════════════ */
function renderResultsPage(){
  if(!studentData.results){return;}
  document.getElementById('noRes').style.display='none';
  document.getElementById('hasRes').style.display='block';
  document.getElementById('rhbScore').innerHTML = studentData.top.score+'<span>/100</span>';

  const grid = document.getElementById('resCards');
  grid.innerHTML = '';
  const labels = ['1st','2nd','3rd','4th','5th','6th'];
  studentData.results.slice(0,6).forEach((c,i)=>{
    const div=document.createElement('div');
    div.className='rcard'+(i===0?' rtop':'');
    div.innerHTML=`
      ${i===0?'<div class="rtop-badge">🥇 BEST FIT</div>':''}
      <div class="r-rank">${labels[i]} Recommendation</div>
      <div class="r-name">${c.name}</div>
      <div class="r-uni">🏛️ ${c.uni}</div>
      <div class="r-bar-label"><span>Overall Score</span><span style="color:${c.color};font-family:'JetBrains Mono',monospace;font-weight:700">${c.score}/100</span></div>
      <div class="r-track"><div class="r-fill" style="background:${c.color};width:0%" data-w="${c.score}"></div></div>
      <div class="r-tags">${c.tags.map(t=>`<span class="r-tag">${t}</span>`).join('')}</div>
      <div class="r-careers">💼 ${c.careers}</div>
      <div class="r-growth">📈 Kenya market growth: ${c.growth}</div>`;
    grid.appendChild(div);
  });
  setTimeout(()=>document.querySelectorAll('.r-fill[data-w]').forEach(b=>b.style.width=b.dataset.w+'%'),100);

  const bk=document.getElementById('bkGrid');
  const t=studentData.top;
  const factors=[
    {l:'Academic Aptitude (28%)',v:t.bk.academic,m:28,c:t.color},
    {l:'Career Demand (22%)',v:t.bk.demand,m:22,c:'#0B9B7B'},
    {l:'Personality Fit (18%)',v:t.bk.fit,m:18,c:'#D4A017'},
    {l:'Interest Alignment (14%)',v:t.bk.passion,m:14,c:'#E07B39'},
    {l:'Financial Feasibility (10%)',v:t.bk.financial,m:10,c:'#006B3F'},
    {l:'Social Context (8%)',v:t.bk.social,m:8,c:'#8b5cf6'},
  ];
  bk.innerHTML=factors.map(f=>`<div class="bk-item"><div class="bk-lbl">${f.l}</div><div class="bk-track"><div class="bk-fill" style="background:${f.c};width:${Math.round(f.v/f.m*100)}%"></div></div><div class="bk-vals"><span style="color:${f.c};font-weight:700">${f.v}</span><span style="color:var(--muted)">/${f.m}</span></div></div>`).join('');
}

/* ═══════════════════════════════════ RESEARCH WEIGHT BARS ═══════════════════════════════════ */
function initWeightObserver(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const f=e.target.querySelector('.wr-fill');
        const p=e.target.dataset.p;
        if(f) setTimeout(()=>f.style.width=p+'%',200);
        obs.unobserve(e.target);
      }
    });
  },{threshold:.3});
  document.querySelectorAll('.w-row[data-p]').forEach(r=>obs.observe(r));
}

/* ═══════════════════════════════════ ADVISORY (AI-ENHANCED) ═══════════════════════════════════ */
const KB={
  'medicine|mbchb|doctor|surgeon|clinical officer':'Medicine (MBChB) needs A Plain (12 points) with B+ in Biology, Chemistry and Physics. Top schools: UoN (6 yrs), Moi University, MKU. 1-year government internship required. Clinical Medicine (C+) via KMTC is a faster pathway. Starting salary: KES 80K–100K/month public service, much higher in private practice.',
  'helb|loan|bursary|fees|funding|scholarship':'HELB offers up to KES 60,000/year for university students. Apply at helb.co.ke between February–May. Interest: 4% p.a., repayable over 10 years after graduation. Also check: CDF bursaries (contact your MP office), County bursary (County Education Officer), Equity Wings to Fly, and university-specific scholarships. Most public universities also offer fee deferrals.',
  'engineering|mechanical|civil|electrical|structural|chemical':'Engineering is booming in Kenya (+15%+ NBS 2024). Top fields: Civil, Electrical, Software. Entry: B+ mean, A in Maths and Physics. Top schools: JKUAT, UoN, TU-K, DeKUT. Infrastructure investment (roads, housing, Affordable Housing Programme, energy) driving very high demand. IEK membership required for professional practice.',
  'computer science|software|coding|tech|it|ict|data science|machine learning|artificial intelligence':'CS/IT is Kenya\'s fastest-growing sector (+32% NBS 2024). Silicon Savannah (Nairobi) is Africa\'s tech hub. Median salary KES 90K–150K/month. Entry: B+ mean, B in Maths. Schools: UoN, JKUAT, Strathmore, Zetech. Specialisations: Cybersecurity, AI/ML, Data Engineering, Mobile Dev, Cloud Computing are hottest sub-fields.',
  'law|lawyer|advocate|llb|legal|paralegal':'Law (LLB) needs B+ (10 pts) and strong English. 4 years university + 1 year Kenya School of Law (KSL). Must pass KSL bar exam for admission as advocate. Top schools: UoN, Kabarak, Moi, Riara. Salary: KES 60K–300K+ depending on specialisation. Emerging areas: Tax law, cyber law, environmental law are highly paid niches.',
  'c\\+|c plus|low grade|seven points|six points|diploma|kmtc|tvet|polytechnic':'With C+ you have great options! 1) KMTC for Clinical Medicine, Nursing diploma, Lab Tech (3 yrs), 2) Business/IT diploma at technical institutes, 3) ECDE certificate, 4) Polytechnic for technical skills. After your diploma you can upgrade to a degree via bridging courses at MKU, KU, and other universities. Many highly successful Kenyans started through this pathway!',
  'salary|pay|earn|high paying|best course|lucrative|highest paying':'Highest paying Kenyan graduates (monthly median, 2024): 1. Actuarial Science — KES 100K–180K, 2. Medicine — KES 80K–200K+ (specialists earn much more), 3. Computer Science/Data Science — KES 90K–150K, 4. Law — KES 60K–300K+ (experience-dependent), 5. Electrical Engineering — KES 70K–130K. Pro tip: location (Nairobi) and sector (private) multiply salaries significantly.',
  'nursing|kmtc|clinical|health officer|pharmacy|physiotherapy|medical':'Nursing is Kenya\'s most in-demand health course (+25% NBS). KMTC 3-year diploma entry: C+ with C in Biology+Chemistry. University BScN: 4 years, entry B-. HELB available. Starting KES 45K–90K/month. Very high international opportunities (UK, Canada, Middle East). Pharmacy (B Plain entry), Physiotherapy, and Medical Lab Sciences also have strong demand.',
  'agriculture|agri|farming|food|horticulture|veterinary|food science':'Agriculture is crucial in Kenya (+14% NBS). Egerton University is the top institution. Horticulture (flowers, vegetables) exports earn billions of USD for Kenya annually. Food Technology is growing rapidly with KEBS compliance. Veterinary Medicine (B Plain, 5 yrs) is in high demand. Entry: C+ for most agri programmes. HELB available.',
  'confused|dont know|not sure|help|what should i|undecided|career guidance':'That\'s completely normal! Here\'s a proven 4-step approach: ① Look at your STRONGEST KCSE cluster subjects — they point to your natural academic strengths. ② Think about what activities you genuinely enjoy most and what problems you like to solve. ③ Check the Kenya job market data — demand matters for career stability. ④ Complete the SmartCourse Assessment (My Assessment page) for a personalised AI-backed recommendation tailored to your KCSE results!',
  'strathmore|usiu|private|kabarak|mku|daystar':'Private universities cost more (KES 150K–400K/semester) but offer globally-recognised degrees. Strathmore — best for Business/Finance/CFA/CPA, ACCA. USIU — best for International Relations/Business/Psychology. MKU — most affordable private with widest course range. Kabarak — strong Law and Business. HELB is available for all accredited private institutions. Check CUE accreditation before enrolling.',
  'government|public service|civil servant|county|national government|public sector':'Government careers offer stability, pension, and medical cover. Entry paths: PSCK competitive exams, County Public Service Boards, Teacher Service Commission (TSC) for educators, Kenya Police Service, and KDF. Relevant degrees: Public Administration, Law, Engineering, IT, Education, Health. Parliament and constitutional commissions also hire graduates directly.',
  'gap year|defer|retake|kcse|repeat|resit':'Many students take a gap year to improve their KCSE grades. Private candidate registration is available through KNEC. Alternatively, use the gap year productively: enroll in short courses (coding bootcamps, digital marketing, accounting packages like Sage/QuickBooks), volunteer, or start a small business. Discuss your options with a school career counsellor for personalised guidance.',
  'university|how to apply|kuccps|admission|cutoff|placement':'University admission in Kenya is through KUCCPS (Kenya Universities and Colleges Central Placement Service). Apply at kuccps.ac.ke during the placement window (usually Oct–Nov). You can select up to 6 course choices. Government-sponsored places (formerly module 1) are competitive — apply with your best subjects first. Self-sponsored (formerly module 2) is more accessible but costs more.',
  'business|commerce|accounting|cpa|cfa|actuarial|finance|banking':'Business and finance courses are very versatile in Kenya. BCom with CPA-K adds significant earning power (Big 4 accounting firms). CFA is gold standard for investment/finance careers (Strathmore, UoN). Actuarial Science (UoN) is Kenya\'s highest median salary. Banking careers: KCB, Equity, Cooperative Bank hire hundreds of finance graduates annually.',
  'education|teaching|teacher|tsc|bom|school':'Education (BEd) is among Kenya\'s most stable careers — TSC permanent employment with pension and medical. Secondary teachers are more needed than primary. Top teaching universities: KU (best for Education), Maseno, Moi, MMUST. ECDE is an entrepreneurship opportunity — private centres can be highly profitable in urban areas.',
  'journalism|media|communication|pr|public relations':'Journalism and Media Communication are evolving rapidly. Digital media, content creation, PR agencies, and corporate communications offer the best-paying roles. Traditional print media is shrinking, but digital journalism, podcast production, and social media management are growing fast. KU, UoN, and USIU are top schools. Entry: C+ with strong English.',
  'environment|climate|nema|conservation|wildlife|natural resources':'Environmental Science and Natural Resource Management are growing due to Kenya\'s climate commitments and NEMA compliance requirements. KWS, KFS, WRMA, county governments, and international climate finance organisations are major employers. EIA consultancy is a profitable private practice. Entry: C+ for most programmes. Egerton and UoN are best institutions.',
  'hospitality|hotel|tourism|travel|event management':'Hospitality and Tourism Management is recovering strongly post-COVID. Kenya\'s tourism sector contributes ~10% of GDP. Safari, beach, MICE (Meetings, Incentives, Conferences) and domestic tourism are all growing. TUM (Mombasa), Zetech, and MKU offer strong hospitality programmes. Entrepreneurship through event management companies is very viable.',
};

const DEF_ADV=[
  'I can help with: course selection, KCSE requirements, HELB applications, university comparisons, career paths, government jobs, entrepreneurship, or anything about life after KCSE. What would you like to know?',
  'Complete the SmartCourse Assessment on the "My Assessment" page for a personalised data-backed recommendation based on your actual KCSE results!',
  'Great question! I can answer questions about specific courses, minimum grades, career prospects, salary expectations, HELB loans, KUCCPS admission, or university comparisons. What topic would you like to explore?',
  'As a KCSE graduate, you have many exciting paths ahead. Whether you\'re aiming for medicine, engineering, business, arts, or vocational training, I can guide you. Ask me anything specific!',
];

function getAdvResp(msg){
  msg=msg.toLowerCase();
  for(const[k,v] of Object.entries(KB)){
    try { if(new RegExp(k).test(msg)) return v; } catch(e) {}
  }
  // Try AI backend if available
  return null; // signal to use async path
}

async function sendAdv(){
  const inp=document.getElementById('cpInp');
  const msg=inp.value.trim(); if(!msg) return;
  addCpMsg(msg,'user'); inp.value='';
  const dots=document.createElement('div');
  dots.className='typ-dots';
  dots.innerHTML='<div class="td"></div><div class="td"></div><div class="td"></div>';
  document.getElementById('cpMsgs').appendChild(dots);
  scrollCp();

  // Try local KB first
  const localResp = getAdvResp(msg);
  if (localResp) {
    setTimeout(()=>{dots.remove();addCpMsg(localResp,'bot');},600+Math.random()*400);
    return;
  }

  // Try AI backend for unanswered questions
  const aiResp = await apiPost('/advisory/ask', {
    message: msg,
    studentProfile: {
      name: studentData.name,
      county: studentData.county,
      grade: studentData.grade,
      cluster: studentData.cluster
    }
  });

  dots.remove();
  if (aiResp && aiResp.answer) {
    addCpMsg(aiResp.answer,'bot');
  } else {
    addCpMsg(DEF_ADV[Math.floor(Math.random()*DEF_ADV.length)],'bot');
  }
}

function askAdv(q){document.getElementById('cpInp').value=q;sendAdv();}

function addCpMsg(text,type){
  const el=document.createElement('div');
  el.className='cm '+type; el.textContent=text;
  document.getElementById('cpMsgs').appendChild(el);
  scrollCp();
}
function scrollCp(){const m=document.getElementById('cpMsgs');m.scrollTop=m.scrollHeight;}

/* ═══════════════════════════════════ LOGOUT ═══════════════════════════════════ */
function showLogoutModal(){document.getElementById('logoutModal').classList.add('show');}
function closeModal(){document.getElementById('logoutModal').classList.remove('show');}
function doLogout(){
  studentData={};selectedInterests.clear();wzStep=1;
  ['a_grade','a_subject','a_school','a_workenv','a_personality','a_career','a_duration','a_location','a_tvet','a_income','a_helb','a_parent','a_family'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  ['sl_fin'].forEach(id=>{const el=document.getElementById(id);if(el)el.value=5;});
  ['sv_fin'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent='5/10';});
  document.querySelectorAll('.ichip.on').forEach(c=>c.classList.remove('on'));
  document.getElementById('noRes').style.display='';
  document.getElementById('hasRes').style.display='none';
  document.getElementById('resBadge').style.display='none';
  document.getElementById('wbScore').textContent='—';
  document.getElementById('wbProg').textContent='not started';
  document.getElementById('m1').textContent='0%';
  document.getElementById('m1n').textContent='Start your assessment';
  document.getElementById('m2').textContent='—';
  document.getElementById('m2n').textContent='Complete assessment';
  for(let i=1;i<=4;i++){
    const wp=document.getElementById('wp'+i);if(wp){wp.classList.remove('active');}
    const ws=document.getElementById('ws'+i);if(ws){ws.classList.remove('active','done');}
  }
  document.getElementById('wp1').classList.add('active');
  document.getElementById('ws1').classList.add('active');
  const ci = document.getElementById('clusterInfoBox');
  if(ci) ci.style.display='none';
  localStorage.removeItem('sc_token');
  document.getElementById('appShell').style.display='none';
  document.getElementById('loginPage').style.display='flex';
  closeModal();
  showPage('dashboard',null);
  document.querySelectorAll('.sb-link').forEach(l=>l.classList.remove('active'));
  document.querySelector('[data-page="dashboard"]').classList.add('active');
  ['loginName','loginCounty'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
}