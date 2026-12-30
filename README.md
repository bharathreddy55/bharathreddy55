## Hi, I'm Bharath

**Software Engineer | Java • Full Stack • Applied AI**

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;size=18&amp;duration=2600&amp;pause=1600&amp;color=238A83&amp;width=460&amp;height=34&amp;lines=Preventing+double+bookings;Checking+citations+in+AI+reports;Finding+patterns+in+exam+mistakes" alt="Project highlights: seat reservations, research citations and exam analytics" />

<p align="left">
  <a href="https://bharath-reddy-mu.vercel.app/"><img src="https://img.shields.io/badge/Portfolio-176B69?style=for-the-badge" height="28" alt="Portfolio" /></a>
  &nbsp;
  <a href="https://bharath-reddy-mu.vercel.app/Bharath_Allampati_Resume.pdf"><img src="https://img.shields.io/badge/Resume-176B69?style=for-the-badge" height="28" alt="Resume" /></a>
  &nbsp;
  <a href="https://www.linkedin.com/in/bharath-allampati-cse/"><img src="https://img.shields.io/badge/LinkedIn-176B69?style=for-the-badge" height="28" alt="LinkedIn" /></a>
  &nbsp;
  <a href="mailto:allampatibharathkumarreddy@gmail.com"><img src="https://img.shields.io/badge/Email-176B69?style=for-the-badge" height="28" alt="Email" /></a>
</p>

I graduated from VIT Vellore in 2026 with a B.Tech in Computer Science and Engineering (Information Security).  
I built [SeatSync](https://github.com/bharathreddy55/SeatSync) to prevent double bookings and [ResearchAgent](https://github.com/bharathreddy55/Research-Agent) to generate reports with traceable citations.  
I'm currently learning how to deploy and monitor AI workflows in the cloud.  
**Open to Software Engineer and Forward Deployment Engineer roles.**

---

### Featured Projects

#### [ResearchAgent](https://github.com/bharathreddy55/Research-Agent) · Ongoing

ResearchAgent turns a question into a PDF report that readers can check against saved sources. A Spring Boot API queues research jobs in RabbitMQ. Seven agents plan searches, review evidence and check citations.

**Evidence check** · Six of seven quotations matched the source text. Only two claim selections matched the reviewer’s choices. These synthetic cases include deliberate errors to test the review process. They don’t measure live model accuracy.

[**Source code**](https://github.com/bharathreddy55/Research-Agent) · [Try the evidence review](https://bharath-reddy-mu.vercel.app/#researchagent) (select **Preview**) · [Synthetic sample PDF](examples/evidence-example.pdf) · [Agent workflow](examples/workflows.md#researchagent) · [Evaluation](https://github.com/bharathreddy55/Research-Agent/tree/main/evaluation/v1)

#### [SeatSync](https://github.com/bharathreddy55/SeatSync)

SeatSync lets groups reserve adjacent seats together. PostgreSQL row locks protect competing holds, and the booking service checks the hold before confirming a reservation.

**Concurrency test** · Two groups requested overlapping seats. One group secured its seats, and the other group's remaining seat stayed available. [Integration test run](https://github.com/bharathreddy55/SeatSync/actions/runs/51037414150)

[![Two adjacent seats selected in SeatSync’s guest booking screen](https://raw.githubusercontent.com/bharathreddy55/SeatSync/main/docs/demo/seat-selection.png)](https://seat-sync-ecru.vercel.app/demo)

[**Guest demo**](https://seat-sync-ecru.vercel.app/demo) (simulated checkout) · [Source code](https://github.com/bharathreddy55/SeatSync) · [Watch checkout](https://bharath-reddy-mu.vercel.app/Tours/checkout.mp4) · [Booking workflow](examples/workflows.md#seatsync)

#### [GateLabs](https://github.com/bharathreddy55/GateLabs)

GateLabs helps exam candidates see which topics cost them marks. It applies each exam’s scoring rules, saves attempts and links missed questions to worked answers.

**Scoring checks** · [14 automated tests passed](https://github.com/bharathreddy55/Portfolio_Bharath#reproducing-the-project-results) across scoring, attempt history and analytics, including skipped answers and negative marking.

[![GateLabs guest dashboard with sample exam attempts and progress](https://raw.githubusercontent.com/bharathreddy55/GateLabs/main/public/demo/workspace.png)](https://gatelabs-taupe.vercel.app/#/demo)

[**Guest demo**](https://gatelabs-taupe.vercel.app/#/demo) (sample results) · [Source code](https://github.com/bharathreddy55/GateLabs) · [Watch a result review](https://bharath-reddy-mu.vercel.app/Tours/results.webm) · [Scoring workflow](examples/workflows.md#gatelabs)

<details>
<summary><strong>Six more projects</strong></summary>

- **[Limitless](https://github.com/bharathreddy55/Limitless)** manages Telegram files across web, Android and iOS. Choose **Local library** in the [web app](https://limitless-tan.vercel.app/) to browse sample photos. [Gallery](https://bharath-reddy-mu.vercel.app/Tours/gallery.jpg) · [Albums](https://bharath-reddy-mu.vercel.app/Tours/albums.jpg) · [Platform support](https://github.com/bharathreddy55/Limitless#open-or-install-limitless)
- **[AetherCast](https://github.com/bharathreddy55/AetherCast-MERN)** pairs podcast playback with transcripts. The music library is private. [Guest podcast demo](https://aether-cast-mern.vercel.app/demo.html) · [Watch playback](https://bharath-reddy-mu.vercel.app/Tours/transcript.webm)
- **AuraHabit** tracks daily habits and weekly progress. The source is private. [Offline guest mode](https://aura-habit-roan.vercel.app/) · [Before](https://bharath-reddy-mu.vercel.app/Tours/habit-start.jpg) · [After](https://bharath-reddy-mu.vercel.app/Tours/habit-done.jpg)
- **[QuizMe](https://github.com/bharathreddy55/Quiz---Me)** recommends programming topics to practice based on quiz results.
- **[Smart Queue Alert](https://github.com/bharathreddy55/Smart-Queue-Alert-System)** counts people in images using Amazon S3 and Rekognition. In one example it detected 9 of 18 people. [Preview sample counts](https://bharath-reddy-mu.vercel.app/#queue) to see how missed detections affect alerts.
- **[Digital Watermarking](https://github.com/bharathreddy55/Digital-Watermarking-Images)** embeds and extracts hidden image marks using pixel values and frequency coefficients. [Before-and-after examples](https://github.com/bharathreddy55/Digital-Watermarking-Images/blob/main/Digital_Watermarking_Systems.ipynb)

</details>

---

### Technical Skills

| Area | Skills |
| :--- | :--- |
| **Java & APIs** | ![Java](https://img.shields.io/badge/Java-176B69?style=flat) ![Spring Boot](https://img.shields.io/badge/Spring_Boot-176B69?style=flat) ![REST APIs](https://img.shields.io/badge/REST_APIs-34465A?style=flat) |
| **Web** | ![TypeScript](https://img.shields.io/badge/TypeScript-34465A?style=flat) ![React](https://img.shields.io/badge/React-34465A?style=flat) ![JavaScript](https://img.shields.io/badge/JavaScript-34465A?style=flat) |
| **Databases** | ![SQL](https://img.shields.io/badge/SQL-34465A?style=flat) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-34465A?style=flat) ![Redis](https://img.shields.io/badge/Redis-34465A?style=flat) |
| **Messaging & deployment** | ![Kafka](https://img.shields.io/badge/Kafka-34465A?style=flat) ![RabbitMQ](https://img.shields.io/badge/RabbitMQ-34465A?style=flat) ![Docker](https://img.shields.io/badge/Docker-34465A?style=flat) |
| **AI** | ![LangChain4j](https://img.shields.io/badge/LangChain4j-34465A?style=flat) ![Gemini API](https://img.shields.io/badge/Gemini_API-34465A?style=flat) |
| **Additional tools** | Python (Basic), Node.js (Basic), Express.js (Basic) |
| **Core Java** | Object-oriented programming, collections, streams, exception handling, multithreading |
| **CS fundamentals** | Data structures and algorithms, database management, operating systems, system design, information security |


---

### Virtual Training

**Full Stack Web Development** · Pantech Prolabs India Pvt Ltd  
[Certificate](certificates/Pantech_Full_Stack_Internship.pdf) issued 22 December 2024

Guided coursework included three hands-on projects.

- Built a responsive personal website with HTML, CSS and JavaScript, including a light and dark mode toggle.
- Created a weather app that fetched data from a public API.
- Used React’s Context API to manage state in a to-do app.

Other exercises covered building REST APIs, connecting PostgreSQL and MongoDB, testing with Jest and Mocha, and deploying applications with Docker and Heroku.

### Virtual Job Simulations

**Cybersecurity Analyst Job Simulation** · Tata via Forage · August 2025

Assessed an identity and access management (IAM) strategy, designed a custom IAM solution and practiced platform integration. [View certificate](certificates/TATA_Forage_Cybersecurity_Analyst.pdf)

---

### Certifications

| | Credential | Issuer / Issued | Verify |
| :---: | :--- | :--- | :---: |
| 🏆 | **Oracle OCI 2025 Generative AI Professional** &nbsp;·&nbsp; `101961117OCI25GAIOCP` | Oracle &nbsp;·&nbsp; Jul 2025 | [📄 View](https://github.com/bharathreddy55/bharathreddy55/blob/main/certificates/Oracle_Generative_AI_Professional.pdf) |
| 🤖 | **Claude Code in Action** &nbsp;·&nbsp; `zfsd6wb3oo9b` | Anthropic &nbsp;·&nbsp; May 2026 | [📄 View](https://github.com/bharathreddy55/bharathreddy55/blob/main/certificates/Claude%20Code%20in%20Action.pdf) · [🌐 Verify](https://verify.skilljar.com/c/zfsd6wb3oo9b) |
| 🤖 | **Claude Code 101** &nbsp;·&nbsp; `3s4d9e9zojvn` | Anthropic &nbsp;·&nbsp; May 2026 | [📄 View](https://github.com/bharathreddy55/bharathreddy55/blob/main/certificates/Claude%20Code%20101.pdf) · [🌐 Verify](https://verify.skilljar.com/c/3s4d9e9zojvn) |
| 🤖 | **Claude 101** &nbsp;·&nbsp; `wmfnq2pmzfaa` | Anthropic &nbsp;·&nbsp; May 2026 | [📄 View](https://github.com/bharathreddy55/bharathreddy55/blob/main/certificates/CLAUDE%20101.pdf) · [🌐 Verify](https://verify.skilljar.com/c/wmfnq2pmzfaa) |
| 🤖 | **Introduction to Claude Cowork** | Anthropic &nbsp;·&nbsp; May 2026 | [📄 View](https://github.com/bharathreddy55/bharathreddy55/blob/main/certificates/Introduction%20to%20CLaude%20cowork.pdf) |
| 🧠 | **Generative AI Mastermind** | Outskill &nbsp;·&nbsp; Aug 2026 | [📄 View](https://github.com/bharathreddy55/bharathreddy55/blob/main/certificates/Allampati_Bharath_Kumar_Reddy_Certificate.pdf) |
| 🛡️ | **Google Cybersecurity Professional Certificate** | Coursera &nbsp;·&nbsp; Jul 2025 | [📄 View](https://github.com/bharathreddy55/bharathreddy55/blob/main/certificates/Google_Cybersecurity_Professional.pdf) · [🌐 Verify](https://coursera.org/verify/professional-cert/S9ELSG7CTYKC) |

---

### 🔥 GitHub Streak

<p align="center">
  <img src="https://streak-stats.demolab.com?user=bharathreddy55&theme=nord&cb=4" alt="Bharath's GitHub Streak" height="155" />
</p>

* 🌱 **Currently exploring:** Multi-Agent AI Orchestration, Cloud-Native Security & Distributed Consensus

