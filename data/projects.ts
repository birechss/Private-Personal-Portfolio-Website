export interface Project {
  id: number
  title: string
  description: string[]
  image: string
  imageAlt: string
  liveUrl?: string
  githubUrl?: string
  tags: string[]
  gradient: string
}

export const projectsData: Project[] = [
{
  id: 1,
  title: "MLP Hyperparameter Optimisation on EuroSAT",
  description: [
    "A data mining and machine learning project focused on analysing how key MLP hyperparameters affect classification performance on the EuroSAT RGB remote-sensing dataset. :contentReference[oaicite:0]{index=0}",
    "The project was designed to move beyond black-box tuning by manually testing hyperparameters independently, making it easier to understand their impact on convergence, generalisation, and model stability. :contentReference[oaicite:1]{index=1}",
    "It includes image preprocessing, feature standardisation, MLP-based supervised learning, early stopping, epoch-wise performance tracking, and analysis of regularisation strength, batch size, optimisers, activation functions, and hidden layer configurations. :contentReference[oaicite:2]{index=2}",
    "What makes it interesting is that it combines performance evaluation with deeper inspection of model behaviour, including loss dynamics, parameter norms, cross-validation comparisons, and dimensionality reduction using Locally Linear Embedding. :contentReference[oaicite:3]{index=3}"
  ],
  image: "/images/EuroSat.png",
  imageAlt: "MLP hyperparameter optimisation project preview",
  liveUrl: "https://github.com/shirleenbirech-ops/mlp-hyperparameter-optimization-eurosat",
  githubUrl: "https://github.com/shirleenbirech-ops/mlp-hyperparameter-optimization-eurosat",
  tags: ["Python", "Scikit-learn", "Data Mining", "Machine Learning", "MLP", "EuroSAT"],
  gradient: "from-emerald-500 to-cyan-500"
},
  {
    id: 2,
    title: "Timesheet Management System",
    description: [
      "A full-stack timesheet management system supporting structured time tracking, leave management, and performance analytics within a team-based organisation",
    "Built with Django REST Framework for the backend API and a React + Vite frontend, with SQLite for development storage",
    "Implemented Role-Based Access Control (RBAC) with distinct dashboards and protected API endpoints for Team Members and Managers",
    "Supports weekly timesheet submission, manager approval/rejection workflows, leave request validation, and performance analytics derived from approved timesheet data"
      
    ],
    image: "/images/MLPImage.png",
    imageAlt: "Timesheet management system project preview",
    liveUrl: "https://github.com/shirleenbirech-ops/django-react-timesheet",
    githubUrl: "https://github.com/shirleenbirech-ops/django-react-timesheet",
    tags: ["Django", "React", "REST API", "Python", "Vite", "RBAC"],
    gradient: "from-cyan-500 to-blue-500"
  },

  {
    id: 3,
    title: "Segemented Enterpise Network Design",
    description: [
    "Designed and implemented a logically segmented enterprise network for a fictional 160-host architectural firm across five departments, using a three-tier hierarchical topology (edge, distribution, and access layers) in Cisco Packet Tracer",
    "Built with Cisco 2911 routers and 2950 switches, using OSPF for dynamic routing, VLSM for efficient IP addressing, a centralised DHCP server, and WPA2-PSK secured wireless access points per department",
    "Implemented a defence-in-depth security model including Zone-Based Firewalls (ZBF) separating Inside, DMZ, and Outside zones, departmental ACLs for inter-departmental access control, AAA authentication, and device hardening across all routers",
    "Deepened practical understanding of enterprise network architecture, security segmentation, and Cisco IOS configuration — bridging theoretical networking concepts with real-world infrastructure design"
  ],
    image: "/images/NetworkImage.png",
    imageAlt: "Project 3 preview image",
    liveUrl: "https://github.com/birechss/packet-tracer-enterprise-network",
    githubUrl: "https://github.com/yourusername/project-3",
    tags:["Cisco Packet Tracer", "Networking", "OSPF", "Cybersecurity", "ZBF", "ACL", "DHCP"],
    gradient: "from-pink-500 to-rose-500"
  },
  {
  id: 4,
  title: "Cyber Risk Audit and Compliance Assessment",
  description: [
    "Conducted a cyber risk audit for a simulated UK vehicle manufacturer operating robotics, IoT gateways, smart cameras, EV charging infrastructure, telematics devices and in-vehicle infotainment systems",
    "Used IEC 62443 as the primary OT cyber risk framework, with ISO/IEC 27001, NIST CSF and NIST SP 800-82 used as supporting references for governance, cyber maturity and industrial control system security",
    "Assessed risks across ten technologies including ABB, KUKA and FANUC robot controllers, Cognex smart cameras, Siemens VersiCharge EV chargers, AXIS and FLIR cameras, AutoCAD, DCT Syrus4 and VW MIB3 infotainment units",
    "Produced a structured risk register covering vulnerabilities, likelihood, operational impact, safety impact, business consequences, mitigation controls and strategic recommendations for reducing enterprise-wide cyber risk"
  ],
  image: "/images/cyber_risk.jpg",
  imageAlt: "Cyber risk audit and compliance assessment project preview",
  liveUrl: "https://github.com/birechss/cybersecurity-risk-assessment",
  githubUrl: "https://github.com/birechss/cybersecurity-risk-assessment",
  tags: ["IEC 62443", "ISO 27001", "NIST CSF", "NIST SP 800-82", "Cyber Risk", "OT Security", "Compliance", "Risk Register"],
  gradient: "from-indigo-500 to-blue-500"
}
  
]
