import { SectorId } from '../types';

export type SupportItem = {
  title: string;
  desc?: string;
  bullets?: string[];
};

export type ApproachStep = {
  title: string;
  desc: string;
};

export type SectorData = {
  id: SectorId;
  number: number;
  name: string;
  shortLabel: string;
  headline: string;
  intro: string[];
  primaryCta: string;
  secondaryCta: string;
  understandingTitle: string;
  understandingIntro?: string[];
  understandingListLead?: string;
  understandingBullets: string[];
  understandingOutro?: string;
  supportTitle: string;
  supportItems: SupportItem[];
  stakeholders?: {
    title: string;
    lead: string;
    bullets: string[];
    outro?: string;
  };
  approachTitle: string;
  approachSteps: ApproachStep[];
  whyTitle: string;
  whyItems: { label: string; text: string }[];
  closingTitle: string;
  closingText?: string;
  closingCta?: string;
};

export const sectorsList: SectorData[] = [
  {
    id: 'government',
    number: 1,
    name: 'Government Sector',
    shortLabel: 'Government',
    headline: 'Supporting Public Institutions Through Integrated Workforce & Programme Solutions',
    intro: [
      'Government institutions and public-sector organisations operate in complex environments where effective workforce management, operational coordination and programme execution are essential. Managing large teams, meeting administrative requirements and ensuring structured implementation requires dependable systems and capable personnel.',
      'SPC Management Services supports government departments, public institutions and government-led initiatives through integrated recruitment, staffing, workforce management and technical assistance solutions. We work to understand the requirements of each assignment and provide customised support that aligns with organisational objectives, operational needs and applicable processes.',
    ],
    primaryCta: 'Discuss Your Requirements',
    secondaryCta: 'Explore Our Services',
    understandingTitle: 'Understanding the Requirements of the Government Sector',
    understandingIntro: [
      'Government programmes and public institutions often involve multiple stakeholders, diverse workforce requirements and demanding implementation responsibilities.',
    ],
    understandingListLead: 'Organisations may need to manage:',
    understandingBullets: [
      'Recruitment and mobilisation of personnel for specific projects and assignments.',
      'Deployment and administration of personnel across different locations.',
      'Workforce documentation and employee administration.',
      'Payroll processing and statutory compliance support.',
      'Coordination between administrative, technical and operational teams.',
      'Reporting, documentation and programme monitoring.',
      'Technical and management support for programme implementation.',
    ],
    understandingOutro: 'SPC understands the importance of structured processes, accountability and coordination in supporting these requirements.',
    supportTitle: 'How SPC Supports Government Organisations',
    supportItems: [
      {
        title: '1. Recruitment & Talent Acquisition',
        desc: 'We support recruitment requirements across different levels and functions, including specialised, project-based and large-scale hiring. Our recruitment approach is designed around the role requirements, assignment objectives and organisational needs.',
      },
      {
        title: '2. Staffing & Workforce Management',
        desc: 'We provide staffing and workforce deployment support to help organisations manage personnel requirements throughout an assignment. This includes workforce coordination, onboarding, administration and ongoing management support.',
      },
      {
        title: '3. Payroll & Statutory Compliance',
        desc: 'We support payroll processing, statutory documentation, compliance monitoring and reporting requirements, helping organisations maintain structured workforce administration.',
      },
      {
        title: '4. HR Outsourcing & Consulting',
        desc: 'We provide HR operational support, policy-related assistance, compensation benchmarking and people-management advisory services according to the requirements of the engagement.',
      },
      {
        title: '5. Technical Assistance & Programme Management Support',
        desc: 'We provide HR, finance, logistics and operational assistance for programmes requiring coordinated technical and administrative support.',
      },
      {
        title: '6. Project Management & CSR Advisory',
        desc: 'We support organisational and programme requirements through project management assistance, consulting, CSR strategy and programme design where relevant to the assignment.',
      },
    ],
    approachTitle: 'Our Approach to Government Engagements',
    approachSteps: [
      {
        title: 'Understand',
        desc: "We begin by understanding the organisation's objectives, assignment requirements, workforce needs and implementation environment.",
      },
      {
        title: 'Plan',
        desc: 'We identify the required personnel, operational support, administrative processes and delivery responsibilities.',
      },
      {
        title: 'Mobilise',
        desc: 'We support recruitment, staffing, deployment and onboarding in line with the agreed requirements.',
      },
      {
        title: 'Manage',
        desc: 'We provide ongoing workforce administration, payroll and operational support as defined by the engagement.',
      },
      {
        title: 'Monitor & Report',
        desc: 'We support documentation, reporting and coordination to help maintain visibility over assignment activities.',
      },
    ],
    whyTitle: 'Why SPC Management Services?',
    whyItems: [
      { label: 'Experience since 2004', text: 'Established experience in recruitment and workforce-related services.' },
      { label: 'Integrated capabilities', text: 'Multiple workforce and programme support services through one service partner.' },
      { label: 'Pan-India presence', text: 'Capability to support requirements across different locations in India, subject to assignment scope.' },
      { label: 'Customised delivery', text: 'Services structured around individual organisational and project requirements.' },
      { label: 'Process-oriented approach', text: 'Emphasis on structured administration, documentation and coordinated execution.' },
    ],
    closingTitle: "Let's Discuss Your Government Programme Requirements",
    closingText: 'Whether your organisation requires recruitment support, workforce deployment, payroll administration or technical assistance, SPC can work with you to understand the assignment and develop an appropriate support model.',
    closingCta: 'Connect with Our Team',
  },
  {
    id: 'public-health',
    number: 2,
    name: 'Public Health',
    shortLabel: 'Public Health',
    headline: 'Strengthening Public Health Programmes Through Workforce & Operational Support',
    intro: [
      'Public health initiatives require coordinated teams, dependable operational systems and effective programme management. From personnel mobilisation to administrative coordination, every function contributes to the effective implementation of health programmes.',
      'SPC Management Services supports public health organisations and initiatives through recruitment, staffing, workforce administration, HR support and technical assistance. Our integrated capabilities can help organisations address workforce and operational requirements across programme planning and implementation.',
      'We understand that public health programmes may operate across multiple locations and involve different stakeholders, making coordination, documentation and timely workforce support particularly important.',
    ],
    primaryCta: 'Discuss Your Programme Requirements',
    secondaryCta: 'Explore Our Services',
    understandingTitle: 'Understanding the Requirements of Public Health Organisations',
    understandingIntro: [
      'Public health programmes can involve complex operational and workforce requirements, particularly when activities are implemented across multiple locations or through different institutional partners.',
    ],
    understandingListLead: 'Some common requirements include:',
    understandingBullets: [
      'Identifying and recruiting personnel for programme-specific roles.',
      'Mobilising and deploying teams according to assignment needs.',
      'Managing employee documentation and workforce administration.',
      'Coordinating HR, finance, logistics and administrative functions.',
      'Supporting payroll and statutory compliance processes.',
      'Maintaining programme documentation and operational reporting.',
      'Providing administrative and technical support for programme activities.',
    ],
    understandingOutro: "The precise support required depends on the programme's objectives, operating structure and implementation model.",
    supportTitle: 'How SPC Supports Public Health Initiatives',
    supportItems: [
      {
        title: '1. Recruitment & Talent Acquisition',
        desc: 'We support the recruitment of personnel for public health programmes and related organisational functions. Recruitment requirements can include programme-based, specialised and operational roles, depending on the assignment.',
      },
      {
        title: '2. Staffing & Workforce Deployment',
        desc: 'We assist with workforce mobilisation, onboarding, deployment and ongoing administration to help organisations manage their personnel requirements across programme locations.',
      },
      {
        title: '3. Payroll & Statutory Compliance',
        desc: 'We support payroll processing, workforce documentation, statutory compliance processes and reporting, helping organisations maintain organised employee administration.',
      },
      {
        title: '4. HR Outsourcing & Consulting',
        desc: 'We provide HR operational support, policy-related assistance and people-management advisory services to help organisations manage workforce administration.',
      },
      {
        title: '5. Technical Assistance & Programme Management Support',
        desc: 'Public health initiatives often require support beyond recruitment. SPC can provide HR, finance, logistics and operational assistance in accordance with the requirements of the programme.',
      },
      {
        title: '6. Project Management & CSR Advisory',
        desc: "We can support relevant project management, programme design and CSR-related requirements where these form part of the organisation's scope of work.",
      },
    ],
    approachTitle: 'An Integrated Approach to Programme Support',
    approachSteps: [
      {
        title: 'Programme Understanding',
        desc: 'We understand the programme objectives, workforce requirements, operational environment and expected responsibilities.',
      },
      {
        title: 'Workforce Planning',
        desc: 'We help identify personnel requirements, deployment needs and administrative support requirements.',
      },
      {
        title: 'Recruitment & Mobilisation',
        desc: 'We support the recruitment, onboarding and mobilisation of personnel according to the agreed scope.',
      },
      {
        title: 'Workforce Administration',
        desc: 'We provide agreed HR, payroll and administrative support throughout the engagement.',
      },
      {
        title: 'Operational Coordination',
        desc: 'We support relevant finance, logistics and programme administration activities.',
      },
      {
        title: 'Documentation & Reporting',
        desc: 'We assist with structured documentation and reporting requirements as defined by the programme.',
      },
    ],
    stakeholders: {
      title: 'Supporting Different Public Health Stakeholders',
      lead: "SPC's workforce and operational support capabilities can be relevant to:",
      bullets: [
        'Government health departments and public institutions.',
        'Public health programme implementation organisations.',
        'Development partners and international organisations.',
        'NGOs working on health-related initiatives.',
        'Organisations implementing community-level programmes.',
        'Project management and technical assistance teams.',
      ],
      outro: 'The scope of services is determined by the requirements of each engagement.',
    },
    whyTitle: 'Why SPC Management Services?',
    whyItems: [
      { label: 'Integrated workforce capabilities', text: 'Recruitment, staffing, HR and payroll support.' },
      { label: 'Programme support expertise', text: 'HR, finance, logistics and operational assistance.' },
      { label: 'Customised engagement models', text: 'Services adapted to programme requirements.' },
      { label: 'Pan-India delivery capability', text: 'Support for assignments across different locations.' },
      { label: 'Established experience', text: 'SPC has been operating since 2004.' },
    ],
    closingTitle: "Let's Support Better Programme Delivery Together",
    closingText: 'Public health programmes depend on capable people and coordinated operations. SPC can work with your organisation to understand its workforce and operational requirements and identify an appropriate support model.',
  },
  {
    id: 'corporate',
    number: 3,
    name: 'Corporate',
    shortLabel: 'Corporate',
    headline: 'Building Stronger Organisations Through Integrated Workforce Solutions',
    intro: [
      'People are central to business performance. Organisations need the right talent, effective workforce structures and reliable HR processes to maintain productivity and support growth.',
      'SPC Management Services partners with corporate organisations to address their workforce and human resource requirements through recruitment, staffing, payroll management, HR outsourcing and consulting.',
      'From identifying the right candidates to supporting workforce administration, we provide integrated services designed around organisational needs, operational priorities and business requirements.',
    ],
    primaryCta: 'Discuss Your Workforce Requirements',
    secondaryCta: 'Explore Corporate Solutions',
    understandingTitle: 'Understanding Corporate Workforce Requirements',
    understandingIntro: [
      'As businesses grow and operations evolve, workforce requirements become increasingly diverse.',
    ],
    understandingListLead: 'Organisations may need support with:',
    understandingBullets: [
      'Hiring qualified professionals across different functions and experience levels.',
      'Managing specialised, leadership and volume recruitment.',
      'Deploying contract and project-based personnel.',
      'Managing employee onboarding and workforce administration.',
      'Processing payroll and maintaining statutory documentation.',
      'Outsourcing HR operations and administrative responsibilities.',
      'Improving workforce processes and people-management practices.',
    ],
    understandingOutro: 'SPC works with organisations to understand these requirements and identify suitable service arrangements.',
    supportTitle: 'Our Corporate Workforce Solutions',
    supportItems: [
      {
        title: '1. Recruitment & Talent Acquisition',
        desc: 'Finding the right talent is essential to organisational performance. SPC supports recruitment across specialised, leadership, project-based and large-scale hiring requirements. Our recruitment support can include:',
        bullets: [
          'Understanding job descriptions and role requirements.',
          'Identifying relevant talent pools.',
          'Candidate sourcing and screening.',
          'Supporting recruitment coordination and selection.',
          'Recruitment for specialised and project-based positions.',
          'Large-scale recruitment requirements.',
        ],
      },
      {
        title: '2. Staffing & Workforce Management',
        desc: 'We support businesses that require flexible workforce arrangements and structured employee administration. Our staffing services include:',
        bullets: [
          'Contract and project-based staffing.',
          'Workforce deployment and mobilisation.',
          'Employee onboarding support.',
          'Workforce administration.',
          'Employee lifecycle management support.',
          'Coordination of ongoing staffing requirements.',
        ],
      },
      {
        title: '3. Payroll & Statutory Compliance',
        desc: 'Payroll and workforce administration require accuracy, consistency and structured documentation. SPC supports organisations through:',
        bullets: [
          'Payroll processing.',
          'Employee payroll administration.',
          'Statutory documentation support.',
          'Compliance monitoring.',
          'Payroll-related reporting.',
          'Workforce records and administrative coordination.',
        ],
      },
      {
        title: '4. HR Outsourcing & Consulting',
        desc: 'Organisations can benefit from structured HR support without managing every administrative function internally. SPC offers support in:',
        bullets: [
          'Outsourced HR operations.',
          'HR policies and process support.',
          'Compensation benchmarking.',
          'Employee administration.',
          'People-management advisory.',
          'HR operational coordination.',
        ],
      },
      {
        title: '5. Technical Assistance & Programme Management Support',
        desc: 'For organisations undertaking complex projects or specialised assignments, SPC can provide HR, finance, logistics and operational support according to the agreed requirements.',
      },
      {
        title: '6. Project Management & CSR Advisory',
        desc: 'We support organisational consulting, project management assistance, CSR strategy and programme design to help organisations structure and coordinate relevant initiatives.',
      },
    ],
    approachTitle: 'Our Approach to Corporate Engagements',
    approachSteps: [
      {
        title: 'Understand Your Business',
        desc: 'We begin by understanding your organisational structure, workforce requirements, operational priorities and business objectives.',
      },
      {
        title: 'Design the Service Model',
        desc: 'We identify the appropriate combination of recruitment, staffing, payroll and HR services.',
      },
      {
        title: 'Recruit & Deploy',
        desc: 'We support the identification, selection, onboarding and deployment of personnel.',
      },
      {
        title: 'Manage Workforce Operations',
        desc: 'We provide the agreed workforce administration, payroll and HR support.',
      },
      {
        title: 'Review & Improve',
        desc: 'We work with the organisation to review service requirements and identify opportunities for improving processes and delivery.',
      },
    ],
    whyTitle: 'Why Businesses Choose SPC',
    whyItems: [
      { label: 'One connected service partner', text: 'Access to multiple workforce and HR capabilities.' },
      { label: 'Recruitment expertise', text: 'Support for specialised, leadership and large-scale hiring.' },
      { label: 'Flexible staffing', text: 'Workforce arrangements aligned with operational requirements.' },
      { label: 'HR and payroll support', text: 'Structured assistance with employee administration.' },
      { label: 'Pan-India capability', text: 'Support for multi-location requirements.' },
      { label: 'Experience since 2004', text: 'Established experience in workforce-related services.' },
    ],
    closingTitle: 'Workforce Solutions Designed Around Your Business',
    closingText: 'Whether you need support with recruitment, staffing, payroll or outsourced HR operations, SPC can help you identify a service model aligned with your organisational requirements.',
    closingCta: 'Discuss Your Business Requirements',
  },
  {
    id: 'development',
    number: 4,
    name: 'Development Sector',
    shortLabel: 'Development Sector',
    headline: 'Enabling Development Programmes Through People, Processes & Programme Support',
    intro: [
      'Development programmes require more than good planning. They depend on capable teams, effective coordination, structured administration and reliable operational support.',
      'Organisations working across social development, livelihoods, education, public health and other development priorities often operate in complex environments involving multiple stakeholders, implementation partners and geographically dispersed teams.',
      'SPC Management Services supports development-sector organisations through recruitment, staffing, HR outsourcing, payroll, technical assistance and programme management support.',
      'Our objective is to help organisations address their workforce and operational requirements so that programme teams can focus on their wider objectives.',
    ],
    primaryCta: 'Discuss Your Development Programme',
    secondaryCta: 'Explore Our Capabilities',
    understandingTitle: 'Understanding the Development Sector',
    understandingIntro: [
      'Development organisations often work across diverse geographies, communities and programme environments. Their operations may involve international partners, government institutions, implementation agencies and local teams.',
    ],
    understandingListLead: 'This creates specific requirements relating to:',
    understandingBullets: [
      'Recruitment of programme and project personnel.',
      'Staffing and deployment across multiple locations.',
      'HR and employee administration.',
      'Payroll and statutory documentation.',
      'Finance and logistics support.',
      'Programme coordination and operational assistance.',
      'Project planning and management support.',
      'CSR strategy and programme design.',
    ],
    understandingOutro: 'SPC recognises the importance of coordinated workforce and operational systems in supporting these activities.',
    supportTitle: 'How SPC Supports Development Organisations',
    supportItems: [
      {
        title: '1. Recruitment & Talent Acquisition',
        desc: 'We support recruitment for development organisations and project-based assignments, including specialised and large-scale hiring requirements. Our support can include:',
        bullets: [
          'Recruitment for programme and project roles.',
          'Identification and sourcing of suitable candidates.',
          'Recruitment coordination.',
          'Project-based and specialised hiring.',
          'Support for large-scale workforce requirements.',
        ],
      },
      {
        title: '2. Staffing & Workforce Management',
        desc: 'Development initiatives may require teams to be mobilised across multiple locations and operational environments. SPC supports:',
        bullets: [
          'Workforce deployment and mobilisation.',
          'Staffing for programme-based requirements.',
          'Employee onboarding support.',
          'Workforce administration.',
          'Ongoing personnel coordination.',
        ],
      },
      {
        title: '3. Payroll & Statutory Compliance',
        desc: 'We support the administrative requirements associated with programme personnel through:',
        bullets: [
          'Payroll processing.',
          'Employee documentation.',
          'Statutory compliance support.',
          'Payroll administration.',
          'Compliance monitoring and reporting.',
        ],
      },
      {
        title: '4. HR Outsourcing & Consulting',
        desc: 'We provide HR operational support to help development organisations manage employee administration and people-related processes. This may include:',
        bullets: [
          'Outsourced HR operations.',
          'HR policy and process support.',
          'Compensation benchmarking.',
          'Employee administration.',
          'People-management advisory.',
        ],
      },
      {
        title: '5. Technical Assistance & Programme Management Support',
        desc: 'Technical and operational support is important to the effective coordination of development initiatives. SPC can provide support across:',
        bullets: [
          'HR and personnel administration.',
          'Finance-related operational assistance.',
          'Logistics coordination.',
          'Administrative support.',
          'Programme management assistance.',
          'Coordination of operational requirements.',
        ],
      },
      {
        title: '6. Project Management & CSR Advisory',
        desc: 'SPC also offers project management support, organisational consulting, CSR strategy and programme design capabilities. These services can support organisations in structuring and coordinating projects and initiatives according to their objectives.',
      },
    ],
    stakeholders: {
      title: 'Supporting Different Development Stakeholders',
      lead: "SPC's service capabilities can be relevant to:",
      bullets: [
        'International development organisations.',
        'United Nations agencies and related programme environments.',
        'International NGOs and national NGOs.',
        'Government-supported development initiatives.',
        'Social-sector organisations.',
        'CSR and community-development programmes.',
        'Programme implementation and technical assistance teams.',
      ],
      outro: 'The precise scope of support depends on the assignment and agreed responsibilities.',
    },
    approachTitle: 'Our Approach to Development Programme Support',
    approachSteps: [
      {
        title: 'Understand the Programme',
        desc: "We begin by understanding the programme's objectives, geographical coverage, workforce requirements and operational structure.",
      },
      {
        title: 'Plan the Requirements',
        desc: 'We identify personnel, staffing, HR, finance, logistics and administrative support requirements.',
      },
      {
        title: 'Mobilise the Team',
        desc: 'We support recruitment, onboarding and workforce deployment according to the agreed scope.',
      },
      {
        title: 'Support Programme Operations',
        desc: 'We provide agreed HR, payroll, technical and operational assistance.',
      },
      {
        title: 'Coordinate & Monitor',
        desc: 'We support relevant programme coordination, documentation and reporting processes.',
      },
      {
        title: 'Adapt to Changing Requirements',
        desc: 'We work with organisations to understand evolving workforce and operational needs and adjust the support model where agreed.',
      },
    ],
    whyTitle: 'Why SPC Management Services?',
    whyItems: [
      { label: 'Development-sector experience', text: "SPC's stated client base includes government, UN and international development organisations." },
      { label: 'Integrated service capabilities', text: 'Recruitment, staffing, HR, payroll and technical assistance.' },
      { label: 'Operational support', text: 'HR, finance, logistics and programme management assistance.' },
      { label: 'Customised delivery', text: 'Services adapted to the requirements of each assignment.' },
      { label: 'Pan-India presence', text: 'Support for programmes and workforce requirements across India.' },
      { label: 'Established since 2004', text: 'Experience in workforce and programme support services.' },
    ],
    closingTitle: 'Partner with SPC to Support Your Development Initiatives',
  },
];

export const sectorsById: Record<SectorId, SectorData> = sectorsList.reduce(
  (acc, sector) => {
    acc[sector.id] = sector;
    return acc;
  },
  {} as Record<SectorId, SectorData>,
);
