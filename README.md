# Hi, I'm Bharath

**Software Engineer**  
Java · Full Stack · Applied AI

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;size=18&amp;duration=2600&amp;pause=1600&amp;color=21847F&amp;width=385&amp;height=34&amp;lines=Preventing+double+bookings;Checking+citations+in+AI+reports;Finding+patterns+in+exam+mistakes" alt="Project highlights: seat reservations, research citations and exam analytics" />

<p align="left">
  <a href="https://bharath-reddy-mu.vercel.app/"><img src="https://img.shields.io/badge/Portfolio-176B69?style=flat-square" height="20" alt="Portfolio" /></a>
  <a href="https://bharath-reddy-mu.vercel.app/Bharath_Allampati_Resume.pdf"><img src="https://img.shields.io/badge/Resume-176B69?style=flat-square" height="20" alt="Resume" /></a>
  <a href="https://www.linkedin.com/in/bharath-allampati-cse/"><img src="https://img.shields.io/badge/LinkedIn-176B69?style=flat-square" height="20" alt="LinkedIn" /></a>
  <a href="mailto:allampatibharathkumarreddy@gmail.com"><img src="https://img.shields.io/badge/Email-176B69?style=flat-square" height="20" alt="Email" /></a>
</p>

I graduated from VIT Vellore in 2026 with a B.Tech in Computer Science and Engineering (Information Security). I build Java and React applications for research, ticket booking and exam preparation.

**Open to Software Engineer and Forward Deployment Engineer roles.**

## Featured Projects

### [ResearchAgent](https://github.com/bharathreddy55/Research-Agent)  `Ongoing`

**Multi-Agent AI Research System**

Seven agents turn a question into a cited PDF. Spring Boot queues research jobs in RabbitMQ. Readers can track progress and revisit the sources.

`Java` `Spring Boot` `RabbitMQ`

[**Portfolio preview**](https://bharath-reddy-mu.vercel.app/#researchagent) · [Source code](https://github.com/bharathreddy55/Research-Agent) · [Case study](examples/researchagent.md)

<details>
<summary>Evidence review and sample report</summary>

Select **Preview** on the ResearchAgent portfolio card to compare claims with saved excerpts.

**Evidence check** · Six of seven quotations matched the source text. Only two claim selections matched the reviewer’s choices. These synthetic cases include deliberate errors to test the review process. They don’t measure live model accuracy.

[Agent workflow](examples/workflows.md#researchagent) · [Synthetic sample PDF](examples/evidence-example.pdf) · [Evaluation](https://github.com/bharathreddy55/Research-Agent/tree/main/evaluation/v1)

</details>

---

### [SeatSync](https://github.com/bharathreddy55/SeatSync)

**Concurrent Ticket Reservation System**

Groups can reserve adjacent seats together. PostgreSQL row locks prevent competing bookings from claiming the same seat. The demo simulates checkout.

`Java` `Spring Boot` `PostgreSQL`

[**Guest demo**](https://seat-sync-ecru.vercel.app/demo) · [Source code](https://github.com/bharathreddy55/SeatSync) · [Case study](examples/seatsync.md)

<details>
<summary>Seat map and concurrency test</summary>

<a href="https://seat-sync-ecru.vercel.app/demo"><img src="https://raw.githubusercontent.com/bharathreddy55/SeatSync/main/docs/demo/seat-selection.png" width="560" alt="Two adjacent seats selected in SeatSync’s guest booking screen" /></a>

**Concurrency test** · Two groups requested overlapping seats. One group secured its seats, and the other group's remaining seat stayed available. [Integration test run](https://github.com/bharathreddy55/SeatSync/actions/runs/52699161404)

[Watch checkout](https://bharath-reddy-mu.vercel.app/Tours/checkout.mp4) · [Booking workflow](examples/workflows.md#seatsync)

</details>

---

### [GateLabs](https://github.com/bharathreddy55/GateLabs)

**Exam Preparation and Analytics Platform**

Students can see where they lost marks and review worked answers. The guest demo includes sample attempts scored with exam-specific rules.

`JavaScript` `Firebase` `Chart.js`

[**Guest demo**](https://gatelabs-taupe.vercel.app/#/demo) · [Source code](https://github.com/bharathreddy55/GateLabs) · [Case study](examples/gatelabs.md)

<details>
<summary>Exam dashboard and scoring tests</summary>

<a href="https://gatelabs-taupe.vercel.app/#/demo"><img src="https://raw.githubusercontent.com/bharathreddy55/GateLabs/main/public/demo/workspace.png" width="560" alt="GateLabs guest dashboard with sample exam attempts and progress" /></a>

**Checks** · [102 unit tests passed](https://github.com/bharathreddy55/GateLabs/actions/runs/52700087748), along with browser and Firestore checks. [Reproduce the scoring benchmark](examples/gatelabs.md#measuring-scoring-cost).

[Watch a result review](https://bharath-reddy-mu.vercel.app/Tours/results.webm) · [Scoring workflow](examples/workflows.md#gatelabs)

</details>

## Technical Skills

**Java & APIs**  
![Java](https://img.shields.io/badge/Java-176B69?style=flat) ![Spring Boot](https://img.shields.io/badge/Spring_Boot-176B69?style=flat) ![REST APIs](https://img.shields.io/badge/REST_APIs-34465A?style=flat)

**Web**  
![TypeScript](https://img.shields.io/badge/TypeScript-34465A?style=flat) ![React](https://img.shields.io/badge/React-34465A?style=flat) ![JavaScript](https://img.shields.io/badge/JavaScript-34465A?style=flat)

**Databases**  
![SQL](https://img.shields.io/badge/SQL-34465A?style=flat) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-34465A?style=flat) ![Redis](https://img.shields.io/badge/Redis-34465A?style=flat)

**Infrastructure**  
![Kafka](https://img.shields.io/badge/Kafka-34465A?style=flat) ![RabbitMQ](https://img.shields.io/badge/RabbitMQ-34465A?style=flat) ![Docker](https://img.shields.io/badge/Docker-34465A?style=flat)

**AI**  
![LangChain4j](https://img.shields.io/badge/LangChain4j-34465A?style=flat) ![Gemini API](https://img.shields.io/badge/Gemini_API-34465A?style=flat)

**Additional skills** · Python (Basic), Node.js (Basic), Express.js (Basic)

<details>
<summary>Core Java and computer science fundamentals</summary>

- **Core Java** · Object-oriented programming, collections, streams, exception handling, multithreading
- **CS fundamentals** · Data structures and algorithms, database management, operating systems, system design, information security

</details>

## Training and Simulations

### Virtual training

**Full Stack Web Development** · Pantech Prolabs India Pvt Ltd  
[Certificate](certificates/Pantech_Full_Stack_Internship.pdf) issued 22 December 2024

<details>
<summary>Three guided projects and development tools</summary>

- Built a responsive personal website with HTML, CSS and JavaScript, including a light and dark mode toggle.
- Created a weather app that fetched data from a public API.
- Used React’s Context API to manage state in a to-do app.

Other exercises covered building REST APIs, connecting PostgreSQL and MongoDB, testing with Jest and Mocha, and deploying applications with Docker and Heroku.

</details>

### Virtual job simulation

**Cybersecurity Analyst Job Simulation** · Tata via Forage · August 2025

Assessed an identity and access management (IAM) strategy, designed a custom IAM solution and practiced platform integration. [View certificate](certificates/TATA_Forage_Cybersecurity_Analyst.pdf)

## Professional Credentials

- **Oracle Cloud Infrastructure 2025 Certified Generative AI Professional**  
  Oracle · Jul 2025 · [PDF](certificates/Oracle_Generative_AI_Professional.pdf)
- **Google Cybersecurity Professional Certificate**  
  Google via Coursera · Jul 2025 · [PDF](certificates/Google_Cybersecurity_Professional.pdf) · [Verify](https://coursera.org/verify/professional-cert/S9ELSG7CTYKC)

### Course completion

**Claude Code in Action** · Anthropic · May 2026 · [PDF](certificates/Claude%20Code%20in%20Action.pdf) · [Verify](https://verify.skilljar.com/c/zfsd6wb3oo9b)

## More Projects and Courses

<details>
<summary><strong>Six more projects</strong></summary>

### [Limitless](https://github.com/bharathreddy55/Limitless)

Organize Telegram files across web, Android and iOS. Choose **Local library** in the [web app](https://limitless-tan.vercel.app/) to browse sample photos. [Gallery](https://bharath-reddy-mu.vercel.app/Tours/gallery.jpg) · [Albums](https://bharath-reddy-mu.vercel.app/Tours/albums.jpg) · [Platform support](https://github.com/bharathreddy55/Limitless#open-or-install-limitless)

`TypeScript` `Telegram`

---

### [AetherCast](https://github.com/bharathreddy55/AetherCast-MERN)

Listen to podcasts while following the transcript. The music library is private. [Guest podcast demo](https://aether-cast-mern.vercel.app/demo.html) · [Watch playback](https://bharath-reddy-mu.vercel.app/Tours/transcript.webm)

`JavaScript` `MERN`

---

### [AuraHabit](https://aura-habit-roan.vercel.app/)

Track daily habits and review weekly progress. The source is private. [Offline guest mode](https://aura-habit-roan.vercel.app/) · [Before](https://bharath-reddy-mu.vercel.app/Tours/habit-start.jpg) · [After](https://bharath-reddy-mu.vercel.app/Tours/habit-done.jpg)

`Offline access` `Habit tracking`

---

### [QuizMe](https://github.com/bharathreddy55/Quiz---Me)

Use your quiz results to choose which programming topics to practice next.

`Java` `Spring MVC`

---

### [Smart Queue Alert](https://github.com/bharathreddy55/Smart-Queue-Alert-System)

The prototype counts people in images. In one sample it detected 9 of 18 people. [Preview sample counts](https://bharath-reddy-mu.vercel.app/#queue) to see how missed detections affect alerts.

`Amazon S3` `Amazon Rekognition`

---

### [Digital Watermarking](https://github.com/bharathreddy55/Digital-Watermarking-Images)

The notebook embeds and extracts hidden image marks using pixel values and frequency coefficients. [Before-and-after examples](https://github.com/bharathreddy55/Digital-Watermarking-Images/blob/main/Digital_Watermarking_Systems.ipynb)

`Python` `Google Colab`


</details>

<details>
<summary><strong>Four more courses</strong></summary>

- **Claude Code 101** · Anthropic · May 2026 · [PDF](certificates/Claude%20Code%20101.pdf) · [Verify](https://verify.skilljar.com/c/3s4d9e9zojvn)
- **Claude 101** · Anthropic · May 2026 · [PDF](certificates/CLAUDE%20101.pdf) · [Verify](https://verify.skilljar.com/c/wmfnq2pmzfaa)
- **Introduction to Claude Cowork** · Anthropic · [PDF](certificates/Introduction%20to%20CLaude%20cowork.pdf)
- **Generative AI Mastermind** · Outskill · [PDF](certificates/Allampati_Bharath_Kumar_Reddy_Certificate.pdf)

</details>

## Currently Learning

I’m learning how to deploy AI workflows in the cloud, monitor failed jobs and recover interrupted runs.

## GitHub Activity

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com?user=bharathreddy55&amp;theme=nord" />
    <img src="https://streak-stats.demolab.com?user=bharathreddy55" width="495" alt="Bharath's GitHub Streak — total contributions, current streak and longest streak" />
  </picture>
</p>
