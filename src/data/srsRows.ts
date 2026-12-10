import { solutions, SolutionId } from './solutions';

export type RowInfo = { title: string; before: string; after: string; note?: string };

const popup = (id: SolutionId) => {
  const s = solutions[id];
  return [s.title, s.tagline, ...s.intro, ...(s.sections ?? []).map((x) => `${x.title}\n${x.text}`)].join('\n\n');
};

export const srsRows: Record<string, RowInfo> = {
  '1': {
    title: 'Home · Main Banner and Text',
    before: 'Execution demands the right people. We deliver them.\nRecruitment, HR outsourcing, and management consulting for Government programs, Development Sector organizations, Public Health initiatives, and Corporate enterprises across India.',
    after: 'People. Processes. Performance. (Bold & Highlight – The Hero Line)\nIntegrated workforce and programme support solutions for organisations across India.\nWe help organisations recruit, deploy and manage talent through integrated staffing, payroll, HR outsourcing, technical assistance and programme management services.',
  },
  '2': { title: 'Home · Logo', before: 'D&B Logo', after: 'Remove' },
  '3': {
    title: 'Home · CTA Link',
    before: 'Get in Touch, Explore Careers',
    after: 'There should be 3 specific gateways to site below the Hero Line. The Qualifier line can be a Pop-up Link.\n\nOrganisations – Explore Workforce Solutions →\nJob Seekers – Explore Careers →\nPartners – Explore our journey & capabilities →',
  },
  '5': {
    title: 'Home · Hero Panel Image',
    before: 'Empty Corporate Corridor',
    after: 'Indian corporate setting featuring people, a manager discussing with team etc. (Side or back image is also fine.)',
  },
  '6': {
    title: 'Home · Below the main banner',
    before: '20+ Years\nISO 9001:2015\nPan-India Presence\nGovt Empaneled',
    after: "'Govt Empaneled' to be replaced by 'Corporate, Government, International Organisations, Development Partners'. Retain the small green icons.",
  },
  '7': {
    title: 'Home · Client List',
    before: 'Trusted by organizations across sectors – followed by list of clients',
    after: "This section can be dropped down below 'Execution in Action'.\nAlso while clicking 'See More Clients' – sector-wise tab should be there. Will provide a list of clients with sector-wise division separately.",
  },
  '8': {
    title: 'Home · Middle Section',
    before: 'End-to-end workforce solutions\nFrom recruitment to consulting, we handle the operational complexity so you can focus on outcomes.',
    after: "Heading – 'Workforce solutions that deliver results'\nSub Heading – From finding the right talent to managing people, processes and programmes, SPC helps organisations operate with confidence.\n\nMaintain the existing 3 × 2 grid but change the classification and content.",
  },
  '8A': { title: 'Home · Card 1', before: 'Recruitment & Staffing\nLarge-scale recruitment for government programs, public health missions, NGOs, and corporate organizations.', after: 'Recruitment & Talent Acquisition – Specialised, leadership, project based and large scale recruitment for corporate, government and development organisations. – Explore solution (tab)' },
  '8B': { title: 'Home · Card 2', before: 'HR Outsourcing\nCompliant workforce deployment, payroll management, and end-to-end HR operations support.', after: 'Staffing & Workforce Management – Flexible staffing, workforce deployment, onboarding, employee lifecycle management support. – Explore solution (tab)' },
  '8C': { title: 'Home · Card 3', before: 'Management Consulting\nStrategic advisory in human resources, organizational development, and operational planning.', after: 'Payroll & Statutory Compliance\nPayroll processing, statutory documentation, compliance monitoring and reporting. Explore solution (tab)' },
  '8D': { title: 'Home · Card 4', before: 'Technical Assistance\nManagement support for UN, INGO, and government programs across HR, finance, and logistics.', after: 'HR Outsourcing & Consulting\nOutsourced HR operations, policies, compensation benchmarking and people management advisory. Explore solution (tab)' },
  '8E': { title: 'Home · Card 5', before: 'Project Management Support\nImplementation and management support for large-scale government and development sector projects.', after: 'Technical Assistance & Programme management Support\nHR, finance, logistics and operational support for Government, UN, INGO and development sector programmes. Explore solution (tab)' },
  '8F': { title: 'Home · Card 6', before: 'CSR Advisory\nConsulting and advisory for corporate and PSU clients on CSR strategy, compliance, and program design.', after: 'Project Management & CSR Advisory\nOrganisational consulting, project management support, CSR strategy and programme design. Explore solution (tab)' },
  '8G': { title: 'Home · Below the six cards', before: 'New (nothing existed)', after: "Immediately below the six cards, introduce a narrow horizontal diagram with caption – 'One partner across the workforce lifecycle'." },
  '8H': { title: 'Home · Lifecycle diagram', before: 'New (nothing existed)', after: "Plan – Recruit – Deploy – Manage – Payments – Comply – Report – Improve (each represented by a small icon). The one-liner below will be – 'A Customised and Connected Service model adapted to each client's requirements.'" },
  '9': {
    title: 'Home · Middle Section',
    before: "Deep expertise across India's key sectors\nWe understand the regulatory, operational, and cultural demands of each sector we serve.",
    after: "Our Sector Expertise Built on Real World Experience – We understand the talent, workforce, operational and compliance requirements of different sectors and tailor our solutions to the needs of each organisation. (3 cards: 'Corporate & Industrial', 'Government & Public Sector', and 'Social Impact', followed by a link – Explore our Sector Expertise)",
  },
  '9A': { title: 'Home · Sector card 1', before: 'Corporate Enterprise\nTalent acquisition, HR outsourcing, and consulting for scaling enterprises across India. (office photo)', after: 'Real Picture – Manufacturing scene with people working (no face)\n\nCorporate & Industrial\nBuild and manage a workforce that keeps your business moving.\nRecruitment, staffing and HR solutions for organisations seeking skilled talent, efficient workforce operations and the flexibility to respond to changing business requirements.' },
  '9B': { title: 'Home · Sector card 2', before: 'Government Programs\nCompliant, large-scale workforce deployment for state and central government initiatives. (illustration)', after: 'Real Picture – Government building (any prominent)\n\nGovernment & Public Sector\nDependable workforce and operational support for public programmes.\nRecruitment, personnel management and programme support for government institutions and public initiatives, with structured processes, geographical reach and a focus on accountability and compliance.' },
  '9C': { title: 'Home · Sector card 3', before: 'Development Sector\nRecruitment and capacity building for NGOs, UN agencies, and public health programs.', after: 'Real Picture – Existing one is fine – No Change\n\nSocial Impact\nHelping development organisations deliver where it matters most.\nRecruitment, HR, finance and operational support for UN agencies, international development organisations and NGOs implementing programmes across diverse sectors and geographies.' },
  '10': {
    title: 'Home · Credentials',
    before: "Why institutions trust SPC for mission-critical hiring.\nTwo decades of execution across India's most complex sectors.\n\n20+ Years of sector expertise · 10k+ Professionals deployed · 50+ Government & development programs supported · Pan-India recruitment reach",
    after: "Experience that delivers. Solutions that scale.\nFor over two decades, SPC has helped organisations recruit, deploy and manage people through dependable workforce solutions and programme support.\n\n'20+ years' replaced by 'Since 2004'\n25,000 plus Hirings and 10,000 plus deployments\n50+ Major programmes supported\nPan-India reach in Programme support and talent management",
  },
  '12': { title: 'Home · End Section', before: 'Insights from the field.', after: 'This is fine. We need an Admin control to change the topic periodically.', note: 'Heading unchanged. The admin control was agreed to be a separate phase and is NOT built yet.' },
  '13': { title: 'Solutions · Complete page', before: 'The entire content', after: "Will be aligned to Point 8 (A to H). Each click on 'Explore Solution' will take to the specific paragraph." },
  '16': { title: 'About · First section', before: 'Two decades of trust, execution, and impact.', after: 'Two Decades of Experience. One Commitment to Excellence.' },
  '16A': {
    title: 'About · Our Story',
    before: "Established in 2004, SPC Management Services is an ISO 9001:2015 certified management consulting company registered under the Companies Act, 1956. Over two decades, we have grown from a specialist recruitment firm into a comprehensive workforce solutions partner serving India's most demanding sectors.\n\nToday, SPC operates as a recruitment partner, HR outsourcing provider, management consultant, and project implementation support organization. We serve Government ministries, UN-supported programs, international NGOs, public health initiatives, and corporate enterprises across India.\n\nOur approach is rooted in deep domain expertise, operational discipline, and an unwavering commitment to compliance and ethical practice. We go beyond filling positions. We ensure that the right people are in the right roles, enabling our clients to execute their most critical programs.",
    after: "We began our journey in 2004 with a modest vision and a commitment to connecting the right talent with the right opportunities. Over the past two decades, we have evolved from a specialist recruitment firm into a comprehensive workforce solutions partner, serving some of India's most demanding sectors.\n\nOver the years, we have partnered with corporate organisations, government institutions, UN agencies and international development organisations across India. Today, SPC offers a wide range of services, including recruitment, HR outsourcing, staffing and workforce management, management consulting, and project implementation support for large-scale programmes.\n\nWe believe that building successful organisations requires more than just finding the right people. It takes reliable processes, responsive service and a deep understanding of business needs and operational challenges. Going beyond traditional recruitment, we bring together our pan-India presence, experienced professionals and technology-enabled approach to deliver integrated workforce solutions that create lasting value for our clients.\n\nOur work is guided by more than experience and expertise. It is shaped by integrity in everything we do, ownership of every responsibility we undertake, and a commitment to delivering results our clients can trust. These values influence how we work with our clients, engage with our people and deliver on every commitment.\n\nFor over two decades, we have remained committed to building partnerships that make organisations stronger and programmes more effective.",
  },
  '16B': { title: 'About · Key Facts side panel', before: 'Govt Empaneled – Recognized Partner', after: "'Govt. empaneled' changed to 'Key Sectors – Government & Social Sector, Technology, Manufacturing, and Services'" },
  '16C': { title: 'About · Our Vision', before: '"To be a socially sensitive, ethical consulting company trusted for its integrity, capability, and execution."', after: 'To be a trusted partner to organisations, known for our integrity, expertise and commitment to delivering results with a strong sense of social responsibility.' },
  '16D': {
    title: 'About · What We Do',
    before: 'What we do – six cards: Recruitment & Staffing · HR Outsourcing · Management Consulting · Technical Assistance · Project Management Support · CSR Advisory',
    after: 'We help organisations recruit, deploy and manage talent, strengthen HR processes, and implement programmes effectively. Our integrated solutions bring together recruitment expertise, workforce management, HR outsourcing and management consulting to address diverse organisational and operational needs.\n\nRecruitment & Talent Acquisition – Executive search, leadership hiring, specialist recruitment and large-scale recruitment across sectors and locations.\n\nStaffing & Workforce Management – Project-based and contract staffing, workforce deployment, onboarding and employee lifecycle management across India.\n\nPayroll, Compliance & HR Outsourcing – Technology-enabled payroll processing, statutory compliance and outsourced HR operations for organisations of different sizes.\n\nTechnical Assistance & Programme Support – Recruitment, personnel management, finance and logistics support for government, UN and international development programmes.\n\nHR & Management Consulting – Performance management, compensation benchmarking, competency mapping, organisational restructuring and technology-enabled HR solutions.\n\nProject Management & CSR Advisory – Project planning and management support, CSR policy development and advisory services for corporate and public sector organisations.',
  },
  '16E': { title: 'About · New Section: Why SPC', before: 'New section (nothing existed)', after: 'A simple four-card layout:\n\n22 Years of Experience – More than two decades of experience across recruitment, staffing, HR and programme support.\n\nPan-India Reach – Experience of managing recruitment and workforce assignments across multiple states and remote locations.\n\nTechnology Enabled Delivery – Using recruitment systems, payroll technology, HRMS and digital solutions to improve operational efficiency.\n\nClient Focused Approach – Working closely with clients to understand their requirements and deliver practical, need based solutions.' },
  '16F': {
    title: 'About · Get in Touch (last section)',
    before: 'Get in Touch\nWhether you need to scale a public health initiative, build a corporate leadership team, or outsource your HR operations, our experts are ready to help.\n\nCorporate Office (Delhi) + Mumbai Office address\nPhones: +91-11-26397200 (Delhi), +91 (22) 65084810 (Mumbai), +91 (22) 40024800 (Mumbai)',
    after: "Let's Solve Your Workforce & Operational Challenges Together.\nWhether you are looking for recruitment support, workforce management, payroll and compliance services or programme support, we would be happy to understand your needs and explore how SPC can help.\n\nRemove the address of Mumbai. Remove all the numbers given. Give one landline number 011-42878175.\n\nThe Send an Inquiry format is fine. After it is sent – an acknowledgement message pop-up: \"Thanks for reaching out to us. We shall contact you soon.\"",
  },
  '17': {
    title: 'Solutions · Banner Headings',
    before: "Services built for scale, compliance, and impact.\nSpecialized HR, recruitment, and consulting frameworks for India's most demanding sectors.",
    after: 'Integrated Workforce & Management Solutions\n\nFrom talent acquisition and workforce operations to institutional programme support, SPC helps organisations recruit, deploy and manage people, strengthen processes and deliver results.',
  },
  '17A': { title: 'Solutions · Top Right Design', before: 'Empty space on the right', after: 'There is a whole lot of space on the right looking empty. We can put some picture of professionals working, or a circular/rectangular visual showing the workforce lifecycle i.e. Recruit – Deploy – Manage – Pay – Comply – Report.' },
  '17B': {
    title: 'Solutions · Services Section (cards 1–4)',
    before: 'Heading Tab – Recruitment & Staffing, HR Outsourcing and Technical Assistance (three large cards)',
    after: "Align with the six cards in the Home Page –\n1. Recruitment & Talent Acquisition\nTechnology enabled Recruitment for Specialist roles, leadership and high volume hiring for corporate organisations, government programmes and development sector organisations.\nExplore Recruitment →\n\n2. Staffing & Workforce Management\nFlexible staffing, Contract workforce deployment, Contract-to-Hire (C2H) positions, Onboarding and Employee lifecycle management to meet changing operational needs.\nExplore Staffing →\n\n3. Payroll, Compliance & HR Outsourcing\nReliable Payroll administration, Statutory compliance and Outsourced HR operations to help organisations manage their workforce optimally and efficiently.\nExplore Payroll & HR Outsourcing →\n\n4. Technical Assistance & Programme Management Support\nHR, finance, logistics and operational support for government programmes, UN and International agencies and Development sector organisations.\nExplore Programme Management Support →",
  },
  '17C': {
    title: 'Solutions · Services Section (cards 5–6)',
    before: 'Supporting services cards',
    after: '5. HR & Management Consulting\nCompensation benchmarking, HR policies, Organisational Development and Management advisory to strengthen people practices and organisational performance.\nExplore Consulting →\n\n6. Project Management and CSR Advisory\nCSR strategy, programme design and implementation support to help organisations plan and deliver social impact initiatives.\nExplore Project Management and Advisory →',
  },
  '17D': {
    title: 'Solutions · Recruitment popup',
    before: 'Recruitment & Staffing\nLarge-scale recruitment for government programs, public health missions, NGOs, and corporate organizations. We handle everything from sourcing to onboarding, with the capability to deploy hundreds of professionals across states within weeks.\n• Large-scale program recruitment\n• Specialist talent sourcing\n• Pan-India hiring capability',
    after: 'Each Explore click should take to a pop-up page with details of services.\n\n' + popup('recruitment'),
  },
  '17E': { title: 'Solutions · Staffing popup', before: 'New section', after: popup('staffing') },
  '17F': { title: 'Solutions · Payroll popup', before: 'New section', after: popup('payroll') },
  '17G': { title: 'Solutions · Technical Assistance popup', before: 'New section', after: popup('technical') },
  '17H': { title: 'Solutions · HR & Consulting popup', before: 'New section', after: popup('hr-consulting') },
  placeholder: { title: 'Solutions · Project Management & CSR popup', before: 'New section', after: popup('project-csr'), note: 'The SRS gave no detailed text for this popup. The text shown is a short placeholder based on the card text.' },
};
