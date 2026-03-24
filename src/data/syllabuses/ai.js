export const aiCourses = [
  {
    title: "Introduction to Artificial Intelligence",
    hours: "40 Hours",
    syllabus: [
      `Module 1: Foundations of AI and Machine Learning (8 Hours)
Session 1: Introduction to AI (4 Hours)
1.	What is AI?
o	Definition, History, and Evolution
o	AI vs. Machine Learning vs. Deep Learning
o	Applications and Impact of AI in Various Industries
2.	AI Problem Solving Techniques
o	Search Algorithms: BFS and DFS
o	Optimization Techniques: Genetic Algorithms, Simulated Annealing
Session 2: Basics of Machine Learning (4 Hours)
1.	Introduction to Machine Learning
o	Supervised vs. Unsupervised Learning
o	Key Concepts: Features, Labels, Training, Testing
2.	Basic Algorithms
o	Linear Regression
o	Logistic Regression
o	Introduction to Model Evaluation Metrics
Module 2: Data Preprocessing and Advanced Feature Engineering (8 Hours)
Session 3: Data Preprocessing Techniques (4 Hours)
1.	Data Cleaning
o	Handling Missing Values: Imputation, Deletion
o	Dealing with Outliers
o	Data Normalization and Standardization
2.	Data Transformation
o	Encoding Categorical Variables: One-Hot Encoding, Label Encoding
o	Data Binning and Discretization
o	Data Augmentation Techniques
Session 4: Feature Engineering and Dimensionality Reduction (4 Hours)
1.	Feature Engineering
o	Feature Selection Techniques: Univariate Selection, RFE, Lasso
o	Feature Extraction: PCA, LDA, t-SNE
2.	Dimensionality Reduction Techniques
o	Principal Component Analysis (PCA)
o	t-SNE and UMAP for Visualization
o	Importance of Dimensionality Reduction in High-Dimensional Data
Module 3: Supervised Learning - In-depth Study (8 Hours)
Session 5: Advanced Supervised Learning Algorithms (4 Hours)
1.	Decision Trees and Ensemble Methods
o	Building Decision Trees: Concepts of Entropy and Information Gain
o	Ensemble Techniques: Bagging, Boosting, and Stacking
o	Random Forests and Gradient Boosting Machines (GBM)
2.	Support Vector Machines (SVM)
o	SVM for Classification: Concepts of Margin and Hyperplanes
o	Kernel Functions: Linear, Polynomial, RBF
o	Hyperparameter Tuning for SVM
Session 6: Specialized Supervised Learning Techniques (4 Hours)
1.	K-Nearest Neighbors (KNN)
o	Understanding KNN Algorithm
o	Applications and Limitations
o	Implementing KNN in Python
2.	Naive Bayes
o	Understanding Bayes’ Theorem and Conditional Probability
o	Gaussian, Multinomial, and Bernoulli Naive Bayes
o	Practical Applications: Text Classification, Spam Detection
Module 4: Neural Networks and Deep Learning (8 Hours)
Session 7: Introduction to Neural Networks (4 Hours)
1.	Basics of Neural Networks
o	Perceptron and Multi-Layer Perceptrons (MLP)
o	Activation Functions: Sigmoid, Tanh, ReLU
o	Forward Propagation and Backpropagation Algorithms
2.	Training Neural Networks
o	Understanding the Learning Rate, Momentum, and Regularization
o	Overfitting and Underfitting: Solutions and Techniques
o	Implementing Simple Neural Networks in TensorFlow/PyTorch
Session 8: Deep Learning and Convolutional Neural Networks (CNNs) (4 Hours)
1.	Deep Neural Networks (DNN)
o	Concept of Depth in Neural Networks
o	Challenges in Training Deep Networks
o	Introduction to Transfer Learning
2.	Convolutional Neural Networks (CNNs)
o	Architecture of CNNs: Convolution, Pooling, and Fully Connected Layers
o	Famous CNN Architectures: LeNet, AlexNet, VGG, ResNet
o	Practical Implementation of CNN for Image Classification
Module 5: Unsupervised Learning, Reinforcement Learning, and AI in Practice (8 Hours)
Session 9: Unsupervised Learning and Clustering Techniques (4 Hours)
1.	Clustering Algorithms
o	K-Means Clustering: Concepts and Applications
o	Hierarchical Clustering: Agglomerative and Divisive Methods
o	DBSCAN: Density-Based Clustering
2.	Anomaly Detection
o	Techniques for Anomaly Detection in Data
o	Applications in Fraud Detection and Network Security
o	Implementing Anomaly Detection Algorithms in Python
Session 10: Reinforcement Learning and Future Trends (4 Hours)
1.	Reinforcement Learning (RL)
o	Key Concepts: Agents, Environment, Actions, Rewards
o	Q-Learning and SARSA Algorithms
o	Introduction to Deep Q-Networks (DQN)
2.	AI in Practice and Emerging Trends
o	Case Studies in AI: Healthcare, Autonomous Vehicles, Finance
o	Ethical Considerations and AI Governance
o	Future Trends: Explainable AI, AI for Social Good, Generative AI (GANs)

`
    ]
  },
  {
    title: "Generative AI Engineering & Applications",
    hours: "50 hours",
    modules: [
      {
        title: "Generative AI Foundations & Prompt Engineering",
        hours: 10,
        description: "Foundations of LLMs, tokenization, prompt design and output control strategies.",
        topics: [
          "Evolution of Generative AI: GPT, LLaMA, Mixtral, SDXL ecosystem",
          "Transformer architecture overview",
          "Tokenization & embeddings (BPE, WordPiece, SentencePiece)",
          "Prompt engineering: zero-shot, few-shot, role-based prompting",
          "Chain-of-thought, self-reflection prompts",
          "Controlling output: temperature, top-k, top-p, repetition penalty",
          "Prompt dataset creation for training"
        ],
        handsOn: "Use multi-provider playgrounds (HuggingFace, Groq, Together.ai); token usage visualization; build a Prompt-AI Chat Explorer app."
      },
      {
        title: "Fine-Tuning Large Language Models",
        hours: 10,
        description: "Select open-source models and apply PEFT/LoRA techniques with proper dataset preparation and evaluation.",
        topics: [
          "Selecting open-source LLMs (LLaMA-3, Mistral-7B, Gemma, Phi-3)",
          "Model loading & inference (Transformers, HF Pipeline, TGI/Ollama)",
          "Dataset cleaning, labeling, safety filtering",
          "Fine-tuning: PEFT, LoRA / Q-LoRA",
          "Optimization: AdamW, LR schedules, gradient clipping",
          "Evaluation metrics: BLEU, ROUGE, perplexity",
          "Hallucination reduction: reranking, search fallback, confidence scoring"
        ],
        handsOn: "Fine-tune a small LLM on a custom domain (FAQ/brochure); build a domain-expert chatbot with hallucination alerts."
      },
      {
        title: "Generating Visual Media with Diffusion Models",
        hours: 10,
        description: "Understand diffusion pipelines, control models and ethical image/video generation workflows.",
        topics: [
          "Diffusion model pipeline: noise schedule, latent reconstruction",
          "Generation parameters: CFG scale, samplers, seeds",
          "Control models: ControlNet, IP-Adapter",
          "Safe & ethical image generation practices",
          "Video generation basics (AnimateDiff)"
        ],
        handsOn: "Local/cloud image generation with Stable Diffusion WebUI or ComfyUI; style-transfer and sketch-to-image workflows; build an AI creative asset portfolio."
      },
      {
        title: "RAG Systems & Multimodal Search",
        hours: 8,
        description: "Build retrieval-augmented architectures and vector search with citation and confidence tracing.",
        topics: [
          "Limitations of standard LLMs and need for retrieval",
          "RAG architecture and flow",
          "Chunking & embedding strategies (recursive, semantic, page-aware)",
          "Vector DBs: FAISS, Chroma",
          "Citation tracing & confidence scoring",
          "CLIP-based multimodal retrieval (text + image)"
        ],
        handsOn: "Upload PDFs → create vector index → implement chat-with-sources; build a research assistant with reference citations."
      },
      {
        title: "AI Agents & Deployment Essentials",
        hours: 8,
        description: "Agent design, memory patterns, basic deployment options and governance considerations.",
        topics: [
          "Tool-using agents: planning and execution loops",
          "Memory types: buffer, summary, vectorstore memory",
          "Task routing, retries and logging",
          "Deployment basics: Streamlit / Gradio, HuggingFace Spaces",
          "Activity logging, API token limits",
          "Governance: prompt filtering, safety scoring, metadata tracking"
        ],
        handsOn: "Build a task-capable AI agent (search, translation, calculator) and deploy it to a local/cloud endpoint."
      },
      {
        title: "Capstone — Unified GenAI Product (integrated)",
        hours: 4,
        description: "Deliver a focused, portfolio-ready GenAI integration demonstrating RAG, LLM fine-tuning and a deployed interface.",
        topics: [
          "Design & scope a unified GenAI product",
          "Integrate LLM + retrieval + multimodal assets",
          "Deploy a minimal UI (Gradio/Streamlit) and document the system",
          "Prepare project deliverables and short demo"
        ],
        handsOn: "Integrate components into a minimal product; deliver a demo, short report, and code repo."
      }
    ]
  },
  {
    title: "Agentic AI Systems & Autonomous Workflow",
    hours: "50 hours",
    modules: [
      {
        title: "Foundations of LLMs & Agentic Systems",
        hours: 8,
        description: "Core principles of generative models and the agent lifecycle: perception, reasoning, memory and action.",
        topics: [
          "Generative AI vs traditional ML",
          "Tokenization, embeddings and attention flow",
          "Agents vs chatbots: capabilities and limits",
          "Agent lifecycle and autonomy loops",
          "Prompt optimization and safety risks",
          "Agent use-cases in industry"
        ],
        handsOn: "Run local inference with Ollama; build structured prompts for task-oriented agent responses; apply safety filters to prompts."
      },
      {
        title: "Python for Agent Development & Data Handling",
        hours: 10,
        description: "Programming foundations for building agents: data handling, embeddings, and local RAG pipelines.",
        topics: [
          "Python scripting: control flow, functions, modules",
          "Working with text, token counts and embeddings",
          "Vector DB basics: FAISS and Chroma",
          "File system and API integration patterns",
          "Intro to RAG: chunking, embedding, retrieval"
        ],
        handsOn: "Build a document-aware Q&A system using a local LLM + vector store; implement chunking and similarity search; produce sample query reports."
      },
      {
        title: "Building Autonomous Agents with LangChain",
        hours: 10,
        description: "Design tool-using and reasoning agents, implement memory, and orchestrate multi-step plans.",
        topics: [
          "Agent classes: tool-use, RAG, reasoning agents",
          "Memory strategies: conversational & persistent",
          "Task planning and chain-of-thought patterns",
          "Integrating search, file ops and DBs",
          "Evaluation: action scoring and retry policies"
        ],
        handsOn: "Create a File-Management Agent with LangChain that autonomously retrieves, analyses and summarizes documents; log decisions and retries."
      },
      {
        title: "Multi-Agent Collaboration Systems",
        hours: 12,
        description: "Build coordinated multi-agent systems with role specialization, negotiation, and fault recovery.",
        topics: [
          "Multi-agent architectures and workflow graphs",
          "Role specialization: Researcher, Planner, Executor",
          "Inter-agent communication and negotiation",
          "Task decomposition and orchestration patterns",
          "Debugging and failure recovery strategies"
        ],
        handsOn: "Implement a 3-agent Research Assistant (gatherer → critic → synthesizer) using LangGraph/CrewAI; implement consensus & confidence scoring."
      },
      {
        title: "Deployment, Monitoring & Governance",
        hours: 4,
        description: "Operationalize agents with deployment, observability, and governance controls for safe automation.",
        topics: [
          "Local deployment strategies and container basics",
          "Audit logs, observability and behavior tracing",
          "Hallucination mitigation and model fallbacks",
          "Access control, sandboxing and human-override"
        ],
        handsOn: "Deploy an agent UI with Streamlit/Gradio; add audit logging, permission gates and a simple governance rule set."
      },
      {
        title: "Capstone — Autonomous Task Execution System",
        hours: 6,
        description: "Deliver an integrated multi-agent system that executes a real-world workflow with governance and monitoring.",
        topics: [
          "Project scoping and architecture mapping",
          "Integrating LLM + RAG + tools + multi-agent flow",
          "Deployment & safety validation",
          "Demo preparation and reporting"
        ],
        handsOn: "Build and demo a working multi-agent automation (one chosen track), submit architecture doc, governance report, and a short demo video."
      }
    ]
  },

  {
    title: "Multimodal AI Systems Development",
    hours: "30 Hours",
    syllabus: [
      `Module 1: Evolution of Multimodal Intelligence
Approx. 5 hours
Foundations of multimodal AI and the evolution from single-modality machine learning systems to unified perception models.
•	AI evolution: symbolic AI → ML → deep learning → generative AI
•	Limitations of unimodal AI systems
•	Multimodal learning principles
•	Cross-modal representation learning
•	Embeddings across text, image and audio
•	Industry applications of multimodal intelligence
________________________________________
Module 2: Data Processing for Multimodal Systems
Approx. 6 hours
Preparing heterogeneous datasets and creating aligned feature representations.
•	Text preprocessing and embeddings
•	Image feature extraction pipelines
•	Audio and video feature representations
•	Dataset alignment across modalities
•	Feature fusion strategies: early vs late fusion
•	Handling modality imbalance and noise
________________________________________
Module 3: Multimodal Model Architectures
Approx. 7 hours
Understanding architectures that integrate perception across modalities.
•	Vision-language model architectures
•	Multimodal transformers
•	Cross-attention mechanisms
•	Representation alignment techniques
•	Image-text reasoning workflows
•	Video understanding pipelines
________________________________________
Module 4: Building Multimodal Applications
Approx. 6 hours
Designing AI applications that integrate perception across multiple inputs.
•	Image captioning systems
•	Visual question answering pipelines
•	Multimodal search systems
•	Document AI and information extraction
•	Multimodal assistants
________________________________________
Module 5: Optimization & Deployment
Approx. 3 hours
Operationalizing multimodal AI systems for production.
•	Multimodal model optimization
•	Latency and compute considerations
•	Data scaling challenges
•	Deployment architectures
________________________________________
Module 6: Capstone — Multimodal Intelligence Application
Approx. 3 hours
Deliver an AI system that processes and reasons across multiple modalities.
•	Project architecture design
•	Integration of multimodal pipelines
•	Testing and evaluation
•	Final system demonstration
________________________________________
Capstone / Final Project
Multimodal Intelligence System capable of analyzing and generating insights from combined text and image or audio inputs.`
    ]
  },
  {
    title: "Edge AI Engineering",
    hours: "30 Hours",
    syllabus: [
      `Module 1: Foundations of Edge Intelligence
Approx. 5 hours
Understanding the shift from centralized AI systems to distributed edge intelligence.
•	AI evolution: cloud AI to edge AI
•	Edge computing architectures
•	Real-time inference systems
•	Edge AI vs cloud AI
•	Industry applications of edge intelligence
________________________________________
Module 2: Data Pipelines for Edge Systems
Approx. 6 hours
Designing data pipelines optimized for edge environments.
•	Sensor data ingestion pipelines
•	Real-time streaming architectures
•	Edge data preprocessing techniques
•	Efficient data storage strategies
•	Handling device constraints
________________________________________
Module 3: Model Optimization for Edge Deployment
Approx. 7 hours
Preparing AI models to run efficiently on constrained hardware.
•	Model compression techniques
•	Quantization and pruning
•	Lightweight neural network design
•	Hardware-aware model optimization
•	TinyML concepts
________________________________________
Module 4: Edge AI Development Frameworks
Approx. 6 hours
Building AI inference systems for edge environments.
•	Edge AI development frameworks
•	Edge inference pipelines
•	IoT device integration
•	Sensor-based AI systems
•	Real-time analytics
________________________________________
Module 5: Security & Reliability
Approx. 3 hours
Ensuring secure and reliable edge AI systems.
•	Edge device security models
•	Model integrity protection
•	Fault tolerance strategies
•	Distributed system reliability
________________________________________
Module 6: Capstone — Edge Intelligence System
Approx. 3 hours
Develop an edge AI system capable of real-time inference.
•	Edge system architecture design
•	Device integration and testing
•	Performance optimization
•	Deployment demonstration
________________________________________
Capstone / Final Project
Edge AI Analytics System capable of performing real-time inference on device-generated data streams.`
    ]
  },
  {
    title: "Autonomous Intelligent Systems",
    hours: "30 Hours",
    syllabus: [
      `Module 1: Foundations of Autonomous Intelligence
Approx. 5 hours
Understanding the principles behind self-operating AI systems.
•	Evolution of autonomous systems
•	Autonomy levels in AI systems
•	Perception-planning-action loops
•	Decision-making frameworks
•	Real-world autonomous AI applications
________________________________________
Module 2: Environmental Perception
Approx. 6 hours
Building systems that interpret complex environments.
•	Sensor-based perception systems
•	Computer vision for environment understanding
•	Spatial representation models
•	Situational awareness techniques
________________________________________
Module 3: Planning & Decision Algorithms
Approx. 7 hours
Designing algorithms that enable autonomous decision making.
•	Planning algorithms for AI systems
•	Reinforcement learning fundamentals
•	Path planning strategies
•	Adaptive decision models
________________________________________
Module 4: Multi-System Coordination
Approx. 6 hours
Enabling collaboration among multiple autonomous systems.
•	Distributed AI architectures
•	Multi-agent coordination models
•	Task allocation strategies
•	Autonomous workflow orchestration
________________________________________
Module 5: Safety & Reliability
Approx. 3 hours
Ensuring robust and safe autonomous operations.
•	Risk assessment frameworks
•	Fail-safe mechanisms
•	Reliability engineering
________________________________________
Module 6: Capstone — Autonomous AI System
Approx. 3 hours
Develop an intelligent system capable of independent perception and decision-making.
•	System architecture design
•	Integration of perception and planning modules
•	Performance evaluation
•	Final system demonstration
________________________________________
Capstone / Final Project
Autonomous Intelligent System capable of perception, reasoning and adaptive decision-making.`
    ]
  },
  {
    title: "AI Systems Architecture & LLMOps",
    hours: "30 Hours",
    syllabus: [
      `Module 1: Evolution of AI Systems Architecture
Approx. 5 hours
Understanding how modern AI infrastructure evolved.
•	Evolution of AI systems architecture
•	From ML pipelines to LLM systems
•	AI infrastructure components
•	Model lifecycle management
________________________________________
Module 2: LLM Pipelines & RAG Systems
Approx. 6 hours
Designing scalable LLM workflows.
•	LLM pipeline architecture
•	Retrieval-augmented generation systems
•	Embeddings and vector databases
•	Data ingestion pipelines
________________________________________
Module 3: AI Infrastructure & Deployment
Approx. 7 hours
Deploying AI systems for production environments.
•	Model serving architectures
•	Containerized AI deployment
•	Distributed AI systems
•	API-based AI services
________________________________________
Module 4: Monitoring & Observability
Approx. 6 hours
Ensuring performance and reliability of AI systems.
•	Model performance monitoring
•	Observability and telemetry
•	Logging and debugging pipelines
•	Performance optimization strategies
________________________________________
Module 5: AI Governance & Security
Approx. 3 hours
Managing responsible AI deployment.
•	Model versioning strategies
•	Data governance frameworks
•	Security and access control
________________________________________
Module 6: Capstone — Production AI System
Approx. 3 hours
Build and deploy a production-ready AI pipeline.
•	End-to-end AI system architecture
•	Model deployment workflow
•	Monitoring and evaluation
•	Final demonstration
________________________________________
Capstone / Final Project
Production AI Pipeline integrating model deployment, monitoring and scalable inference architecture.`
    ]
  }
];
