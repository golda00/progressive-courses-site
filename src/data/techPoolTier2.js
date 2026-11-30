// Modern Technology Topic Pool – 2nd Tier (2026–2027)
// Cloud Computing, Mobile App Development, Cybersecurity, Design & CAD, Blockchain

export const techDomainsTier2 = [
  {
    id: 'cloud-computing',
    poolTier: 2,
    catchyName: 'Cloud Architecture & DevOps',
    shortName: 'Cloud Computing',
    originalTitle: 'Cloud Computing',
    badge: 'Fundamentals to Multi-Cloud FinOps',
    summary:
      'A structured cloud engineering skill pool progressing from computing and networking fundamentals to cloud architecture, platform services, automation, security, and production-scale operations.',
    theme: 'cyan',
    previewTopics: [
      'AWS, Azure & GCP',
      'Docker & Kubernetes',
      'Terraform & GitOps',
      'Serverless & Event-Driven',
      'Cloud Security & IAM',
      'SRE & FinOps',
    ],
    layers: [
      {
        tier: 'Scratch / Foundations',
        tierLevel: 1,
        subDomain: 'Computing, Networking & Cloud Fundamentals',
        groups: [
          {
            label: 'Computing Foundations',
            topics: [
              'Operating systems',
              'Virtualization',
              'Processes & memory',
              'Filesystems',
              'Command-line usage',
            ],
          },
          {
            label: 'Networking',
            topics: [
              'IP addressing & subnetting',
              'DNS & DHCP',
              'Routing & ports',
              'TCP/UDP',
              'HTTP/HTTPS & TLS',
              'Firewalls',
              'Web & client/server architecture',
            ],
          },
          {
            label: 'Cloud Core Concepts',
            topics: [
              'Data centres, regions & availability zones',
              'Edge locations',
              'Shared responsibility model',
              'Service models (IaaS, PaaS, SaaS)',
              'Deployment models (public, private, hybrid, multi-cloud)',
              'Elasticity & scalability',
              'High availability & fault tolerance',
            ],
          },
        ],
      },
      {
        tier: 'Beginner–Intermediate',
        tierLevel: 2,
        subDomain: 'Virtualization, Linux & Cloud Infrastructure',
        groups: [
          {
            label: 'Compute & OS Administration',
            topics: [
              'Virtual machines & hypervisors',
              'Images & snapshots',
              'Linux admin (users, permissions, processes, services)',
              'SSH, logs & package managers',
              'Shell scripting',
              'Windows Server fundamentals',
            ],
          },
          {
            label: 'Cloud Networking & Storage',
            topics: [
              'Virtual networks & subnets',
              'Routing tables, gateways & NAT',
              'Security groups & network ACLs',
              'Storage fundamentals (block, file, object)',
              'Compute, memory, capacity & resource sizing',
              'Infrastructure terminology & cloud console/CLI usage',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate',
        tierLevel: 3,
        subDomain: 'Core Cloud Platforms & Services',
        groups: [
          {
            label: 'AWS',
            topics: [
              'EC2 & EBS',
              'S3',
              'VPC & IAM',
              'RDS & DynamoDB',
              'Lambda & API Gateway',
              'CloudFront & Route 53',
              'SQS / SNS',
              'CloudWatch',
            ],
          },
          {
            label: 'Microsoft Azure',
            topics: [
              'Virtual Machines',
              'Blob Storage',
              'Virtual Network',
              'Entra ID',
              'Azure SQL',
              'Azure Functions & App Service',
              'Azure Monitor',
            ],
          },
          {
            label: 'Google Cloud (GCP)',
            topics: [
              'Compute Engine',
              'Cloud Storage',
              'VPC & IAM',
              'Cloud SQL & BigQuery',
              'Cloud Run & Cloud Functions',
              'Pub/Sub',
            ],
          },
          {
            label: 'Selection & Economics',
            topics: [
              'Comparing equivalent services across clouds',
              'Platform selection',
              'Free-tier awareness & cost considerations',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–Advanced',
        tierLevel: 4,
        subDomain: 'Cloud Application Deployment & Data Services',
        groups: [
          {
            label: null,
            topics: [
              'Deploying static websites, web apps & backend APIs',
              'Managed databases & automated backups',
              'Object storage & lifecycle policies',
              'Load balancers & autoscaling',
              'DNS & CDN delivery',
              'Serverless functions & event-driven integrations',
              'Managed queues & messaging',
              'Secrets & configuration management',
              'Application logging, monitoring & health checks',
              'Deployment strategies & rollback',
            ],
          },
        ],
      },
      {
        tier: 'Advanced',
        tierLevel: 5,
        subDomain: 'Containers, Orchestration & Cloud-Native Architecture',
        groups: [
          {
            label: 'Containers & Kubernetes',
            topics: [
              'Container fundamentals & Dockerfiles',
              'Images, registries, volumes & networking',
              'Kubernetes architecture (Pods, Deployments, Services)',
              'ConfigMaps, Secrets, Ingress & probes',
              'Kubernetes autoscaling',
              'Managed Kubernetes (EKS, AKS, GKE)',
              'Serverless containers',
            ],
          },
          {
            label: 'Cloud-Native Patterns',
            topics: [
              'Microservices & API gateways',
              'Service discovery',
              'Event-driven design',
              'Resilience patterns',
              'Distributed tracing',
              'Service mesh awareness',
            ],
          },
        ],
      },
      {
        tier: 'Advanced–High-End',
        tierLevel: 6,
        subDomain: 'Infrastructure as Code, DevOps & Automation',
        groups: [
          {
            label: null,
            topics: [
              'Infrastructure as Code (Terraform, OpenTofu, CloudFormation, Bicep)',
              'Configuration management (Ansible)',
              'CI/CD pipelines (GitHub Actions, GitLab CI, Azure DevOps)',
              'Source control & branching',
              'Environment promotion',
              'Immutable infrastructure',
              'Policy as code',
              'Automated testing & deployment',
              'GitOps concepts & tools (Argo CD, Flux)',
              'Release, change & configuration management',
            ],
          },
        ],
      },
      {
        tier: 'High-End / Production',
        tierLevel: 7,
        subDomain: 'Cloud Security, Governance, Reliability & FinOps',
        groups: [
          {
            label: 'Security & Compliance',
            topics: [
              'IAM, least privilege, roles, federation & MFA',
              'Encryption at rest & in transit',
              'Key management & secrets',
              'Network segmentation & private endpoints',
              'WAF & DDoS protection',
              'Vulnerability & posture management',
              'Audit trails & compliance concepts',
            ],
          },
          {
            label: 'Reliability & FinOps',
            topics: [
              'Backup, disaster recovery, RTO/RPO & business continuity',
              'SLI / SLO / SLA & incident response',
              'Observability',
              'Cost allocation, budgets & tagging',
              'Rightsizing, reserved capacity & FinOps',
              'Well-Architected principles & multi-cloud governance',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'mobile-development',
    poolTier: 2,
    catchyName: 'Cross-Platform Mobile Engineering',
    shortName: 'Mobile App Dev',
    originalTitle: 'Mobile App Development – Flutter & React Native',
    badge: 'Flutter, React Native & Mobile Ops',
    summary:
      'A cross-platform mobile development skill pool covering mobile foundations, native platform concepts, Flutter/Dart and React Native ecosystems, application architecture, device integration, testing, release, and production maintenance.',
    theme: 'teal',
    previewTopics: [
      'Flutter & Dart',
      'React Native & Expo',
      'Riverpod / Bloc / Redux',
      'Offline-First & Firebase',
      'Native Modules & Sensors',
      'Play Store & App Store Ops',
    ],
    layers: [
      {
        tier: 'Scratch / Foundations',
        tierLevel: 1,
        subDomain: 'Mobile Computing & Application Fundamentals',
        groups: [
          {
            label: null,
            topics: [
              'Mobile application lifecycle',
              'Android & iOS ecosystem overview',
              'Native vs. cross-platform vs. hybrid development',
              'App architecture & UI rendering',
              'Mobile screen sizes, density, orientation & responsive layouts',
              'Touch interactions, navigation patterns & accessibility',
              'Development environment setup',
              'Android Studio, SDKs, emulators & simulators',
              'Device debugging',
              'App permissions, sandboxing & lifecycle basics',
            ],
          },
        ],
      },
      {
        tier: 'Beginner–Intermediate',
        tierLevel: 2,
        subDomain: 'Programming Foundations for Mobile Development',
        groups: [
          {
            label: 'Dart for Flutter',
            topics: [
              'Variables, types, control flow & functions',
              'Collections & null safety',
              'Classes & OOP',
              'Asynchronous programming (Futures & Streams)',
            ],
          },
          {
            label: 'JavaScript / TypeScript for React Native',
            topics: [
              'ES6+ & modules',
              'Objects, arrays & functions',
              'Promises & async/await',
              'TypeScript types & interfaces',
            ],
          },
          {
            label: 'Tooling & Workflows',
            topics: [
              'Package managers & dependency management',
              'Debugging',
              'Git-based workflows',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate',
        tierLevel: 3,
        subDomain: 'Flutter & Dart Application Development',
        groups: [
          {
            label: null,
            topics: [
              'Flutter architecture & widget tree',
              'StatelessWidget & StatefulWidget',
              'Material & Cupertino design',
              'Layout widgets, constraints, scrolling, forms & validation',
              'Navigation & routing',
              'Themes, assets, fonts & localization',
              'State management (setState, Provider, Riverpod, Bloc/Cubit)',
              'Responsive & adaptive UI',
              'Animations, custom painting & reusable components',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate',
        tierLevel: 3,
        subDomain: 'React Native Application Development',
        groups: [
          {
            label: null,
            topics: [
              'React Native architecture & core components',
              'JSX, props, state, hooks & component lifecycle',
              'Styling, Flexbox layouts, lists, forms & input handling',
              'Navigation (React Navigation)',
              'State management (Context API, Redux Toolkit, Zustand)',
              'TypeScript integration',
              'Platform-specific components & files',
              'Expo workflow & bare React Native workflow',
              'Native module & package ecosystem awareness',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–Advanced',
        tierLevel: 4,
        subDomain: 'APIs, Local Data & Backend Integration',
        groups: [
          {
            label: null,
            topics: [
              'REST API integration & JSON parsing',
              'Authentication & token handling',
              'Secure storage',
              'Local persistence (SQLite, AsyncStorage, Hive, Shared Preferences)',
              'Offline-first patterns, caching & synchronization',
              'Firebase Authentication, Firestore & Realtime Database',
              'Firebase Storage & push notifications',
              'Backend integration, pagination & error handling',
              'Retries & network-state handling',
            ],
          },
        ],
      },
      {
        tier: 'Advanced',
        tierLevel: 5,
        subDomain: 'Device Features, Native Integration & Performance',
        groups: [
          {
            label: null,
            topics: [
              'Camera, gallery, location, maps & sensors',
              'Contacts, files, Bluetooth & notifications',
              'Permission handling & privacy',
              'Platform channels (Flutter)',
              'Native modules & TurboModules (React Native)',
              'Android & iOS build configuration',
              'Deep links & app links',
              'Background tasks',
              'Performance profiling & memory management',
              'Rendering optimization, image handling & battery/network efficiency',
            ],
          },
        ],
      },
      {
        tier: 'Advanced–High-End',
        tierLevel: 6,
        subDomain: 'Testing, Security & Quality Engineering',
        groups: [
          {
            label: null,
            topics: [
              'Unit, widget/component, integration & E2E testing',
              'Mocking & test automation',
              'Accessibility & usability checks',
              'Crash reporting & analytics',
              'Secure coding & certificate/network security awareness',
              'Secure token storage & data protection',
              'Dependency audits',
              'App size & startup optimization',
              'CI workflows & automated build validation',
            ],
          },
        ],
      },
      {
        tier: 'High-End / Production',
        tierLevel: 7,
        subDomain: 'Publishing, Delivery & Mobile Operations',
        groups: [
          {
            label: null,
            topics: [
              'Android APK/AAB builds, signing keys & Play Console release tracks',
              'Store listing & app review requirements',
              'iOS provisioning, certificates, TestFlight & App Store submission',
              'Versioning, build flavors & environment configuration',
              'Staged rollout, feature flags & remote configuration',
              'Monitoring, crash analytics & user feedback',
              'Maintenance, upgrade strategy & native compatibility',
              'Framework migration',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'cybersecurity',
    poolTier: 2,
    catchyName: 'Cyber Defense & Ethical Hacking',
    shortName: 'Cybersecurity',
    originalTitle: 'Cybersecurity',
    badge: 'Hardening to SOC, Red Team & GRC',
    summary:
      'A defensive and ethical cybersecurity skill pool progressing from computer, networking and operating-system fundamentals to security assessment, secure engineering, monitoring, incident response, and governance.',
    theme: 'rose',
    previewTopics: [
      'Cryptography & Zero-Trust',
      'OWASP Top 10 & API Sec',
      'Nmap, Burp & Metasploit',
      'Cloud & K8s Security',
      'SOC, SIEM & MITRE ATT&CK',
      'DevSecOps & ISO 27001',
    ],
    layers: [
      {
        tier: 'Scratch / Foundations',
        tierLevel: 1,
        subDomain: 'Computer, Network & Operating System Fundamentals',
        groups: [
          {
            label: null,
            topics: [
              'Computer architecture & OS concepts',
              'Windows & Linux fundamentals',
              'Files, permissions, users, processes, services & logs',
              'Command-line & shell basics',
              'Networking models & TCP/IP',
              'IP addressing, subnetting, DNS, DHCP, routing & ports',
              'HTTP/HTTPS & TLS',
              'VPNs, proxies & firewalls',
              'Virtualization & isolated lab environments',
            ],
          },
        ],
      },
      {
        tier: 'Beginner–Intermediate',
        tierLevel: 2,
        subDomain: 'Security Principles & Risk Fundamentals',
        groups: [
          {
            label: null,
            topics: [
              'Confidentiality, Integrity & Availability (CIA)',
              'Authentication, authorization & accounting (AAA)',
              'Least privilege, defense in depth & zero-trust concepts',
              'Threat, vulnerability, exploit, risk & attack-surface terminology',
              'Security policies & controls',
              'Cryptography fundamentals (hashing, salting, symmetric/asymmetric encryption)',
              'Digital signatures, certificates & PKI',
              'Security awareness & safe lab practices',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate',
        tierLevel: 3,
        subDomain: 'Linux, Windows & Network Security',
        groups: [
          {
            label: 'System Hardening',
            topics: [
              'Linux hardening (users/groups, sudo, SSH, services, firewall rules, audit logs)',
              'Windows security (accounts, permissions, Defender, event logs, Group Policy, PowerShell)',
              'Endpoint security & patch management',
            ],
          },
          {
            label: 'Network Defense',
            topics: [
              'Network segmentation & firewall configuration',
              'IDS / IPS',
              'VPNs, wireless security & secure protocols',
              'Packet capture & traffic analysis (Wireshark)',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate',
        tierLevel: 3,
        subDomain: 'Web, Application & API Security',
        groups: [
          {
            label: null,
            topics: [
              'HTTP request/response analysis, cookies & sessions',
              'Authentication & authorization',
              'OWASP Top 10',
              'Injection, XSS, CSRF & SSRF',
              'Broken access control, security misconfiguration & insecure design',
              'Vulnerable components & dependency management',
              'API security (rate limiting, token handling, CORS, input validation)',
              'Secure coding',
              'Safe testing with OWASP Juice Shop & WebGoat',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–Advanced',
        tierLevel: 4,
        subDomain: 'Ethical Hacking & Security Assessment',
        groups: [
          {
            label: null,
            topics: [
              'Rules of engagement, authorization, scope & responsible disclosure',
              'Reconnaissance & asset discovery',
              'Service enumeration',
              'Vulnerability scanning & validation',
              'Security testing methodology',
              'Controlled exploitation concepts in authorized labs',
              'Password security & authentication testing',
              'Nmap, Burp Suite Community, OWASP ZAP & Metasploit (isolated labs)',
              'Evidence collection & professional reporting',
            ],
          },
        ],
      },
      {
        tier: 'Advanced',
        tierLevel: 5,
        subDomain: 'Penetration Testing, Cloud & Infrastructure Security',
        groups: [
          {
            label: null,
            topics: [
              'Web, network, wireless & infrastructure pentesting workflows',
              'Privilege escalation concepts (intentionally vulnerable labs)',
              'Active Directory security fundamentals',
              'Container & Kubernetes security',
              'Cloud IAM, storage exposure, network controls & secrets',
              'Audit logging & configuration review',
              'Attack-path analysis',
              'Vulnerability prioritization & remediation verification',
            ],
          },
        ],
      },
      {
        tier: 'Advanced–High-End',
        tierLevel: 6,
        subDomain: 'Security Operations, Threat Intelligence & Incident Response',
        groups: [
          {
            label: null,
            topics: [
              'Security Operations Centre (SOC) workflows',
              'SIEM concepts & tools (Splunk, Elastic Security, Microsoft Sentinel)',
              'Log ingestion, correlation rules, alert triage & detection engineering',
              'Endpoint Detection & Response (EDR)',
              'Threat intelligence & Indicators of Compromise (IoCs)',
              'MITRE ATT&CK',
              'Incident handling (containment, eradication, recovery)',
              'Forensic readiness, digital evidence handling & post-incident review',
              'Basic malware analysis in safe isolated environments',
            ],
          },
        ],
      },
      {
        tier: 'High-End / Production',
        tierLevel: 7,
        subDomain: 'Governance, Risk, Compliance & Emerging Security',
        groups: [
          {
            label: 'GRC & Frameworks',
            topics: [
              'Security governance & risk assessment',
              'Asset inventories, policies, audits & business continuity',
              'ISO/IEC 27001 & NIST Cybersecurity Framework',
              'CIS Controls, PCI DSS & privacy principles',
              'Vulnerability management & security metrics',
            ],
          },
          {
            label: 'DevSecOps & Emerging Security',
            topics: [
              'DevSecOps (SAST, DAST, SCA, secrets scanning)',
              'Software supply-chain security & secure SDLC',
              'Threat modelling',
              'Cloud-native & identity security',
              'AI security & prompt injection risks',
              'Privacy engineering & security automation',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'design-cad',
    poolTier: 2,
    catchyName: 'Product Design, UI/UX & CAD Systems',
    shortName: 'UI/UX & AutoCAD',
    originalTitle: 'Design & Computer-Aided Design (UI/UX and AutoCAD)',
    badge: 'Visual Craft, Figma & AutoCAD 3D',
    summary:
      'An integrated design practice pool combining user-centred digital product design with technical drafting and computer-aided design — from visual and drawing fundamentals to design systems, 3D CAD, automation, and AI product experiences.',
    theme: 'fuchsia',
    previewTopics: [
      'UX Research & IA',
      'Figma & Design Systems',
      'AutoCAD 2D & 3D',
      'WCAG 2.2 Accessibility',
      'AutoLISP & BIM / Revit',
      'AI Copilot & Spatial UX',
    ],
    layers: [
      {
        tier: 'Scratch / Foundations',
        tierLevel: 1,
        subDomain: 'Design, Visual Communication & Technical Drawing Fundamentals',
        groups: [
          {
            label: 'Design Foundations',
            topics: [
              'UI, UX, product, interaction & human-centred design',
              'Visual hierarchy, alignment, proximity, contrast & balance',
              'Whitespace, grids, colour theory, typography & iconography',
              'Composition & cognitive principles',
              'Affordances, feedback & consistency',
            ],
          },
          {
            label: 'Technical Drawing Foundations',
            topics: [
              'Engineering graphics',
              'Orthographic projection & isometric views',
              'Scales, units & line types',
              'Dimensioning, tolerances & drawing symbols',
              'Reading architectural, mechanical & electrical drawings',
              'CAD purpose, coordinate systems & 2D/3D concepts',
            ],
          },
        ],
      },
      {
        tier: 'Beginner–Intermediate',
        tierLevel: 2,
        subDomain: 'User Research, Problem Definition & CAD Environment',
        groups: [
          {
            label: 'UX Research',
            topics: [
              'Stakeholder goals, user interviews, surveys & observation',
              'Competitive analysis & qualitative vs. quantitative research',
              'Personas, empathy maps & user journeys',
              'Jobs To Be Done (JTBD)',
              'Problem statements, hypotheses & success criteria',
            ],
          },
          {
            label: 'AutoCAD Setup',
            topics: [
              'Interface, ribbon, command line & navigation',
              'Object selection, coordinates, units & precision',
              'Templates, model space & paper space',
              'File formats (DWG / DXF / PDF)',
              'Object snaps, tracking, grid & ortho',
              'Basic drafting workflow',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate',
        tierLevel: 3,
        subDomain: 'Information Architecture, Interaction Design & 2D Drafting',
        groups: [
          {
            label: 'Digital Product Design',
            topics: [
              'Content hierarchy, sitemaps, taxonomy & card sorting',
              'Navigation models, user flows & task flows',
              'Interaction patterns, forms & validation',
              'Responsive/adaptive layouts & mobile-first patterns',
              'Micro-interactions & loading/empty/error/success states',
              'Usability heuristics',
            ],
          },
          {
            label: '2D CAD',
            topics: [
              'Lines, polylines, circles, arcs & rectangles',
              'Offsets, trims, extends, fillets, chamfers, arrays & hatches',
              'Editing tools, layers & properties',
              'Blocks & attributes',
              'Text, dimensions, leaders, tables & annotation styles',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate',
        tierLevel: 3,
        subDomain: 'Wireframing, Prototyping, Figma & CAD Documentation',
        groups: [
          {
            label: 'UI/UX Tools & Workflows',
            topics: [
              'Sketches & low-/mid-/high-fidelity wireframes',
              'Clickable prototypes',
              'Figma frames, constraints & Auto Layout',
              'Components, variants, variables & styles',
              'Interactive components & design libraries',
              'Collaboration & developer handoff',
              'Penpot & alternative design tools awareness',
            ],
          },
          {
            label: 'CAD Documentation',
            topics: [
              'Layer standards, linetypes & lineweights',
              'Blocks & dynamic blocks',
              'External references (Xrefs)',
              'Dimension/text styles, layouts & viewports',
              'Annotation scales, title blocks & sheet sets',
              'Page setup, CTB/STB plot styles, publishing & PDF output',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–Advanced',
        tierLevel: 4,
        subDomain: 'Visual Product Design, 3D CAD Modelling & Discipline Applications',
        groups: [
          {
            label: 'Product UI',
            topics: [
              'Responsive web/mobile interfaces',
              'Dashboards & data-heavy interfaces',
              'Design tokens, spacing & typography systems',
              'Component states, theming & dark mode',
              'Content design, localization & platform guidelines',
            ],
          },
          {
            label: 'AutoCAD 3D',
            topics: [
              'UCS & 3D views',
              'Solid, surface & mesh modelling',
              'Primitives, extrude, presspull, revolve, sweep & loft',
              'Boolean operations, 3D editing & sections',
              'Materials, lighting, cameras & rendering',
            ],
          },
          {
            label: 'Applied Drafting',
            topics: [
              'Architectural plans, elevations & sections',
              'Structural layouts',
              'Mechanical parts & assemblies',
              'Electrical schematics',
              'Plumbing/HVAC layouts & site plans',
            ],
          },
        ],
      },
      {
        tier: 'Advanced',
        tierLevel: 5,
        subDomain: 'Usability Evaluation, Accessibility, Parametric CAD & Model Quality',
        groups: [
          {
            label: 'UX Validation',
            topics: [
              'Moderated & unmoderated usability testing',
              'Test plans, task design & heuristic evaluation',
              'Usability metrics, analytics & A/B testing',
              'Experiment interpretation & iterative design',
              'WCAG 2.2 principles, keyboard access, focus order & contrast',
              'Screen readers, semantic structure, inclusive design & audits',
            ],
          },
          {
            label: 'CAD Precision',
            topics: [
              'Geometric & dimensional constraints',
              'Parametric relationships & advanced grips/editing',
              'Data extraction, fields & attributes',
              'Drawing comparison & design validation',
              'Model integrity, file cleanup, Xref management & standards checks',
            ],
          },
        ],
      },
      {
        tier: 'Advanced–High-End',
        tierLevel: 6,
        subDomain: 'Design Systems, Automation, Customization & Cross-Disciplinary Handoff',
        groups: [
          {
            label: 'Design Systems',
            topics: [
              'Tokens, component architecture, variants & documentation',
              'Governance, contribution models, versioning & adoption metrics',
              'Figma libraries, design QA & developer handoff',
              'Design-to-code awareness & responsive specifications',
              'Asset optimization, visual regression & cross-functional collaboration',
            ],
          },
          {
            label: 'CAD Automation',
            topics: [
              'AutoLISP fundamentals & routines',
              'Scripts, macros, tool palettes & custom commands',
              'Data extraction, batch plotting & reusable templates',
              'Standards automation & API/customization awareness',
              'Interoperability with Revit, Civil 3D, Inventor, SolidWorks & BIM/CAD formats',
            ],
          },
        ],
      },
      {
        tier: 'High-End / Production',
        tierLevel: 7,
        subDomain: 'Product Strategy, Design Operations, CAD Coordination & Delivery',
        groups: [
          {
            label: 'Product & Service Design',
            topics: [
              'Product discovery, opportunity mapping & prioritization',
              'North-star metrics & conversion/retention measures',
              'Service blueprints & omnichannel journeys',
              'Research repositories & DesignOps',
              'Ethical design, privacy-aware UX & dark-pattern avoidance',
              'Conversational/voice, AI-assisted, multimodal & spatial/AR interfaces',
            ],
          },
          {
            label: 'CAD Production',
            topics: [
              'Coordinated drawing packages & revision/issue management',
              'Sheet-set workflows & external reference coordination',
              'Large-project performance, model coordination & clash-awareness',
              'Discipline-specific standards, QA & deliverable registers',
              'Plotting/publishing automation, handover docs & portfolio outputs',
            ],
          },
        ],
      },
      {
        tier: 'High-End / Emerging Practice',
        tierLevel: 7,
        subDomain: 'Advanced Product Experiences, Computational Design & Industry Integration',
        groups: [
          {
            label: 'Advanced UI/UX',
            topics: [
              'Design system scaling across products & platforms',
              'Experimentation programmes & behavioural/product analytics',
              'Personalization & complex enterprise workflows',
              'Accessibility governance & localization at scale',
              'Design for AI copilots/agents & explainable AI interactions',
              'Human-in-the-loop, multimodal & emerging spatial interfaces',
            ],
          },
          {
            label: 'Advanced CAD Ecosystem',
            topics: [
              'Advanced AutoLISP & .NET/API customization awareness',
              'Parametric & data-driven drafting workflows',
              'Model-based delivery & BIM coordination concepts',
              'GIS/survey data integration',
              'Point-cloud & scan-data awareness',
              'Interoperability & automation across CAD/BIM/product toolchains',
              'Standards, auditability & production governance',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'blockchain',
    poolTier: 2,
    catchyName: 'Blockchain & Web3 Engineering',
    shortName: 'Blockchain & Web3',
    originalTitle: 'Blockchain Development',
    badge: 'Distributed Ledger to Zero-Knowledge',
    summary:
      'A blockchain and Web3 skill pool progressing from distributed-systems and cryptography fundamentals to smart contracts, decentralized applications, protocol integration, security, and production operations.',
    theme: 'cobalt',
    previewTopics: [
      'Solidity & Foundry',
      'EVM, ethers.js & viem',
      'ERC-20/721, DeFi & L2s',
      'Smart Contract Auditing',
      'Subgraphs & IPFS',
      'Zero-Knowledge & AA',
    ],
    layers: [
      {
        tier: 'Scratch / Foundations',
        tierLevel: 1,
        subDomain: 'Distributed Systems & Blockchain Fundamentals',
        groups: [
          {
            label: null,
            topics: [
              'Distributed computing, P2P networks & fault tolerance',
              'Centralized vs. decentralized systems',
              'Blockchain structure (blocks, transactions, hashes, Merkle trees)',
              'Nodes, validators, consensus & network participants',
              'Public, private & permissioned blockchains',
              'Immutability, transparency, decentralization, finality & forks',
              'Blockchain limitations, practical use cases & trade-offs',
            ],
          },
        ],
      },
      {
        tier: 'Beginner–Intermediate',
        tierLevel: 2,
        subDomain: 'Cryptography, Wallets & Blockchain Networks',
        groups: [
          {
            label: null,
            topics: [
              'Hash functions & public/private key cryptography',
              'Digital signatures & address derivation',
              'Wallets, seed phrases, key custody & transaction signing',
              'UTXO & account-based models',
              'Transaction lifecycle, fees/gas, mempools & explorers',
              'Consensus (Proof of Work, Proof of Stake, delegated & BFT)',
              'Network types, testnets & local development chains',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate',
        tierLevel: 3,
        subDomain: 'Smart Contracts & Solidity Programming',
        groups: [
          {
            label: null,
            topics: [
              'Smart contract concepts (state, functions, events, modifiers, visibility)',
              'Solidity syntax, mappings, arrays, structs & enums',
              'Inheritance & interfaces',
              'Storage, memory & calldata',
              'Errors, events & custom errors',
              'Contract compilation, deployment & interaction',
              'Development environments (Remix, Hardhat, Foundry)',
              'Testing on local chains & testnets',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–Advanced',
        tierLevel: 4,
        subDomain: 'Ethereum Ecosystem & Decentralized Applications',
        groups: [
          {
            label: null,
            topics: [
              'Ethereum architecture, EVM, accounts, gas & execution',
              'JSON-RPC & provider concepts',
              'ABI encoding & contract interaction',
              'Web3 libraries (ethers.js, viem, web3.js)',
              'Frontend integration with wallet providers',
              'Wallet connection, signing & transaction states',
              'Decentralized application (dApp) architecture',
              'IPFS & decentralized storage',
              'Indexing & event-driven application data',
            ],
          },
        ],
      },
      {
        tier: 'Advanced',
        tierLevel: 5,
        subDomain: 'Token Standards, DeFi, NFTs & Protocol Design',
        groups: [
          {
            label: null,
            topics: [
              'Token standards (ERC-20, ERC-721, ERC-1155)',
              'Token supply, minting, burning & permissions',
              'DEXs, liquidity pools & Automated Market Makers (AMMs)',
              'Lending & staking concepts',
              'Oracles & off-chain data',
              'Governance & DAOs',
              'Layer 2 scaling, rollups, bridges & interoperability',
              'Permissioned enterprise blockchains (Hyperledger Fabric)',
            ],
          },
        ],
      },
      {
        tier: 'Advanced–High-End',
        tierLevel: 6,
        subDomain: 'Smart Contract Security & Auditing',
        groups: [
          {
            label: null,
            topics: [
              'Vulnerabilities (reentrancy, access-control, integer/arithmetic)',
              'Oracle manipulation, front-running/MEV, DoS & unsafe external calls',
              'Checks-effects-interactions pattern',
              'Secure design & upgradeability risks',
              'Static analysis & testing tools (Slither, Mythril, Echidna, Foundry)',
              'Fuzzing, invariant testing & threat modelling',
              'Audit reports & remediation',
              'Key & wallet security',
            ],
          },
        ],
      },
      {
        tier: 'High-End / Production',
        tierLevel: 7,
        subDomain: 'Deployment, Operations & Web3 Infrastructure',
        groups: [
          {
            label: null,
            topics: [
              'Contract deployment & verification',
              'Environment & secret management',
              'RPC providers & node operation',
              'Event indexing & subgraphs',
              'Monitoring transactions & contract events',
              'Upgrade patterns & governance',
              'Multi-chain deployment & cross-chain risks',
              'Decentralized storage reliability',
              'CI/CD for smart contracts',
              'Observability, incident response, key rotation & operational runbooks',
            ],
          },
        ],
      },
      {
        tier: 'High-End / Emerging',
        tierLevel: 7,
        subDomain: 'Advanced Protocols, Governance & Responsible Practice',
        groups: [
          {
            label: null,
            topics: [
              'Zero-knowledge proofs (ZK) concepts & applications',
              'Account abstraction & smart accounts',
              'Modular blockchain architecture & data availability',
              'Restaking & shared security concepts',
              'Decentralized identity (DID) & verifiable credentials',
              'Privacy-preserving applications',
              'Protocol economics & incentive design',
              'Regulatory, compliance & consumer-protection awareness',
              'Sustainability, risk assessment & responsible Web3 product design',
            ],
          },
        ],
      },
    ],
  },
]
