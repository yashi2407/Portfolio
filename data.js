const profile = {
 name:'Yashika Ahlawat', role:'Software Engineer · Full-stack & AWS', degree:'MS in Computer Science · GWU',
 links:{Email:'mailto:yashikaahlawat24@gmail.com',GitHub:'https://github.com/yashi2407',LinkedIn:'https://www.linkedin.com/in/yashika-ahlawat',LeetCode:'https://leetcode.com/u/yashi2407/'},
 stops:[
 ['Base camp','About',[
 ['','', 'Software Engineer with 2+ years of experience building scalable backend and full-stack applications, with strong expertise in cloud technologies and distributed systems. Proficient in C++, Java, and Python, with hands-on experience in API development and AWS. Skilled in Generative AI, including LLMs, RAG, and AI agents using frameworks like HuggingFace and LangChain. Passionate about building intelligent, user-focused applications and solving real-world problems.']]],
 ['Foothills','Education',[
 ['The George Washington University','Aug 2024 – May 2026','MS in Computer Science · 3.97/4 GPA. SEAS Dean’s Award with a 50% scholarship.','marks/gw.png',null,
 ['Machine Learning','Database Systems II','Advanced Software Paradigms','Object-Oriented Design','Intro. to Big Data & Analytics']],
 ['Vellore Institute of Technology, Bhopal','Jul 2018 – May 2022','BTech in Computer Science and Engineering · 9.22/10 CGPA.','marks/vit.webp',null,
 ['Data Structures and Algorithms','Operating System','Computer Networks','Artificial Intelligence','Internet and Web Programming']]]],
 ['Ridge','Work Experience',[
 ['athenahealth','January 2022 – July 2024','Intern · AMTS · MTS (Full Stack Developer – Software Engineer II)','marks/athena.png',[
 'Delivered 8+ product features for Epocrates Web, a platform used by 50% of US physicians.',
 'Built a dynamic home screen, increasing homepage traffic by 20%, and implemented OTC login, boosting monthly sign-ups.',
 'Designed and implemented a scalable backend content service using Kafka and AWS, enabling event-driven data processing and supporting storage and retrieval of 50K+ documents in a distributed architecture.',
 'Designed and developed RESTful APIs and microservices, enabling scalable data access across distributed systems and supporting high-availability production environments.',
 'Debugged, optimized, and improved system performance using logging, monitoring, and telemetry data, achieving 70% faster response times and 90% reduction in latency.',
 'Enhanced Google Lighthouse scores by 37% and integrated testing and monitoring tools such as Storybook, Datadog, Datadog RUM, and Optimizely to improve workflows.'
 ]]]],
 ['High camp','Projects',[
 ['Computer System Simulator','Java · Computer System Architecture','Load a program, step through instructions and watch registers and memory change as the CPU executes each instruction.','https://github.com/yashi2407/Simulator','View repository',{
  pdf:'documents/simulator.pdf',image:['simulator.png','Simulator front panel']
 }],
 ['Eclipse UML Visualizer','Java · Eclipse JDT · SWT · JFace · PlantUML','Explore a Java project inside Eclipse through interactive class diagrams, method-call sequences and notes attached to the diagrams.','https://github.com/yashi2407/Eclipse-UML-Visualizer','View repository',{
  pdf:'documents/eclipse-review.pdf',design:'documents/eclipse-design.pdf',image:['classes.png','Generated class diagram']
 }],
 ['DelaySense','Presented to the Inter-American Development Bank · Feb 2026','Classified delay risk as low, medium or high using data from 12,000+ projects across 130+ countries. Presented the model, AI-generated recommendations and an integration plan to IDB management.','https://delay-sense-ui.vercel.app/','Open app',{image:['delaysense.png','DelaySense dashboard showing a high delay risk for a health project in Kenya']}],
 ['QuotaMind AI','FastAPI · Redis · Gemini · MongoDB Atlas','Built a backend that tracks AI spending and quota usage in real time. It caches repeated requests, routes prompts to lower-cost models and pauses agents when they reach budget limits. Redis and Server-Sent Events stream live updates to the dashboard.','https://github.com/AvishKaushik/QuotaMind-AI-backend','View code',{image:['quotamind.png','QuotaMind AI dashboard showing token usage, spending and agent traffic']}]]],
 ['Lookout','Achievements',[]],
 ['Pass','Skills',[
 ['Programming languages','','C++, Java, Python, JavaScript'],
 ['Backend','','Node.js, Express, Django, Spring, Spring Boot, Kafka, REST APIs, Microservices'],
 ['Frontend','','React, TypeScript, HTML, CSS, Bootstrap, Semantic UI, Material UI, JSP, Storybook'],
 ['Cloud & databases','','AWS EC2, S3, Lambda, RDS, IAM, Glue, Athena, PostgreSQL, MySQL, MongoDB'],
 ['Machine learning & AI','','Scikit-learn, NumPy, Pandas, LLMs, RAG, QLoRA, LangChain, Hugging Face, OpenAI SDK, CrewAI, LangGraph, AutoGen, MCP'],
 ['Testing & tools','','Cypress, Jest, Enzyme, React Testing Library, JUnit, Git, Bitbucket, Jenkins, Datadog, Postman, VS Code, IntelliJ IDEA']]],
 ['Summit','Get in touch',[]]
 ]
}

profile.summary=profile.stops[0][2][0][2]
profile.resume='Yashika_CV.pdf'
profile.recognition=[
 ['gw','SEAS Dean’s Award','The George Washington University','50% scholarship','MS in Computer Science'],
 [3,'Make a Difference','athenahealth','Apr 2, 2024','Thank you for having the courage to work outside your comfort zone to create a thriving ecosystem that delivers accessible, high-quality and sustainable healthcare for all! It was a joy to work with and get to know you. You are a person full of energy who is ready to take on any challenge. It was amazing to see you progress from an intern and take on new tasks with enthusiasm. Thank you for always being there and I will greatly miss you. I wish you the best!'],
 [0,'High Five!','athenahealth','Dec 20, 2023','High Five to you for all you do to help athenahealth thrive! Thanks for the great work on account design consistency! and delivering it on time, and also for your contribution on web navigation redesign. Your ability to work on different technology stack helps team in taking up any new things. Keep up the great work!!'],
 [4,'Strive for Excellence','athenahealth','Nov 15, 2023','Thank you, Yashika, for your exceptional contributions in the Web space. It has been incredible to witness your growth from an intern to an MTS. Your readiness to embrace new challenges and your flexibility in working with various technologies have been truly commendable. Although our time working together has been brief, it has been a pleasure collaborating with you. I extend my best wishes for your future endeavors.'],
 [1,'Make a Difference','athenahealth','Mar 31, 2023','Thank you for having the courage to work outside your comfort zone to create a thriving ecosystem that delivers accessible, high-quality and sustainable healthcare for all! Excellent work Yashika on SEO mobile speed related improvements. You learnt a lot over the course of this epic. There were visible results after these changes and thank you for taking time to neatly document them! carry on the good work!!'],
 [2,'High Five!','athenahealth','Mar 28, 2023','High Five to you for all you do to help athenahealth thrive! Thanks for the work done on web speed improvements with great results. Always keen to learn new things. Thanks for taking new stories which is not your area of expertise and finishing them on time.']

]

profile.research={
 title:'Performance Analysis of DCT, Hadamard, and PCA in Block-Based Image Compression',
 date:'January 9, 2026',
 summary:'Compared how well DCT, Hadamard, and PCA preserve image quality at different compression rates and block sizes. DCT was nearly optimal for standard 8 × 8 blocks and at low bit rates. PCA only outperformed the fixed transforms when the blocks were sufficiently large.',
 pdf:'https://arxiv.org/pdf/2601.06273',
 abstract:'https://arxiv.org/abs/2601.06273'
}

profile.promotion='Recognized for strong alignment with company values and promoted to MTS within 13 months.'
