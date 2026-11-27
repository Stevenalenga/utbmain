export const org = {
  name: "Uthabiti Africa",
  email: "info@uthabitiafrica.org",
  press: "info@uthabitiafrica.org",
  advisory: "info@uthabitiafrica.org",
  grants: "info@uthabitiafrica.org",
  foundationEmail: "info@uthabitiafrica.org",
  bungomaEmail: "info@uthabitiafrica.org",
  ugandaEmail: "CAC.Uganda@uthabitiafrica.org",
  phone: "(+254) 717-023-607",
  tel: "+254 714 919 191",
  phones: ["(+254) 717-023-607", "+254 714 919 191"],
  joinUrl: "https://portal.uthabitiafrica.org/join",
  hq: {
    title: "Headquarters — Nairobi, Kenya",
    street: "Mwaka Estate, House 3431, Suna Close, Dagoretti Corner",
    postal: "P.O. Box 3493 City Square 00200 Nairobi, Kenya",
    address:
      "Mwaka Estate, House 3431, Suna Close, Dagoretti Corner, P.O. Box 3493 City Square 00200 Nairobi, Kenya",
  },
  bungoma: {
    title: "Regional Innovation Hub — Bungoma, Kenya",
    address: "MamaPlus Care Innovation Center, Bungoma Town, Kenya",
  },
};

export const navLinks = [
  {
    name: "Home",
    href: "/",
    title: "Home | Uthabiti Africa",
    description:
      "Building Africa’s care economy infrastructure. Choose a pathway for care workers, governments, donors, or employers.",
  },
  {
    name: "About",
    href: "/about-ecosystem",
    title: "About & Institutional Ecosystem | Uthabiti Africa",
    description:
      "Vision, mission, dual operating arms, and the platforms that make up the Uthabiti Africa ecosystem.",
  },
  {
    name: "Our Work",
    href: "/work-ucei",
    title: "Our Work & UCEI | Uthabiti Africa",
    description:
      "Practice pillars, the Uthabiti Care Economy Infrastructure framework, six systems, and ten partnership pillars.",
  },
  {
    name: "Impact",
    href: "/impact-2035",
    title: "Impact & Africa Childcare Decade | Uthabiti Africa",
    description:
      "Proof of policy, workforce, and convening impact, and the 2026–2035 ambition for children and care workers.",
  },
  {
    name: "Knowledge",
    href: "/knowledge-events",
    title: "Knowledge Hub & Events | Uthabiti Africa",
    description:
      "Research, policy briefs, field stories, and continental convenings including the Africa Childcare Forum.",
  },
  {
    name: "Blog",
    href: "/knowledge-events#news",
    title: "Blog | Uthabiti Africa",
    description:
      "Stories and updates from Uthabiti Africa on childcare, caregivers, and the care economy.",
  },
  {
    name: "Partner",
    href: "/partner-connect",
    title: "Partner & Connect | Uthabiti Africa",
    description:
      "Partnership pathways and a direct enquiry to Uthabiti Africa Foundation or Advisory Services.",
  },
];

export const utilityAudiences = [
  { name: "Care Workers", href: "/?audience=care#pathway-care", id: "care" },
  { name: "Governments", href: "/?audience=gov#pathway-gov", id: "gov" },
  { name: "Donors", href: "/?audience=donor#pathway-donor", id: "donor" },
  { name: "Employers", href: "/?audience=emp#pathway-emp", id: "emp" },
];

export const utilityRoutes = [
  { name: "Donate", href: "/donate" },
  { name: "Careers", href: "/careers" },
  { name: "Insights", href: "/insights" },
];

export const partnerBrands = [
  {
    name: "Collaborative SACCO",
    href: "https://collaborativesacco.co.ke/",
    logo: "/logos/sacco-logo.png",
  },
  {
    name: "MamaPlus",
    href: "https://mamaplus.co.ke/",
    logo: "/logos/mamaplus-logo.png",
  },
  {
    name: "Network for Women in Childcare",
    href: "https://networkforwomeninchildcare.org/",
    logo: "/logos/NWC-logo.png",
  },
];

export const stakeholderOptions = [
  { value: "government", label: "Government / Policy Maker" },
  { value: "donor", label: "Donor / Philanthropic Foundation" },
  { value: "employer", label: "Corporate Employer / Enterprise" },
  { value: "caregiver", label: "Caregiver / Childcare Center Owner" },
  { value: "researcher", label: "Academic / Researcher" },
  { value: "media", label: "Media / Press Inquiry" },
  { value: "finance", label: "Financial Institution" },
  { value: "training", label: "Training Institution" },
  { value: "civil-society", label: "Civil Society" },
  { value: "technology", label: "Technology Partner" },
];

export const interestOptions = [
  { value: "policy", label: "Policy Advisory & Technical Assistance (UAAS)" },
  { value: "ucei", label: "UCEI Capital & Program Investment" },
  { value: "mamaplus", label: "MamaPlus Training & Center Design" },
  { value: "network", label: "Network for Women in Childcare" },
  { value: "research", label: "Research & Event Collaboration" },
];

export const home = {
  kicker: "Uthabiti Africa · Care economy infrastructure",
  title: "Building Africa’s Care Economy Infrastructure.",
  lede:
    "We connect caregivers, policymakers, enterprise leaders, and investors to transform early childhood care into a recognized engine of economic growth, women's empowerment, and child development across Africa.",
  primaryCta: { label: "Explore the Care Blueprint", href: "/work-ucei" },
  secondaryCta: { label: "Partner With Us", href: "/partner-connect" },
  pathwayIntro: {
    eyebrow: "Choose your pathway",
    title: "How can Uthabiti Africa support your goals?",
    lede:
      "Select your path below to discover targeted resources, policy frameworks, and partnership opportunities.",
  },
  pathways: [
    {
      id: "care",
      index: "01",
      audience: "Caregivers & Practitioners",
      title: "Professionalize Your Care Practice",
      body: "Access certified training through MamaPlus, connect with 11,000+ care workers, and unlock business growth support.",
      cta: "Join the Caregivers Network",
      href: org.joinUrl,
      external: true,
    },
    {
      id: "gov",
      index: "02",
      audience: "Governments & Policymakers",
      title: "Shape National Care Policy",
      body: "Leverage our evidence-based policy blueprints, legislative insights, and county-level implementation frameworks.",
      cta: "Access Policy Blueprints",
      href: "/impact-2035",
    },
    {
      id: "donor",
      index: "03",
      audience: "Donors & Foundations",
      title: "Invest in Scalable Impact",
      body: "Co-fund transformational care infrastructure, workforce development hubs, and regional research initiatives.",
      cta: "Explore Investment Pillars",
      href: "/work-ucei#pillars",
    },
    {
      id: "emp",
      index: "04",
      audience: "Businesses & Employers",
      title: "Build Care-Friendly Workplaces",
      body: "Implement employer-supported childcare solutions that boost workforce productivity and gender equity.",
      cta: "Schedule an Employer Consultation",
      href: "/partner-connect?category=employer&interest=policy&topic=Workplace%20care%20consultation#form",
    },
  ],
  metricsTitle: "Driving Measurable Change Across the Care Ecosystem",
  metrics: [
    {
      value: "11,000+",
      label: "Care workers connected and supported through the Network for Women in Childcare.",
    },
    {
      value: "60+",
      label: "Partner organizations collaborating under Collaborative Action for Childcare (CAC).",
    },
    {
      value: "1,500+",
      label: "Convening participants driving regional dialogue across Africa.",
    },
    {
      value: "2",
      label: "Regional innovation hubs operational in Nairobi and Bungoma through MamaPlus.",
    },
  ],
  decade: [
    { value: "400+", label: "Childcare Champions" },
    { value: "3", label: "Countries engaged: Kenya, Uganda, Malawi" },
    { value: "100,000+", label: "Care workers to support by 2035" },
    { value: "10 million", label: "Children to reach with better care by 2035" },
  ],
  ecosystem: {
    eyebrow: "How we operate",
    title: "An Integrated Engine for Care Infrastructure",
    body: "Transforming early childhood care requires more than isolated projects; it demands a connected ecosystem. Uthabiti Africa operates across two unified arms to bridge public-benefit impact with market-driven scalability.",
    arms: [
      {
        title: "Uthabiti Africa Foundation",
        body: "Our non-profit arm driving community grants, grassroots capacity building, and public advocacy.",
        href: "/about-ecosystem#foundation",
      },
      {
        title: "Uthabiti Africa Advisory Services (UAAS)",
        body: "Our technical assistance arm providing specialized consulting to governments, development finance institutions, and corporate employers.",
        href: "/work-ucei#uaas",
      },
    ],
    ucei:
      "All our initiatives align under the Uthabiti Care Economy Infrastructure (UCEI) framework — a strategic blueprint designed to organize caregiver networks, professionalize early education, and secure long-term financing for care across the continent.",
    cta: { label: "Discover Our Ecosystem Architecture", href: "/about-ecosystem" },
  },
  focus: {
    eyebrow: "Where we focus our work",
    title: "Our Core Pillars of Action",
    items: [
      {
        title: "Workforce Professionalization & Training",
        body: "Through MamaPlus training centers and center design frameworks, we provide early care workers with practical skills, safety standards, and business tools to build sustainable care practices.",
      },
      {
        title: "Policy Reform & System Strengthening",
        body: "We partner with county and national governments — including landmark policy initiatives in Nairobi and Kisumu — to draft, advocate for, and enforce care economy legislation.",
      },
      {
        title: "Market Facilitation & Employer Solutions",
        body: "We assist corporate leaders and small enterprises in designing accessible workplace childcare solutions that keep parents — especially mothers — in the workforce.",
      },
      {
        title: "Evidence, Research & Convenings",
        body: "From publishing flagship reports on the status of female childcare workers to hosting the annual Africa Childcare Forum, we generate data that shapes policy and investment decisions.",
      },
    ],
  },
  close: {
    title: "Ready to Shape the Future of Care in Africa?",
    body: "Whether you are scaling a local childcare enterprise, establishing municipal care policies, or seeking high-impact investment opportunities, Uthabiti Africa is your strategic partner.",
    primary: { label: "Start a Partnership Conversation", href: "/partner-connect" },
    secondary: { label: "Read Our Latest Research", href: "/knowledge-events" },
  },
};

export const about = {
  kicker: "Who we are",
  title: "Systems-Focused. Collaboration-Driven.",
  lede:
    "We were founded to address a critical continent-wide challenge: early childhood care is indispensable to Africa’s economy, yet the systems, institutions, and workers supporting it remain under-funded and fragmented.",
  narrative: [
    "Established in 2018 by Founder Asayya Imaya and formally registered in 2019 in Kenya, Uthabiti Africa was created to transform the early childhood care landscape across Africa. Rather than implementing short-term, isolated projects, Uthabiti acts as an ecosystem builder, market facilitator, and advisory partner.",
    "We bring together governments, development institutions, local enterprises, and caregivers to build durable, continent-wide care infrastructure that empowers women, protects children, and unlocks economic growth.",
  ],
  vision: {
    title: "Our Vision",
    body: "An Africa where early childhood care is fully recognized, valued, and supported as essential social and economic infrastructure.",
  },
  mission: {
    title: "Our Mission",
    body: "To build and facilitate the integrated systems, institutional partnerships, viable markets, and infrastructure needed to strengthen Africa’s care economy.",
  },
  philosophy: {
    title: "Our Core Philosophy",
    quote: "We Collaborate. We Don't Compete.",
    body: "No single institution can solve the care crisis alone. Lasting progress requires uniting diverse stakeholders around shared priorities, building on existing strengths, and supporting locally owned solutions.",
  },
  convictions: [
    {
      title: "Children and Caregivers at the Centre",
      body: "The quality of early learning and the dignity, safety, and rights of those providing care must remain central to every policy and market intervention.",
    },
    {
      title: "Government in the Lead",
      body: "Sustainable, large-scale care systems require public leadership, robust legislation, and long-term institutional ownership.",
    },
    {
      title: "Collective Action",
      body: "Realizing a thriving care economy depends on active collaboration across government ministries, corporate employers, civil society, research bodies, and community organizations.",
    },
  ],
  principlesIntro: "Our work across the continent is guided by eight core commitments.",
  principles: [
    {
      title: "African Leadership & Local Grounding",
      body: "Solutions designed by and for African communities, respecting local contexts and institutional structures.",
    },
    {
      title: "Evidence-Informed Action",
      body: "Grounding policy advocacy and investment decisions in rigorous market research and field data.",
    },
    {
      title: "Worker Dignity & Decent Work",
      body: "Championing fair compensation, safe working environments, and formal professional recognition for all care workers.",
    },
    {
      title: "Safeguarding & Quality Assurance",
      body: "Embedding strict child protection, safety standards, and early learning quality across all care centers and networks.",
    },
    {
      title: "Inclusive Economic Growth",
      body: "Enabling mothers and female caregivers to participate fully in education, employment, and entrepreneurship.",
    },
    {
      title: "Enterprise & Market Viability",
      body: "Strengthening childcare micro-enterprises so they can achieve financial sustainability and growth.",
    },
    {
      title: "Institutional Accountability",
      body: "Operating with transparency, clear governance, and measurable social impact.",
    },
    {
      title: "Innovation & Systems Thinking",
      body: "Connecting fragmented services, technology platforms, and financing mechanisms into one integrated infrastructure.",
    },
  ],
  journey: [
    {
      year: "2018",
      title: "The Idea Takes Shape",
      body: "Conceived around the urgent need to professionalize early childhood care and create high-quality employment opportunities for young women across Africa.",
    },
    {
      year: "2019",
      title: "Institutional Establishment",
      body: "Formally registered in Kenya as an ecosystem development, advisory, and collaborative action platform.",
    },
    {
      year: "2021",
      title: "Collaborative Action Platform",
      body: "Launched the Collaborative Action for Childcare (CAC) initiative in urban Kenya to unite government agencies, non-state actors, and community leaders.",
    },
    {
      year: "2022–2024",
      title: "Regional & Policy Breakthroughs",
      body: "Co-designed the Action for Paid Childcare Transformation Project in Malawi; supported the enactment of the Kisumu County Childcare Act and Nairobi City County Childcare Facilities Regulations.",
    },
    {
      year: "2025–2026",
      title: "Continental Mobilization",
      body: "Advanced regional dialogue through the Africa Childcare Forum from Kigali to Mombasa, strengthening public leadership across African nations.",
    },
    {
      year: "2026–2035",
      title: "Africa Childcare Decade",
      body: "Mobilizing regional partners under the UCEI framework to support 100,000+ care workers and improve care access for 10 million children.",
    },
  ],
  armsIntro:
    "Uthabiti Africa operates through two primary corporate entities and three specialized delivery platforms to maximize public impact and enterprise scalability.",
  arms: [
    {
      id: "uaas-about",
      badge: "Social enterprise",
      title: "Uthabiti Africa Advisory Services Ltd (UAAS)",
      body: "Our founding social enterprise and advisory arm. UAAS provides technical assistance, policy design, institutional support, and market development services to governments, corporate employers, and development partners.",
      meta: [
        ["Funding", "Advisory contracts, consultancy fees, and institutional partnerships."],
        ["Audiences", "National and county governments, corporate employers, DFIs, and market builders."],
        ["Proof", "Kisumu Childcare Bill and Nairobi 2025 regulations advisory; Malawi expansion co-design; NITA occupational standards."],
      ],
    },
    {
      id: "foundation",
      badge: "Charitable arm",
      title: "Uthabiti Africa Foundation",
      body: "Our charitable and public-benefit arm, dedicated to managing community grants, public-interest initiatives, and philanthropic partnerships. It mobilizes catalytic funding for community childcare where commercial markets alone cannot reach, including support for vulnerable families and pathways for adolescent and young mothers.",
      meta: [
        ["Funding", "Philanthropic grants, catalytic donor funding, and public-benefit sponsorships."],
        ["Audiences", "Foundations, development partners, community organizations, and underserved families."],
        ["Proof", "Community-based childcare models and livelihood pathways for young mothers."],
      ],
    },
  ],
  platforms: [
    {
      id: "mamaplus",
      badge: "Workforce & enterprise",
      title: "MamaPlus — Workforce Training & Care Center Innovation",
      overview:
        "MamaPlus is Uthabiti Africa’s operational arm dedicated to professionalizing early care workers and raising the quality standard of community childcare centers. Operating physical innovation hubs in Nairobi and Bungoma, MamaPlus bridges the gap between informal caregiving and accredited professional practice, including Recognition of Prior Learning and centre design.",
      offerings: [
        "Certified caregiver curriculum covering early childhood development, child nutrition, hygiene, responsive caregiving, and emergency safety.",
        "Care center space design and setup: architectural guidelines, safety standards, and low-cost learning equipment for urban informal settlements and rural communities.",
        "Micro-enterprise incubation: business tools, record-keeping, and financial management so informal providers can run sustainable enterprises.",
      ],
      serves: [
        "Care workers and micro-entrepreneurs seeking formal training, recognized certification, and business growth support.",
        "Community-based organizations upgrading daycare facilities to meet quality and safety standards.",
      ],
      logo: "/logos/mamaplus-logo.png",
      site: "https://mamaplus.co.ke/",
      ctas: [
        { label: "Visit MamaPlus", href: "https://mamaplus.co.ke/", external: true },
        { label: "Enroll in MamaPlus Training", href: "/partner-connect?category=caregiver&interest=mamaplus&topic=MamaPlus%20training%20enquiry#form" },
        { label: "Partner on Center Innovation", href: "/partner-connect?category=training&interest=mamaplus&topic=Center%20innovation%20partnership#form" },
      ],
    },
    {
      id: "network",
      badge: "11,000+ members",
      title: "Network for Women in Childcare — Caregiver Support & Empowerment",
      overview:
        "The Network for Women in Childcare is Africa’s largest peer-led community of early childhood care workers. Bringing together over 11,000 caregivers, supported on the ground by 400+ Childcare Champions, the network amplifies worker voices, promotes fair working conditions, and provides essential peer support. Registration is open to childcare workers across Kenya and beyond.",
      offerings: [
        "Peer learning and mentorship through community circles, digital forums, and knowledge-sharing between seasoned providers and emerging care workers.",
        "Professional recognition and advocacy that treats caregiving as a respected economic profession, through collective voice and public campaigns.",
        "Economic security and financial inclusion, connecting members to savings groups, micro-loans, emergency support, and healthcare coverage options.",
      ],
      serves: [
        "Childcare workers and home-based caregivers looking for peer support, skill building, and collective advocacy.",
        "Advocacy groups and labor organizations seeking grassroots worker perspectives for policy discussions.",
      ],
      logo: "/logos/NWC-logo.png",
      site: "https://networkforwomeninchildcare.org/",
      ctas: [
        { label: "Visit the Network", href: "https://networkforwomeninchildcare.org/", external: true },
        { label: "Join 11,000+ Caregivers", href: org.joinUrl, external: true },
        { label: "Support Caregiver Welfare", href: "/partner-connect?category=donor&interest=network&topic=Support%20caregiver%20welfare#form" },
      ],
    },
    {
      id: "cac",
      badge: "Coalition & forums",
      title: "Collaborative Action for Childcare (CAC) — Ecosystem & Policy Platform",
      overview:
        "Collaborative Action for Childcare is a multi-stakeholder coalition uniting over 60 partner organizations across public policy, private enterprise, philanthropy, and civil society. Launched in 2021, CAC is the primary alliance for systemic care reform and hosts signature convenings.",
      offerings: [
        "Policy and advocacy coalitions aligning non-state actors and government leaders around legislative priorities and public budget allocations for early care.",
        "Africa Childcare Forum and regional convenings, including the Women in Childcare Forum, bringing together policymakers, researchers, and practitioners. More than 1,500 people have joined past sessions.",
        "Evidence and knowledge dissemination, translating research such as the Status of Female Childcare Workers report into policy briefs.",
        "Upcoming calendar: 3rd Africa Childcare Forum, Kampala, 17–21 May 2027; Women in Childcare Forum and Caregiver Awards, Mombasa, 25–26 November 2027; Global Childcare Forum in 2028.",
      ],
      serves: [
        "Foundations and donors seeking strategic co-funding across multi-stakeholder initiatives.",
        "NGOs and policy think tanks joining joint advocacy and regional care-economy research.",
      ],
      ctas: [
        { label: "Join the CAC Alliance", href: "/partner-connect?category=civil-society&interest=research&topic=Join%20the%20CAC%20alliance#form" },
        { label: "Explore Regional Convenings", href: "/knowledge-events#events" },
      ],
    },
  ],
  footprint: {
    title: "Geographic Footprint & Approach",
    lede: "Uthabiti Africa operates with a continental vision rooted in local partnership.",
    points: [
      "Headquarters in Nairobi, Kenya.",
      "Formally registered and operational in Uganda, where Collaborative Action for Childcare supports implementation of the Early Childhood Care and Education (ECCE) Policy 2025.",
      "Active project delivery in Malawi, including co-design of the Action for Paid Childcare Transformation Project.",
      "Regional engagement with public institutions, researchers, and care practitioners across East, Southern, and Central Africa.",
    ],
    close:
      "Rather than building parallel structures, we work directly through existing national ministries, county governments, and community organizations to ensure institutional ownership and long-term sustainability.",
    ugandaEmail: org.ugandaEmail,
  },
  leadership: {
    title: "Leadership",
    body: "Uthabiti Africa was conceived in 2018 by founder Asayya Imaya and formally registered in Kenya in 2019. The institution is led as an ecosystem builder: children and caregivers at the centre, government in the lead, and collective action across markets.",
  },
  close: {
    title: "Join us in building the infrastructure for Africa's care economy.",
    primary: { label: "Explore UCEI Investment Pillars", href: "/work-ucei#pillars" },
    secondary: { label: "Connect with Our Advisory Team", href: "/partner-connect?category=government&interest=policy#form" },
    tertiary: { label: "Join the Caregivers Network", href: org.joinUrl, external: true },
  },
};

export const work = {
  kicker: "What we do",
  title: "Integrated Solutions for Africa's Care Economy",
  lede:
    "From caregiver training to national policy reform and employer-supported childcare, Uthabiti Africa delivers connected platforms designed to professionalize, scale, and finance early childhood care across the continent.",
  pillarsIntro: {
    eyebrow: "Practice pillars",
    title: "Four areas that power the care infrastructure",
    lede: "These practice areas are the operating base. UCEI is how they become one investable system, rather than a separate project.",
  },
  pillars: [
    {
      title: "Care Services & Human Development",
      body: "Early learning, foundational literacy and numeracy, school readiness, and the health and nutrition touchpoints that make a care centre useful to children and families.",
    },
    {
      title: "Workforce & Enterprise Development",
      body: "Vocational training, recognition of prior learning, occupational standards, centre design, and the business tools that turn informal caregiving into a viable enterprise. MamaPlus hubs in Nairobi and Bungoma carry this work.",
    },
    {
      title: "Research, Policy & Institutional Development",
      body: "Evidence, legislative drafting, and regulatory enforcement with county and national governments, including the Kisumu County Childcare Act and Nairobi City County Childcare Facilities Regulations.",
    },
    {
      title: "Ecosystem Infrastructure",
      body: "The connecting layer: finance, digital visibility, standards, employer demand, and the coalition platforms that keep workers, enterprises, and public institutions in one market.",
    },
  ],
  ucei: {
    eyebrow: "Flagship framework",
    title: "From Fragmented Initiatives to Connected Infrastructure.",
    lede:
      "The Uthabiti Care Economy Infrastructure (UCEI) is the continent’s overarching framework designed to organize, professionalize, connect, and finance early childhood care. We bring together care workers, small enterprises, financial institutions, technology platforms, and public policy to build a sustainable care market.",
    primary: { label: "Explore the 10 Partnership Pillars", href: "#pillars" },
    secondary: {
      label: "Request the UCEI Framework Brief",
      href: "/partner-connect?category=donor&interest=ucei&topic=Request%20the%20UCEI%20framework%20brief#form",
    },
  },
  why: {
    title: "Why UCEI? The Need for Infrastructure",
    paragraphs: [
      "Africa’s care economy is sustained by millions of dedicated workers, family providers, local childcare centers, and community leaders. However, these vital actors currently operate in fragmented isolation. Caregivers lack formal recognition and fair wages; childcare enterprises struggle without access to credit or business training; and parents are left with limited affordable, high-quality choices.",
      "Isolated projects and short-term interventions cannot solve a systemic bottleneck. Sustainable transformation requires infrastructure — the underlying architecture that links workforce standards, enterprise capital, regulatory policy, digital tools, and market demand into a self-sustaining ecosystem.",
    ],
    thesis:
      "Childcare is not merely a social welfare service. It is foundational economic infrastructure that enables workforce participation, drives gender equity, creates jobs, and secures early childhood development.",
  },
  systemsTitle: "The 6 Integrated Systems of UCEI",
  systemsLede:
    "UCEI organizes care infrastructure into six interconnected building blocks that move the sector from informal fragmentation to coordinated scale.",
  systems: [
    {
      title: "Workforce Professionalization Systems",
      body: "Establishing occupational standards, competency frameworks, certification pathways, and Recognition of Prior Learning (RPL) so care work is respected as a skilled, dignified profession.",
    },
    {
      title: "Enterprise & Service Delivery Models",
      body: "Equipping home-based and community childcare providers with business management skills, safety standards, and licensing support to turn informal caregiving into viable, scalable enterprises.",
    },
    {
      title: "Capital & Financial Inclusion Frameworks",
      body: "Unlocking dedicated financial products — including micro-loans, working capital, savings groups, and insurance — tailored to the cash flows of care workers and childcare small businesses.",
    },
    {
      title: "Digital Innovation & Data Infrastructure",
      body: "Leveraging mobile platforms, GIS mapping, and management information systems to make care services visible, track market coverage, and connect care providers directly with parents and employers.",
    },
    {
      title: "Quality, Standards & Public Governance",
      body: "Working side-by-side with national and county governments to establish clear regulatory guidelines, safeguarding protocols, and institutional frameworks that guarantee child safety and service quality.",
    },
    {
      title: "Market Development & Employer Engagement",
      body: "Engaging corporate employers, industrial zones, and commercial markets to sponsor workplace childcare, expand employee benefits, and drive sustained market demand for quality care.",
    },
  ],
  pillarsTable: {
    title: "The 10 Strategic Partnership Pillars",
    lede: "Ten structured investment and co-creation pillars where governments, foundations, investors, technology providers, and research institutions can align resources and expertise.",
    rows: [
      ["1. Research, Evidence & Knowledge Development", "Sector mapping, market assessments, policy analysis, and female workforce data generation.", "Build the continent's definitive evidence base to guide capital allocation and public policy reform."],
      ["2. Foundational Learning & Early Development", "Connecting early childhood care with literacy, numeracy, and school readiness frameworks.", "Ensure early care environments directly support long-term cognitive and educational outcomes."],
      ["3. Workforce Development & Professionalisation", "Vocational training, RPL certification, occupational standards, and peer networks.", "Professionalize care workers, granting accredited qualifications and fair compensation."],
      ["4. Care Enterprise Development & Entrepreneurship", "Business incubation, mentorship, center design, and enterprise formalization tools.", "Turn informal, home-based care setups into sustainable, safe, and profitable small businesses."],
      ["5. Financial Inclusion & Investment", "Customized credit lines, micro-insurance, enterprise finance, and social impact investment.", "Channel capital into care micro-enterprises and provide care workers with financial safety nets."],
      ["6. Digital Innovation & Data Systems", "Mobile workforce management, service directory apps, and sector intelligence mapping.", "Create digital visibility for informal care providers and streamline parent-caregiver matching."],
      ["7. Quality, Standards & Policy Development", "Legislative drafting, regulatory guidelines, quality assurance, and safeguarding enforcement.", "Institutionalize care standards in partnership with national and municipal government leaders."],
      ["8. Health, Nutrition & Family Wellbeing", "Integrating maternal-child health checks, immunization tracking, and nutrition into care centers.", "Transform childcare centers into community health and early intervention touchpoints."],
      ["9. Market Development & Employer Engagement", "Workplace childcare policy design, employer co-funding models, and market demand creation.", "Encourage private sector employers to invest in childcare as a workforce productivity strategy."],
      ["10. Strategic Pilots & Scale Demonstrations", "Testing innovative, localized care delivery models in urban informal settlements and rural areas.", "Generate operational blueprints that can be adapted and scaled across African municipalities."],
    ],
  },
  actors: {
    title: "Partnering Through UCEI",
    lede: "No single institution can build care infrastructure alone. Each actor contributes a core strength.",
    rows: [
      ["Governments & Public Authorities", "Lead policy adoption, regulatory integration, and public funding mechanisms."],
      ["Development Partners & Foundations", "Provide catalytic seed capital, technical assistance, and innovation grants."],
      ["Research Institutions & Universities", "Drive rigorous data collection, impact evaluations, and policy briefs."],
      ["Financial Institutions & Social Investors", "Develop specialized credit products, social impact bonds, and enterprise financing."],
      ["Technology Companies", "Deploy digital tools, infrastructure platforms, and data analytics to connect stakeholders."],
      ["Employers & Corporate Leaders", "Co-fund workplace care options and champion care-friendly labor policies."],
      ["Training Institutions & Vocational Colleges", "Deliver accredited curricula, practical certifications, and skill upgrades."],
    ],
  },
  uaas: {
    id: "uaas",
    title: "Uthabiti Africa Advisory Services Ltd (UAAS)",
    overview:
      "UAAS is our specialized technical assistance entity. It works directly with corporate employers, real estate developers, municipal governments, and international development agencies to design, implement, and evaluate customized care solutions.",
    services: [
      "Workplace childcare solutions: on-site centers, care subsidies, or consortium daycares that support retention and productivity.",
      "Municipal and public policy consulting: care economy diagnostics, legislative drafting, and regulatory enforcement, building on frameworks in Nairobi and Kisumu.",
      "Care market and feasibility assessments: localized market surveys, willingness-to-pay analyses, and infrastructure readiness studies for investors and DFIs.",
      "Workforce professionalization pathways and occupational standards with national bodies such as NITA.",
    ],
    serves: [
      "Corporate employers and HR leaders improving retention and gender equality goals.",
      "Governments and municipal authorities needing policy design and regulatory compliance support.",
      "Development finance institutions embedding care infrastructure into economic development programs.",
    ],
    ctas: [
      { label: "Request Advisory Consultation", href: "/partner-connect?category=government&interest=policy&topic=Advisory%20consultation#form" },
      { label: "Request the Workplace Care Guide", href: "/partner-connect?category=employer&interest=policy&topic=Request%20the%20workplace%20care%20guide#form" },
    ],
  },
  matrix: {
    title: "Stakeholder Solution Matrix",
    lede: "How each group connects to a platform and a next step.",
    rows: [
      ["Care Workers & Daycare Owners", "Skill certification, center safety standards, peer support", "MamaPlus & Network for Women in Childcare", "Enroll in training and register for network membership"],
      ["Employers & Corporate Leaders", "Workplace productivity, employee retention, female leadership", "Uthabiti Africa Advisory Services (UAAS)", "Request a workplace care feasibility assessment"],
      ["Governments & Policymakers", "Legislative drafting, care standards, public budget allocation", "UAAS & Collaborative Action for Childcare (CAC)", "Access policy frameworks and join municipal working groups"],
      ["Donors & Research Partners", "Scalable evidence, co-funding, systemic policy reform", "Uthabiti Africa Foundation & CAC Alliance", "Co-fund regional programs and participate in research forums"],
    ],
  },
  close: {
    title: "Let’s Build Sustainable Care Infrastructure Together",
    body: "Whether you need caregiver training, corporate advisory services, or strategic policy collaboration, Uthabiti Africa has the platform to support your mission.",
    primary: { label: "Schedule a Consultation", href: "/partner-connect#form" },
    secondary: {
      label: "Request the Platform Overview",
      href: "/partner-connect?interest=ucei&topic=Request%20the%20platform%20overview#form",
    },
  },
};

export const impact = {
  kicker: "Proof and scale",
  title: "Evidence that the care economy can be built",
  lede:
    "Measured reach, legislative precedents, and a 2026–2035 roadmap for the Africa Childcare Decade.",
  metrics: [
    { value: "11,000+", label: "Care workers actively connected through the Network for Women in Childcare." },
    { value: "400+", label: "Childcare Champions supporting members on the ground." },
    { value: "60+", label: "Partner organizations aligned under Collaborative Action for Childcare." },
    { value: "1,500+", label: "Leaders and delegates engaged through continental convenings." },
    { value: "7", label: "Conferences convened across the childcare movement." },
    { value: "2", label: "Innovation hubs running training and quality assurance in Nairobi and Bungoma." },
    { value: "3", label: "Countries of active engagement: Kenya, Uganda, and Malawi." },
  ],
  pillarsTitle: "Where the results sit",
  pillars: [
    {
      title: "Worker Voice",
      body: "11,000+ members of the Network for Women in Childcare, supported by 400+ Childcare Champions, give frontline workers a collective voice in policy and research.",
    },
    {
      title: "Policy & Legislation",
      body: "Advisory support for the Kisumu County Childcare Act and the Nairobi City County Childcare Facilities Regulations, 2025, so home-based and community care can be recognized, licensed, and financed.",
    },
    {
      title: "Workforce Recognition",
      body: "Occupational standards and recognition of prior learning pathways developed with national training institutions, including NITA, so care work can be certified as skilled work.",
    },
    {
      title: "Evidence",
      body: "The 2023 study of female childcare workers in Kenya — covering about 1,200 workers — found that over 80% of informal childcare workers operate without formal certification or financial safety nets.",
    },
    {
      title: "CAC & Forums",
      body: "A 60+ member coalition and seven conferences, including the Africa Childcare Forum and the Women in Childcare Forum, have brought more than 1,500 participants into the same conversation.",
    },
    {
      title: "UCEI Foundations",
      body: "The care economy infrastructure framework now organizes workforce, enterprise, finance, data, standards, and employer demand as one investment blueprint for 2026–2035.",
    },
  ],
  cases: [
    {
      title: "Transforming Municipal Care Policy in Kisumu & Nairobi",
      challenge: "Rapid urbanization left dense informal settlements with inadequate, unsafe informal childcare centers.",
      solution:
        "Uthabiti Africa partnered with municipal health and education departments to draft standardized childcare guidelines and legislative frameworks.",
      outcome:
        "Municipal recognition of home-based daycare centers, paving the way for public investment and formal licensing.",
    },
    {
      title: "Professionalizing Grassroots Caregivers through MamaPlus",
      challenge: "Caregivers were operating micro-nurseries without pedagogical training, health protocols, or financial management tools.",
      solution:
        "Intensive training modules delivered through MamaPlus centers in Nairobi and Bungoma, coupled with business mentorship.",
      outcome:
        "Certified caregivers reported a 40% increase in monthly enterprise revenue and significantly improved child nutrition and safety standards.",
    },
  ],
  decade: {
    title: "Africa Childcare Decade, 2026–2035",
    body: "Mobilizing regional partners under the UCEI framework to support 100,000+ care workers and improve care access for 10 million children. The decade builds on public leadership, from the Kisumu and Nairobi reforms to continental forums moving from Kigali and Mombasa toward Kampala in 2027.",
    points: [
      "100,000+ care workers supported with training, recognition, and peer networks.",
      "Better care access for 10 million children.",
      "Public institutions in the lead, with markets, finance, and research plugged into the same infrastructure.",
    ],
  },
  close: {
    title: "See the evidence behind the numbers",
    primary: { label: "Explore Our Knowledge Hub", href: "/knowledge-events" },
    secondary: { label: "Discuss a Scale Partnership", href: "/partner-connect?category=donor&interest=ucei#form" },
  },
};

export const knowledge = {
  kicker: "Knowledge and events",
  title: "Evidence, Data, and Action: Driving Africa’s Care Economy Transformation",
  lede:
    "Access ground-breaking research, policy frameworks, field insights, and continent-wide convening platforms shaping early childhood care infrastructure across Africa.",
  primary: { label: "Browse Research Library", href: "#library" },
  secondary: { label: "Explore Upcoming Events", href: "#events" },
  libraryIntro: {
    title: "Evidence-Based Insights for Care Sector Reform",
    body: "Effective care policy and investment require rigorous data. Uthabiti Africa generates, synthesizes, and disseminates research to inform governments, development partners, and childcare entrepreneurs across the continent.",
  },
  featured: {
    title: "Status of Female Childcare Workers in Kenya (2023)",
    overview:
      "A comprehensive national study examining working conditions, earnings, professional training gaps, and health outcomes for women in early childhood care. The study reached about 1,200 workers.",
    finding:
      "Over 80% of informal childcare workers operate without formal certification or financial safety nets, underscoring the urgent need for structured workforce professionalization.",
    audience: "Policymakers, researchers, labor advocates, and donor partners.",
    cta: {
      label: "Request the Full Report",
      href: "/partner-connect?category=researcher&interest=research&topic=Request%20Status%20of%20Female%20Childcare%20Workers%20in%20Kenya%20(2023)#form",
    },
  },
  categories: [
    {
      title: "Policy Briefs & Legislation",
      description: "Legal analyses and municipal frameworks for institutionalizing care.",
      titles: [
        "County Childcare Policy Framework: Kisumu & Nairobi Case Studies",
        "Financing Municipal Care Infrastructure",
      ],
      action: {
        label: "Request Policy Briefs",
        href: "/partner-connect?category=government&interest=policy&topic=Request%20policy%20briefs#form",
      },
    },
    {
      title: "Workforce Development",
      description: "Curriculum guides, center design standards, and training toolkits.",
      titles: [
        "MamaPlus Childcare Quality Standards & Center Guidelines",
        "Caregiver Health and Safety Manual",
      ],
      action: {
        label: "Request Toolkits",
        href: "/partner-connect?category=caregiver&interest=mamaplus&topic=Request%20workforce%20toolkits#form",
      },
    },
    {
      title: "Market & Enterprise",
      description: "Business models, financial mechanics, and corporate employer guides.",
      titles: [
        "Employer-Supported Childcare: A Business Case for African Enterprises",
        "Care Enterprise Sustainability Blueprint",
      ],
      action: {
        label: "Request Enterprise Guides",
        href: "/partner-connect?category=employer&interest=policy&topic=Request%20enterprise%20guides#form",
      },
    },
    {
      title: "Regional Research",
      description: "Continental syntheses and multi-country benchmarking studies.",
      titles: [
        "Mapping Care Infrastructure Across East and West Africa",
        "UCEI Investment & Financing Baseline",
      ],
      action: {
        label: "Request the Research Catalog",
        href: "/partner-connect?category=researcher&interest=research&topic=Request%20the%20research%20catalog#form",
      },
    },
  ],
  convenings: {
    title: "Bringing Ecosystem Leaders Together",
    body: "Real systemic change happens when practitioners, advocates, financiers, and government leaders sit at the same table. Uthabiti Africa convenes regional fora to align priorities and accelerate action under the Africa Childcare Decade (2026–2035).",
    items: [
      {
        title: "Africa Childcare Forum (ACF)",
        points: [
          "The flagship pan-African gathering for policymakers, investors, international agencies, and civil society leaders.",
          "Focus: high-level policy alignment, cross-border financing, and scaling care infrastructure.",
          "More than 1,500 delegates have convened across past sessions, from Kigali toward Mombasa.",
          "Next: 3rd Africa Childcare Forum, Kampala, Uganda, 17–21 May 2027.",
        ],
        ctas: [
          { label: "Register Interest", href: "/partner-connect?category=government&interest=research&topic=Register%20interest%3A%20Africa%20Childcare%20Forum%202027%20Kampala#form" },
        ],
      },
      {
        title: "Women in Childcare Forum & Advocacy Summit",
        points: [
          "A platform for care workers, grassroots entrepreneurs, and labor representatives.",
          "Focus: wages, organizing, safety, social protection, and leadership for women in care.",
          "Connected directly to the 11,000+ member Network for Women in Childcare.",
          "Next: Regional Women in Care Summit, Mombasa, Kenya, 25–26 November 2027.",
        ],
        ctas: [
          { label: "Join the Forum", href: "/partner-connect?category=caregiver&interest=research&topic=Women%20in%20Childcare%20Forum%202027%20Mombasa#form" },
          { label: "Submit a Presentation Proposal", href: "/partner-connect?category=researcher&interest=research&topic=Presentation%20proposal%3A%20Women%20in%20Childcare%20Forum#form" },
        ],
      },
      {
        title: "Caregiver Excellence & Advocacy Awards",
        points: [
          "Annual recognition for frontline care workers, innovative center directors, and local champions.",
          "Focus: the dignity of care work and community-led solutions.",
        ],
        ctas: [
          { label: "Nominate a Caregiver", href: "/partner-connect?category=caregiver&interest=network&topic=Nominate%20a%20caregiver%20for%20the%20Excellence%20Awards#form" },
        ],
      },
      {
        title: "2028 convenings",
        points: [
          "Global Childcare Forum, 2028.",
          "National policy conference in Nairobi, 2028, alongside a regional workshop.",
        ],
        ctas: [
          { label: "Inquire About Event Partnership", href: "/partner-connect?interest=research&topic=2028%20event%20partnership#form" },
        ],
      },
    ],
  },
  news: [
    {
      title: "Climate Change Hurts Children—But Caregivers Carry the Weight",
      author: "Asayya Imaya",
      date: "Dec 5, 2025",
      category: "Climate",
      excerpt:
        "A new advocacy brief released by Samuel Hall and Uthabiti Africa reveals a critical and long-overlooked truth: climate action is failing caregivers. While global and national climate strategies focus on infrastructure and emissions, the people holding families together are left out of the plan.",
    },
    {
      title: "The Role of Female Childcare Workers in Quality, Affordable Childcare in Africa",
      author: "Asayya Imaya",
      date: "Jun 20, 2024",
      category: "Childcare",
      excerpt:
        "In Africa, the quest for quality, affordable childcare is heavily reliant on the contributions of female childcare workers. These women are not just caregivers; they are the backbone of early childhood care, and their working conditions shape what children receive.",
    },
  ],
  media: {
    title: "Stay Connected to Africa’s Care Movement",
    press:
      "For interview requests, expert commentary, or conference speaking engagements, write to info@uthabitiafrica.org.",
    kit: {
      label: "Request the Press Kit",
      href: "/partner-connect?category=media&topic=Request%20the%20press%20kit#form",
    },
    newsletter: {
      title: "Join the Care Infrastructure Digest",
      body: "Receive curated research summaries, policy updates, event announcements, and grant opportunities. The digest is aimed at people working on Africa’s care economy.",
    },
  },
  close: {
    title: "Have Research to Share or Want to Co-Host a Convening?",
    body: "Uthabiti Africa welcomes research partnerships, co-authored policy papers, and institutional event collaborations that advance early childhood care infrastructure across Africa.",
    primary: { label: "Submit a Research Proposal", href: "/partner-connect?category=researcher&interest=research&topic=Research%20proposal#form" },
    secondary: { label: "Inquire About Event Partnership", href: "/partner-connect?interest=research&topic=Event%20partnership#form" },
  },
};

export const partner = {
  kicker: "Partner and connect",
  title: "Partner With Us to Build Africa’s Care Infrastructure",
  lede:
    "Whether you are a policymaker enacting national care legislation, a foundation funding scalable social infrastructure, an employer investing in workplace childcare, or a caregiver seeking professional growth, Uthabiti Africa is your strategic partner.",
  primary: { label: "Submit a Partnership Inquiry", href: "#form" },
  secondary: {
    label: "Request the Organization Brief",
    href: "/partner-connect?topic=Request%20the%20organization%20brief#form",
  },
  pathwaysTitle: "How Would You Like to Partner With Uthabiti Africa?",
  pathwaysLede: "Select your primary category to open a tailored enquiry.",
  pathways: [
    {
      title: "Governments & Municipalities",
      focus: "Policy formulation, municipal childcare legislation, and care system strengthening.",
      body: "Technical assistance, legislative drafting, policy benchmarking, and pilot implementation across county and national levels, building on precedents in Nairobi and Kisumu.",
      cta: "Request Policy Advisory",
      href: "/partner-connect?category=government&interest=policy&topic=Policy%20advisory%20request#form",
    },
    {
      title: "Donors, Foundations & Impact Investors",
      focus: "Co-funding care economy infrastructure, workforce hubs, and regional advocacy.",
      body: "Align capital with the UCEI framework, support MamaPlus expansion, and co-finance public-benefit programs through the Foundation.",
      cta: "Schedule an Investment Briefing",
      href: "/partner-connect?category=donor&interest=ucei&topic=Investment%20briefing#form",
      extra: { label: "Donate", href: "/donate" },
    },
    {
      title: "Corporate Employers & Enterprises",
      focus: "Employer-supported childcare and gender-inclusive workplace policies.",
      body: "Workplace care needs assessments, space design for on-site or off-site centres, and productivity impact modeling for working parents.",
      cta: "Consult on Workplace Care",
      href: "/partner-connect?category=employer&interest=policy&topic=Workplace%20care%20consultation#form",
    },
    {
      title: "Care Workers, Centers & Practitioners",
      focus: "Professionalization, skills training, business support, and peer networking.",
      body: "Join the Network for Women in Childcare, enroll in MamaPlus training centres, and access micro-enterprise tools.",
      cta: "Join the Caregivers Network",
      href: org.joinUrl,
      external: true,
      extra: {
        label: "Ask about training",
        href: "/partner-connect?category=caregiver&interest=mamaplus&topic=Caregiver%20training%20enquiry#form",
      },
    },
    {
      title: "Researchers & Universities",
      focus: "Field evidence, policy evaluations, and care economy metrics.",
      body: "Joint research, data sharing from grassroots pilots, and contributions to Africa Childcare Forum publications.",
      cta: "Propose a Research Collaboration",
      href: "/partner-connect?category=researcher&interest=research&topic=Research%20collaboration#form",
    },
    {
      title: "Financial Institutions",
      focus: "Credit, insurance, and enterprise finance built for care businesses.",
      body: "Design products around the cash flows of care workers and childcare micro-enterprises, inside UCEI’s financial inclusion pillar.",
      cta: "Discuss a Care Finance Product",
      href: "/partner-connect?category=finance&interest=ucei&topic=Care%20finance%20product#form",
    },
    {
      title: "Training Bodies",
      focus: "Accredited curricula, certification, and recognition of prior learning.",
      body: "Deliver occupational standards and practical certification with UAAS and MamaPlus, including pathways with national training institutions.",
      cta: "Partner on Certification",
      href: "/partner-connect?category=training&interest=mamaplus&topic=Certification%20partnership#form",
    },
    {
      title: "Civil Society",
      focus: "Joint advocacy, coalition membership, and community delivery.",
      body: "Join Collaborative Action for Childcare and align campaigns with public leadership rather than parallel projects.",
      cta: "Join the CAC Alliance",
      href: "/partner-connect?category=civil-society&interest=research&topic=Join%20CAC#form",
    },
    {
      title: "Technology Partners",
      focus: "Digital tools that make care services visible and matchable.",
      body: "Workforce management, service directories, and sector intelligence that connect parents, employers, and providers.",
      cta: "Propose a Digital Collaboration",
      href: "/partner-connect?category=technology&interest=ucei&topic=Digital%20collaboration#form",
    },
  ],
  principles: [
    "Government leadership: public institutions own the system.",
    "Local ownership: solutions are designed with the communities and providers who run them.",
    "Safeguarding: child protection and decent work are conditions of partnership, not add-ons.",
    "Non-duplication: we build on existing ministries, counties, and community organizations.",
  ],
  form: {
    title: "Start a Conversation",
    note: "Complete the form below to connect directly with the appropriate team across Uthabiti Africa Foundation or Uthabiti Africa Advisory Services Ltd.",
  },
  faqs: [
    {
      q: "What is the difference between contacting Uthabiti Africa Foundation versus Uthabiti Africa Advisory Services Ltd (UAAS)?",
      a: "Uthabiti Africa Foundation oversees public-benefit programs, community grants, advocacy platforms, and network memberships. UAAS provides commercial and technical consulting for governments, development finance institutions, and corporate employers seeking bespoke care infrastructure design and policy advisory.",
    },
    {
      q: "How can care workers or center owners join the Network for Women in Childcare?",
      a: "Registration is free and open to all childcare practitioners. Submit the intake form selecting Caregiver / Childcare Center Owner, or register directly via the MamaPlus portal to access training cohorts and peer networks.",
    },
    {
      q: "How does Uthabiti Africa engage with county and national governments?",
      a: "We partner through formal Memorandums of Understanding (MoUs) and technical assistance agreements to support legislative drafting, system mapping, and policy implementation.",
    },
  ],
  close: {
    title: "Together, We Can Transform Care into Africa's Strongest Infrastructure",
    body: "Join a pan-African movement to recognize, elevate, and invest in the care economy. Let's build sustainable solutions that empower women, protect children, and drive economic prosperity.",
    primary: { label: "Submit Your Inquiry Now", href: "#form" },
  },
};

export const footerColumns = [
  {
    label: "About Us",
    links: [
      { name: "Mission & Vision", href: "/about-ecosystem#mission" },
      { name: "Brand Architecture", href: "/about-ecosystem#architecture" },
      { name: "Leadership", href: "/about-ecosystem#leadership" },
    ],
  },
  {
    label: "Our Platforms",
    links: [
      { name: "MamaPlus", href: "/about-ecosystem#mamaplus" },
      { name: "UCEI Framework", href: "/work-ucei#ucei" },
      { name: "Network for Women in Childcare", href: "/about-ecosystem#network" },
      { name: "CAC Platform", href: "/about-ecosystem#cac" },
    ],
  },
  {
    label: "Resources",
    links: [
      { name: "Policy Reports", href: "/knowledge-events#library" },
      { name: "Case Studies", href: "/impact-2035#cases" },
      { name: "Africa Childcare Forum", href: "/knowledge-events#events" },
      { name: "Donate", href: "/donate" },
      { name: "Careers", href: "/careers" },
      { name: "Insights", href: "/insights" },
    ],
  },
];
