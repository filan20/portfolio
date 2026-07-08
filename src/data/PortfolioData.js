export const portfolioData = {
  profile: {
    name: "Filan Firmansyah",
    title: "Deputy Manager of Computer, Network and Data Security",
    institution: "Institut Teknologi Perusahaan Listrik Negara (ITPLN)",
    avatarUrl: "", // Optional, can use a stylized placeholder/initials
    summary: "An IT practitioner and academic specialized in server infrastructure management, database architecture, cybersecurity (ethical hacking), and integrating Sustainable Development Goals (SDGs) / sustainability principles into the Software Development Life Cycle (SDLC).",
    quickStats: [
      { label: "Infrastructure", value: "Secure SSO & Cloud" },
      { label: "DB Architecture", value: "High-Availability MySQL" },
      { label: "Cyber Security", value: "Ethical Hacking & Audit" },
      { label: "SDLC Focus", value: "Sustainable Engineering" }
    ]
  },
  
  skills: [
    { name: "PHP, Go, Java, Python (also the framework)", category: "Development", level: "Expert" },
    { name: "MySQL, Postgres, MongoDB", category: "Data", level: "Expert" },
    { name: "Ubuntu Linux & Docker", category: "Infrastructure", level: "Advanced" },
    { name: "Cyber Security & Ethical Hacking", category: "Security", level: "Advanced" },
    { name: "Network Configuration & Administration", category: "Research", level: "Advanced" },
    { name: "Automated and Manual QA Tools", category: "Research", level: "Intermediate" }
  ],
  
  projects: [
    {
      title: "Sistem Matriks Kompetensi Mahasiswa",
      subtitle: "Academic Mapping Platform",
      tech: ["CodeIgniter 3", "MySQL", "Bootstrap", "ChartJS"],
      description: "A specialized 6-quadrant profile mapping application designed to visualize and evaluate student competencies by combining academic performance and non-academic extracurricular scoring.",
      highlights: [
        "Interactive 6-quadrant visualization engine.",
        "Role-based access control for students, faculty, and assessors.",
        "Automated grading and classification pipeline."
      ]
    },
    {
      title: "Infrastruktur 'Satu Data' & SSO ITPLN",
      subtitle: "University SSO Consolidation",
      tech: ["Microsoft 365", "Entra ID", "SAML 2.0", "OAuth2"],
      description: "Successfully architected and consolidated the university IT ecosystem under a unified Single Sign-On (SSO) system, linking academic databases, student portals, and email services.",
      highlights: [
        "Unified authentication for thousands of active users.",
        "Enhanced security posture with Entra ID multi-factor authentication.",
        "Streamlined account provisioning and sync times by 90%."
      ]
    },
    {
      title: "Research Paper: Sustainability in SDLC",
      subtitle: "Academic Publication & Framework",
      tech: ["6-Dimensional Framework", "SLR Methodology", "Biblioshiny"],
      description: "An expert-validated software engineering research paper that integrates the Sustainable Development Goals (SDGs) and multi-dimensional sustainability principles into the software development life cycle.",
      highlights: [
        "Presents a comprehensive 6-Dimensional sustainability framework.",
        "Uses Systematic Literature Review (SLR) to aggregate industrial research.",
        "Validated by domain experts in academic and industry settings."
      ]
    }
  ],

  contact: {
    email: "filanfirmansyah20@gmail.com",
    githubUrl: "https://github.com/filan20",
    githubUsername: "filan20",
    linkedinUrl: "#", // Can be replaced by user
    officeAddress: "ITPLN Campus, Jakarta, Indonesia"
  }
};
