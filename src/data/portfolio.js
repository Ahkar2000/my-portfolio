export const profile = {
  name: 'Ahkar Min Htut', email: 'ahkarminhtut.work@gmail.com',
  phone: '+66 99 431 2508', phoneLink: '+66994312508',
  github: 'https://github.com/Ahkar2000', resume: '/ahkar-min-htut-cv.pdf', location: 'Bangkok, Thailand',
}
export const projects = [
  {
    id: 'logistics', title: 'Logistics at scale.', category: 'Enterprise', company: 'Ninja Van Myanmar', type: 'Logistics platform', visual: 'logistics',
    description: 'The backend behind tracking, billing, finance, and customer care—built for the everyday movement of thousands of orders.',
    tags: ['Java', 'Spring Boot', 'AWS', 'Redis'], metric: '10,000+', metricLabel: 'orders processed daily',
    summary: 'Developed and maintained backend services for a logistics management platform processing 10,000+ daily orders and serving 100,000 daily active users.',
    contributions: ['Built and supported tracking, billing, finance, ticketing, and customer care services.', 'Integrated AWS Location Service and third-party systems.', 'Improved query latency by approximately 20–30% through N+1 remediation, SQL and index tuning, and stored procedures.', 'Offloaded selected workloads to AWS Lambda to reduce application CPU utilization.'],
    stack: ['Java', 'Spring Boot', 'Redis', 'AWS Lambda', 'AWS Location Service', 'Docker', 'GitHub Actions'],
  },
  {
    id: 'ai', title: 'Support, with context.', category: 'Enterprise', company: 'Ninja Van Myanmar', type: 'AI customer support', visual: 'ai',
    description: 'Connecting generative AI to useful business context through retrieval, vector search, and backend tools.',
    tags: ['Gemini AI', 'RAG', 'pgvector', 'Spring Boot'], metric: 'RAG', metricLabel: 'retrieval-augmented generation',
    summary: 'Integrated Gemini AI into a customer support assistant using retrieval-augmented generation, pgvector retrieval, and backend tool calling.',
    contributions: ['Connected Gemini AI with application backend services.', 'Integrated pgvector retrieval to provide relevant context for responses.', 'Implemented backend tool calling to connect the assistant to application workflows.'],
    stack: ['Gemini AI', 'RAG', 'pgvector', 'Java', 'Spring Boot'],
  },
  {
    id: 'telecom', title: 'A million daily connections.', category: 'Enterprise', company: 'Telecom International Myanmar', type: 'Telecom microservices', visual: 'telecom',
    description: 'USSD, SMS, and mobile notification gateways that keep high-volume communication moving.',
    tags: ['Spring Boot', 'Kafka', 'Oracle', 'Redis'], metric: '1M+', metricLabel: 'daily active users supported',
    summary: 'Built and maintained Java/Spring Boot telecom gateway microservices serving over one million daily active users.',
    contributions: ['Developed USSD, SMS, and mobile notification gateway microservices with Kafka and Redis.', 'Created third-party SMS and notification SDKs with delivery reporting, Firebase notifications, and recurring schedules.', 'Improved Oracle query performance and large-volume data management through monthly table partitioning.', 'Built incident routing, automated SMS alerts, and trend reporting for a customer care portal.'],
    stack: ['Java', 'Spring Boot', 'Oracle', 'Kafka', 'Redis', 'Keycloak', 'Kong', 'Firebase', 'CentOS'],
  },
  {
    id: 'insurance', title: 'Built for trust.', category: 'Enterprise', company: 'Thuriya ACE Technology', type: 'Enterprise insurance', visual: 'insurance',
    description: 'From policy and premiums to claims and payments. Enterprise workflows with concurrency at their core.',
    tags: ['Java', 'Spring', 'SQL Server', 'JasperReports'], metric: '3', metricLabel: 'developers led',
    summary: 'Led a three-person development team delivering enterprise insurance functionality, from system design to production support.',
    contributions: ['Developed policy, premium, claims, accounting, and payment-processing modules.', 'Replaced legacy table-based ID generation with database sequences to reduce deadlocks and transaction latency.', 'Automated receipts, financial reports, and business documents with JasperReports.', 'Oversaw sprint planning, task allocation, code reviews, system design, and production defect resolution.'],
    stack: ['Java', 'Spring', 'JSF', 'Servlets', 'JBoss', 'SQL Server', 'JasperReports'],
  },
  {
    id: 'workforce', title: 'Workflows that work together.', category: 'Freelance', company: 'Freelance project', type: 'HR & workforce management', visual: 'workforce',
    description: 'Secure workforce APIs, real-time updates, and reliable transactions for day-to-day operations.',
    tags: ['Spring Security', 'PostgreSQL', 'Redis', 'WebSockets'], metric: 'Real-time', metricLabel: 'workforce coordination',
    summary: 'Built backend services for an HR and workforce management platform covering onboarding, work assignments, photo attendance, and administration.',
    contributions: ['Implemented REST APIs with JWT, OTP, and role-based access control.', 'Used pessimistic locking for transactional workflows and Redis Pub/Sub with STOMP WebSockets for real-time updates.', 'Automated scheduled processing and payment calculations.', 'Containerized services and automated deployments with Docker and GitHub Actions.'],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Redis', 'STOMP', 'Docker', 'GitHub Actions'],
  },
  {
    id: 'cloud', title: 'Beyond the application.', category: 'Freelance', company: 'Freelance projects', type: 'Cloud infrastructure & delivery', visual: 'cloud',
    description: 'Multi-instance AWS hosting, database connection pooling, observability, and automated off-site backups.',
    tags: ['AWS EC2', 'Docker', 'Grafana', 'Cloudflare R2'], metric: '5', metricLabel: 'EC2 instances behind a load balancer',
    summary: 'Delivered cloud infrastructure across two freelance projects: multi-instance backend hosting on AWS and a full-stack application deployment using Dokploy.',
    contributions: ['Configured five EC2 instances behind a load balancer and PgBouncer for PostgreSQL connection management.', 'Set up Prometheus, Grafana, and Alertmanager with Telegram notifications.', 'Configured Dokploy on a VPS to deploy a Spring Boot backend, React frontend, PostgreSQL, and Redis.', 'Automated off-site PostgreSQL backups to Cloudflare R2, separate from the application server.'],
    stack: ['AWS EC2', 'Load balancing', 'PostgreSQL', 'PgBouncer', 'Prometheus', 'Grafana', 'Alertmanager', 'Dokploy', 'Cloudflare R2'],
  },
]
export const experiences = [
  { company: 'Ninja Van Myanmar', role: 'Senior Backend Developer', date: 'Apr 2025 — Present', current: true, description: 'Building and supporting the services behind logistics operations, from order tracking and billing to AI-assisted customer support.', points: ['Reduced database query latency by approximately 20–30% through SQL optimization and N+1 query remediation.', 'Implemented Redis locking, caching, and Streams processing with SSE and WebSockets.', 'Supported third-party integrations, containerized deployments, and CI/CD automation.'], tags: ['Java', 'Spring Boot', 'Redis', 'AWS', 'Gemini AI'] },
  { company: 'Thuriya ACE Technology', role: 'Development Team Leader', date: 'Apr 2024 — Apr 2025', description: 'Led a three-person development team delivering enterprise insurance systems, from architecture and database design through production support.', points: ['Owned sprint planning, task allocation, code reviews, and production defect resolution.', 'Reduced deadlocks and transaction latency by migrating ID generation to database sequences.', 'Delivered policy, premium, claims, accounting, payment, and financial reporting functionality.'], tags: ['Java', 'Spring', 'JSF', 'SQL Server', 'JasperReports'] },
  { company: 'Telecom International Myanmar', role: 'Backend Developer', date: 'Jan 2023 — Apr 2024', description: 'Developed gateway microservices and integrations supporting over one million daily active users.', points: ['Designed REST APIs and Oracle database structures with monthly table partitioning.', 'Integrated asynchronous messaging and identity services using Kafka, Redis, and Keycloak.', 'Deployed and supported production services on CentOS.'], tags: ['Spring Boot', 'Kafka', 'Oracle', 'Redis', 'Keycloak'] },
  { company: 'Non-profit organization', role: 'Cloud Infrastructure Intern', date: 'Jan 2023 — Mar 2023', description: 'Remote, part-time cloud infrastructure internship focused on practical AWS provisioning and application hosting.', points: ['Completed hands-on AWS infrastructure labs and cloud engineering projects.'], tags: ['AWS', 'Cloud infrastructure'] },
]
export const skillGroups = [
  { icon: 'code', title: 'Backend engineering', description: 'The foundation of my work.', skills: ['Java', 'Spring Boot', 'Spring Framework', 'Spring Security', 'Java EE', 'REST APIs', 'Microservices', 'JSF · JSP · Servlets', 'JBoss'] },
  { icon: 'database', title: 'Data & performance', description: 'Reliable data. Faster systems.', skills: ['PostgreSQL', 'Oracle', 'SQL Server', 'MySQL', 'Redis', 'PgBouncer', 'SQL & index tuning', 'Partitioning', 'Transaction & concurrency control'] },
  { icon: 'layers', title: 'Distributed systems', description: 'Keeping everything connected.', skills: ['Kafka', 'Redis Streams', 'Redis Pub/Sub', 'SSE', 'WebSockets', 'STOMP', 'Pessimistic & Redis locking'] },
  { icon: 'cloud', title: 'Cloud & delivery', description: 'From commit to production.', skills: ['AWS EC2 · Lambda · Lightsail', 'RDS · S3 · SES · SNS', 'AWS Location Service', 'Docker · Docker Compose', 'Kubernetes', 'GitHub Actions', 'Dokploy', 'Cloudflare R2', 'CentOS'] },
  { icon: 'shield', title: 'Security & observability', description: 'Built to run. Built to be trusted.', skills: ['JWT · OTP · RBAC', 'Keycloak', 'Kong', 'Firebase', 'Prometheus', 'Grafana', 'Alertmanager', 'JasperReports'] },
  { icon: 'spark', title: 'AI & more', description: 'An expanding engineering toolkit.', skills: ['Gemini AI', 'RAG', 'pgvector', 'Backend tool calling', 'Kotlin', 'Python', 'PHP · Laravel', 'React Native'] },
]
