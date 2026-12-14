const projectData = {
  infoweave: {
    number:"01", category:"AI APPLICATION · DOCUMENT INTELLIGENCE · RAG",
    title:"InfoWeave AI",
    summary:"An AI-powered personal information intelligence platform designed to turn scattered documents into searchable, useful context. Its primary focus is helping users keep track of important details, tasks, deadlines, events and information contained in their own files.",
    problem:"Important information is often spread across PDFs, Word documents and text files. Finding a particular detail later can be time-consuming, and conventional keyword search may miss relevant passages when the wording is different.",
    approach:"InfoWeave AI processes uploaded documents, extracts their text, divides content into chunks and creates semantic embeddings. Users can search by meaning, inspect extracted details and ask questions using a retrieval-augmented generation workflow that brings relevant document context into the answer.",
    implementation:[
      "Document ingestion for PDF, DOCX and TXT files, with text extraction using suitable parsing libraries.",
      "Text chunking and 384-dimensional embeddings using Sentence Transformers (all-MiniLM-L6-v2).",
      "Vector similarity search using a Qdrant collection, alongside PostgreSQL metadata storage.",
      "Information extraction concepts for people, organisations, dates, deadlines, tasks, events and monetary values using spaCy and a Hugging Face BERT-NER model.",
      "Local RAG answer generation using Ollama with Qwen 2.5 1.5B, with retrieved source context to support answers.",
      "FastAPI backend and a browser-based HTML, CSS and JavaScript interface."
    ],
    stack:["Python","FastAPI","PostgreSQL","SQLAlchemy","Qdrant","Sentence Transformers","all-MiniLM-L6-v2","spaCy","Hugging Face","BERT-NER","Ollama","Qwen 2.5 1.5B","PyMuPDF","python-docx","HTML","CSS","JavaScript"],
    github:"https://github.com/Vedha-sn4/infoweave-ai",
    note:"The platform is being developed iteratively. The description focuses on its implemented architecture and intended task-tracking workflow; verify individual features before presenting them as production-ready."
  },
  energy:{
    number:"02",category:"MACHINE LEARNING · FORECASTING · OPTIMISATION",title:"Energy Management System",
    summary:"A machine learning and backend application that explores how historical energy consumption data can support demand forecasting, unusual usage detection and load optimisation. The project is software-based and does not use physical IoT hardware.",
    problem:"Energy usage can fluctuate over time, making it difficult to anticipate demand and identify unusual consumption patterns from raw readings alone. The project investigates how predictive models and optimisation techniques can support better planning.",
    approach:"The workflow prepares historical consumption data, trains forecasting models, identifies anomalous patterns and applies a genetic algorithm to explore lower-cost load configurations. The backend exposes application functionality through FastAPI and stores structured information in PostgreSQL.",
    implementation:[
      "Data preparation and analysis using Pandas and NumPy.",
      "Time-series forecasting experiments using an LSTM model and an XGBoost model.",
      "Anomaly detection experiments using Isolation Forest and an autoencoder.",
      "Genetic Algorithm-based load optimisation to explore alternative energy schedules.",
      "FastAPI backend with PostgreSQL and SQLAlchemy for application data management.",
      "Model evaluation using forecasting and anomaly-analysis metrics."
    ],
    stack:["Python","FastAPI","PostgreSQL","SQLAlchemy","Pandas","NumPy","Scikit-learn","TensorFlow","Keras","LSTM","XGBoost","Isolation Forest","Autoencoder","Genetic Algorithm"],
    github:"https://github.com/Vedha-sn4/Energy-Management-System",
    note:"This is a software and ML project using historical/sample data, not a physical IoT deployment. Avoid describing real-time monitoring as complete unless it has been verified in the current build."
  },
  saas:{
    number:"03",category:"DATA ANALYTICS · BUSINESS INTELLIGENCE · ML",title:"AI SaaS Growth Analytics",
    summary:"A product and business analytics project designed to examine SaaS performance through customer, subscription and revenue metrics. It combines SQL and Python analysis with Power BI reporting to make product growth patterns easier to understand.",
    problem:"SaaS businesses need to understand more than total revenue. Recurring revenue, customer lifetime value, churn and user behaviour provide different signals about product health, retention and growth opportunities.",
    approach:"The project works with a SaaS dataset of more than 5,000 users, uses SQL and Python for analysis and feature preparation, and presents key business metrics in Power BI. Machine learning experiments explore churn prediction and customer segmentation.",
    implementation:[
      "Analysis of SaaS user and subscription data with SQL and Python.",
      "Business metrics including MRR, ARR, customer lifetime value and churn.",
      "Power BI dashboards with DAX measures for interactive business reporting.",
      "Random Forest-based churn modelling experiments.",
      "K-Means clustering to explore customer segments.",
      "Exploratory text analysis experiments using NLTK."
    ],
    stack:["SQL","Python","Pandas","NumPy","Scikit-learn","Random Forest","K-Means","NLTK","Power BI","DAX","Data Visualisation"],
    github:"https://github.com/Vedha-sn4/AI-SaaS-Growth-Analytics",
    note:"The project combines analytics with selected ML experiments. Present the machine learning components as experiments/models rather than claiming a fully deployed AI product."
  },
  airline:{
    number:"04",category:"DATA ENGINEERING · DATA WAREHOUSING · BI",title:"Airline Operational Efficiency & Passenger Sentiment Analytics",
    summary:"An end-to-end analytics project that brings airline operational data and passenger sentiment into a structured analytical workflow. It focuses on organising source data, modelling relationships and presenting insights that can help explore service and operational performance.",
    problem:"Operational performance and passenger experience are often analysed separately. A structured data model can make it easier to examine patterns across operational indicators and customer feedback.",
    approach:"The project uses an ETL-oriented workflow to prepare data for a dimensional model based on a Star Schema. The resulting analytical structure supports Power BI dashboards and DAX measures for exploring performance and sentiment.",
    implementation:[
      "Review and preparation of source datasets for analytical use.",
      "ETL workflow concepts to transform data into a consistent structure.",
      "Dimensional data modelling using a Star Schema.",
      "Power BI report development for operational and passenger-related analysis.",
      "DAX measures and visual summaries to support comparison and exploration.",
      "Machine learning model outputs are used as analytical inputs where applicable."
    ],
    stack:["SQL","ETL","Data Warehousing","Star Schema","Power BI","DAX","Data Modelling","Data Visualisation","Python / ML outputs"],
    github:"https://github.com/Vedha-sn4/Airline-Operational-Efficiency-Analytics",
    note:"Describe the exact model outputs and dashboard pages shown in the repository or demo; do not imply a live airline integration."
  },
  ott:{
    number:"05",category:"POWER BI · BUSINESS INTELLIGENCE",title:"OTT Platform Analytics",
    summary:"A Power BI analytics project that explores OTT platform content and performance trends using multiple related datasets. The dashboard is intended to make a broad dataset easier to navigate through interactive reports and comparisons.",
    problem:"OTT platforms contain information across titles, categories, languages, release periods and other attributes. Without a clear reporting layer, it can be difficult to identify patterns and compare content trends.",
    approach:"The project brings together seven datasets containing approximately 120,000 rows across the period January 2024 to June 2026. Data modelling and Power BI visuals are used to organise and explore the information.",
    implementation:[
      "Combined and prepared seven datasets for dashboard analysis.",
      "Worked with approximately 120,000 rows of OTT-related records.",
      "Structured data for consistent filtering and comparison.",
      "Created Power BI report pages to explore content and platform trends.",
      "Used DAX and interactive visual elements to support analysis."
    ],
    stack:["Power BI","DAX","Data Cleaning","Data Modelling","Data Visualisation","Excel / Structured Datasets"],
    github:"https://github.com/Vedha-sn4/OTT-Streaming-Analytics",
    note:"Add the repository URL if this project is published separately. The date range and row count should match the final dataset used in your dashboard."
  },
  budget:{
    number:"06",category:"FULL-STACK DEVELOPMENT · WEB APPLICATION",title:"Budget Planner",
    summary:"A personal finance web application designed to help users organise their budgets, record expenses and understand spending patterns. It demonstrates backend application development, API design and database integration.",
    problem:"Tracking everyday spending across different categories can become difficult when records are scattered. A single application can help users maintain expense records and review their budget in one place.",
    approach:"The application uses Django for the backend, Django REST Framework for API functionality and PostgreSQL for persistent data storage. The frontend presents budget and expense information, with chart-based summaries and CSV export functionality.",
    implementation:[
      "Django-based backend application structure.",
      "REST API development using Django REST Framework.",
      "PostgreSQL database integration for storing application records.",
      "Frontend interactions and data presentation using HTML, CSS and JavaScript.",
      "Visual summaries to help users review their spending.",
      "CSV export functionality for taking data outside the application."
    ],
    stack:["Python","Django","Django REST Framework","PostgreSQL","HTML","CSS","JavaScript","REST APIs","CSV Export"],
    github:"https://github.com/Vedha-sn4/budget_planner",
    note:"Confirm the final set of available screens and functions against the deployed or repository version."
  },
  crop:{
    number:"07",category:"MACHINE LEARNING · PREDICTIVE MODELLING",title:"Crop Prediction System",
    summary:"A machine learning project that explores crop prediction or recommendation from agricultural and environmental input features. It applies a tabular learning approach to identify patterns in structured data.",
    problem:"Agricultural decisions can depend on several interacting conditions. A predictive model can help explore relationships between input features and suitable crop outcomes using historical data.",
    approach:"The project uses structured agricultural features and experiments with TabNet, a deep learning architecture designed for tabular data. The workflow includes preparing input data, training the model and evaluating predictions.",
    implementation:[
      "Preparation of structured agricultural input features.",
      "Exploration of a TabNet-based modelling approach for tabular data.",
      "Model training and prediction workflow.",
      "Evaluation of model outputs using appropriate classification metrics.",
      "A prediction-oriented interface or workflow, depending on the current project build."
    ],
    stack:["Python","TabNet","PyTorch ecosystem","Pandas","NumPy","Machine Learning","Model Evaluation"],
    github:"https://github.com/Vedha-sn4/Crop-Prediction",
    note:"Add the repository URL if available. Do not present predictions as agronomic advice or claim field validation unless that testing has been performed."
  },
  groundwater:{
    number:"08",category:"NATURAL LANGUAGE PROCESSING · CHATBOT",title:"Groundwater Chatbot",
    summary:"An NLP-based chatbot project concept intended to make groundwater-related information easier to access through natural-language questions and conversational responses.",
    problem:"Users may find technical groundwater information difficult to search or interpret when it is distributed across documents and reference material. A conversational interface can provide a more approachable way to ask questions.",
    approach:"The project explores natural language processing for interpreting user queries and returning relevant groundwater-related information. The exact retrieval and response pipeline should be described according to the current implementation.",
    implementation:[
      "Conversational question-and-answer interaction.",
      "NLP-oriented processing of user input.",
      "Groundwater domain information as the subject of the chatbot.",
      "Response generation or retrieval based on the project’s available knowledge source."
    ],
    stack:["Python","Natural Language Processing","Text Processing","Chatbot Logic"],
    github:"https://github.com/Vedha-sn4/WaterChatbot",
    note:"The description is intentionally high-level because the exact model, dataset and framework details have not been confirmed. Add those details and the repository link when available."
  }
};

const skillSets = {
  ai:{description:"AI, machine learning, NLP and generative AI technologies.",skills:["Machine Learning","Deep Learning","Generative AI","LLMs","Retrieval-Augmented Generation (RAG)","Prompt Engineering","AI Agents","Hugging Face","Sentence Transformers","Ollama","spaCy","BERT / NER","Scikit-learn","TensorFlow","Keras","PyTorch","XGBoost","TabNet","Isolation Forest","Autoencoders","K-Means","Random Forest"]},
  programming:{description:"Programming languages and core software development skills.",skills:["Python","SQL","C++","Java","JavaScript","HTML5","CSS3","Object-Oriented Programming","Data Structures & Algorithms","Problem Solving"]},
  backend:{description:"Frameworks and tools used to build application backends and APIs.",skills:["FastAPI","Django","Django REST Framework","Flask","REST API Development","SQLAlchemy","Node.js","React","API Integration","Authentication Fundamentals"]},
  database:{description:"Relational, document and vector data stores used in application projects.",skills:["PostgreSQL","MySQL","MongoDB","Qdrant","Relational Database Design","SQL Queries","Database Normalisation","Vector Search","Embeddings","Data Modelling"]},
  data:{description:"Data preparation, analytics, engineering workflows and business intelligence.",skills:["Pandas","NumPy","PySpark","Spark SQL","ETL","Data Cleaning","Exploratory Data Analysis","Power BI","DAX","Tableau","Microsoft Excel","Data Visualisation","MRR / ARR Analysis","Churn Analysis"]},
  cloud:{description:"Development tools, platforms and cloud concepts used during project work.",skills:["Git","GitHub","Jupyter Notebook","VS Code","Postman","Cursor","GitHub Copilot","AWS Fundamentals","Cloud Architecture Fundamentals","Ollama","Hugging Face Hub"]},
  concepts:{description:"Foundational concepts applied across coursework, projects and technical preparation.",skills:["OOP","Data Structures","Algorithms","DBMS","Operating Systems","Computer Networks","Software Engineering","Statistics","Model Evaluation","Time-Series Forecasting","Anomaly Detection","Data Warehousing","Dimensional Modelling"]}
};

const tabButtons=[...document.querySelectorAll(".skill-tab")];
const skillContent=document.getElementById("skillContent");
function renderSkills(key){
  const data=skillSets[key];if(!data)return;
  skillContent.classList.add("changing");
  window.setTimeout(()=>{
    skillContent.innerHTML=`<p class="skill-description">${data.description}</p><div class="skill-tags">${data.skills.map(s=>`<span>${s}</span>`).join("")}</div>`;
    skillContent.classList.remove("changing");
  },140);
}
tabButtons.forEach((button,index)=>{
  button.addEventListener("click",()=>{
    tabButtons.forEach(t=>{t.classList.remove("active");t.setAttribute("aria-selected","false")});
    button.classList.add("active");button.setAttribute("aria-selected","true");renderSkills(button.dataset.skill);
  });
  button.addEventListener("keydown",e=>{
    if(!["ArrowRight","ArrowLeft"].includes(e.key))return;
    e.preventDefault();const next=(index+(e.key==="ArrowRight"?1:-1)+tabButtons.length)%tabButtons.length;
    tabButtons[next].focus();tabButtons[next].click();
  });
});

const modal=document.getElementById("projectModal");
const modalContent=document.getElementById("modalContent");
const modalClose=document.getElementById("modalClose");
let previousFocus=null;
function openProject(key){
  const p=projectData[key];if(!p)return;
  previousFocus=document.activeElement;
  const stack=p.stack.map(s=>`<span>${s}</span>`).join("");
  const list=p.implementation.map(item=>`<li>${item}</li>`).join("");
  const github=p.github?`<a class="button button-primary" href="${p.github}" target="_blank" rel="noreferrer">View GitHub repository ↗</a>`:`<span class="github-pending">Repository link to be added</span>`;
  modalContent.innerHTML=`
    <p class="modal-kicker">PROJECT ${p.number} / ${p.category}</p>
    <h3 id="modalTitle">${p.title}</h3>
    <p class="modal-lead">${p.summary}</p>
    <div class="modal-section"><h4>THE PROBLEM</h4><p>${p.problem}</p></div>
    <div class="modal-section"><h4>MY APPROACH</h4><p>${p.approach}</p></div>
    <div class="modal-section"><h4>IMPLEMENTATION DETAILS</h4><ul>${list}</ul></div>
    <div class="modal-section"><h4>TECHNOLOGY STACK</h4><div class="modal-stack">${stack}</div></div>
    <div class="modal-section"><h4>PROJECT NOTE</h4><p>${p.note}</p></div>
    <div class="modal-actions">${github}<button class="button button-secondary" type="button" data-close-modal>Close details</button></div>`;
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");
  modalClose.focus();
}
function closeProject(){
  modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");
  if(previousFocus)previousFocus.focus();
}
document.querySelectorAll("[data-project]").forEach(card=>card.addEventListener("click",()=>openProject(card.dataset.project)));
modalClose.addEventListener("click",closeProject);
modal.addEventListener("click",e=>{if(e.target.hasAttribute("data-close-modal"))closeProject()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("open"))closeProject()});

const revealItems=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver((entries,obs)=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");obs.unobserve(entry.target)}});
  },{threshold:.1,rootMargin:"0px 0px -35px 0px"});
  revealItems.forEach(item=>observer.observe(item));
}else revealItems.forEach(item=>item.classList.add("is-visible"));

const menuToggle=document.getElementById("menuToggle"),navLinks=document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>{
  const open=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
});
navLinks.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label","Open navigation");
}));

const sections=[...document.querySelectorAll("main section[id]")],navItems=[...document.querySelectorAll(".nav-links a")];
if("IntersectionObserver" in window){
  const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting)navItems.forEach(link=>link.classList.toggle("active",link.getAttribute("href")===`#${entry.target.id}`));
  }),{rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(section=>sectionObserver.observe(section));
}

const progress=document.getElementById("readingProgress");
function updateProgress(){
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=`${max>0?(window.scrollY/max)*100:0}%`;
}
window.addEventListener("scroll",updateProgress,{passive:true});updateProgress();

window.addEventListener("load",()=>{
  window.setTimeout(()=>document.getElementById("pageLoader")?.classList.add("done"),450);
});
