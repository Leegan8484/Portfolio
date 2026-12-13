export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  highlights: string[];
}

export interface SkillItem {
  name: string;
  level: number;
  tag: 'Core' | 'Hands-on' | 'Basic';
  source: 'resume' | 'inferred';
  detail?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface AwsServiceItem {
  id: string;
  name: string;
  shortName: string;
  category: 'Compute' | 'Storage' | 'Networking' | 'Security' | 'Database' | 'Management' | 'Messaging';
  status: 'Used in CV' | 'Core Ecosystem';
  description: string;
  cvContext: string;
}

export interface ProjectArchitectureNode {
  layer: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tools: string[];
  overview: string;
  problemStatement: string;
  solution: string;
  cloudArchitecture: string;
  architectureFlow: ProjectArchitectureNode[];
  features: string[];
  challenges: string[];
  outcome: string;
  cvBullets: string[];
  githubUrl: string;
  demoStatus: string;
  accent: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  providerLabel: string;
  issueDateLabel: string;
  category: 'Cloud' | 'DevOps' | 'Development' | 'Data & Analytics' | 'Productivity';
  verifiedInCv: boolean;
  note: string;
}

export interface TimelineItem {
  id: string;
  type: 'Internship' | 'Education' | 'Project' | 'Training';
  period: string;
  title: string;
  organization: string;
  location?: string;
  badge: string;
  points: string[];
}

export const RESUME_PROFILE = {
  name: 'Leegan S',
  initials: 'LS',
  headlineRoles: [
    'Cloud Engineer',
    'DevOps Engineer',
    'AWS Enthusiast',
    'Open to Opportunities',
  ],
  location: 'Karur, Tamil Nadu, India',
  phone: '+91-8778139312',
  email: 'leegan8484@gmail.com',
  linkedin: 'https://linkedin.com/in/leegan-s-4a261632a',
  github: 'https://github.com/Leegan8484',
  resumePdfPath: '/Leegan_S_AWS_DevOps_Resume.pdf',
  summary:
    'Cloud and DevOps professional with hands-on project experience in cloud technologies and automation. Skilled in Docker, Kubernetes, Jenkins, Terraform, CI/CD pipelines, and Linux. Strong foundation in networking, scripting, and infrastructure automation. Seeking a Cloud/DevOps Engineer role to contribute to scalable and reliable deployment solutions.',
  careerGoal:
    'To join a high-engineering cloud or DevOps team as a Fresher Cloud/DevOps Engineer where I can design resilient AWS architectures, automate CI/CD pipelines, and uphold infrastructure-as-code best practices.',
  passion:
    'Turning manual deployments into reproducible, observable, and fault-tolerant cloud infrastructure using Terraform, containers, and automated pipelines.',
  quickFacts: [
    { label: 'Location', value: 'Karur, Tamil Nadu, India' },
    { label: 'Degree', value: 'B.Tech AI & Data Science (2022–2026)' },
    { label: 'Academic Score', value: '80.1% (B.Tech)' },
    { label: 'Primary Focus', value: 'AWS, Kubernetes, Terraform, CI/CD' },
    { label: 'Internship', value: 'Full Stack Dev @ Adroit Technologies' },
    { label: 'Availability', value: 'Open to Cloud & DevOps Roles' },
  ],
  strengths: [
    {
      title: 'Infrastructure as Code',
      description:
        'Provisions multi-tier AWS environments with Terraform and configuration automation via Ansible.',
    },
    {
      title: 'CI/CD & Containerization',
      description:
        'Builds automated pipelines in Jenkins & GitHub Actions deploying Dockerized workloads to Kubernetes.',
    },
    {
      title: 'Observability & Linux',
      description:
        'Monitors workloads with Prometheus & Grafana alongside Linux/Unix administration and Bash scripting.',
    },
    {
      title: 'Full-Stack Context',
      description:
        'Understands application internals through Spring Boot, React JS, MySQL, and MongoDB experience.',
    },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Artificial Intelligence and Data Science',
    institution: 'Chettinad College of Engineering and Technology',
    location: 'Karur, Tamil Nadu',
    period: '2022 – 2026',
    score: '80.1%',
    highlights: [
      'Built production-inspired cloud & Kubernetes infrastructure academic projects',
      'Strong foundation in Python, Linux, data systems, and distributed architectures',
    ],
  },
  {
    degree: 'Higher Secondary Certificate (12th)',
    institution: 'Government Higher Secondary School, Uppidamangalam',
    location: 'Karur, Tamil Nadu',
    period: '2020 – 2022',
    score: '76.8%',
    highlights: ['Completed higher secondary education with strong analytical fundamentals'],
  },
  {
    degree: 'High School Certificate (10th)',
    institution: 'Rani Meyyammai Higher Secondary School',
    location: 'Karur, Tamil Nadu',
    period: '2019 – 2020',
    score: '84.4%',
    highlights: ['Consistent academic track record across mathematics and science'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cloud',
    title: 'Cloud Platforms',
    subtitle: 'AWS core compute, storage, IAM, VPC & multi-cloud exposure',
    skills: [
      { name: 'AWS (EC2, S3, IAM, VPC, Lambda, RDS, ALB)', level: 88, tag: 'Core', source: 'resume' },
      { name: 'Microsoft Azure', level: 55, tag: 'Basic', source: 'resume', detail: 'Listed as basic on CV' },
      { name: 'Google Cloud Platform (GCP)', level: 55, tag: 'Basic', source: 'resume', detail: 'Listed as basic on CV' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps, Containers & IaC',
    subtitle: 'Containerization, orchestration & infrastructure automation',
    skills: [
      { name: 'Docker', level: 86, tag: 'Core', source: 'resume' },
      { name: 'Kubernetes (Pods, Deployments, Services, Minikube)', level: 82, tag: 'Core', source: 'resume' },
      { name: 'Terraform (IaC)', level: 84, tag: 'Core', source: 'resume' },
      { name: 'Ansible', level: 60, tag: 'Basic', source: 'resume', detail: 'Basic + used in 3-tier AWS project' },
      { name: 'Helm', level: 55, tag: 'Basic', source: 'resume', detail: 'Listed as basic on CV' },
    ],
  },
  {
    id: 'cicd',
    title: 'CI/CD & Version Control',
    subtitle: 'Automated build, test, and deployment workflows',
    skills: [
      { name: 'Jenkins', level: 84, tag: 'Core', source: 'resume' },
      { name: 'Git & GitHub', level: 88, tag: 'Core', source: 'resume' },
      { name: 'GitHub Actions', level: 80, tag: 'Hands-on', source: 'resume' },
      { name: 'GitLab CI', level: 55, tag: 'Basic', source: 'resume', detail: 'Listed as basic on CV' },
    ],
  },
  {
    id: 'os-net',
    title: 'OS, Networking & Monitoring',
    subtitle: 'System administration, VPC networking & observability',
    skills: [
      { name: 'Linux / Unix Administration', level: 84, tag: 'Core', source: 'resume' },
      { name: 'Networking Fundamentals (VPC, Subnets, Security Groups, ALB)', level: 82, tag: 'Core', source: 'resume' },
      { name: 'Prometheus & Grafana', level: 80, tag: 'Hands-on', source: 'resume' },
      { name: 'ELK Stack', level: 55, tag: 'Basic', source: 'resume', detail: 'Listed as basic on CV' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming, Scripting & Databases',
    subtitle: 'Automation scripts, web apps & relational/NoSQL databases',
    skills: [
      { name: 'Shell Scripting (Bash)', level: 82, tag: 'Core', source: 'resume' },
      { name: 'Python', level: 80, tag: 'Core', source: 'resume' },
      { name: 'React JS / HTML / CSS', level: 78, tag: 'Hands-on', source: 'resume' },
      { name: 'MySQL & MongoDB', level: 75, tag: 'Hands-on', source: 'resume', detail: 'Used in CV projects & internship' },
      { name: 'YAML & Configuration Manifests', level: 82, tag: 'Hands-on', source: 'inferred', detail: 'Used across K8s & CI/CD workflows' },
      { name: 'C / C++ & R', level: 68, tag: 'Hands-on', source: 'resume', detail: 'Evidenced via CV certifications' },
    ],
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    subtitle: 'Professional habits highlighted in resume',
    skills: [
      { name: 'Continuous Learning', level: 92, tag: 'Core', source: 'resume' },
      { name: 'Analytical Thinking', level: 88, tag: 'Core', source: 'resume' },
      { name: 'Team Collaboration', level: 88, tag: 'Core', source: 'resume' },
      { name: 'Time Management', level: 86, tag: 'Core', source: 'resume' },
    ],
  },
];

export const AWS_SERVICES: AwsServiceItem[] = [
  {
    id: 'ec2',
    name: 'Amazon EC2',
    shortName: 'EC2',
    category: 'Compute',
    status: 'Used in CV',
    description: 'Elastic compute instances hosting containerized workloads and application tiers.',
    cvContext: 'Listed in CV skills & deployed in both Ride Booking and Three-Tier E-Commerce projects.',
  },
  {
    id: 's3',
    name: 'Amazon S3',
    shortName: 'S3',
    category: 'Storage',
    status: 'Used in CV',
    description: 'Durable object storage for static assets, backups, and Terraform state/artifacts.',
    cvContext: 'Listed in CV Cloud Platforms & Three-Tier E-Commerce architecture.',
  },
  {
    id: 'iam',
    name: 'AWS IAM',
    shortName: 'IAM',
    category: 'Security',
    status: 'Used in CV',
    description: 'Least-privilege identity, roles, and policy management across AWS workloads.',
    cvContext: 'Explicitly listed in CV Cloud Platforms.',
  },
  {
    id: 'vpc',
    name: 'Amazon VPC',
    shortName: 'VPC',
    category: 'Networking',
    status: 'Used in CV',
    description: 'Isolated cloud networking with public/private subnets, route tables, and security groups.',
    cvContext: 'Used to isolate application and RDS database tiers in the Three-Tier E-Commerce project.',
  },
  {
    id: 'rds',
    name: 'Amazon RDS',
    shortName: 'RDS',
    category: 'Database',
    status: 'Used in CV',
    description: 'Managed relational database deployed inside private subnets to block unauthorized access.',
    cvContext: 'Configured in private subnet for the Three-Tier E-Commerce Application.',
  },
  {
    id: 'lambda',
    name: 'AWS Lambda',
    shortName: 'Lambda',
    category: 'Compute',
    status: 'Used in CV',
    description: 'Event-driven serverless functions for lightweight cloud automation tasks.',
    cvContext: 'Explicitly listed in CV Cloud Platforms.',
  },
  {
    id: 'alb',
    name: 'Elastic Load Balancer (ALB)',
    shortName: 'ALB / ELB',
    category: 'Networking',
    status: 'Used in CV',
    description: 'Layer-7 traffic distribution across healthy EC2 targets for high availability.',
    cvContext: 'Configured Application Load Balancer in the Three-Tier E-Commerce project.',
  },
  {
    id: 'asg',
    name: 'EC2 Auto Scaling',
    shortName: 'Auto Scaling',
    category: 'Compute',
    status: 'Used in CV',
    description: 'Automatic horizontal scaling of compute capacity based on load demand.',
    cvContext: 'Configured Auto Scaling Groups in the Three-Tier E-Commerce project.',
  },
  {
    id: 'cloudwatch',
    name: 'Amazon CloudWatch',
    shortName: 'CloudWatch',
    category: 'Management',
    status: 'Core Ecosystem',
    description: 'Metrics, alarms, and log aggregation paired with Prometheus/Grafana observability.',
    cvContext: 'Core AWS monitoring service aligned with CV observability focus (inferred familiarity).',
  },
  {
    id: 'route53',
    name: 'Amazon Route 53',
    shortName: 'Route 53',
    category: 'Networking',
    status: 'Core Ecosystem',
    description: 'Scalable cloud DNS routing and health checks for load-balanced applications.',
    cvContext: 'Core AWS networking complement to VPC & ALB architectures (inferred familiarity).',
  },
  {
    id: 'cloudformation',
    name: 'AWS CloudFormation',
    shortName: 'CloudFormation',
    category: 'Management',
    status: 'Core Ecosystem',
    description: 'Native AWS Infrastructure-as-Code templates complementing Terraform expertise.',
    cvContext: 'AWS-native IaC counterpart to Terraform experience on CV (inferred familiarity).',
  },
  {
    id: 'ecs',
    name: 'Amazon ECS',
    shortName: 'ECS',
    category: 'Compute',
    status: 'Core Ecosystem',
    description: 'AWS-managed container orchestration for Dockerized microservices.',
    cvContext: 'Aligned with Docker containerization skills on CV (inferred familiarity).',
  },
  {
    id: 'eks',
    name: 'Amazon EKS',
    shortName: 'EKS',
    category: 'Compute',
    status: 'Core Ecosystem',
    description: 'Managed Kubernetes control plane extending Minikube/K8s deployment skills to AWS.',
    cvContext: 'Direct cloud path from Kubernetes/Minikube experience on CV (inferred familiarity).',
  },
  {
    id: 'sns',
    name: 'Amazon SNS',
    shortName: 'SNS',
    category: 'Messaging',
    status: 'Core Ecosystem',
    description: 'Pub/sub notifications for cloud alerts, CI/CD events, and scaling triggers.',
    cvContext: 'Event notification pattern complementing CloudWatch & Lambda (inferred familiarity).',
  },
  {
    id: 'sqs',
    name: 'Amazon SQS',
    shortName: 'SQS',
    category: 'Messaging',
    status: 'Core Ecosystem',
    description: 'Managed message queuing to decouple microservices and ride/order workloads.',
    cvContext: 'Decoupling pattern for distributed architectures (inferred familiarity).',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ride-booking-k8s',
    title: 'Uber-Style Ride Booking Platform',
    subtitle: 'Scalable Kubernetes Infrastructure & Automated CI/CD',
    category: 'Cloud & Kubernetes',
    tools: [
      'Git',
      'GitHub',
      'Jenkins',
      'Docker',
      'Kubernetes (Minikube)',
      'Terraform',
      'AWS EC2',
      'Spring Boot',
      'MySQL',
      'Prometheus',
      'Grafana',
    ],
    overview:
      'End-to-end containerized ride-booking platform built with Spring Boot and MySQL, provisioned on AWS EC2 with Terraform, orchestrated with Kubernetes, and continuously delivered via Jenkins.',
    problemStatement:
      'Ride-booking workloads require rapid, repeatable deployments and real-time visibility into pod health and latency; manual server provisioning leads to configuration drift and downtime.',
    solution:
      'Containerized the Spring Boot backend and MySQL tier with Docker, automated build-and-deploy workflows in Jenkins, provisioned EC2 infrastructure with Terraform, and deployed Kubernetes Pods/Services with live Prometheus + Grafana dashboards.',
    cloudArchitecture:
      'GitHub source triggers Jenkins CI/CD -> Docker image build -> Terraform-provisioned AWS EC2 host running Kubernetes (Minikube) cluster -> Spring Boot & MySQL pods -> Prometheus scrapes metrics visualized in Grafana.',
    architectureFlow: [
      { layer: 'Source & CI/CD', items: ['Git / GitHub', 'Jenkins Pipeline'] },
      { layer: 'IaC & Compute', items: ['Terraform', 'AWS EC2'] },
      { layer: 'Orchestration', items: ['Docker', 'Kubernetes (Minikube)', 'Spring Boot', 'MySQL'] },
      { layer: 'Observability', items: ['Prometheus', 'Grafana Dashboards'] },
    ],
    features: [
      'Automated CI/CD build and deployment pipeline using Jenkins and Git/GitHub',
      'Containerized Spring Boot microservice and MySQL persistence layer',
      'Kubernetes Pods, Deployments, and Services orchestration on Minikube',
      'Real-time infrastructure and application telemetry via Prometheus & Grafana',
    ],
    challenges: [
      'Coordinating reliable container networking and service discovery between Spring Boot and MySQL inside Kubernetes',
      'Ensuring repeatable environment spin-up by pairing Terraform provisioning with Jenkins automation',
    ],
    outcome:
      'Delivered a reproducible, monitored Kubernetes deployment pipeline demonstrating end-to-end DevOps ownership from source commit to live metrics.',
    cvBullets: [
      'Developed and deployed an Uber-style Ride Booking Platform using Spring Boot, MySQL, Docker, Kubernetes, and AWS EC2.',
      'Automated build and deployment using Jenkins CI/CD, Docker, Terraform, and Kubernetes (Minikube).',
      'Implemented Prometheus and Grafana for real-time monitoring of application and Kubernetes infrastructure.',
      'Managed source code with Git and GitHub.',
    ],
    githubUrl: 'https://github.com/Leegan8484',
    demoStatus: 'Academic Project — Architecture & Walkthrough Available',
    accent: 'from-blue-500 via-sky-400 to-cyan-400',
  },
  {
    id: 'three-tier-ecommerce-aws',
    title: 'Three-Tier E-Commerce Application on AWS',
    subtitle: 'High-Availability VPC Architecture with ALB, Auto Scaling & RDS',
    category: 'AWS Cloud Architecture',
    tools: ['Terraform', 'AWS EC2', 'AWS S3', 'AWS VPC', 'Amazon RDS', 'ALB', 'Auto Scaling', 'Ansible'],
    overview:
      'Fault-tolerant three-tier e-commerce cloud architecture isolating web, application, and relational database layers inside a custom AWS VPC provisioned with Terraform and Ansible.',
    problemStatement:
      'Single-instance deployments expose databases to the public internet and fail under traffic spikes, creating both availability bottlenecks and security risks.',
    solution:
      'Engineered a segmented AWS VPC separating public load-balancing from private application and database tiers, pairing an Application Load Balancer with EC2 Auto Scaling Groups and a private-subnet Amazon RDS instance.',
    cloudArchitecture:
      'Public Subnet (Application Load Balancer) -> Private App Subnet (EC2 Auto Scaling Group configured via Ansible) -> Private DB Subnet (Amazon RDS) + S3 storage, all codified in Terraform with strict Security Groups.',
    architectureFlow: [
      { layer: 'Edge & Ingress', items: ['Application Load Balancer (ALB)', 'Public Subnets'] },
      { layer: 'Application Tier', items: ['EC2 Auto Scaling Group', 'Ansible Config', 'S3 Assets'] },
      { layer: 'Database Tier', items: ['Amazon RDS', 'Private Subnet Isolation'] },
      { layer: 'Security & IaC', items: ['Custom VPC', 'Security Groups', 'Terraform'] },
    ],
    features: [
      'Strict separation of Web, Application, and Database tiers across AWS VPC subnets',
      'Application Load Balancer (ALB) distributing incoming HTTP traffic across healthy targets',
      'Auto Scaling Groups maintaining application availability under varying load',
      'Amazon RDS isolated in a private subnet with restrictive Security Group rules',
    ],
    challenges: [
      'Designing subnet routing and security group boundaries so EC2 app servers reach RDS privately without public DB exposure',
      'Automating repeatable multi-resource provisioning cleanly using Terraform and Ansible',
    ],
    outcome:
      'Achieved a production-grade, security-hardened AWS three-tier blueprint aligned with AWS Well-Architected principles.',
    cvBullets: [
      'Designed a scalable three-tier e-commerce architecture with separate web, application, and database layers on AWS.',
      'Configured an Application Load Balancer (ALB) and Auto Scaling Groups to distribute traffic and maintain application availability.',
      'Deployed application servers on EC2 and configured Amazon RDS in a private subnet for secure database management.',
      'Implemented VPC networking, security groups, and private subnets to enhance infrastructure security and restrict unauthorized access.',
    ],
    githubUrl: 'https://github.com/Leegan8484',
    demoStatus: 'Academic Project — Architecture & Walkthrough Available',
    accent: 'from-cyan-400 via-sky-500 to-indigo-500',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-aws',
    title: 'AWS',
    providerLabel: 'LOGIN360',
    issueDateLabel: 'Sep 2026',
    category: 'Cloud',
    verifiedInCv: true,
    note: 'Core AWS cloud architecture, compute, storage, networking, and IAM certification.',
  },
  {
    id: 'cert-devops',
    title: 'DevOps',
    providerLabel: 'LOGIN360',
    issueDateLabel: 'Dec 2026',
    category: 'DevOps',
    verifiedInCv: true,
    note: 'DevOps practices, CI/CD pipelines, containerization, and infrastructure automation certification.',
  },
  {
    id: 'cert-fullstack',
    title: 'Full Stack Development',
    providerLabel: 'Adroit Technologies Innovative Solutions Pvt. Ltd.',
    issueDateLabel: 'Sep 2024',
    category: 'Development',
    verifiedInCv: true,
    note: 'End-to-end web application development covering frontend, backend, and database integration.',
  },
  {
    id: 'cert-frontend',
    title: 'Frontend Technologies',
    providerLabel: 'IBM Career Education Program',
    issueDateLabel: 'Oct 2024',
    category: 'Development',
    verifiedInCv: true,
    note: 'Modern frontend UI engineering and responsive web technologies certification.',
  },
  {
    id: 'cert-dataviz',
    title: 'Data Visualization using Python and R Programming',
    providerLabel: 'Chettinad College of Engineering and Technology',
    issueDateLabel: 'Oct 2023',
    category: 'Data & Analytics',
    verifiedInCv: true,
    note: 'Analytical data visualization in Python & R supporting B.Tech AI & DS coursework.',
  },
  {
    id: 'cert-ccpp',
    title: 'C and C++',
    providerLabel: 'Itronix Solutions',
    issueDateLabel: 'Sep 2024',
    category: 'Development',
    verifiedInCv: true,
    note: 'Systems and object-oriented programming fundamentals certification.',
  },
  {
    id: 'cert-excel',
    title: 'Microsoft Advanced Excel',
    providerLabel: 'Itronix Solutions',
    issueDateLabel: 'Sep 2024',
    category: 'Productivity',
    verifiedInCv: true,
    note: 'Spreadsheet analytics, advanced formulas, pivot tables, and reporting certification.',
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'tl-btech',
    type: 'Education',
    period: '2022 – 2026',
    title: 'B.Tech in Artificial Intelligence and Data Science',
    organization: 'Chettinad College of Engineering and Technology',
    location: 'Karur, Tamil Nadu',
    badge: '80.1%',
    points: [
      'Developing deep technical proficiency in cloud computing, DevOps automation, and AI/DS foundations.',
      'Completed major academic cloud & Kubernetes infrastructure projects alongside coursework.',
    ],
  },
  {
    id: 'tl-internship',
    type: 'Internship',
    period: 'Aug 2024 – Sep 2024',
    title: 'Full Stack Development Intern',
    organization: 'Adroit Technologies Innovative Solutions Pvt. Ltd.',
    badge: 'Internship',
    points: [
      'Gained hands-on knowledge of frontend development using React JS, HTML, CSS, and MongoDB.',
      'Developed responsive and user-friendly web pages by applying web development principles.',
      'Learned backend development concepts, database integration, and full-stack application development.',
      'Practiced building and maintaining web applications through practical exercises and projects.',
    ],
  },
  {
    id: 'tl-projects',
    type: 'Project',
    period: 'Academic Projects',
    title: 'Cloud & Kubernetes Hands-on Infrastructure Builds',
    organization: 'AWS, Terraform, Docker, Kubernetes & Jenkins',
    badge: 'Hands-on Labs',
    points: [
      'Engineered an Uber-Style Ride Booking Platform on Kubernetes with Jenkins CI/CD, Terraform, and Prometheus/Grafana.',
      'Architected a Three-Tier E-Commerce Application on AWS using VPC, ALB, Auto Scaling Groups, EC2, and private RDS.',
    ],
  },
  {
    id: 'tl-hsc',
    type: 'Education',
    period: '2020 – 2022',
    title: 'Higher Secondary Certificate (12th)',
    organization: 'Government Higher Secondary School, Uppidamangalam',
    location: 'Karur, Tamil Nadu',
    badge: '76.8%',
    points: ['Completed higher secondary education with strong quantitative fundamentals.'],
  },
  {
    id: 'tl-sslc',
    type: 'Education',
    period: '2019 – 2020',
    title: 'High School Certificate (10th)',
    organization: 'Rani Meyyammai Higher Secondary School',
    location: 'Karur, Tamil Nadu',
    badge: '84.4%',
    points: ['Built early academic excellence across science and mathematics.'],
  },
];

export const ACHIEVEMENTS = [
  {
    title: '80.1% Academic Standing in B.Tech AI & DS',
    metric: '80.1%',
    description:
      'Maintained strong academic performance at Chettinad College of Engineering and Technology while building cloud-native projects.',
  },
  {
    title: 'End-to-End Kubernetes & CI/CD Pipeline',
    metric: '10+ Tools',
    description:
      'Integrated Git, Jenkins, Docker, Terraform, Minikube/Kubernetes, EC2, Spring Boot, MySQL, Prometheus, and Grafana in one unified stack.',
  },
  {
    title: 'Three-Tier AWS Security & HA Blueprint',
    metric: '3-Tier VPC',
    description:
      'Implemented isolated public/private subnets, Application Load Balancer, Auto Scaling Groups, and private-subnet Amazon RDS.',
  },
  {
    title: 'Industry Full Stack Internship & 7 Certifications',
    metric: '7 Certs',
    description:
      'Completed Full Stack Development internship at Adroit Technologies alongside 7 verified technical certifications on CV.',
  },
];

export const FRESHER_PRACTICE_ITEMS = [
  {
    title: 'Cloud Architecture Practice',
    subtitle: 'AWS Well-Architected Labs',
    description:
      'Hands-on VPC subnetting, IAM policy scoping, EC2 Auto Scaling, Application Load Balancing, and private RDS isolation.',
  },
  {
    title: 'CI/CD Pipeline Automation',
    subtitle: 'Jenkins & GitHub Actions',
    description:
      'Automated build, Docker image packaging, and Kubernetes deployment pipelines reducing manual release steps.',
  },
  {
    title: 'Infrastructure as Code',
    subtitle: 'Terraform & Ansible',
    description:
      'Declarative provisioning of AWS compute/network resources with Terraform and server configuration automation with Ansible.',
  },
  {
    title: 'Monitoring & Linux Ops',
    subtitle: 'Prometheus, Grafana & Bash',
    description:
      'Real-time cluster/app metrics collection, dashboarding, and Linux/Unix administration with shell scripting.',
  },
];
