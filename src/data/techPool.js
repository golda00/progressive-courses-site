// Modern Technology Topic Pool (2026–2027)
// Structured Progression from Scratch Fundamentals to High-End Industry Practice
import { techDomainsTier2 } from './techPoolTier2'

export const techPoolMeta = {
  title: 'DeepTech Horizon Pool',
  subtitle: 'Modern Technology Topic Pool (2026–2027)',
  tagline:
    'Structured progression from scratch fundamentals to high-end industry practice across 10 core domains: Full-Stack, Machine Learning, Frontier AI, Languages, Data Science, Cloud Computing, Mobile Apps, Cybersecurity, UI/UX & CAD, and Blockchain.',
  usageNote:
    'Each domain progresses sequentially from foundational "scratch" concepts to advanced production engineering and emerging 2026–2027 industry practices. Many frameworks and tools listed within a tier are competing or complementary ecosystem options — master one primary stack deeply per layer while maintaining architectural awareness of the broader landscape.',
}

const techDomainsTier1 = [
  {
    id: 'fullstack',
    catchyName: 'Full-Stack Web Engineering',
    shortName: 'Full-Stack',
    originalTitle: 'Full-Stack Development',
    badge: 'Web to AI-Native Scale',
    summary:
      'A complete web application skill pool progressing from core browser mechanics and markup to frontend/backend ecosystems, distributed architectures, and AI-native web interfaces.',
    theme: 'indigo',
    previewTopics: [
      'React & Next.js',
      'TypeScript',
      'Node / Spring / FastAPI',
      'PostgreSQL & Vector DBs',
      'GraphQL & WebSockets',
      'Kubernetes & MCP',
    ],
    layers: [
      {
        tier: 'Scratch / Foundations',
        tierLevel: 1,
        subDomain: 'Web & Browser Mechanics',
        groups: [
          {
            label: null,
            topics: [
              'Internet basics',
              'Client/server model',
              'Browser request lifecycle',
              'DNS',
              'Domain names',
              'Hosting',
              'IP addresses',
              'Ports',
              'HTTP/HTTPS',
              'Request/response cycles',
              'Headers',
              'Status codes',
              'Browser DevTools',
              'curl',
              'Postman',
            ],
          },
        ],
      },
      {
        tier: 'Scratch / Foundations',
        tierLevel: 1,
        subDomain: 'Core Markup, Styling & Accessibility',
        groups: [
          {
            label: 'HTML5',
            topics: [
              'Document structure',
              'Semantic tags',
              'Forms & input types',
              'HTML validation',
              'Multimedia',
              'Metadata',
            ],
          },
          {
            label: 'CSS3 & Layout',
            topics: [
              'Selectors',
              'Cascade & specificity',
              'Box model',
              'Units',
              'Typography',
              'Positioning & z-index',
              'Flexbox',
              'CSS Grid',
              'Responsive & mobile-first design',
              'Media & container queries',
              'CSS variables',
              'CSS animations',
            ],
          },
          {
            label: 'Accessibility',
            topics: [
              'WCAG principles',
              'ARIA basics',
              'Keyboard & screen-reader accessibility',
            ],
          },
        ],
      },
      {
        tier: 'Beginner–Intermediate',
        tierLevel: 2,
        subDomain: 'Browser APIs & Core JS/TS',
        groups: [
          {
            label: 'Browser APIs',
            topics: [
              'DOM manipulation',
              'Events',
              'Fetch API',
              'FormData',
              'URL API',
              'localStorage',
              'sessionStorage',
              'Cookies',
              'History API',
              'Web Workers',
              'Service Workers',
            ],
          },
          {
            label: 'ES6+ JavaScript',
            topics: [
              'Closures',
              'Prototypes',
              'Classes & modules',
              'Event loop',
              'Promises',
              'async/await',
            ],
          },
          {
            label: 'TypeScript',
            topics: [
              'Type annotations',
              'Interfaces',
              'Unions & intersections',
              'Generics',
              'Type narrowing',
              'Utility & mapped types',
              'tsconfig',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate',
        tierLevel: 3,
        subDomain: 'Frontend Frameworks & UI Systems',
        groups: [
          {
            label: 'Primary',
            topics: [
              'React (JSX, hooks, context, refs)',
              'Custom hooks',
              'Suspense & error boundaries',
              'Next.js App Router',
              'Server & Client Components',
              'SSR / SSG / ISR',
              'Server Actions',
              'Middleware & caching',
            ],
          },
          {
            label: 'Alternatives',
            topics: [
              'Angular (DI, RxJS, signals)',
              'Vue 3 / Nuxt (Composition API, Pinia)',
              'Svelte / SvelteKit',
              'Astro (islands)',
              'SolidJS',
              'Qwik',
              'htmx',
              'React Native',
              'Flutter',
              'Blazor',
            ],
          },
          {
            label: 'UI & Graphics',
            topics: [
              'Tailwind CSS',
              'Bootstrap',
              'shadcn/ui',
              'Radix UI',
              'Material UI',
              'Ant Design',
              'Design systems (tokens, Storybook)',
              'D3.js',
              'Chart.js',
              'ECharts',
              'Three.js',
              'WebGL / WebGPU',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–Advanced',
        tierLevel: 4,
        subDomain: 'Backend Runtimes & Frameworks',
        groups: [
          {
            label: 'Node.js / Deno / Bun',
            topics: ['Express', 'NestJS', 'Fastify', 'Hono', 'Koa'],
          },
          {
            label: 'Enterprise & Systems',
            topics: [
              'Java / Spring Boot (Core, MVC, Data JPA, Security, Actuator)',
              'Quarkus & Micronaut',
              'Python (Django, FastAPI, Flask, Litestar)',
              'C# / .NET (ASP.NET Core, Minimal APIs, EF Core)',
              'Go (Gin, Echo, Fiber)',
              'Rust (Axum, Actix Web)',
              'PHP (Laravel, Symfony)',
              'Ruby on Rails',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–Advanced',
        tierLevel: 4,
        subDomain: 'Databases, Storage & ORMs',
        groups: [
          {
            label: 'Relational',
            topics: [
              'ER modelling',
              'Normalization (1NF–BCNF)',
              'ACID & transactions',
              'Indexing & query tuning',
              'PostgreSQL',
              'MySQL / MariaDB',
              'SQLite',
              'SQL Server',
              'Oracle',
              'Distributed SQL (CockroachDB, TiDB)',
            ],
          },
          {
            label: 'NoSQL & Specialized',
            topics: [
              'MongoDB & Firestore (Document)',
              'Redis & Valkey (Key-Value / Cache)',
              'Cassandra (Wide-Column)',
              'Neo4j (Graph)',
              'Elasticsearch / OpenSearch / Typesense (Full-Text Search)',
              'Vector DBs (pgvector, Qdrant, Pinecone, Milvus, Weaviate, Chroma)',
            ],
          },
          {
            label: 'ORMs & Migrations',
            topics: [
              'Prisma',
              'Drizzle',
              'Hibernate / JPA',
              'SQLAlchemy',
              'Django ORM',
              'Flyway',
              'Liquibase',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–Advanced',
        tierLevel: 4,
        subDomain: 'APIs & Real-Time Communication',
        groups: [
          {
            label: 'REST & Auth',
            topics: [
              'RESTful design',
              'OpenAPI / Swagger',
              'Pagination & filtering',
              'Rate limiting',
              'Idempotency',
              'Sessions & cookies',
              'JWT',
              'OAuth 2.0 & OpenID Connect',
              'RBAC / ABAC',
              'Keycloak',
              'Auth.js',
            ],
          },
          {
            label: 'Modern Protocols & Real-Time',
            topics: [
              'GraphQL (schemas, resolvers, federation)',
              'gRPC & Protocol Buffers',
              'WebSockets (Socket.IO)',
              'Server-Sent Events (SSE)',
              'WebRTC',
            ],
          },
        ],
      },
      {
        tier: 'High-End / Production',
        tierLevel: 6,
        subDomain: 'Architecture, DevOps & Emerging Web',
        groups: [
          {
            label: 'Architecture',
            topics: [
              'MVC / MVVM',
              'Clean / Hexagonal Architecture',
              'Domain-Driven Design (DDD)',
              'Modular monoliths',
              'Microservices',
              'Serverless',
              'Event-driven systems',
              'API gateways',
              'Load balancing',
              'Circuit breakers',
              'Sagas',
              'Distributed caching',
            ],
          },
          {
            label: 'Messaging',
            topics: [
              'Apache Kafka',
              'RabbitMQ',
              'Redis Streams',
              'AWS SQS / SNS',
            ],
          },
          {
            label: 'Security, Testing & Infra',
            topics: [
              'OWASP Top 10',
              'XSS / CSRF / CORS / CSP',
              'Core Web Vitals',
              'Vite / Webpack / Turbopack',
              'Vitest & Jest',
              'Playwright & Cypress',
              'Docker',
              'Kubernetes',
              'Terraform',
              'CI/CD (GitHub Actions, Argo CD)',
              'OpenTelemetry / Prometheus / Grafana',
            ],
          },
          {
            label: 'Emerging (2026–2027)',
            topics: [
              'AI-integrated apps',
              'Agentic web UIs',
              'MCP & A2A integration',
              'Edge computing / functions',
              'WebAssembly (Wasm)',
              'Composable / headless apps',
              'WebXR',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'machine-learning',
    catchyName: 'Machine Learning & MLOps',
    shortName: 'Machine Learning',
    originalTitle: 'Machine Learning',
    badge: 'Math to Production Scale',
    summary:
      'The statistical learning discipline covering mathematical prerequisites, data engineering, classical algorithms, neural networks, and scalable production MLOps.',
    theme: 'emerald',
    previewTopics: [
      'Linear Algebra & Calculus',
      'XGBoost & LightGBM',
      'PyTorch & JAX',
      'Transformers & Diffusion',
      'SHAP & Fairness',
      'MLflow & TensorRT',
    ],
    layers: [
      {
        tier: 'Scratch / Foundations',
        tierLevel: 1,
        subDomain: 'Mathematical & Statistical Prerequisites',
        groups: [
          {
            label: 'Linear Algebra',
            topics: [
              'Scalars, vectors, matrices & tensors',
              'Matrix multiplication',
              'Transpose, inverse & rank',
              'Norms',
              'Eigenvalues & eigenvectors',
              'SVD (NumPy, SciPy)',
            ],
          },
          {
            label: 'Calculus & Optimization',
            topics: [
              'Limits & derivatives',
              'Partial derivatives & chain rule',
              'Gradients & Jacobians',
              'Convexity',
              'SGD & momentum',
              'Adam optimizer',
              'Learning-rate schedules',
              'Regularization',
            ],
          },
          {
            label: 'Probability & Statistics',
            topics: [
              'Conditional probability',
              "Bayes' theorem",
              'Random variables & distributions',
              'Sampling',
              'Bias-variance trade-off',
              'Confidence intervals',
              'Hypothesis testing',
              'p-values & statistical power',
            ],
          },
        ],
      },
      {
        tier: 'Beginner–Intermediate',
        tierLevel: 2,
        subDomain: 'Data Preparation & Feature Engineering',
        groups: [
          {
            label: null,
            topics: [
              'Problem framing & target definition',
              'Feature/label distinction',
              'Train/validation/test splits',
              'Stratification',
              'Data leakage prevention',
              'Missing values, duplicates & outliers',
              'Imputation',
              'Scaling & normalization',
              'Categorical encoding',
              'Date/time, text & aggregation features',
              'Interaction & domain features',
              'Class imbalance (class weights, SMOTE)',
              'scikit-learn Pipelines & ColumnTransformers',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate',
        tierLevel: 3,
        subDomain: 'Classical Supervised Learning',
        groups: [
          {
            label: null,
            topics: [
              'Linear & Polynomial Regression',
              'Ridge, Lasso & Elastic Net',
              'Logistic Regression & probability calibration',
              'Decision Trees (entropy, Gini, pruning)',
              'Random Forests & Extra Trees',
              'Support Vector Machines (kernels, margins)',
              'K-Nearest Neighbors (distance metrics, curse of dimensionality)',
              'Naive Bayes (Gaussian, Multinomial, Bernoulli)',
              'Bagging, boosting, stacking & voting',
              'XGBoost',
              'LightGBM',
              'CatBoost',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–Advanced',
        tierLevel: 4,
        subDomain: 'Unsupervised & Specialized ML',
        groups: [
          {
            label: 'Unsupervised & Discovery',
            topics: [
              'Clustering (K-Means, Hierarchical, DBSCAN, HDBSCAN, GMM)',
              'Dimensionality Reduction (PCA, SVD, t-SNE, UMAP)',
              'Anomaly Detection (Isolation Forest, One-Class SVM, LOF)',
              'Association Rules (Apriori, FP-Growth)',
            ],
          },
          {
            label: 'Specialized Paradigms',
            topics: [
              'Recommender Systems (collaborative, content-based, matrix factorization)',
              'Time-Series ML (stationarity, lag features, ARIMA/SARIMA, Prophet, sktime, Darts)',
              'Reinforcement Learning foundations (states, actions, rewards, policies, Q-learning, policy gradients)',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–Advanced',
        tierLevel: 4,
        subDomain: 'Evaluation, Interpretability & Fairness',
        groups: [
          {
            label: 'Metrics & Validation',
            topics: [
              'Confusion matrix',
              'Precision, recall, specificity & F1',
              'ROC-AUC & PR-AUC',
              'Log loss',
              'Regression metrics (MAE, MSE, RMSE, MAPE, R-squared)',
              'Residual diagnostics',
              'Cross-validation (stratified, group, time-series, nested CV)',
              'Hyperparameter tuning (Grid/Random Search, Optuna)',
            ],
          },
          {
            label: 'Explainability & Trust',
            topics: [
              'SHAP',
              'LIME',
              'Permutation importance',
              'Partial dependence & counterfactuals',
              'Fairness & subgroup bias auditing',
              'Calibration',
              'Data & model drift',
            ],
          },
        ],
      },
      {
        tier: 'Advanced',
        tierLevel: 5,
        subDomain: 'Deep Learning & Neural Architectures',
        groups: [
          {
            label: 'Core Deep Learning',
            topics: [
              'Perceptrons & neurons',
              'Forward & backpropagation',
              'Computational graphs',
              'Activations (ReLU, GELU, sigmoid, softmax)',
              'Loss functions & initialization',
              'Batches, epochs & GPU training',
              'Dropout & batch/layer normalization',
              'Early stopping & checkpointing',
            ],
          },
          {
            label: 'Architectures',
            topics: [
              'CNNs & ResNets',
              'Transfer learning',
              'Sequence models (RNN, LSTM, GRU)',
              'Attention & Transformers',
              'Autoencoders & VAEs',
              'GANs',
              'Diffusion foundations',
            ],
          },
        ],
      },
      {
        tier: 'High-End / Production',
        tierLevel: 6,
        subDomain: 'ML Frameworks & Production MLOps',
        groups: [
          {
            label: 'Core Ecosystems',
            topics: ['scikit-learn', 'PyTorch', 'TensorFlow / Keras', 'JAX'],
          },
          {
            label: 'Experimentation & Pipelines',
            topics: [
              'Jupyter / Colab',
              'MLflow',
              'Weights & Biases',
              'DVC',
              'Kubeflow',
              'Metaflow',
              'ZenML',
              'Airflow',
              'Vertex AI',
              'AWS SageMaker',
            ],
          },
          {
            label: 'Serving & Acceleration',
            topics: [
              'Online & batch serving (FastAPI, BentoML, KServe)',
              'Distributed & mixed-precision training (DeepSpeed, FSDP)',
              'ONNX Runtime',
              'TensorRT',
              'OpenVINO',
              'Quantization, pruning & distillation',
              'TFLite & Core ML (edge deployment)',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'artificial-intelligence',
    catchyName: 'Frontier AI & Agentic Systems',
    shortName: 'Artificial Intelligence',
    originalTitle: 'Artificial Intelligence (All Major Types & Paradigms)',
    badge: 'Symbolic to Autonomous Agents',
    summary:
      'Encompasses classical symbolic reasoning, perceptual AI modalities, generative foundation models, RAG pipelines, autonomous multi-agent systems, safety governance, and physical/edge AI.',
    theme: 'violet',
    previewTopics: [
      'LLMs & Fine-Tuning',
      'RAG & GraphRAG',
      'MCP & A2A Protocols',
      'LangGraph & CrewAI',
      'Vision & Speech AI',
      'Physical AI & Safety',
    ],
    layers: [
      {
        tier: 'Scratch / Foundations',
        tierLevel: 1,
        subDomain: 'Classical & Symbolic AI Foundations',
        groups: [
          {
            label: 'AI Paradigms',
            topics: [
              'Narrow AI vs. AGI',
              'Symbolic AI vs. statistical ML',
              'Neuro-symbolic hybrids',
            ],
          },
          {
            label: 'Search & Problem Solving',
            topics: [
              'State spaces',
              'Uninformed search (BFS, DFS, uniform-cost)',
              'Heuristic search (Greedy, A*)',
              'Adversarial game search (Minimax, alpha-beta pruning)',
            ],
          },
          {
            label: 'Knowledge & Reasoning',
            topics: [
              'Propositional & predicate logic',
              'Rule engines & expert systems',
              'Ontologies',
              'Knowledge graphs (RDF, OWL, Neo4j)',
              'Constraint satisfaction (OR-Tools)',
              'Automated planning',
              'Bayesian networks',
              'Fuzzy logic',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–Advanced',
        tierLevel: 4,
        subDomain: 'Perceptual & Domain-Specific AI Types',
        groups: [
          {
            label: 'Natural Language Processing (NLP)',
            topics: [
              'Tokenization & normalization',
              'Embeddings',
              'Text classification & NER',
              'Sentiment & summarization',
              'Translation & information extraction',
              'spaCy, NLTK & Hugging Face',
            ],
          },
          {
            label: 'Computer Vision (CV)',
            topics: [
              'Image classification',
              'Object detection (YOLO, Detectron2)',
              'Segmentation & tracking',
              'OCR (PaddleOCR)',
              'Document understanding & visual QA',
              'OpenCV & torchvision',
            ],
          },
          {
            label: 'Speech & Audio AI',
            topics: [
              'Speech-to-Text / ASR (Whisper, faster-whisper)',
              'Text-to-Speech (TTS)',
              'Speaker diarization',
              'Voice activity detection',
              'Real-time voice agents',
            ],
          },
          {
            label: 'Generative Media & Multimodal AI',
            topics: [
              'Text-to-image & image editing',
              'Diffusion (Stable Diffusion, Diffusers, ComfyUI)',
              'Text-to-video & audio/3D generation',
              'Vision-Language Models (VLMs)',
              'Cross-modal embeddings',
              'Audio/video/text multimodal pipelines',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–Advanced',
        tierLevel: 4,
        subDomain: 'Generative AI & Foundation Model Engineering',
        groups: [
          {
            label: 'LLM Internals',
            topics: [
              'Pretraining & instruction tuning',
              'RLHF & alignment',
              'Tokenizers (tiktoken, SentencePiece)',
              'Context windows & positional encoding',
              'Self-attention',
              'Decoding (temperature, top-k, top-p, beam search, repetition penalties)',
            ],
          },
          {
            label: 'Ecosystems & Inference',
            topics: [
              'Frontier APIs (OpenAI, Anthropic Claude, Google Gemini, Azure AI, AWS Bedrock)',
              'Open-weight models (Meta Llama, Mistral, Qwen, DeepSeek, Gemma, Phi)',
              'Local & self-hosted inference (Ollama, LM Studio, llama.cpp)',
              'High-throughput serving (vLLM, SGLang, NVIDIA NIM)',
            ],
          },
          {
            label: 'Application & Customization',
            topics: [
              'System/developer/user roles',
              'Zero/few-shot & decomposition',
              'Structured outputs (JSON Schema, Pydantic, Zod)',
              'Semantic caching',
              'Fallback routing (LiteLLM, OpenRouter)',
              'Fine-tuning (PEFT, LoRA, QLoRA)',
              'Synthetic data',
              'Quantization (GPTQ, AWQ, bitsandbytes)',
              'Speculative decoding & KV cache',
              'Small Language Models (SLMs)',
            ],
          },
        ],
      },
      {
        tier: 'Advanced',
        tierLevel: 5,
        subDomain: 'RAG & Enterprise Knowledge Assistants',
        groups: [
          {
            label: 'Core Pipeline',
            topics: [
              'Document ingestion & parsing (PDF, DOCX, HTML, tables, OCR)',
              'Docling, Unstructured & PyMuPDF',
              'Chunking (fixed, recursive, semantic, parent-child, structure-aware)',
              'Dense/sparse embeddings (BGE, E5, Sentence Transformers)',
              'Vector search (HNSW, IVF)',
            ],
          },
          {
            label: 'Advanced Patterns',
            topics: [
              'Hybrid retrieval (vector + BM25)',
              'Metadata filtering',
              'Query rewriting & multi-query',
              'HyDE',
              'Cross-encoder reranking (Cohere)',
              'GraphRAG',
              'Agentic RAG',
              'Multimodal RAG',
            ],
          },
          {
            label: 'Production & Evaluation',
            topics: [
              'Multi-tenant isolation',
              'Document ACLs',
              'Incremental sync & freshness',
              'Citation grounding',
              'RAG evals (Ragas, DeepEval, TruLens, Arize Phoenix)',
            ],
          },
        ],
      },
      {
        tier: 'High-End / 2026+',
        tierLevel: 6,
        subDomain: 'Agentic AI & Autonomous Orchestration',
        groups: [
          {
            label: 'Foundations',
            topics: [
              'Chatbots vs. deterministic workflows vs. autonomous agents',
              'Observe–plan–act–reflect loops',
              'Memory policies',
              'Stopping conditions',
            ],
          },
          {
            label: 'Tooling & Protocols',
            topics: [
              'Function calling',
              'Code & execution sandboxes',
              'Browser / computer-use agents',
              'Model Context Protocol (MCP servers/clients)',
              'Agent-to-Agent (A2A) interoperability',
            ],
          },
          {
            label: 'Orchestration & Multi-Agent',
            topics: [
              'Sequential, parallel, conditional & map-reduce workflows',
              'Supervisor/worker, handoff & specialist multi-agent patterns',
              'Human-in-the-loop approval gates & checkpoints',
              'LangGraph',
              'CrewAI',
              'AutoGen',
              'OpenAI Agents SDK',
              'Google ADK',
              'LlamaIndex Workflows',
              'PydanticAI & smolagents',
            ],
          },
        ],
      },
      {
        tier: 'High-End / Frontier',
        tierLevel: 6,
        subDomain: 'AI Evaluation, Safety, Governance & Frontier AI',
        groups: [
          {
            label: 'LLMOps & Evals',
            topics: [
              'Groundedness, faithfulness & relevance',
              'Toxicity, latency & cost tracking',
              'LangSmith',
              'Langfuse',
              'promptfoo',
              'OpenTelemetry for LLMs',
            ],
          },
          {
            label: 'Safety & Governance',
            topics: [
              'OWASP LLM Top 10',
              'Prompt injection & jailbreak defence',
              'PII redaction',
              'Tool-misuse guardrails',
              'AI red teaming',
              'NIST AI RMF',
              'ISO/IEC AI standards',
            ],
          },
          {
            label: 'Emerging & Physical AI',
            topics: [
              'Edge AI & TinyML (on-device NPU/MCU inference)',
              'Embodied / Physical AI & AI Robotics (perception, planning, control)',
              'World Models',
              'Neuromorphic computing',
              'AI Agent Internet',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'programming-languages',
    catchyName: 'Polyglot Languages & Systems',
    shortName: 'Languages & Systems',
    originalTitle: 'Programming Languages',
    badge: 'DSA to Compiler Internals',
    summary:
      'Structured from universal computer science fundamentals to primary application ecosystems, low-level systems languages, specialized domain languages, and runtime/compiler internals.',
    theme: 'amber',
    previewTopics: [
      'DSA & Paradigms',
      'Python & TypeScript',
      'Java 21 & C# .NET',
      'Rust, Go & C++',
      'Kotlin, Swift & Solidity',
      'Compilers, FFI & Wasm',
    ],
    layers: [
      {
        tier: 'Scratch / Foundations',
        tierLevel: 1,
        subDomain: 'Universal CS & Programming Fundamentals',
        groups: [
          {
            label: 'Core Building Blocks',
            topics: [
              'Algorithms, pseudocode & flowcharts',
              'Variables & constants',
              'Primitive & reference types',
              'Expressions, operators & I/O',
              'Conditionals & loops',
              'Functions, parameters & scope',
              'Recursion',
            ],
          },
          {
            label: 'Data Structures & Algorithms (DSA)',
            topics: [
              'Big-O complexity',
              'Arrays & strings',
              'Linked lists',
              'Stacks & queues',
              'Hash maps & sets',
              'Trees, heaps & tries',
              'Graphs',
              'Sorting & searching',
              'Greedy & divide-and-conquer',
              'Dynamic programming',
              'Graph traversal & shortest paths',
            ],
          },
          {
            label: 'Paradigms & Engineering',
            topics: [
              'Procedural programming',
              'OOP (encapsulation, inheritance, polymorphism, abstraction, composition)',
              'Functional & declarative programming',
              'Event-driven & concurrent programming',
              'Unit testing',
              'Debugging & profiling',
              'Package management',
            ],
          },
        ],
      },
      {
        tier: 'Beginner–Advanced',
        tierLevel: 3,
        subDomain: 'Primary General-Purpose Ecosystems',
        groups: [
          {
            label: 'Python',
            topics: [
              'Syntax, collections & OOP',
              'Dataclasses & type hints (typing, protocols, generics)',
              'Iterators, generators & comprehensions',
              'Decorators & context managers',
              'asyncio, threading & multiprocessing',
              'GIL internals',
              'Packaging (uv, Poetry, Conda, wheels)',
            ],
          },
          {
            label: 'JavaScript & TypeScript',
            topics: [
              'Browser & Node runtimes',
              'Closures, prototypes & event loop',
              'Async patterns',
              'Strict TypeScript type system',
              'Monorepos',
              'Runtime internals (Node, Deno, Bun)',
            ],
          },
          {
            label: 'Java & JVM',
            topics: [
              'Modern LTS Java (17/21+)',
              'OOP, generics & Collections',
              'Streams, lambdas & Optional',
              'JDBC, reflection & annotations',
              'Records & sealed classes',
              'Virtual threads (Project Loom)',
              'JVM memory & GC (HotSpot, GraalVM)',
              'Maven & Gradle',
            ],
          },
          {
            label: 'C# & .NET',
            topics: [
              'C# syntax & LINQ',
              'Delegates, events & async/await',
              'Generics, records & nullable reference types',
              'CLR internals & garbage collection',
              'Dependency injection',
              'Modern .NET SDK',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–High-End',
        tierLevel: 5,
        subDomain: 'Systems, Cloud-Native & Low-Level Languages',
        groups: [
          {
            label: 'C',
            topics: [
              'Pointers & pointer arithmetic',
              'Manual memory allocation (malloc/free)',
              'Stack vs. heap',
              'Structs & unions',
              'Preprocessor, compilation & linking',
              'Debugging & sanitizers (GCC, Clang, GDB, Valgrind)',
            ],
          },
          {
            label: 'Modern C++',
            topics: [
              'Classes & RAII',
              'Smart pointers & move semantics',
              'References & templates',
              'STL, ranges, concepts & modules',
              'Atomics & multithreading',
              'CMake & Ninja',
            ],
          },
          {
            label: 'Rust',
            topics: [
              'Ownership, borrowing & lifetimes',
              'Traits, enums & pattern matching',
              'Zero-cost abstractions',
              'Fearless concurrency',
              'Async Rust (Tokio)',
              'Cargo & memory-safe systems design',
            ],
          },
          {
            label: 'Go (Golang)',
            topics: [
              'Static typing, structs & interfaces',
              'Explicit error handling',
              'Goroutines & channels',
              'Context package',
              'Standard library networking',
              'Concurrency profiling',
            ],
          },
        ],
      },
      {
        tier: 'Domain-Specific',
        tierLevel: 4,
        subDomain: 'Mobile, Web, Data & Scripting Languages',
        groups: [
          {
            label: 'Mobile & Cross-Platform',
            topics: [
              'Kotlin (null safety, coroutines, Flows, Android/Jetpack)',
              'Swift (value/reference types, optionals, protocols, Swift concurrency, SwiftUI)',
              'Dart (Flutter)',
            ],
          },
          {
            label: 'Web & Enterprise',
            topics: [
              'PHP (Composer, modern OOP, Laravel/Symfony)',
              'Ruby (blocks, metaprogramming, Ruby on Rails)',
            ],
          },
          {
            label: 'Data, Scientific & Smart Contracts',
            topics: [
              'R (vectors, factors, tidyverse)',
              'Scala (functional JVM, Apache Spark)',
              'SQL (declarative querying)',
              'Julia / MATLAB (numerical computing)',
              'Solidity / Move (blockchain smart contracts)',
              'Lua (embedded / game scripting)',
            ],
          },
          {
            label: 'Shell & Automation',
            topics: [
              'Bash, Zsh & PowerShell',
              'Pipes, redirection, processes & exit codes',
              'System administration scripting',
            ],
          },
        ],
      },
      {
        tier: 'High-End / Internals',
        tierLevel: 6,
        subDomain: 'Compiler Theory, Runtimes & Interoperability',
        groups: [
          {
            label: 'Language Internals',
            topics: [
              'Static vs. dynamic typing',
              'AOT compilation vs. interpretation vs. JIT',
              'GC vs. manual vs. ownership memory models',
              'Application Binary Interface (ABI)',
              'Concurrency primitives',
            ],
          },
          {
            label: 'Cross-Language Interop',
            topics: [
              'Foreign Function Interfaces (FFI)',
              'JNI',
              'Python C/Rust extensions (ctypes, PyO3)',
              'WebAssembly (Wasm)',
              'Protocol Buffers',
              'Shared columnar memory (Apache Arrow)',
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'data-science',
    catchyName: 'Data Science & Decision Intelligence',
    shortName: 'Data Science & Analytics',
    originalTitle: 'Data Science & Data Analytics',
    badge: 'Spreadsheets to Lakehouses',
    summary:
      'The end-to-end evidence and decision-making discipline — from spreadsheets and analytical SQL to statistical inference, BI platforms, modern data engineering, and causal/prescriptive analytics.',
    theme: 'sky',
    previewTopics: [
      'Analytical SQL & Excel',
      'Pandas, Polars & R',
      'Power BI & Tableau',
      'A/B Testing & Causal AI',
      'Snowflake & Databricks',
      'dbt, Spark & DuckDB',
    ],
    layers: [
      {
        tier: 'Scratch / Foundations',
        tierLevel: 1,
        subDomain: 'Analytics Foundations & Business Framing',
        groups: [
          {
            label: 'Analytical Thinking',
            topics: [
              'Data lifecycle',
              'Descriptive, diagnostic, predictive & prescriptive analytics',
              'Structured, semi-structured & unstructured data',
              'Dimensions vs. measures',
              'Nominal, ordinal, discrete & continuous variables',
            ],
          },
          {
            label: 'Metrics & Data Quality',
            topics: [
              'KPI design (numerator/denominator precision)',
              'Cohorts & conversion funnels',
              'Retention, churn & customer segmentation',
              'Data quality (completeness, validity, consistency, uniqueness, timeliness, accuracy)',
            ],
          },
        ],
      },
      {
        tier: 'Beginner–Intermediate',
        tierLevel: 2,
        subDomain: 'Spreadsheets & Analytical SQL',
        groups: [
          {
            label: 'Excel & Spreadsheets',
            topics: [
              'Workbook design, sorting & filtering',
              'Data validation & conditional formatting',
              'Advanced formulas (XLOOKUP, INDEX/MATCH, SUMIFS, COUNTIFS, dynamic arrays)',
              'Pivot Tables, Charts & slicers',
              'What-If Analysis (Goal Seek, Solver)',
              'Power Query & Power Pivot',
              'DAX measures',
              'Automation (VBA, Office Scripts, Google Apps Script)',
            ],
          },
          {
            label: 'SQL for Analytics',
            topics: [
              'Joins & GROUP BY / HAVING',
              'CASE, NULL & date/string functions',
              'CTEs & recursive CTEs',
              'Window functions (ROW_NUMBER, RANK, LEAD/LAG, rolling totals)',
              'Cohort & funnel SQL queries',
              'Query execution plans',
              'Partitioning & clustering',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate',
        tierLevel: 3,
        subDomain: 'Programming for Data Analysis & Visualization',
        groups: [
          {
            label: 'Python Data Stack',
            topics: [
              'Jupyter / Colab notebooks',
              'NumPy & Pandas',
              'Polars (high-performance DataFrames)',
              'SciPy & statsmodels',
              'Data ingestion & export',
              'Automated data validation (Pandera, Great Expectations)',
            ],
          },
          {
            label: 'R Data Stack',
            topics: [
              'Base R',
              'tidyverse (dplyr, tidyr, readr, lubridate, stringr)',
              'data.table',
              'ggplot2',
              'Reproducible reporting (Quarto / R Markdown)',
            ],
          },
          {
            label: 'Programmatic Visualization',
            topics: [
              'Chart selection best practices',
              'Visual perception & annotations',
              'Matplotlib & Seaborn',
              'Plotly',
              'Altair & Bokeh',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–Advanced',
        tierLevel: 4,
        subDomain: 'Business Intelligence (BI) & Semantic Modelling',
        groups: [
          {
            label: 'BI Principles',
            topics: [
              'Executive dashboard layout',
              'Interactive filtering & drill-downs',
              'KPI cards & accessibility',
              'Analytical storytelling for stakeholders',
            ],
          },
          {
            label: 'BI Platforms',
            topics: [
              'Power BI (Power Query, star-schema models, DAX, time intelligence, RLS)',
              'Tableau (extracts, LOD expressions, parameters, actions, stories)',
              'Looker / LookML',
              'Qlik',
              'Apache Superset',
              'Metabase',
              'Grafana',
            ],
          },
          {
            label: 'Semantic Layers',
            topics: [
              'Certified datasets & governed metrics',
              'Power BI semantic models',
              'dbt Semantic Layer',
            ],
          },
        ],
      },
      {
        tier: 'Intermediate–High-End',
        tierLevel: 5,
        subDomain: 'Applied Statistics, Experimentation & Causal Inference',
        groups: [
          {
            label: 'Descriptive & Inferential Statistics',
            topics: [
              'Central tendency, dispersion, skewness & kurtosis',
              'Sampling distributions, standard errors & confidence intervals',
              'Parametric & non-parametric tests (t-tests, ANOVA, chi-square, Mann-Whitney)',
              'Correlation & multiple regression diagnostics',
            ],
          },
          {
            label: 'Resampling & Power',
            topics: [
              'Bootstrapping & permutation tests',
              'Multiple-testing corrections (Bonferroni / FDR)',
              'Power analysis & sample-size estimation',
            ],
          },
          {
            label: 'A/B Testing & Causal Inference',
            topics: [
              'Randomized controlled trials & guardrail metrics',
              'Statistical vs. practical significance (Statsig, GrowthBook)',
              'Confounding variables & DAGs',
              'Propensity score matching',
              'Difference-in-Differences (DiD)',
              'Instrumental Variables (IV)',
              'Regression Discontinuity (DoWhy, EconML, CausalML)',
            ],
          },
        ],
      },
      {
        tier: 'High-End / Production',
        tierLevel: 6,
        subDomain: 'Modern Data Engineering & Advanced Specializations',
        groups: [
          {
            label: 'Warehousing & Lakehouses',
            topics: [
              'OLTP vs. OLAP',
              'Dimensional modeling (star & snowflake schemas, fact/dimension tables, SCDs)',
              'Snowflake, BigQuery & Redshift',
              'Databricks & Microsoft Fabric',
              'Open formats (Parquet, Delta Lake, Apache Iceberg, Apache Hudi)',
            ],
          },
          {
            label: 'Pipelines & Big Data',
            topics: [
              'ETL vs. ELT',
              'Orchestration (Airflow, Prefect, Dagster)',
              'Analytics engineering with dbt (models, tests, snapshots, lineage)',
              'CDC (Debezium)',
              'Distributed processing (Apache Spark / PySpark, DuckDB)',
            ],
          },
          {
            label: 'Specialized Domains',
            topics: [
              'Time-series forecasting (sktime, Darts, Nixtla)',
              'Geospatial Analytics (GeoPandas, PostGIS, QGIS, Kepler.gl)',
              'Product / Web / Marketing Attribution (GA4, Mixpanel, Amplitude)',
              'Prescriptive Optimization (LP/IP, Monte Carlo via OR-Tools, PuLP, Pyomo)',
              'Data Governance & Catalogs (OpenMetadata, DataHub, PII compliance)',
            ],
          },
        ],
      },
    ],
  },
].map(d => ({ ...d, poolTier: 1 }))

export const techDomains = [...techDomainsTier1, ...techDomainsTier2]
