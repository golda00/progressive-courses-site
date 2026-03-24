export const btechCourses = [
  {
    title: "Full Stack Web Development Accelerator (MERN Focus)",
    hours: "50 hours",
    modules: [
      {
        title: "Modern Web Development & JavaScript Essentials",
        hours: 8,
        description: "Foundational web concepts and modern JavaScript for building responsive frontends and client-server interaction.",
        topics: [
          "Client-server architecture and REST principles",
          "HTML5 & CSS3 responsive UI fundamentals",
          "Modern JavaScript (ES6+): arrow functions, modules, promises, async/await",
          "DOM manipulation, event handling",
          "API consumption from frontend"
        ],
        handsOn: "Build a responsive product listing page that fetches data from a public API using fetch/async patterns. Deliverable: interactive UI with pagination/filtering."
      },
      {
        title: "Backend Engineering with Node.js & Express.js",
        hours: 10,
        description: "Server-side application development, secure REST APIs, middleware, authentication and file handling.",
        topics: [
          "Node.js fundamentals and npm",
          "Building REST APIs with Express.js",
          "Middleware, routing, validation (Joi/Zod)",
          "Error handling patterns and security headers",
          "JWT-based authentication & authorization",
          "File uploads and static asset handling"
        ],
        handsOn: "Develop a secure CRUD API for users and products with protected routes, validation, and JWT auth. Deliverable: Postman collection demonstrating endpoints and auth flows."
      },
      {
        title: "MongoDB Atlas & Data Modeling",
        hours: 8,
        description: "Database modelling, Mongoose integration and cloud database best practices for scalable apps.",
        topics: [
          "NoSQL vs SQL concepts",
          "MongoDB Atlas setup and connection",
          "Schema design & indexing strategies",
          "CRUD with Mongoose ODM",
          "Aggregation pipelines and performance",
          "Database security: env vars, roles"
        ],
        handsOn: "Integrate backend with MongoDB Atlas, implement schema, aggregation queries, and filtered search/sort. Deliverable: sample queries and performance notes."
      },
      {
        title: "Frontend Development with React.js",
        hours: 10,
        description: "Component-driven UI, routing, secure state handling and integration with backend APIs.",
        topics: [
          "React components, props, state and hooks",
          "React Router for multi-page apps",
          "Form handling and input validation",
          "Global state using Context API",
          "API consumption and dynamic rendering",
          "Component optimization and memoization"
        ],
        handsOn: "Build a user dashboard with login, protected routes, forms and dynamic data rendering from the API. Deliverable: functional SPA with auth flows and error handling."
      },
      {
        title: "Application Deployment & Cloud-Ready Architecture",
        hours: 6,
        description: "Prepare production builds, configure environment separation, and deploy frontend and backend to cloud services with basic CI.",
        topics: [
          "Production build optimization (Vite)",
          "Environment variables & config separation",
          "Deploy backend on Railway/Render and frontend on Vercel",
          "Securely connecting components and DB",
          "Intro to CI with GitHub Actions",
          "Real-time logs and basic monitoring"
        ],
        handsOn: "Deploy the full MERN app: backend (Railway/Render), frontend (Vercel), connect MongoDB Atlas, and add a simple GitHub Actions workflow. Deliverable: public URL and deployment docs."
      },
      {
        title: "Capstone — Full-Stack Productivity App (MERN + Cloud)",
        hours: 8,
        description: "End-to-end project integrating authentication, CRUD APIs, realtime updates and cloud deployment.",
        topics: [
          "Project scoping and architecture decisions",
          "Auth flows, data modeling and UI/UX choices",
          "Realtime updates (polling or lightweight sync)",
          "Deployment and monitoring strategy",
          "Security & performance considerations"
        ],
        handsOn: "Build and deploy a Smart Task & Collaboration Manager with JWT auth, CRUD, basic real-time updates, and cloud DB integration. Deliverable: GitHub repo, deployed URL, architectural report and demo presentation."
      }
    ]
  },

  {
    title: "Advanced Full Stack with Next.js & Spring Boot",
    hours: "48 Hours",
    syllabus: [`Module 1 – Web Architecture & Modern JavaScript Foundations
Duration: ~6 Hours
•	Client–server architecture and REST API concepts
•	Full stack application workflow
•	HTML5 structure and responsive UI fundamentals
•	Bootstrap layout and UI components
•	Modern JavaScript(ES6 +) essentials
Promises and async / await
•	Consuming APIs from frontend
Project Progress
•	Project setup and base UI structure
________________________________________
Module 2 – Scalable Frontend Development with Next.js
Duration: ~12 Hours
•	Next.js framework architecture and setup
•	Project structure and routing system
•	Component - based UI development
•	Client - side data fetching
•	Form handling and validation
•	Authentication UI and protected routes
•	Error handling and loading states
•	Responsive interface design
Project Progress
•	Development of core application frontend
________________________________________
Module 3 – Enterprise Backend Development with Spring Boot
Duration: ~12 Hours
•	Spring Boot fundamentals and project setup
•	REST API development
•	Controller–Service–Repository architecture
•	Dependency Injection and configuration
•	DTOs and request validation
•	Global exception handling
•	Logging and backend debugging
Project Progress
•	Backend services for application features
________________________________________
Module 4 – Database Engineering with PostgreSQL
Duration: ~6 Hours
•	Relational database fundamentals
•	PostgreSQL configuration and setup
•	Entity modelling and schema design
•	JPA / Hibernate ORM integration
•	CRUD operations and data persistence
•	API testing using Postman
Project Progress
•	Database integration with backend services
________________________________________
Module 5 – AI Feature Integration in Web Applications
Duration: ~4 Hours
•	AI - enabled application architecture
•	Prompt design fundamentals
•	Integrating AI APIs through backend services
•	Processing AI responses in the frontend
•	Designing intelligent application features
Project Progress
•	AI functionality integrated into the system
________________________________________
Module 6 – Application Security, Version Control & Deployment
Duration: ~4 Hours
•	JWT - based authentication implementation
•	Role - based access control concepts
•	Secure API practices
•	Version control using Git and GitHub
•	Environment configuration for deployment
•	Application deployment
Project Progress
•	Production - ready application deployment
________________________________________
Module 7 – Capstone Project: AI - Enabled Full Stack Application
Duration: ~4 Hours
Development and deployment of a complete AI - enabled full stack system including:
•	Next.js frontend
•	Spring Boot backend APIs
•	PostgreSQL database integration
•	Secure authentication using JWT
•	AI - powered application feature
•	API testing with Postman
•	Git - based version control
•	Production deployment`
    ]
  },
  {
    title: "Generative AI & LLM Engineering",
    hours: "40 Hours",
    syllabus: [
      `Module 1: Foundations of Generative AI & Large Language Models
Approx. 5 Hours
•	Evolution of Artificial Intelligence, Machine Learning and Generative AI
•	Fundamentals of Large Language Models(LLMs)
•	Tokens, embeddings and transformer architecture(conceptual overview)
•	Overview of modern LLM ecosystems and APIs
•	Responsible AI practices and limitations of LLM systems
________________________________________
Module 2: Python & API Integration for AI Applications
Approx. 5 Hours
•	Python refresher for AI development
•	Working with text data and JSON structures
•	API integration for LLM services
•	Environment setup and dependency management
•	Handling responses and building simple AI utilities
  ________________________________________
Module 3: Prompt Engineering & LLM Application Design
  Approx. 6 Hours
•	Prompt engineering techniques and best practices
•	Zero - shot, one - shot and few - shot prompting
•	Prompt templates and structured outputs
•	Multi - step prompt chaining and reasoning workflows
•	Introduction to LangChain framework
  ________________________________________
Module 4: Retrieval Augmented Generation(RAG) with Vector Databases
  Approx. 6 Hours
•	Embeddings and semantic similarity concepts
•	Introduction to vector databases and retrieval systems
•	Document indexing and chunking strategies
•	Recursive character splitting vs semantic chunking
•	Implementing RAG pipelines using LangChain
•	Vector storage and similarity search using ChromaDB
  ________________________________________
Module 5: LLM Workflows & Agent Orchestration with LangGraph
Approx. 6 Hours
•	Designing multi - step AI workflows and reasoning pipelines
•	LangGraph architecture and workflow modeling
•	Stateful agents and branching logic
•	Tool calling and external API execution within LangGraph nodes
•	Context management and conversation memory
  ________________________________________
Module 6: Building Interactive AI Applications with Streamlit
Approx. 6 Hours
•	Streamlit framework for AI application development
•	Designing interactive interfaces for AI systems
•	Integrating LLM pipelines into web applications
•	File uploads and document interaction
•	Displaying responses, logs and outputs in UI
  ________________________________________
Module 7: Deployment, Evaluation & Capstone Project
  Approx. 6 Hours
•	Structuring production - ready AI applications
•	Version control and project management using GitHub
•	Deploying AI applications using Streamlit Cloud
•	Debugging and performance considerations
•	Basic evaluation using RAGAS or LLM-as - a - Judge techniques
  ________________________________________
AI Knowledge Assistant
Students will build a complete Generative AI application that:
•	Processes and indexes documents
•	Generates embeddings and stores them in ChromaDB
•	Implements Retrieval Augmented Generation(RAG) pipelines
•	Uses LangGraph workflows with tool execution
•	Provides an interactive chat interface using Streamlit
•	Deploys the application using GitHub and Streamlit Cloud`
    ]
  },
  {
    title: "Flutter Mobile App Development with AI Integration",
    hours: "48 Hours",
    syllabus: [
      `Module 1: Introduction to Mobile Development & Flutter
4 Hours
Topics:
•	Overview of mobile application development
•	Introduction to Flutter framework
•	Flutter architecture and project structure
•	Widgets and reactive UI concepts
•	Creating the first Flutter application
Hands - on:
        Create a simple UI application.
          ________________________________________
Module 2: Dart Programming Fundamentals
6 Hours 
Topics:
•	Introduction to Dart
•	Variables, data types and control flow
•	Functions and object - oriented programming
•	Working with Dart libraries and packages
•	Debugging basic Dart programs
  Hands - on:
Build small Dart programs and debug them.
    ________________________________________
Module 3: UI Design, Layout & Navigation
  8 Hours
  Topics:
•	Core widgets and UI components
•	Layout systems(Row, Column, Stack, Grid)
•	Responsive design principles
•	Routing and navigation between screens
•	Forms and user input handling
  Hands - on:
Build a multi - screen Flutter application.
    ________________________________________
Module 4: State Management & App Architecture
  6 Hours
  Topics:
•	Stateless vs Stateful widgets
•	State management concepts in Flutter
•	State management using Provider
•	Managing asynchronous API data
•	Structuring scalable mobile applications
  Hands - on:
Implement state management in an app.
    ________________________________________
Module 5: Backend Integration & Plugins
  6 Hours
  Topics:
•	REST API concepts for mobile apps
•	Fetching and sending data via HTTP
•	JSON parsing and response handling
•	Using Flutter plugins
•	Accessing device features through plugins
  Hands - on:
Connect the app to an external API.
    ________________________________________
Module 6: AI Integration in Mobile Applications
  6 Hours
  Topics:
•	Introduction to AI APIs and LLM services
•	Integrating AI APIs into Flutter applications
•	Prompt design for mobile interactions
•	Handling AI responses in UI
•	Secure API configuration using environment variables
  Hands - on:
Build an AI chatbot feature inside the mobile app.
    ________________________________________
Module 7: Testing, Optimization & Deployment
  6 Hours
  Topics:
•	Debugging Flutter applications
•	Performance optimization techniques
•	Preparing production builds
•	Generating Android APK
•	Version control using GitHub
  ________________________________________
  Project
  6 Hours
Students will develop a complete AI - powered mobile application integrating UI, APIs and deployment.
Example Capstone Project:
AI Study Assistant Mobile App
  Features:
•	AI - powered chat interface
•	Generate summaries and explanations
•	Multi - screen navigation
•	API integration
•	Conversation history management
•	Deployment as Android APK`
    ]
  },
  {
    title: "React Native Mobile App Development with AI Integration",
    hours: "48 Hours",
    syllabus: [
      `Module 1 — Mobile Development & React Native Fundamentals
Approx. 5 Hours
Topics
•	Overview of mobile application development
•	Challenges with traditional native development
•	Introduction to React Native
•	React Native architecture overview
•	Expo ecosystem and development workflow
•	Project structure overview
•	Introduction to Git and version control
•	Creating the first mobile application using Expo
  Hands - on
Run and modify a starter React Native application.
    Outcome
Students successfully set up the development environment and run their first mobile app.
    ________________________________________
Module 2 — TypeScript & React Fundamentals
  Approx. 7 Hours
  Topics
•	Modern TypeScript basics
•	Variables, types and interfaces
•	Functional components
•	JSX syntax
•	Props and component communication
•	Handling user events
•	React Hooks
o	useState
o	useEffect
•	Understanding component lifecycle concepts
  Hands - on
Build reusable typed React components.
    Outcome
Students understand how modern React applications are structured using TypeScript.
    ________________________________________
Module 3 — UI Development & Navigation
  Approx. 8 Hours
  Topics
•	Core React Native components
    (View, Text, Image, ScrollView)
•	Layout systems and responsive UI
•	Styling with StyleSheet
•	Forms and user input handling
•	Navigation using React Navigation
•	Stack navigation
•	Tab navigation
•	Screen composition and reusable UI patterns
Important Concept — Flexbox Bridge
Understanding the difference between web CSS Flexbox and React Native layout system, especially:
•	Default flex - direction in React Native is column, unlike web CSS where it is row
•	Layout adjustments for mobile UI
This helps students transition smoothly from web CSS to mobile layouts.
Mini Project
Build a multi - screen product catalog UI.
    Outcome
Students can design responsive mobile screens and implement navigation.
    ________________________________________
Module 4 — State Management & Application Architecture
  Approx. 6 Hours
  Topics
•	Component state vs global state
•	Context API basics
•	Scalable state management using Zustand
•	Handling asynchronous state updates
•	Application folder structure
•	Layered architecture concepts
o	UI layer
o	state / store layer
o	services / API layer
•	Introduction to component testing concepts
  Hands - on
Implement centralized state management for a mobile app.
    Outcome
Students understand how real mobile apps organize UI, logic and services.
    ________________________________________
Module 5 — APIs, Persistence & Data Handling
  Approx. 6 Hours
  Topics
•	REST API communication
•	Fetching external data
•	Handling loading and error states
•	Authentication basics
•	Local data persistence using AsyncStorage
•	Managing user sessions
•	Data caching strategies
Mini Exercise
Build a data - driven screen using an external API.
    Outcome
Students create dynamic mobile screens using real data sources.
    ________________________________________
Module 6 — AI Integration in Mobile Apps
  Approx. 6 Hours
  Topics
•	Overview of AI APIs for mobile applications
•	Integrating AI APIs into React Native apps
•	Prompt design for mobile user experience
•	Handling and formatting AI responses in UI
•	Secure API configuration using.env environment variables
•	Protecting API keys and configuration files
•	Managing API usage limits and request costs
•	Introduction to on - device AI concepts
    (basic overview of TensorFlow Lite)
  Practical
Build an AI chatbot feature integrated into the mobile application.
    Outcome
Students integrate AI capabilities into real mobile applications securely.
    ________________________________________
Module 7 — Device Features, Testing & Deployment
  Approx. 6 Hours
  Topics
•	Accessing device camera
•	Accessing device location
•	Permissions handling
•	Introduction to component testing
•	Debugging React Native applications
•	Performance optimization basics
•	Building Android APK using Expo
•	Publishing projects to GitHub
  Outcome
Students generate a deployable mobile application build.
    ________________________________________
Capstone Project — Smart Inventory Manager
  Approx. 6 Hours
Students develop a production - style AI mobile application integrating UI, APIs and AI services.
    Features
•	Camera - based item capture
•	AI - generated product descriptions
•	AI suggestions for stock management
•	Multi - screen navigation
•	Persistent storage using AsyncStorage
•	Global state management using Zustand
•	Secure AI API integration
•	Mobile UI built with React Native
•	Deployment as Android APK
•	GitHub project repository submission
  Outcome
Students deliver a complete AI - powered mobile application ready for demonstration and portfolio use.`
    ]
  },
  {
    title: "Intelligent Robotics using Simulation, IoT and Edge AI",
    hours: "48 Hours",
    syllabus: [
      `Module 1 — Robotics Fundamentals & System Architecture
Duration: 4 Hours
Topics	
•	What is robotics ?
•	Components of a robotic system
•	Sensors and actuators
•	Mobile robots vs industrial robots
•	Concept of a Digital Twin
Examples from industry such as
•	Amazon Robotics
Learning outcome
Students understand how a complete robotic system works.
          ________________________________________
Module 2 — Python Programming for Robot Controllers
Duration: 8 Hours
  Tools
•	Python
•	Visual Studio Code
  Topics
•	Python basics
•	functions and modules
•	data structures
•	Object - Oriented Programming
•	classes and inheritance
•	structure of robot controller programs
  Hands - on
•	writing simple robot control scripts
•	creating a class-based controller
Learning outcome
Students can develop basic robot control programs.
    ________________________________________
Module 3 — Robot Simulation and Navigation
  Duration: 10 Hours
  Tool
•	Webots
  Topics
•	robotics simulation environments
•	robot models and controllers
•	sensors in simulation
•	differential drive robots
•	obstacle avoidance
•	basic navigation logic
  Hands - on activities
•	build a mobile robot
•	implement obstacle detection
•	simple maze navigation
Learning outcome
Students can simulate and control robot movement.
    ________________________________________
Module 4 — IoT Communication for Robots
Duration: 6 Hours
  Tools
•	Mosquitto MQTT
•	Node - RED
  Topics
•	basics of IoT systems
•	MQTT publish–subscribe communication
•	telemetry and control messages
•	robot monitoring dashboards
  Hands - on activities
•	robot sends sensor data using MQTT
•	create live dashboard in Node - RED
Learning outcome
Students understand robot communication with external systems.
    ________________________________________
Module 5 — Computer Vision for Robotics
Duration: 8 Hours
  Tool
•	OpenCV
  Topics
•	camera data handling
•	image processing basics
•	color detection
•	object tracking concepts
  Hands - on activities
•	capture camera frames from robot
•	detect colored objects
•	implement follow - the - object behavior
Learning outcome
Students understand robot perception and vision processing.
    ________________________________________
Module 6 — Edge AI for Robot Intelligence
Duration: 4 Hours
  Tool
•	TensorFlow Lite
  Topics
•	introduction to AI inference
•	edge AI concepts
•	lightweight neural network models
•	basic model deployment
  Hands - on activities
•	run object classification model
•	integrate AI with robot camera
Learning outcome
Students understand how AI helps robots make decisions.
    ________________________________________
Module 7 — System Integration
  Duration: 2 Hours
  Topics
Connecting the entire pipeline:
Robot Simulation
→ Camera Data
→ Computer Vision
→ AI Model
→ MQTT Communication
→ Dashboard
Learning outcome
Students understand complete robotics system architecture.
    ________________________________________
Capstone Project
Digital Twin Warehouse Robot
  Duration: 2 Hours Guidance + Practice Time
Students build a simulated warehouse robot that:
•	navigates warehouse aisles
•	detects packages using vision
•	reports robot status via MQTT
•	displays robot data on dashboard
Tools used
•	Webots
•	Node - RED
•	OpenCV
•	TensorFlow Lite
  Deliverables
•	working simulation
•	GitHub repository`
    ]
  },
  {
    title: "AI-Assisted Web3 &Blockchain Application Development",
    hours: "40 Hours",
    syllabus: [
      `Prerequisites
•	Basic programming knowledge(JavaScript or Python recommended)
•	Basic understanding of web applications
•	No prior blockchain or machine learning experience required

Module 1: Blockchain Foundations
Duration: 6 Hours
Learning Objectives
•	Understand blockchain architecture
•	Explain decentralized networks and trustless systems
•	Identify core cryptographic mechanisms used in blockchain
Topics Covered
•	Introduction to blockchain technology
•	Distributed ledgers and decentralization
•	Peer - to - peer networks
•	Blockchain transaction lifecycle
Cryptographic Concepts
•	Hashing algorithms
•	Digital signatures
•	Public and private key cryptography
•	Merkle Trees
Platforms Introduced
•	Ethereum
Activity
Simulating blockchain transactions and understanding wallet addresses.
          ________________________________________
Module 2: Smart Contract Development
Duration: 8 Hours
Learning Objectives
•	Develop blockchain logic using smart contracts
•	Understand the Ethereum execution environment
•	Implement secure smart contract patterns
Topics Covered
•	Smart contract architecture
•	Ethereum Virtual Machine basics
•	Smart contract lifecycle
Programming Language
Using:
•	Solidity
Development Framework
Hands - on development using:
•	Hardhat
Lab Activities
•	Writing a basic smart contract
•	Creating a simple token or voting contract
•	Deploying contracts to test networks
Assignment
Build a simple decentralized voting smart contract.
          ________________________________________
Module 3: Web3 Application Development
Duration: 7 Hours
Learning Objectives
•	Build decentralized applications that interact with blockchain
•	Connect frontend applications to smart contracts
•	Implement wallet - based authentication
Topics Covered
•	Decentralized application architecture
•	Frontend - smart contract communication
•	Blockchain transaction handling
Web3 Libraries
Applications are developed using:
•	ethers.js
Wallet Integration
  Using:
•	MetaMask
Lab Activities
•	Building a simple Web3 interface
•	Displaying blockchain data on the frontend
•	Sending transactions from a web application
  ________________________________________
Module 4: AI Tools for Developers
Duration: 6 Hours
Learning Objectives
•	Use AI tools to enhance applications
•	Implement AI assistants within applications
•	Integrate AI services with Web3 systems
Topics Covered
•	Overview of generative AI for developers
•	Prompt engineering fundamentals
•	AI - powered automation
  Open - Source AI Tools
Students will explore:
•	LangChain
•	Hugging Face Transformers
Lab Activities
•	Building an AI chatbot interface
•	Integrating AI responses within a decentralized application
  ________________________________________
Module 5: Decentralized Storage and Security
  Duration: 5 Hours
Learning Objectives
•	Understand decentralized storage architecture
•	Store and retrieve data outside the blockchain
•	Identify common smart contract vulnerabilities
Topics Covered
Decentralized Storage
  Using:
•	IPFS
Security Concepts
•	Reentrancy attacks
•	Access control vulnerabilities
•	Transaction manipulation risks
Security Tools
Students explore:
•	Slither
Lab Activities
•	Uploading and retrieving files using IPFS
•	Running security checks on smart contracts
  ________________________________________
Module 6: Capstone Project
  Duration: 4 Hours
  AI - Assisted Decentralized Credential Verification System
Project Overview
Students build a decentralized application that uses AI to verify and explain digital credentials stored on blockchain infrastructure.
Project Components
Smart Contract
•	Credential verification logic
•	Role - based access control
  Storage
•	Certificate storage using IPFS
AI Component
•	AI assistant that validates or explains credentials
Web3 Interface
•	Wallet authentication using MetaMask
  Deliverables
•	Deployed smart contract
•	Functional Web3 interface
•	Source code repository
•	Short documentation report`
    ]
  }

  // INSTRUCTION FOR USER: Add any additional courses and their syllabuses below.
];
