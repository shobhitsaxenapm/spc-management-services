import {
  Users,
  Briefcase,
  Wallet,
  Globe,
  Handshake,
  HeartHandshake,
  ClipboardList,
  UserPlus,
  Rocket,
  Settings2,
  Banknote,
  ShieldCheck,
  FileBarChart,
  TrendingUp,
} from 'lucide-react';

export type SolutionId = 'recruitment' | 'staffing' | 'payroll' | 'hr-consulting' | 'technical' | 'project-csr';

export type Solution = {
  id: SolutionId;
  icon: any;
  color: 'teal';
  image: string;
  imageAlt: string;
  /** Name used on the Solutions page, About page and in the popup */
  title: string;
  /** Card text on the Solutions page */
  solutionsDesc: string;
  exploreLabel: string;
  /** Popup content */
  tagline: string;
  intro: string[];
  sections?: { title: string; text: string }[];
};

export const solutions: Record<SolutionId, Solution> = {
  recruitment: {
    id: 'recruitment',
    icon: Users,
    color: 'teal',
    image: '/services/recruitment.jpg',
    imageAlt: 'Executive recruitment interview in an Indian corporate office',
    title: 'Recruitment & Talent Acquisition',
    solutionsDesc: 'Technology enabled Recruitment for Specialist roles, leadership and high volume hiring for corporate organisations, government programmes and development sector organisations.',
    exploreLabel: 'Explore Recruitment',
    tagline: '22 Years of Recruitment Expertise. The Right Talent for Every Need.',
    intro: [
      'For over 22 years, SPC has helped organisations find the right people across sectors, functions and levels of seniority. We understand that every hiring requirement is different. Whether you need a senior leader, a specialist professional, a large workforce across multiple locations, or an extended recruitment team, we bring the experience, reach and processes to deliver. We work closely with our clients, understand their requirements and take ownership of the recruitment process to ensure quality hiring and timely delivery.',
    ],
    sections: [
      { title: '1. Executive Search', text: 'We identify and attract the right professionals for specific roles across functions and levels of seniority. Our search is tailored to each requirement, with a focus on relevant experience, skills and organisational fit.' },
      { title: '2. Leadership Search', text: 'We provide focused headhunting for CXOs, senior and leadership positions. Our approach includes talent mapping, candidate profiling, discreet outreach, in depth assessment and background verification to help clients make informed leadership decisions.' },
      { title: '3. Bulk Hiring', text: 'SPC has experience managing large scale recruitment across multiple states for government programmes in Uttar Pradesh, Rajasthan, Himachal Pradesh, Chhattisgarh, Jharkhand, Maharashtra, Telangana, Odisha and other locations. We have also supported bulk hiring for corporate clients in the IT and manufacturing sectors. Our approach combines structured processes, coordinated teams and close monitoring to manage high volumes while maintaining quality and meeting agreed timelines.' },
      { title: '4. Recruitment Process Outsourcing (RPO)', text: 'We provide flexible, need based RPO support and work as an extension of your organisation’s recruitment team. Depending on your requirements, we can manage the entire recruitment cycle from sourcing and screening to interview coordination, selection and offer management, or take responsibility for specific stages of the process. This gives you the recruitment capacity and expertise you need, without having to build additional internal resources.' },
    ],
  },
  staffing: {
    id: 'staffing',
    icon: Briefcase,
    color: 'teal',
    image: '/services/staffing.jpg',
    imageAlt: 'Workforce deployment team coordinating operations on site',
    title: 'Staffing & Workforce Management',
    solutionsDesc: 'Flexible staffing, Contract workforce deployment, Contract-to-Hire (C2H) positions, Onboarding and Employee lifecycle management to meet changing operational needs.',
    exploreLabel: 'Explore Staffing',
    tagline: 'The Right Workforce. Across Locations. Throughout the Project Lifecycle.',
    intro: [
      'SPC provides project based and need based staffing solutions to Government programmes, international development agencies, manufacturing organisations, and project driven businesses across India. Our experience spans the automotive, engineering and IT sectors, including Contract-to-Hire (C2H) staffing for large IT organisations.',
      'With a pan-India network, we support clients in deploying people across locations from major cities and industrial centres to remote sub-district locations. Our support goes beyond placing personnel. We manage the entire workforce lifecycle, including mobilisation, onboarding, deployment coordination, documentation and exit formalities. We also provide field level logistical support to programmes operating in hard to reach locations. Whether you need a specialised team for a defined project or a workforce spread across multiple states, SPC brings the reach, coordination and hands on support to help you manage it effectively.',
    ],
  },
  payroll: {
    id: 'payroll',
    icon: Wallet,
    color: 'teal',
    image: '/services/payroll.jpg',
    imageAlt: 'Payroll processing and statutory compliance team at work',
    title: 'Payroll, Compliance & HR Outsourcing',
    solutionsDesc: 'Reliable Payroll administration, Statutory compliance and Outsourced HR operations to help organisations manage their workforce optimally and efficiently.',
    exploreLabel: 'Explore Payroll & HR Outsourcing',
    tagline: 'Accurate Payroll. Reliable Compliance. HR Support That Understands Your Business.',
    intro: [
      'Managing payroll, statutory compliance and HR operations requires accuracy, strong systems and a clear understanding of your business. SPC combines technology enabled payroll processing with robust data security and rigorous checks to deliver accurate, timely salary processing with minimal errors.',
      'Our compliance specialists support organisations in meeting applicable central and state specific statutory requirements across India.',
      'As an HR focused organisation, we go beyond routine administration. We understand your sector, business environment and workforce needs, and draw on relevant industry practices to help improve HR processes and policies.',
      'Whether you need payroll management, compliance support or end-to-end HR outsourcing, SPC provides dependable support that helps your organisation focus on its core business.',
    ],
  },
  'hr-consulting': {
    id: 'hr-consulting',
    icon: Handshake,
    color: 'teal',
    image: '/services/consulting.jpg',
    imageAlt: 'HR and management consulting strategy workshop',
    title: 'HR & Management Consulting',
    solutionsDesc: 'Compensation benchmarking, HR policies, Organisational Development and Management advisory to strengthen people practices and organisational performance.',
    exploreLabel: 'Explore Consulting',
    tagline: 'Practical HR Solutions. Better People Management. Technology That Makes a Difference.',
    intro: [
      'SPC provides HR and management consulting services to large corporate organisations, PSUs, development sector organisations and small and medium enterprises. We work closely with our clients to understand their business needs and develop practical solutions across performance management, compensation benchmarking, competency mapping, organisational restructuring and other people management functions.',
      'We also use technology to make our consulting interventions more effective and accessible. In the public health sector, our team has developed a QR code-based Mother and Child Card to support the digitisation of medical records at government health facilities in Odisha. We have also developed a prompt based Decision Support System to assist Community Health Officers (CHOs) working at village level Health and Wellness Centres for NHM, Odisha.',
      'By combining HR expertise, management consulting and technology, we help organisations strengthen their processes and address real operational challenges.',
    ],
  },
  technical: {
    id: 'technical',
    icon: Globe,
    color: 'teal',
    image: '/services/technical.jpg',
    imageAlt: 'Programme support team reviewing regional district operations',
    title: 'Technical Assistance & Programme Management Support',
    solutionsDesc: 'HR, finance, logistics and operational support for government programmes, UN and International agencies and Development sector organisations.',
    exploreLabel: 'Explore Programme Management Support',
    tagline: 'Reliable Programme Support. From Planning to Implementation. Across India.',
    intro: [
      'SPC provides technical assistance and programme management support to different UN organisations supported programmes and international development agencies across India. Our experience spans multiple states, including Delhi, Maharashtra, Rajasthan, Uttar Pradesh, Madhya Pradesh, Odisha, Chhattisgarh, Jharkhand, Bihar and the North-Eastern states. We understand that every programme has different operational needs. Depending on the requirements, we support recruitment, personnel lifecycle management, finance and logistics to help programme teams function smoothly and deliver on their objectives. Our experience covers diverse development areas, including public health, education, water and sanitation, environment, gender and livelihoods. With our pan-India reach and hands on operational approach, we help organisations manage field level complexity and keep their programmes running effectively to achieve the desired objective even in remote locations.',
    ],
  },
  'project-csr': {
    id: 'project-csr',
    icon: HeartHandshake,
    color: 'teal',
    image: '/services/project-csr.jpg',
    imageAlt: 'CSR advisory and community programme support initiative',
    title: 'Project Management & CSR Advisory',
    solutionsDesc: 'CSR strategy, programme design and implementation support to help organisations plan and deliver social impact initiatives.',
    exploreLabel: 'Explore Project Management and Advisory',
    tagline: 'Structured Support. From Planning to Social Impact.',
    intro: [
      'SPC provides organisational consulting and project management support to help organisations plan, implement and manage their programmes, including large scale initiatives in the Government and development sectors.',
      'We also advise corporate and public sector organisations on CSR strategy, policy development and programme design, and support the implementation of social impact initiatives.',
    ],
  },
};

/** Order of the six cards on the Home page (SRS 8A–8F) */
export const homeCards: { id: SolutionId; title: string; desc: string }[] = [
  { id: 'recruitment', title: 'Recruitment & Talent Acquisition', desc: 'Specialised, leadership, project based and large scale recruitment for corporate, government and development organisations.' },
  { id: 'staffing', title: 'Staffing & Workforce Management', desc: 'Flexible staffing, workforce deployment, onboarding, employee lifecycle management support.' },
  { id: 'payroll', title: 'Payroll & Statutory Compliance', desc: 'Payroll processing, statutory documentation, compliance monitoring and reporting.' },
  { id: 'hr-consulting', title: 'HR Outsourcing & Consulting', desc: 'Outsourced HR operations, policies, compensation benchmarking and people management advisory.' },
  { id: 'technical', title: 'Technical Assistance & Programme Management Support', desc: 'HR, finance, logistics and operational support for Government, UN, INGO and development sector programmes.' },
  { id: 'project-csr', title: 'Project Management & CSR Advisory', desc: 'Organisational consulting, project management support, CSR strategy and programme design.' },
];

/** Order of the six cards on the Solutions page (SRS 17B/17C) */
export const solutionsOrder: SolutionId[] = ['recruitment', 'staffing', 'payroll', 'technical', 'hr-consulting', 'project-csr'];

export const lifecycle = [
  { label: 'Plan', icon: ClipboardList },
  { label: 'Recruit', icon: UserPlus },
  { label: 'Deploy', icon: Rocket },
  { label: 'Manage', icon: Settings2 },
  { label: 'Payments', icon: Banknote },
  { label: 'Comply', icon: ShieldCheck },
  { label: 'Report', icon: FileBarChart },
  { label: 'Improve', icon: TrendingUp },
];

export const colorClasses: Record<Solution['color'], { bg: string; text: string; btn: string }> = {
  teal: { bg: 'bg-cyan-50', text: 'text-[#006b83]', btn: 'bg-[#006b83] hover:bg-[#00849f]' },
};
