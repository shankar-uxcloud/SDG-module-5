import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const QA_DATA = [
  {
    id: 1,
    topic: "SDGs Overview",
    marks: 10,
    important: true,
    repeated: true,
    difficulty: "medium",
    question: "Explain the Concept of Sustainable Development Goals (SDGs). Discuss the Objectives and Significance of the 17 SDGs in Global Development.",
    answer: {
      intro: "The Sustainable Development Goals (SDGs) are a universal set of 17 goals adopted by all UN member countries in September 2015 as part of the 2030 Agenda for Sustainable Development. They came into effect on 1 January 2016 and are to be achieved by 2030, replacing the earlier Millennium Development Goals (MDGs).",
      sections: [
        { heading: "Concept of SDGs", content: "Sustainable development means meeting present needs without compromising future generations' ability to meet their own needs. SDGs provide a framework for balanced development across: (1) Economic Sustainability – growth, employment, innovation; (2) Social Sustainability – education, health, equality, justice; (3) Environmental Sustainability – protecting natural resources, climate, forests, oceans. The SDGs are based on the principle of 'Leave No One Behind.'" },
        { heading: "Main Objectives", content: "1. Eradicate poverty in all forms. 2. End hunger and ensure food security. 3. Provide quality healthcare. 4. Ensure inclusive education. 5. Achieve gender equality. 6. Provide clean water and sanitation. 7. Promote affordable clean energy. 8. Generate decent employment. 9. Build resilient infrastructure. 10. Reduce inequalities. 11. Develop sustainable cities. 12. Encourage responsible production. 13. Take climate action. 14. Protect oceans. 15. Protect forests and biodiversity. 16. Promote peace and justice. 17. Strengthen global partnerships." },
        { heading: "The 17 SDGs", content: "1. No Poverty | 2. Zero Hunger | 3. Good Health & Well-being | 4. Quality Education | 5. Gender Equality | 6. Clean Water & Sanitation | 7. Affordable & Clean Energy | 8. Decent Work & Economic Growth | 9. Industry, Innovation & Infrastructure | 10. Reduced Inequalities | 11. Sustainable Cities & Communities | 12. Responsible Consumption & Production | 13. Climate Action | 14. Life Below Water | 15. Life on Land | 16. Peace, Justice & Strong Institutions | 17. Partnerships for the Goals" },
        { heading: "Significance in Global Development", content: "1. Poverty Reduction – eliminates extreme poverty through employment and social protection. 2. Better Health and Education – universal healthcare and quality education. 3. Gender Equality – equal rights for women and marginalized communities. 4. Economic Growth – innovation, industrialization, job creation. 5. Environmental Protection – renewable energy, pollution control, climate action. 6. Sustainable Cities – urban planning, affordable housing, waste management. 7. Peace and Good Governance – transparency, justice, human rights. 8. Global Cooperation – countries work together on common problems. 9. Balanced Development – integrates social, economic, and environmental priorities. 10. Benefits to Future Generations – preserves resources for future." },
      ],
      conclusion: "The SDGs represent a comprehensive global roadmap for balanced development. Their interconnected nature ensures that progress in one area supports progress in others, making them a powerful tool for achieving sustainable prosperity for all people by 2030.",
      keywords: ["2030 Agenda", "Leave No One Behind", "MDGs", "17 Goals", "169 targets", "Economic Sustainability", "Social Sustainability", "Environmental Sustainability"],
    }
  },
  {
    id: 2,
    topic: "Goal-Based Development",
    marks: 10,
    important: true,
    repeated: true,
    difficulty: "medium",
    question: "What is Goal-Based Development? Explain its Importance, Features, and Role in Achieving Sustainable Development with Suitable Examples.",
    answer: {
      intro: "Goal-Based Development is a systematic approach where progress is planned and implemented according to clearly defined goals, targets, and timelines. Instead of random or unplanned growth, this approach focuses on achieving specific social, economic, and environmental objectives.",
      sections: [
        { heading: "Meaning", content: "Goal-Based Development means setting clear development goals and designing action plans to achieve them within a fixed period. Goals may relate to poverty reduction, education, healthcare, clean energy, employment, environmental protection, and infrastructure development. Example: A government sets a goal of 100% rural electrification by 2030 and implements policies to achieve it." },
        { heading: "Importance", content: "1. Provides Clear Direction – gives governments a roadmap for future activities. 2. Efficient Use of Resources – funds, manpower, and technology allocated to priority areas. 3. Measures Progress – targets and indicators help monitor achievements. 4. Promotes Accountability – authorities become responsible for stated goals. 5. Encourages Long-Term Planning – supports sustainable development. 6. Solves Social Problems – focused goals address poverty, unemployment, illiteracy, and pollution." },
        { heading: "Features", content: "1. Clear Goals and Targets – specific measurable objectives. 2. Time-Bound Planning – goals achieved within fixed time. 3. Measurable Indicators – data such as literacy rate, employment rate. 4. Resource Allocation – financial and human resources distributed by priority. 5. Monitoring and Evaluation – regular review ensures proper implementation. 6. Inclusive Approach – involves government, private sector, NGOs, citizens. 7. Flexibility – plans can be modified as conditions change." },
        { heading: "Role in Achieving Sustainable Development", content: "Economic Role – promotes employment, industrial growth, innovation, and infrastructure. Social Role – improves healthcare, education, equality, sanitation, and living standards. Environmental Role – supports renewable energy, waste management, water conservation, and climate action. Governance Role – encourages transparency, accountability, and better policy implementation." },
        { heading: "Examples", content: "Example 1 (Clean Water): Target – safe drinking water for all villages. Action – borewells, water treatment plants, rainwater harvesting. Example 2 (Renewable Energy): Target – increase solar power generation. Action – solar parks, rooftop systems, subsidies. Example 3 (Education): Target – 100% literacy rate. Action – new schools, scholarships, digital education. Example 4 (Waste Management): Target – clean cities. Action – waste segregation, recycling plants, awareness campaigns." },
      ],
      conclusion: "Goal-Based Development is the backbone of achieving SDGs. By setting clear, time-bound, measurable goals and aligning resources and policies toward them, countries can systematically eliminate poverty, promote equality, and protect the environment.",
      keywords: ["Goal-Based Development", "Measurable Indicators", "Time-Bound Planning", "Resource Allocation", "Monitoring and Evaluation", "Accountability"],
    }
  },
  {
    id: 3,
    topic: "Financing for SDGs",
    marks: 10,
    important: true,
    repeated: false,
    difficulty: "hard",
    question: "Discuss Financing for Sustainable Development. Explain Various Sources of Finance and Challenges in Mobilizing Funds for SDGs.",
    answer: {
      intro: "Financing for Sustainable Development refers to generating, allocating, and managing financial resources to achieve SDGs. Since SDGs cover poverty reduction, healthcare, education, clean energy, and environmental protection, large-scale investments are necessary. Governments alone cannot provide sufficient funds.",
      sections: [
        { heading: "Sources of Finance", content: "1. Government Funding – taxes, budgets, subsidies, welfare schemes (healthcare, roads, education). 2. Tax Revenue – income tax, GST, property tax as domestic resources. 3. Private Sector Investment – companies invest in green projects, CSR activities (solar plants, skill centers). 4. Public-Private Partnership (PPP) – joint cooperation for highways, airports, smart cities. 5. Foreign Direct Investment (FDI) – foreign companies invest in domestic industries. 6. International Aid and Grants – World Bank, IMF, UN, Asian Development Bank for developing countries. 7. Green Bonds and Climate Funds – for clean energy, afforestation, pollution control. 8. NGOs and Philanthropy – charitable organizations support health, education, poverty reduction." },
        { heading: "Challenges in Mobilizing Funds", content: "1. Insufficient Public Revenue – developing countries have weak tax systems and low income. 2. High Cost of Projects – infrastructure, healthcare, environment require huge investments. 3. Corruption and Mismanagement – misuse of funds reduces effectiveness. 4. Debt Burden – many countries spend more on debt repayment than development. 5. Economic Instability – inflation, recession reduce investment capacity. 6. Lack of Private Participation – investors avoid low-profit projects. 7. Climate Change and Disasters – funds diverted toward emergency relief. 8. Unequal Distribution – rural regions receive less investment. 9. Weak Governance – delays in approvals discourage funding." },
        { heading: "Measures to Improve Financing", content: "• Strengthen tax collection systems. • Encourage private investment and PPP models. • Promote transparency and accountability. • Increase international cooperation. • Use digital monitoring systems. • Expand green bonds and climate finance. • Support innovation and entrepreneurship." },
      ],
      conclusion: "Adequate financing is the backbone of sustainable development. A multi-source approach combining government funding, private investment, international aid, and green bonds, supported by strong governance, can mobilize the resources needed to achieve all 17 SDGs by 2030.",
      keywords: ["Green Bonds", "Public-Private Partnership (PPP)", "Foreign Direct Investment (FDI)", "CSR", "World Bank", "IMF", "Climate Funds", "International Aid"],
    }
  },
  {
    id: 4,
    topic: "Good Governance",
    marks: 10,
    important: true,
    repeated: true,
    difficulty: "medium",
    question: "Define Good Governance. Explain the Principles of Good Governance and Their Importance in Sustainable Development.",
    answer: {
      intro: "Good Governance is the process of managing public resources, institutions, and affairs in a responsible, transparent, accountable, and efficient manner for the welfare of society. According to the United Nations, good governance involves participation, accountability, transparency, responsiveness, effectiveness, equity, and rule of law.",
      sections: [
        { heading: "Definition", content: "Good Governance is a system of administration in which government institutions function effectively, transparently, ethically, and responsively to meet the needs of citizens while ensuring justice, participation, and sustainability." },
        { heading: "Principles of Good Governance", content: "1. Participation – citizens have the right to participate in decision-making (e.g., public consultation in city planning). 2. Transparency – government policies are open and accessible (e.g., online publication of budgets). 3. Accountability – officials answerable for their actions (e.g., audits of public expenditure). 4. Rule of Law – laws are fair and equally applied (e.g., equal punishment for corruption). 5. Responsiveness – institutions respond quickly to public needs (e.g., disaster relief during floods). 6. Equity and Inclusiveness – all sections have equal opportunities (e.g., education schemes for women). 7. Effectiveness and Efficiency – resources used properly without waste (e.g., timely completion of projects). 8. Consensus Oriented – considers different opinions (e.g., stakeholder discussions before industrial projects). 9. Strategic Vision – long-term planning for sustainable growth (e.g., smart cities and renewable energy missions)." },
        { heading: "Importance in Sustainable Development", content: "1. Effective Implementation of SDGs – ensures proper planning, execution, and monitoring. 2. Reduces Corruption – transparency and accountability reduce misuse of funds. 3. Promotes Economic Growth – stable policies attract investment and employment. 4. Ensures Social Justice – equal opportunities improve education, healthcare, and welfare. 5. Protects Environment – strong laws help control pollution and conserve resources. 6. Builds Public Trust – citizens gain confidence in government institutions. 7. Better Resource Management – efficient use of finances, water, land, and energy. 8. Peace and Stability – fair governance reduces conflicts and social unrest." },
        { heading: "Examples of Good Governance", content: "• Digital governance systems for faster public services. • Rainwater harvesting regulations in cities. • Transparent tender systems in infrastructure projects. • Public health campaigns and vaccination drives. • Waste segregation and recycling policies." },
      ],
      conclusion: "Good Governance is the foundation of sustainable development. Without it, even the best-financed projects fail due to corruption, inefficiency, and lack of accountability. Strong governance transforms resources into real outcomes for society.",
      keywords: ["Participation", "Transparency", "Accountability", "Rule of Law", "Responsiveness", "Equity", "Effectiveness", "Consensus Oriented", "Strategic Vision"],
    }
  },
  {
    id: 5,
    topic: "Feasibility of Sustainable Development",
    marks: 10,
    important: true,
    repeated: false,
    difficulty: "hard",
    question: "Explain the Feasibility of Sustainable Development. Discuss Economic, Social, Environmental, Technical, and Political Feasibility Factors.",
    answer: {
      intro: "Feasibility of Sustainable Development refers to the practicality and possibility of implementing sustainable practices successfully using available resources, technology, policies, and public support. Before adopting any development project, it is necessary to evaluate whether it is feasible in different aspects.",
      sections: [
        { heading: "Economic Feasibility", content: "Whether the project is financially affordable and economically beneficial. Factors: initial investment cost, operation and maintenance cost, availability of funds, return on investment, job creation potential, long-term savings. Example: Installing solar panels requires high initial cost, but reduces electricity bills over time." },
        { heading: "Social Feasibility", content: "Whether the project is accepted by society and improves quality of life. Factors: public acceptance, employment opportunities, health and safety benefits, social equality, cultural compatibility, community participation. Example: Waste segregation systems succeed only when citizens cooperate." },
        { heading: "Environmental Feasibility", content: "Whether the project protects nature and minimizes environmental damage. Factors: pollution control, conservation of resources, reduction of carbon emissions, biodiversity protection, waste minimization, sustainable land use. Example: Wind and solar energy projects are environmentally feasible because they reduce fossil fuel use." },
        { heading: "Technical Feasibility", content: "Whether suitable technology, equipment, and skilled manpower are available. Factors: availability of technology, skilled workforce, reliability of systems, maintenance requirements, innovation capacity, infrastructure support. Example: Electric vehicle charging systems require proper technology and grid infrastructure." },
        { heading: "Political Feasibility", content: "Whether the government supports the project through policies, laws, and administration. Factors: government commitment, stable policies, environmental regulations, administrative efficiency, public-private partnerships, political stability. Example: Subsidies for solar energy increase project feasibility." },
        { heading: "Challenges and Measures", content: "Challenges: high initial investment, lack of awareness, resistance to change, weak governance, poor infrastructure, limited technical skills, policy delays. Measures: provide subsidies and incentives, increase public awareness, develop modern technology, strengthen environmental laws, encourage community participation, promote research and innovation, ensure transparent governance." },
      ],
      conclusion: "Feasibility analysis is critical before implementing any sustainable development project. By evaluating economic, social, environmental, technical, and political factors, governments and organizations can ensure projects are practical, affordable, and effective in achieving SDGs.",
      keywords: ["Economic Feasibility", "Social Feasibility", "Environmental Feasibility", "Technical Feasibility", "Political Feasibility", "Return on Investment", "Carbon Emissions", "Biodiversity"],
    }
  },
  {
    id: 6,
    topic: "Role of Stakeholders",
    marks: 10,
    important: true,
    repeated: true,
    difficulty: "medium",
    question: "Describe the Role of Governments, Private Sector, and International Organizations in Achieving Sustainable Development Goals.",
    answer: {
      intro: "The SDGs adopted by the United Nations in 2015 cover poverty, education, health, clean energy, infrastructure, climate action, and peace. Their successful implementation requires combined efforts of governments, private sector, and international organizations. No single institution can achieve SDGs alone.",
      sections: [
        { heading: "Role of Governments", content: "1. Policy Formulation – national strategies, laws, and action plans aligned with SDGs (e.g., clean energy missions). 2. Public Financing – funds through budgets, taxes, welfare schemes (schools, hospitals, roads). 3. Infrastructure Development – public infrastructure for growth (roads, railways, irrigation, smart cities). 4. Social Welfare Programs – poverty alleviation, food security, employment, and health schemes. 5. Environmental Protection – pollution control laws and conservation policies. 6. Monitoring and Regulation – data collection, progress review, industry regulation. 7. Promoting Good Governance – transparency, accountability, and citizen participation." },
        { heading: "Role of Private Sector", content: "1. Investment and Financing – invest in infrastructure, renewable energy, technology, and manufacturing. 2. Employment Generation – industries create jobs and improve livelihoods. 3. Innovation and Technology – develop sustainable technologies (solar panels, EVs, water purification). 4. CSR Activities – support education, health, sanitation, and environmental programs. 5. Sustainable Production – reduce waste, conserve energy, adopt green practices. 6. Skill Development – train youth and improve employability. 7. Public-Private Partnerships (PPP) – joint projects with government (highways, metro rail, waste management)." },
        { heading: "Role of International Organizations", content: "Major Organizations: UN, World Bank, IMF, WHO, UNICEF, UNESCO, Asian Development Bank (ADB). 1. Global Coordination – bring countries together for common goals. 2. Financial Assistance – loans, grants, and development aid. 3. Technical Support – knowledge, training, and modern solutions. 4. Health and Education Support – WHO, UNICEF, UNESCO support healthcare and child welfare. 5. Climate Action – support renewable energy and disaster resilience. 6. Monitoring and Reporting – track global progress on SDGs. 7. Conflict Resolution – promote peace, justice, and humanitarian assistance." },
        { heading: "Need for Partnership", content: "Example 1 (Clean Water Goal): Government builds pipelines and policies; Private sector provides treatment technology; International organizations fund rural water projects. Example 2 (Climate Action): Government creates laws; Industries reduce emissions; Global agencies provide climate finance." },
      ],
      conclusion: "Achieving SDGs requires a tripartite partnership between governments (policy and finance), private sector (innovation and investment), and international organizations (coordination and aid). This collaborative approach ensures no country is left behind in the journey toward 2030.",
      keywords: ["Public-Private Partnership", "CSR", "FDI", "World Bank", "IMF", "WHO", "UNICEF", "UNESCO", "ADB", "Global Coordination"],
    }
  },
  {
    id: 7,
    topic: "Good Governance",
    marks: 10,
    important: true,
    repeated: true,
    difficulty: "easy",
    question: "'Good Governance is Essential for Sustainable Development.' Justify the Statement with Suitable Examples.",
    answer: {
      intro: "Sustainable development requires balanced progress in economic growth, social welfare, and environmental protection. To achieve this balance, effective administration and responsible leadership – known as good governance – is essential. Good governance ensures resources are used properly, laws implemented fairly, and people participate in decision-making.",
      sections: [
        { heading: "Justification Points", content: "1. Efficient Use of Resources – good governance prevents wastage (Example: proper water supply management reduces leakage). 2. Reduces Corruption – transparent systems reduce diversion of funds (Example: e-tendering reduces corruption in public works). 3. Ensures Social Justice – equal opportunities for all (Example: scholarship schemes improve education access). 4. Strengthens Environmental Protection – strong laws control pollution (Example: strict emission rules improve air quality). 5. Encourages Public Participation – citizens become partners in development (Example: community waste segregation). 6. Supports Economic Growth – stable policies attract investments (Example: ease of doing business reforms). 7. Better Public Services – improves transportation, sanitation, healthcare (Example: digital governance portals). 8. Promotes Peace and Stability – fair treatment reduces conflicts (Example: fair land compensation policies)." },
        { heading: "Examples of Good Governance for SDGs", content: "Example 1: Swachh Bharat Mission (India) – government policies, citizen participation, and monitoring improved sanitation and waste management. Example 2: Rainwater Harvesting Regulations – cities made rainwater harvesting compulsory to conserve groundwater. Example 3: Renewable Energy Policies – subsidies and incentives for solar energy increased clean energy adoption. Example 4: Digital India Initiatives – online services increased transparency and reduced delays. Example 5: Public Distribution System Reforms – digital ration cards reduced leakage and improved food security." },
      ],
      conclusion: "Good governance is the cornerstone of sustainable development. Without governance principles like transparency, accountability, participation, and rule of law, even the best development plans fail. Every SDG ultimately depends on the quality of governance to deliver results to citizens.",
      keywords: ["Transparency", "Accountability", "Rule of Law", "Swachh Bharat Mission", "Digital India", "E-tendering", "Public Distribution System"],
    }
  },
  {
    id: 8,
    topic: "Challenges in SDGs",
    marks: 10,
    important: true,
    repeated: true,
    difficulty: "hard",
    question: "Explain the Major Challenges in Achieving Sustainable Development Goals in Developing Countries. Suggest Suitable Remedies.",
    answer: {
      intro: "Developing countries face many difficulties in achieving SDGs due to limited resources, weak infrastructure, poverty, unemployment, and governance issues. Understanding these challenges and adopting suitable remedies is essential for achieving balanced progress by 2030.",
      sections: [
        { heading: "Major Challenges", content: "1. Poverty and Unemployment – large population below poverty line; cannot access education, healthcare, nutrition, housing. 2. Lack of Quality Education – illiteracy, school dropouts, shortage of teachers, poor facilities; reduces productivity. 3. Poor Healthcare – insufficient hospitals, doctors, medicines, sanitation; high child mortality and disease burden. 4. Rapid Population Growth – pressure on land, water, food, housing, and jobs. 5. Inadequate Infrastructure – poor roads, electricity, transport, internet, irrigation; reduces industrial growth. 6. Climate Change – floods, droughts, deforestation, pollution; affects agriculture and public health. 7. Lack of Finance – insufficient government funds; delays development works. 8. Corruption and Weak Governance – misuse of funds; benefits don't reach needy people. 9. Gender Inequality – discrimination in education, employment, decision-making; underutilizes half the population. 10. Political Instability – frequent changes disrupt long-term development planning." },
        { heading: "Suitable Remedies", content: "1. Poverty Reduction – promote self-employment, skill training, rural development schemes, small business support. 2. Improve Education – build schools, digital learning, scholarships, teacher training. 3. Strengthen Healthcare – primary health centers, vaccination programs, clean water and sanitation. 4. Population Control – family welfare programs, awareness campaigns, women education. 5. Infrastructure Development – roads, transport, electricity, internet, smart cities. 6. Environmental Protection – afforestation, renewable energy, pollution control laws, water conservation. 7. Increase Finance – better tax collection, PPP, international aid, green finance. 8. Promote Good Governance – transparency in spending, e-governance, anti-corruption measures. 9. Women Empowerment – equal education, job opportunities, safety, leadership participation. 10. Political Stability – long-term development plans, strong institutions." },
      ],
      conclusion: "Developing countries can overcome SDG challenges through a holistic approach combining good governance, adequate financing, technological innovation, social inclusion, and international cooperation. Each challenge has a practical remedy that, if implemented effectively, can accelerate progress toward 2030.",
      keywords: ["Poverty Trap", "Infrastructure Deficit", "Climate Change", "Corruption", "Gender Inequality", "Political Instability", "E-governance", "PPP"],
    }
  },
  {
    id: 9,
    topic: "Financing, Governance & Feasibility",
    marks: 10,
    important: true,
    repeated: false,
    difficulty: "hard",
    question: "Discuss the Relationship Between Financing, Governance, and Feasibility in Successful Implementation of Sustainable Development Goals.",
    answer: {
      intro: "Achieving SDGs requires proper execution beyond just planning. Three critical factors – financing, governance, and feasibility – are interrelated and depend on each other. Without adequate finance, projects cannot begin. Without good governance, resources may be wasted. Without feasibility, projects may fail in practice.",
      sections: [
        { heading: "Meaning of Three Factors", content: "Financing – mobilizing and managing funds for SDG projects (education, healthcare, clean energy, infrastructure). Governance – decision-making, implementation, monitoring, accountability, transparency, and public participation. Feasibility – assessing whether a project is practical, affordable, socially acceptable, technically possible, environmentally safe, and politically supported." },
        { heading: "Relationships Between the Three", content: "1. Financing Supports Feasibility – availability of funds makes projects technically and economically possible (Example: solar power projects become feasible when subsidies are available). 2. Good Governance Ensures Proper Use of Finance – transparent budgeting improves trust; accountability ensures money reaches intended projects (Example: e-tendering reduces corruption in road construction). 3. Feasibility Guides Financial Decisions – feasibility studies determine whether investment should be made (Example: before building a dam, feasibility examines cost, environmental impact, and rehabilitation needs). 4. Governance Improves Feasibility – strong policies, faster approvals, and public participation make projects easier to implement (Example: government incentives increase EV adoption feasibility). 5. Financing and Governance Build Public Confidence – when funds are managed honestly, citizens and investors support SDG projects (Example: international agencies fund countries with strong governance)." },
        { heading: "Combined Role in SDG Implementation", content: "Example 1 (Clean Water): Financing – funds for pipelines and treatment plants; Governance – proper operation, billing, maintenance; Feasibility – water source availability and community acceptance. Example 2 (Renewable Energy): Financing – investment in solar and wind plants; Governance – policies, subsidies, grid regulations; Feasibility – land, sunlight/wind potential, technical support. Example 3 (Quality Education): Financing – school buildings, teacher salaries, digital tools; Governance – transparent recruitment and monitoring; Feasibility – student access, trained teachers, local demand." },
        { heading: "Consequences of Missing Any Factor", content: "• Finance without governance: Corruption and waste. • Governance without finance: Good plans but no implementation. • Finance and governance without feasibility: Expensive but impractical projects." },
      ],
      conclusion: "The three pillars of financing, governance, and feasibility form an inseparable triad for SDG implementation. Countries that integrate all three – securing adequate funds, ensuring transparent governance, and conducting thorough feasibility assessments – are most likely to achieve their development targets by 2030.",
      keywords: ["Financing Triad", "Governance", "Feasibility", "E-tendering", "Green Finance", "Transparency", "Accountability", "Pilot Projects"],
    }
  },
  {
    id: 10,
    topic: "2030 Agenda",
    marks: 10,
    important: true,
    repeated: true,
    difficulty: "medium",
    question: "Write Detailed Notes on the 2030 Agenda for Sustainable Development and Explain How SDGs Help in Balanced Economic, Social, and Environmental Progress.",
    answer: {
      intro: "The 2030 Agenda for Sustainable Development is a global action plan adopted by all UN member nations in September 2015. It provides a roadmap for ending poverty, protecting the planet, and ensuring peace and prosperity for all people by 2030. At its core are 17 SDGs and 169 targets.",
      sections: [
        { heading: "Meaning and Features", content: "The 2030 Agenda is a universal framework applicable to all countries – developed, developing, and least developed. It is based on the principle 'Leave No One Behind.' Features: (1) Universal Nature – applicable to every country. (2) Integrated Approach – combines economic, social, and environmental goals. (3) Inclusive Development – focuses on poor and disadvantaged groups. (4) Partnership Based – requires cooperation among governments, industries, NGOs, and citizens. (5) Measurable Targets – 17 goals and 169 targets. (6) Long-Term Vision – prosperity for present and future generations." },
        { heading: "Main Objectives", content: "End poverty and hunger; ensure healthy lives and quality education; achieve gender equality; provide clean water, sanitation, and energy; promote economic growth and decent work; build resilient infrastructure and innovation; reduce inequalities; create sustainable cities; encourage responsible consumption; protect climate, oceans, forests, and biodiversity; promote peace, justice, and strong institutions; strengthen global partnerships." },
        { heading: "Economic Progress through SDGs", content: "Contributions: job creation through industries and infrastructure; entrepreneurship and innovation; improved transport and communication; better energy access for industries; reduced poverty and increased purchasing power. Related Goals: Goal 1 (No Poverty), Goal 8 (Decent Work & Economic Growth), Goal 9 (Industry, Innovation & Infrastructure). Example: Solar energy industries create employment and reduce energy costs." },
        { heading: "Social Progress through SDGs", content: "Contributions: better healthcare and reduced mortality; quality education and literacy; gender equality and women empowerment; clean water and sanitation; reduced inequalities. Related Goals: Goal 3 (Good Health), Goal 4 (Quality Education), Goal 5 (Gender Equality), Goal 6 (Clean Water), Goal 10 (Reduced Inequalities). Example: Midday meal and scholarship programs improve school attendance." },
        { heading: "Environmental Progress through SDGs", content: "Contributions: renewable energy promotion; pollution reduction; sustainable agriculture; forest and biodiversity conservation; protection of oceans and marine life. Related Goals: Goal 7 (Clean Energy), Goal 12 (Responsible Consumption), Goal 13 (Climate Action), Goal 14 (Life Below Water), Goal 15 (Life on Land). Example: Rainwater harvesting and afforestation improve environmental sustainability." },
        { heading: "Interrelationship", content: "Economic growth provides jobs and income; social progress improves human capital; environmental protection ensures future resources. Without environmental protection, growth becomes unsustainable. Without social justice, growth becomes unequal. Therefore, SDGs promote balanced progress across all three dimensions." },
      ],
      conclusion: "The 2030 Agenda is humanity's most ambitious commitment to achieving a better future. By balancing economic, social, and environmental development through 17 interconnected goals, it provides a comprehensive roadmap for sustainable prosperity while ensuring no one is left behind.",
      keywords: ["2030 Agenda", "169 Targets", "Leave No One Behind", "Economic Sustainability", "Social Sustainability", "Environmental Sustainability", "Interrelationship"],
    }
  },
];

const ALL_TOPICS = ["All Topics", ...new Set(QA_DATA.map(q => q.topic))];

const MCQ_POOL = [
  { q: "In which year were the SDGs adopted by the United Nations?", options: ["2000", "2010", "2015", "2020"], ans: 2, topic: "SDGs Overview" },
  { q: "How many Sustainable Development Goals are there?", options: ["10", "15", "17", "20"], ans: 2, topic: "SDGs Overview" },
  { q: "What is the deadline for achieving the SDGs?", options: ["2025", "2030", "2035", "2040"], ans: 1, topic: "SDGs Overview" },
  { q: "Which principle is the 2030 Agenda based on?", options: ["Growth First", "Leave No One Behind", "Environment First", "Digital India"], ans: 1, topic: "SDGs Overview" },
  { q: "What did SDGs replace?", options: ["MDGs", "WDGs", "UNDGs", "GDGs"], ans: 0, topic: "SDGs Overview" },
  { q: "SDG Goal 13 is about:", options: ["Life on Land", "Life Below Water", "Climate Action", "Clean Energy"], ans: 2, topic: "SDGs Overview" },
  { q: "Which SDG focuses on Gender Equality?", options: ["Goal 3", "Goal 4", "Goal 5", "Goal 6"], ans: 2, topic: "SDGs Overview" },
  { q: "SDG Goal 17 is about:", options: ["Reduced Inequalities", "Partnerships for Goals", "Peace and Justice", "Clean Energy"], ans: 1, topic: "SDGs Overview" },
  { q: "Which is NOT a principle of Good Governance?", options: ["Transparency", "Accountability", "Monopoly", "Rule of Law"], ans: 2, topic: "Good Governance" },
  { q: "Good governance principle 'Responsiveness' means:", options: ["Quick response to public needs", "Financial response", "Military response", "Media response"], ans: 0, topic: "Good Governance" },
  { q: "Which organization is NOT an international financial institution for SDGs?", options: ["World Bank", "IMF", "WHO", "WTO"], ans: 2, topic: "Financing for SDGs" },
  { q: "Green Bonds are primarily used for:", options: ["Military projects", "Environmental and climate projects", "Political campaigns", "Sports events"], ans: 1, topic: "Financing for SDGs" },
  { q: "PPP stands for:", options: ["Public Policy Partnership", "Public-Private Partnership", "People's Policy Plan", "Private Planning Protocol"], ans: 1, topic: "Financing for SDGs" },
  { q: "Which feasibility checks if the community accepts a project?", options: ["Economic", "Technical", "Social", "Political"], ans: 2, topic: "Feasibility of Sustainable Development" },
  { q: "Technical feasibility examines:", options: ["Cost of project", "Available technology and skills", "Public acceptance", "Government support"], ans: 1, topic: "Feasibility of Sustainable Development" },
  { q: "Economic feasibility considers:", options: ["Only the initial cost", "Cost-benefit analysis and affordability", "Cultural compatibility", "Military support"], ans: 1, topic: "Feasibility of Sustainable Development" },
  { q: "The Swachh Bharat Mission is an example of:", options: ["Economic Planning", "Good Governance for Sanitation", "Technical Feasibility", "FDI"], ans: 1, topic: "Good Governance" },
  { q: "Which is a challenge in mobilizing funds for SDGs?", options: ["Too much investment", "Corruption and mismanagement", "Excess of skilled manpower", "Surplus budget"], ans: 1, topic: "Financing for SDGs" },
  { q: "Goal-Based Development is characterized by:", options: ["Random activities", "Clear goals and measurable targets", "Short-term gains only", "No monitoring"], ans: 1, topic: "Goal-Based Development" },
  { q: "What does FDI stand for?", options: ["Foreign Development Investment", "Foreign Direct Investment", "Financial Development Index", "Federal Direct Initiative"], ans: 1, topic: "Financing for SDGs" },
  { q: "CSR stands for:", options: ["Corporate Social Responsibility", "Central Social Reform", "Consumer Service Rights", "Community Social Rules"], ans: 0, topic: "Financing for SDGs" },
  { q: "Which SDG deals with clean water and sanitation?", options: ["Goal 5", "Goal 6", "Goal 7", "Goal 8"], ans: 1, topic: "SDGs Overview" },
  { q: "Political feasibility means:", options: ["Party political support", "Government policy and administrative support", "Voter approval", "Media coverage"], ans: 1, topic: "Feasibility of Sustainable Development" },
  { q: "Which is NOT a source of finance for SDGs?", options: ["Government Funding", "Green Bonds", "Black Market", "International Aid"], ans: 2, topic: "Financing for SDGs" },
  { q: "How many targets are there in the 2030 Agenda?", options: ["100", "130", "169", "200"], ans: 2, topic: "2030 Agenda" },
];

// ─── ICONS ──────────────────────────────────────────────────────────────────
const TOPIC_ICONS = {
  "SDGs Overview": "🌍",
  "Goal-Based Development": "🎯",
  "Financing for SDGs": "💰",
  "Good Governance": "⚖️",
  "Feasibility of Sustainable Development": "🔬",
  "Role of Stakeholders": "🤝",
  "Challenges in SDGs": "⚡",
  "2030 Agenda": "📅",
  "Financing, Governance & Feasibility": "🔗",
};

const SDG_COLORS = [
  "#E5233D","#DDA63A","#4C9F38","#C5192D","#FF3A21",
  "#26BDE2","#FCC30B","#A21942","#FD6925","#DD1367",
  "#FD9D24","#BF8B2E","#3F7E44","#0A97D9","#56C02B",
  "#00689D","#19486A"
];

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [bookmarks, setBookmarks] = useState(() => JSON.parse(localStorage.getItem("bookmarks") || "[]"));
  const [progress, setProgress] = useState(() => JSON.parse(localStorage.getItem("progress") || "{}"));
  const [quizScore, setQuizScore] = useState(null);
  const [xp, setXp] = useState(() => parseInt(localStorage.getItem("xp") || "0"));
  const [streak, setStreak] = useState(() => parseInt(localStorage.getItem("streak") || "0"));

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    localStorage.setItem("progress", JSON.stringify(progress));
    localStorage.setItem("xp", xp);
    localStorage.setItem("streak", streak);
  }, [dark, bookmarks, progress, xp, streak]);

  const addXp = (amt) => setXp(p => p + amt);
  const markRead = (id) => {
    setProgress(p => ({ ...p, [id]: true }));
    addXp(10);
  };
  const toggleBookmark = (id) => {
    setBookmarks(p => p.includes(id) ? p.filter(b => b !== id) : [...p, id]);
  };

  const bg = dark ? "#0f1117" : "#f8fafc";
  const cardBg = dark ? "#1a1d27" : "#ffffff";
  const text = dark ? "#e2e8f0" : "#1e293b";
  const muted = dark ? "#94a3b8" : "#64748b";
  const border = dark ? "#2d3748" : "#e2e8f0";
  const accent = "#16c784";
  const accentBlue = "#3b82f6";

  const theme = { bg, cardBg, text, muted, border, accent, accentBlue, dark };

  return (
    <div style={{ background: bg, minHeight: "100vh", color: text, fontFamily: "'Outfit', 'Segoe UI', sans-serif", transition: "all 0.3s" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      <Navbar page={page} setPage={setPage} dark={dark} setDark={setDark} theme={theme} xp={xp} />
      {page === "home" && <HomePage setPage={setPage} theme={theme} progress={progress} xp={xp} streak={streak} />}
      {page === "qa" && <QAPage theme={theme} bookmarks={bookmarks} toggleBookmark={toggleBookmark} progress={progress} markRead={markRead} />}
      {page === "quiz" && <QuizPage theme={theme} addXp={addXp} setStreak={setStreak} />}
      {page === "revision" && <RevisionPage theme={theme} />}
      {page === "dashboard" && <DashboardPage theme={theme} progress={progress} bookmarks={bookmarks} xp={xp} streak={streak} />}
    </div>
  );
}

// ─── NAVBAR ─────────────────────────────────────────────────────────────────
function Navbar({ page, setPage, dark, setDark, theme, xp }) {
  const { cardBg, border, text, muted, accent } = theme;
  const [menu, setMenu] = useState(false);
  const navItems = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "qa", label: "Q&A", icon: "📖" },
    { id: "quiz", label: "Quiz", icon: "🧠" },
    { id: "revision", label: "Revision", icon: "⚡" },
    { id: "dashboard", label: "Dashboard", icon: "📊" },
  ];
  return (
    <nav style={{ background: cardBg, borderBottom: `1px solid ${border}`, position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(10px)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setPage("home")}>
          <span style={{ fontSize: 24 }}>🌱</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: accent }}>VTU SDG Master</div>
            <div style={{ fontSize: 10, color: muted }}>Module 5 Exam Portal</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {navItems.map(n => (
            <button key={n.id} onClick={() => setPage(n.id)}
              style={{ padding: "6px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: page === n.id ? 600 : 400, background: page === n.id ? accent + "22" : "transparent", color: page === n.id ? accent : muted, transition: "all 0.2s", display: "flex", alignItems: "center", gap: 6 }}>
              <span>{n.icon}</span><span style={{ display: window.innerWidth < 700 ? "none" : "inline" }}>{n.label}</span>
            </button>
          ))}
          <button onClick={() => setDark(d => !d)} style={{ padding: "6px 12px", borderRadius: 8, border: `1px solid ${border}`, cursor: "pointer", background: "transparent", color: text, fontSize: 16 }}>
            {dark ? "☀️" : "🌙"}
          </button>
          <div style={{ padding: "4px 10px", borderRadius: 20, background: "#ffd70022", color: "#f59e0b", fontSize: 12, fontWeight: 600 }}>⚡{xp} XP</div>
        </div>
      </div>
    </nav>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────
function HomePage({ setPage, theme, progress, xp, streak }) {
  const { bg, cardBg, text, muted, border, accent, accentBlue, dark } = theme;
  const readCount = Object.keys(progress).length;
  const totalQ = QA_DATA.length;

  const stats = [
    { label: "Questions", value: totalQ, icon: "📝", color: accentBlue },
    { label: "Topics", value: 10, icon: "📚", color: "#8b5cf6" },
    { label: "MCQs", value: MCQ_POOL.length, icon: "🧠", color: "#f59e0b" },
    { label: "Read", value: readCount, icon: "✅", color: accent },
  ];

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem 1rem" }}>
      {/* Hero */}
      <div style={{ textAlign: "center", padding: "3rem 1rem 2rem", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
          {SDG_COLORS.map((c, i) => (
            <div key={i} style={{ width: 28, height: 28, borderRadius: 6, background: c, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#fff", fontWeight: 700 }}>{i + 1}</div>
          ))}
        </div>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.2, margin: "0 0 1rem" }}>
          Master VTU Module-5<br />
          <span style={{ background: `linear-gradient(135deg, ${accent}, ${accentBlue})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Sustainable Development Goals
          </span>
        </h1>
        <p style={{ fontSize: 18, color: muted, marginBottom: 32 }}>Learn Smart • Practice VTU Questions • Score Full Marks 🎯</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { label: "📖 Start Learning", action: () => setPage("qa"), primary: true },
            { label: "🧠 Take Quiz", action: () => setPage("quiz"), primary: false },
            { label: "⚡ Quick Revision", action: () => setPage("revision"), primary: false },
            { label: "📊 Dashboard", action: () => setPage("dashboard"), primary: false },
          ].map(btn => (
            <button key={btn.label} onClick={btn.action} style={{
              padding: "12px 24px", borderRadius: 12, border: btn.primary ? "none" : `1px solid ${border}`,
              cursor: "pointer", fontWeight: 600, fontSize: 15,
              background: btn.primary ? `linear-gradient(135deg, ${accent}, ${accentBlue})` : cardBg,
              color: btn.primary ? "#fff" : text, transition: "all 0.2s",
              fontFamily: "inherit"
            }}>{btn.label}</button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, margin: "2rem 0" }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: "1.5rem", textAlign: "center" }}>
            <div style={{ fontSize: 32 }}>{s.icon}</div>
            <div style={{ fontSize: 32, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ color: muted, fontSize: 14 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: "1.5rem", marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontWeight: 600 }}>📈 Study Progress</span>
          <span style={{ color: accent, fontWeight: 700 }}>{readCount}/{totalQ} Questions Read</span>
        </div>
        <div style={{ background: border, borderRadius: 99, height: 10, overflow: "hidden" }}>
          <div style={{ width: `${(readCount / totalQ) * 100}%`, background: `linear-gradient(90deg, ${accent}, ${accentBlue})`, height: "100%", borderRadius: 99, transition: "width 0.5s" }} />
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 12, flexWrap: "wrap" }}>
          <span style={{ color: muted, fontSize: 13 }}>⚡ {xp} XP Earned</span>
          <span style={{ color: muted, fontSize: 13 }}>🔥 {streak} Streak</span>
        </div>
      </div>

      {/* Topics Grid */}
      <h2 style={{ fontWeight: 700, marginBottom: 16 }}>📚 Topics Covered</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
        {[...new Set(QA_DATA.map(q => q.topic))].map((topic, i) => (
          <div key={topic} onClick={() => setPage("qa")} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 12, padding: "1rem 1.2rem", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, transition: "all 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = accent}
            onMouseLeave={e => e.currentTarget.style.borderColor = border}>
            <span style={{ fontSize: 24 }}>{TOPIC_ICONS[topic] || "📌"}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{topic}</div>
              <div style={{ color: muted, fontSize: 12 }}>{QA_DATA.filter(q => q.topic === topic).length} question(s)</div>
            </div>
          </div>
        ))}
      </div>

      {/* Exam Tips */}
      <div style={{ background: `linear-gradient(135deg, ${accent}15, ${accentBlue}15)`, border: `1px solid ${accent}44`, borderRadius: 16, padding: "1.5rem", marginTop: 24 }}>
        <h3 style={{ margin: "0 0 12px", color: accent }}>💡 VTU Exam Tips</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 8 }}>
          {["Always write Introduction, Body, Conclusion format", "Use numbered/bulleted points for clarity", "Highlight keywords in your answers", "Give at least 2-3 real-world examples", "Each 10-mark answer needs 3-4 pages", "Define technical terms clearly"].map((tip, i) => (
            <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 13, color: muted }}>
              <span style={{ color: accent }}>✓</span>{tip}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Q&A PAGE ────────────────────────────────────────────────────────────────
function QAPage({ theme, bookmarks, toggleBookmark, progress, markRead }) {
  const { bg, cardBg, text, muted, border, accent, accentBlue, dark } = theme;
  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState("All Topics");
  const [diffFilter, setDiffFilter] = useState("All");
  const [showImportant, setShowImportant] = useState(false);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [expanded, setExpanded] = useState(null);

  const filtered = QA_DATA.filter(q => {
    const matchSearch = q.question.toLowerCase().includes(search.toLowerCase()) || q.topic.toLowerCase().includes(search.toLowerCase());
    const matchTopic = topicFilter === "All Topics" || q.topic === topicFilter;
    const matchDiff = diffFilter === "All" || q.difficulty === diffFilter.toLowerCase();
    const matchImportant = !showImportant || q.important;
    const matchBookmark = !showBookmarks || bookmarks.includes(q.id);
    return matchSearch && matchTopic && matchDiff && matchImportant && matchBookmark;
  });

  const diffColor = { easy: "#16c784", medium: "#f59e0b", hard: "#ef4444" };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "2rem 1rem" }}>
      <h1 style={{ fontWeight: 800, fontSize: 28, marginBottom: 8 }}>📖 VTU Questions & Answers</h1>
      <p style={{ color: muted, marginBottom: 24 }}>Exam-style answers for Module 5 — Score Full Marks!</p>

      {/* Filters */}
      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: "1.2rem", marginBottom: 20 }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search questions or topics..."
          style={{ width: "100%", padding: "10px 16px", borderRadius: 10, border: `1px solid ${border}`, background: bg, color: text, fontSize: 14, marginBottom: 12, boxSizing: "border-box", fontFamily: "inherit" }} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <select value={topicFilter} onChange={e => setTopicFilter(e.target.value)}
            style={{ padding: "8px 12px", borderRadius: 8, border: `1px solid ${border}`, background: bg, color: text, fontSize: 13, fontFamily: "inherit" }}>
            {ALL_TOPICS.map(t => <option key={t}>{t}</option>)}
          </select>
          <select value={diffFilter} onChange={e => setDiffFilter(e.target.value)}
            style={{ padding: "8px 12px", borderRadius: 8, border: `1px solid ${border}`, background: bg, color: text, fontSize: 13, fontFamily: "inherit" }}>
            {["All", "Easy", "Medium", "Hard"].map(d => <option key={d}>{d}</option>)}
          </select>
          <button onClick={() => setShowImportant(p => !p)}
            style={{ padding: "8px 14px", borderRadius: 8, border: `1px solid ${border}`, cursor: "pointer", background: showImportant ? "#fbbf2422" : bg, color: showImportant ? "#f59e0b" : muted, fontSize: 13, fontFamily: "inherit" }}>
            ⭐ Important Only
          </button>
          <button onClick={() => setShowBookmarks(p => !p)}
            style={{ padding: "8px 14px", borderRadius: 8, border: `1px solid ${border}`, cursor: "pointer", background: showBookmarks ? accent + "22" : bg, color: showBookmarks ? accent : muted, fontSize: 13, fontFamily: "inherit" }}>
            🔖 Bookmarks ({bookmarks.length})
          </button>
        </div>
      </div>

      <div style={{ color: muted, fontSize: 13, marginBottom: 16 }}>Showing {filtered.length} of {QA_DATA.length} questions</div>

      {/* Questions */}
      {filtered.map((q, idx) => (
        <div key={q.id} style={{ background: cardBg, border: `1px solid ${expanded === q.id ? accent : border}`, borderRadius: 16, marginBottom: 12, overflow: "hidden", transition: "border-color 0.2s" }}>
          {/* Header */}
          <div style={{ padding: "1.2rem 1.4rem", cursor: "pointer", display: "flex", gap: 12, alignItems: "flex-start" }}
            onClick={() => { setExpanded(expanded === q.id ? null : q.id); if (!progress[q.id]) markRead(q.id); }}>
            <div style={{ minWidth: 36, height: 36, borderRadius: 10, background: accent + "22", color: accent, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14 }}>Q{idx + 1}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 6 }}>
                <span style={{ padding: "2px 8px", borderRadius: 6, background: diffColor[q.difficulty] + "22", color: diffColor[q.difficulty], fontSize: 11, fontWeight: 600 }}>{q.difficulty.toUpperCase()}</span>
                <span style={{ padding: "2px 8px", borderRadius: 6, background: accentBlue + "22", color: accentBlue, fontSize: 11, fontWeight: 600 }}>10 MARKS</span>
                {q.important && <span style={{ padding: "2px 8px", borderRadius: 6, background: "#fbbf2422", color: "#f59e0b", fontSize: 11, fontWeight: 600 }}>⭐ IMPORTANT</span>}
                {q.repeated && <span style={{ padding: "2px 8px", borderRadius: 6, background: "#ef444422", color: "#ef4444", fontSize: 11, fontWeight: 600 }}>🔁 VTU REPEATED</span>}
                {progress[q.id] && <span style={{ padding: "2px 8px", borderRadius: 6, background: accent + "22", color: accent, fontSize: 11, fontWeight: 600 }}>✅ READ</span>}
              </div>
              <div style={{ fontWeight: 600, fontSize: 15, lineHeight: 1.5 }}>{q.question}</div>
              <div style={{ color: muted, fontSize: 13, marginTop: 4 }}>{TOPIC_ICONS[q.topic] || "📌"} {q.topic}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
              <button onClick={e => { e.stopPropagation(); toggleBookmark(q.id); }}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20 }}>{bookmarks.includes(q.id) ? "🔖" : "📎"}</button>
              <span style={{ color: muted, fontSize: 18 }}>{expanded === q.id ? "▲" : "▼"}</span>
            </div>
          </div>

          {/* Answer */}
          {expanded === q.id && (
            <div style={{ padding: "0 1.4rem 1.4rem", borderTop: `1px solid ${border}` }}>
              <div style={{ background: accent + "11", border: `1px solid ${accent}33`, borderRadius: 10, padding: "1rem", margin: "1rem 0" }}>
                <div style={{ fontSize: 12, color: accent, fontWeight: 600, marginBottom: 6 }}>📝 INTRODUCTION</div>
                <div style={{ fontSize: 14, lineHeight: 1.7, color: text }}>{q.answer.intro}</div>
              </div>
              {q.answer.sections.map((s, si) => (
                <div key={si} style={{ marginBottom: 16 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: accent, marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 4, height: 16, background: accent, borderRadius: 2, display: "inline-block" }} />
                    {s.heading}
                  </div>
                  <div style={{ fontSize: 14, lineHeight: 1.8, color: text, paddingLeft: 12 }}>{s.content}</div>
                </div>
              ))}
              <div style={{ background: accentBlue + "11", border: `1px solid ${accentBlue}33`, borderRadius: 10, padding: "1rem", marginTop: 12 }}>
                <div style={{ fontSize: 12, color: accentBlue, fontWeight: 600, marginBottom: 6 }}>🏁 CONCLUSION</div>
                <div style={{ fontSize: 14, lineHeight: 1.7, color: text }}>{q.answer.conclusion}</div>
              </div>
              {q.answer.keywords && (
                <div style={{ marginTop: 12 }}>
                  <div style={{ fontSize: 12, color: muted, fontWeight: 600, marginBottom: 8 }}>🔑 KEY TERMS TO REMEMBER:</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {q.answer.keywords.map(kw => (
                      <span key={kw} style={{ padding: "3px 10px", borderRadius: 20, background: "#8b5cf622", color: "#8b5cf6", fontSize: 12, fontWeight: 500 }}>{kw}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── QUIZ PAGE ────────────────────────────────────────────────────────────────
function QuizPage({ theme, addXp, setStreak }) {
  const { bg, cardBg, text, muted, border, accent, accentBlue, dark } = theme;
  const [phase, setPhase] = useState("setup"); // setup | playing | done
  const [topicFilter, setTopicFilter] = useState("All");
  const [numQ, setNumQ] = useState(10);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showCelebrate, setShowCelebrate] = useState(false);
  const timerRef = useRef(null);

  const allTopics = ["All", ...new Set(MCQ_POOL.map(q => q.topic))];

  const startQuiz = () => {
    let pool = topicFilter === "All" ? MCQ_POOL : MCQ_POOL.filter(q => q.topic === topicFilter);
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, numQ);
    const withShuffledOpts = shuffled.map(q => {
      const indices = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
      return {
        ...q,
        options: indices.map(i => q.options[i]),
        ans: indices.indexOf(q.ans),
      };
    });
    setQuestions(withShuffledOpts);
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    setTimeLeft(30);
    setPhase("playing");
  };

  useEffect(() => {
    if (phase !== "playing") return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { handleAnswer(-1); return 30; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase, current]);

  const handleAnswer = (idx) => {
    clearInterval(timerRef.current);
    setSelected(idx);
    const correct = idx === questions[current].ans;
    setTimeout(() => {
      setAnswers(a => [...a, { q: questions[current], chosen: idx, correct }]);
      if (current + 1 >= questions.length) {
        const score = answers.filter(a => a.correct).length + (correct ? 1 : 0);
        const pct = Math.round((score / questions.length) * 100);
        if (pct >= 70) { setShowCelebrate(true); setTimeout(() => setShowCelebrate(false), 3000); setStreak(s => s + 1); }
        addXp(score * 5);
        setPhase("done");
      } else {
        setCurrent(c => c + 1);
        setSelected(null);
        setTimeLeft(30);
      }
    }, 1200);
  };

  if (phase === "setup") return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: "2rem 1rem" }}>
      <h1 style={{ fontWeight: 800, fontSize: 28, marginBottom: 8 }}>🧠 Quiz Mode</h1>
      <p style={{ color: muted, marginBottom: 24 }}>Test your knowledge on SDGs — VTU style!</p>
      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: "2rem" }}>
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "block", fontWeight: 600, marginBottom: 8 }}>Filter by Topic</label>
          <select value={topicFilter} onChange={e => setTopicFilter(e.target.value)}
            style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1px solid ${border}`, background: bg, color: text, fontSize: 14, fontFamily: "inherit" }}>
            {allTopics.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={{ display: "block", fontWeight: 600, marginBottom: 8 }}>Number of Questions: <span style={{ color: accent }}>{numQ}</span></label>
          <input type="range" min={5} max={Math.min(MCQ_POOL.length, 20)} value={numQ} onChange={e => setNumQ(+e.target.value)}
            style={{ width: "100%" }} />
          <div style={{ display: "flex", justifyContent: "space-between", color: muted, fontSize: 12 }}><span>5</span><span>20</span></div>
        </div>
        <button onClick={startQuiz} style={{ width: "100%", padding: "14px", borderRadius: 12, border: "none", cursor: "pointer", background: `linear-gradient(135deg, ${accent}, ${accentBlue})`, color: "#fff", fontSize: 16, fontWeight: 700, fontFamily: "inherit" }}>
          🚀 Start Quiz
        </button>
      </div>
      <div style={{ marginTop: 20, background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: "1.2rem" }}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>📌 Quiz Rules</div>
        <div style={{ color: muted, fontSize: 13, lineHeight: 2 }}>
          ⏱️ 30 seconds per question<br />
          ✅ Instant feedback after each answer<br />
          ⚡ Earn 5 XP per correct answer<br />
          🔥 Score 70%+ to continue your streak
        </div>
      </div>
    </div>
  );

  if (phase === "done") {
    const score = answers.filter(a => a.correct).length;
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "2rem 1rem" }}>
        {showCelebrate && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", zIndex: 999 }}>
            <div style={{ fontSize: 80 }}>🎉</div>
          </div>
        )}
        <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: "2.5rem", textAlign: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 64, marginBottom: 12 }}>{pct >= 80 ? "🏆" : pct >= 60 ? "🎯" : "📚"}</div>
          <h2 style={{ fontWeight: 800, fontSize: 28, margin: "0 0 8px" }}>Quiz Complete!</h2>
          <div style={{ fontSize: 48, fontWeight: 800, color: pct >= 70 ? accent : "#ef4444" }}>{pct}%</div>
          <div style={{ color: muted, marginBottom: 20 }}>{score}/{questions.length} correct • +{score * 5} XP earned</div>
          <div style={{ background: border, borderRadius: 99, height: 12, overflow: "hidden", marginBottom: 24 }}>
            <div style={{ width: `${pct}%`, background: pct >= 70 ? `linear-gradient(90deg, ${accent}, ${accentBlue})` : "#ef4444", height: "100%", borderRadius: 99, transition: "width 1s" }} />
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => setPhase("setup")} style={{ padding: "12px 24px", borderRadius: 10, border: `1px solid ${border}`, cursor: "pointer", background: cardBg, color: text, fontWeight: 600, fontFamily: "inherit" }}>Try Again</button>
            <button onClick={startQuiz} style={{ padding: "12px 24px", borderRadius: 10, border: "none", cursor: "pointer", background: `linear-gradient(135deg, ${accent}, ${accentBlue})`, color: "#fff", fontWeight: 600, fontFamily: "inherit" }}>New Quiz</button>
          </div>
        </div>
        {/* Review */}
        <h3 style={{ fontWeight: 700, marginBottom: 12 }}>📋 Answer Review</h3>
        {answers.map((a, i) => (
          <div key={i} style={{ background: cardBg, border: `1px solid ${a.correct ? accent : "#ef4444"}44`, borderRadius: 12, padding: "1rem", marginBottom: 8 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
              <span>{a.correct ? "✅" : "❌"}</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{a.q.q}</div>
                {!a.correct && <div style={{ color: "#ef4444", fontSize: 13 }}>Your answer: {a.q.options[a.chosen] || "Time up!"}</div>}
                <div style={{ color: accent, fontSize: 13 }}>Correct: {a.q.options[a.q.ans]}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Playing
  const q = questions[current];
  const timerPct = (timeLeft / 30) * 100;
  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ color: muted, fontSize: 14 }}>Question {current + 1} of {questions.length}</div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", border: `3px solid ${timeLeft <= 10 ? "#ef4444" : accent}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: timeLeft <= 10 ? "#ef4444" : accent, fontSize: 14 }}>{timeLeft}</div>
        </div>
      </div>
      <div style={{ background: border, borderRadius: 99, height: 6, marginBottom: 20 }}>
        <div style={{ width: `${((current) / questions.length) * 100}%`, background: `linear-gradient(90deg, ${accent}, ${accentBlue})`, height: "100%", borderRadius: 99, transition: "width 0.3s" }} />
      </div>
      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: "2rem", marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: accent, fontWeight: 700, marginBottom: 12 }}>{q.topic}</div>
        <div style={{ fontWeight: 600, fontSize: 18, lineHeight: 1.5 }}>{q.q}</div>
      </div>
      <div style={{ display: "grid", gap: 10 }}>
        {q.options.map((opt, i) => {
          let bg2 = cardBg, borderCol = border, col = text;
          if (selected !== null) {
            if (i === q.ans) { bg2 = accent + "22"; borderCol = accent; col = accent; }
            else if (i === selected && selected !== q.ans) { bg2 = "#ef444422"; borderCol = "#ef4444"; col = "#ef4444"; }
          }
          return (
            <button key={i} onClick={() => selected === null && handleAnswer(i)} disabled={selected !== null}
              style={{ padding: "14px 20px", borderRadius: 12, border: `1.5px solid ${borderCol}`, cursor: selected === null ? "pointer" : "default", background: bg2, color: col, fontSize: 15, textAlign: "left", fontWeight: 500, transition: "all 0.2s", fontFamily: "inherit" }}>
              <span style={{ fontWeight: 700, marginRight: 10, color: accent }}>{String.fromCharCode(65 + i)}.</span>{opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── REVISION PAGE ────────────────────────────────────────────────────────────
function RevisionPage({ theme }) {
  const { bg, cardBg, text, muted, border, accent, accentBlue } = theme;
  const [activeCard, setActiveCard] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const flashCards = [
    { front: "What are SDGs?", back: "17 global goals adopted by the UN in 2015 under the 2030 Agenda for Sustainable Development to create a better sustainable future." },
    { front: "When were SDGs adopted?", back: "September 2015, came into effect on 1 January 2016. To be achieved by 2030." },
    { front: "What principle is the 2030 Agenda based on?", back: "'Leave No One Behind' — development benefits should reach all people without discrimination." },
    { front: "How many SDG targets are there?", back: "169 targets under 17 goals." },
    { front: "What did SDGs replace?", back: "Millennium Development Goals (MDGs) which ended in 2015." },
    { front: "Three dimensions of SDGs?", back: "1. Economic Sustainability, 2. Social Sustainability, 3. Environmental Sustainability." },
    { front: "What is Good Governance?", back: "Responsible, transparent, accountable, and efficient management of public affairs for societal welfare." },
    { front: "8 Principles of Good Governance?", back: "Participation, Transparency, Accountability, Rule of Law, Responsiveness, Equity, Effectiveness, Consensus Oriented." },
    { front: "What is PPP?", back: "Public-Private Partnership — joint cooperation between government and private companies to finance and operate development projects." },
    { front: "What are Green Bonds?", back: "Financial instruments used specifically for environmental and climate-related projects like clean energy, afforestation, pollution control." },
    { front: "5 Types of Feasibility?", back: "1. Economic, 2. Social, 3. Environmental, 4. Technical, 5. Political feasibility." },
    { front: "What is Goal-Based Development?", back: "Systematic approach where progress is planned and implemented according to clearly defined goals, targets, and timelines." },
    { front: "SDG Goal 13?", back: "Climate Action — take urgent action to combat climate change and its impacts." },
    { front: "SDG Goal 5?", back: "Gender Equality — achieve gender equality and empower all women and girls." },
    { front: "FDI stands for?", back: "Foreign Direct Investment — investment by foreign companies in domestic industries and infrastructure." },
  ];

  const next = () => { setActiveCard(c => (c + 1) % flashCards.length); setFlipped(false); };
  const prev = () => { setActiveCard(c => (c - 1 + flashCards.length) % flashCards.length); setFlipped(false); };

  const shortNotes = [
    { topic: "SDGs", points: ["17 Goals, 169 Targets", "Adopted 2015, ends 2030", "Replace MDGs", "Based on 'Leave No One Behind'", "3 dimensions: Economic, Social, Environmental"] },
    { topic: "Good Governance", points: ["8 Principles: Participation, Transparency, Accountability, Rule of Law, Responsiveness, Equity, Effectiveness, Consensus", "Essential for SDG implementation", "Reduces corruption, builds trust", "Example: Swachh Bharat Mission"] },
    { topic: "Financing for SDGs", points: ["Sources: Govt, Private, FDI, PPP, International Aid, Green Bonds, NGOs", "Challenges: Corruption, Debt, Low revenue, High costs", "Solutions: Better taxes, Transparency, Green Finance"] },
    { topic: "Feasibility", points: ["Economic: Cost-benefit, affordability", "Social: Public acceptance", "Environmental: Pollution control, biodiversity", "Technical: Technology, skills available", "Political: Govt support, policies"] },
    { topic: "Challenges in SDGs", points: ["Poverty, Unemployment, Poor Healthcare", "Inadequate Infrastructure, Climate Change", "Corruption, Gender Inequality, Political Instability", "Remedies: PPP, e-governance, education, women empowerment"] },
  ];

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "2rem 1rem" }}>
      <h1 style={{ fontWeight: 800, fontSize: 28, marginBottom: 8 }}>⚡ Quick Revision</h1>
      <p style={{ color: muted, marginBottom: 24 }}>Flashcards + Short Notes for last-minute revision!</p>

      {/* Flashcard */}
      <h2 style={{ fontWeight: 700, marginBottom: 16 }}>🃏 Flashcards</h2>
      <div style={{ marginBottom: 32 }}>
        <div onClick={() => setFlipped(f => !f)} style={{ background: cardBg, border: `2px solid ${flipped ? accent : border}`, borderRadius: 20, padding: "3rem 2rem", textAlign: "center", cursor: "pointer", minHeight: 180, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s", position: "relative" }}>
          <div>
            <div style={{ fontSize: 11, color: muted, marginBottom: 12 }}>{flipped ? "ANSWER" : "QUESTION"} • Card {activeCard + 1}/{flashCards.length} • Click to flip</div>
            <div style={{ fontSize: 20, fontWeight: flipped ? 500 : 700, color: flipped ? accent : text, lineHeight: 1.5 }}>
              {flipped ? flashCards[activeCard].back : flashCards[activeCard].front}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 16 }}>
          <button onClick={prev} style={{ padding: "10px 24px", borderRadius: 10, border: `1px solid ${border}`, cursor: "pointer", background: cardBg, color: text, fontWeight: 600, fontFamily: "inherit" }}>← Prev</button>
          <button onClick={() => setFlipped(f => !f)} style={{ padding: "10px 24px", borderRadius: 10, border: "none", cursor: "pointer", background: `linear-gradient(135deg, ${accent}, ${accentBlue})`, color: "#fff", fontWeight: 600, fontFamily: "inherit" }}>Flip Card</button>
          <button onClick={next} style={{ padding: "10px 24px", borderRadius: 10, border: `1px solid ${border}`, cursor: "pointer", background: cardBg, color: text, fontWeight: 600, fontFamily: "inherit" }}>Next →</button>
        </div>
        <div style={{ display: "flex", gap: 4, justifyContent: "center", marginTop: 12, flexWrap: "wrap" }}>
          {flashCards.map((_, i) => (
            <div key={i} onClick={() => { setActiveCard(i); setFlipped(false); }} style={{ width: 8, height: 8, borderRadius: "50%", background: i === activeCard ? accent : border, cursor: "pointer" }} />
          ))}
        </div>
      </div>

      {/* Short Notes */}
      <h2 style={{ fontWeight: 700, marginBottom: 16 }}>📋 Short Notes</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        {shortNotes.map((note, i) => (
          <div key={i} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: "1.4rem" }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: accent, marginBottom: 10 }}>{note.topic}</div>
            {note.points.map((p, pi) => (
              <div key={pi} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 13, color: text }}>
                <span style={{ color: accent, flexShrink: 0 }}>→</span><span>{p}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Mnemonics */}
      <h2 style={{ fontWeight: 700, margin: "2rem 0 16px" }}>🧩 Memory Tricks</h2>
      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: "1.4rem" }}>
        {[
          { trick: "Good Governance Principles: 'PTARRECE'", expand: "Participation, Transparency, Accountability, Responsiveness, Rule of Law, Equity, Consensus, Effectiveness" },
          { trick: "5 Feasibilities: 'ESSTE'", expand: "Economic, Social, Social, Technical, Environmental... just remember STEP + Social!" },
          { trick: "SDG financing sources: 'GTP-FIG'", expand: "Government, Tax, Private, FDI, International, Green bonds" },
          { trick: "3 SDG Dimensions: 'ESE'", expand: "Economic, Social, Environmental Sustainability" },
        ].map((m, i) => (
          <div key={i} style={{ marginBottom: 12, padding: "10px", borderRadius: 10, background: bg }}>
            <div style={{ fontWeight: 600, color: "#8b5cf6", marginBottom: 4 }}>💡 {m.trick}</div>
            <div style={{ color: muted, fontSize: 13 }}>{m.expand}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function DashboardPage({ theme, progress, bookmarks, xp, streak }) {
  const { bg, cardBg, text, muted, border, accent, accentBlue } = theme;
  const readCount = Object.keys(progress).length;
  const total = QA_DATA.length;
  const pct = Math.round((readCount / total) * 100);

  const badges = [
    { icon: "🌱", label: "Beginner", earned: xp >= 0 },
    { icon: "📚", label: "Reader", earned: readCount >= 3 },
    { icon: "🎯", label: "Half Done", earned: readCount >= 5 },
    { icon: "🏆", label: "Master", earned: readCount >= total },
    { icon: "🔥", label: "On Fire", earned: streak >= 3 },
    { icon: "💎", label: "SDG Expert", earned: xp >= 200 },
  ];

  const level = Math.floor(xp / 100) + 1;
  const levelXp = xp % 100;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "2rem 1rem" }}>
      <h1 style={{ fontWeight: 800, fontSize: 28, marginBottom: 8 }}>📊 Student Dashboard</h1>
      <p style={{ color: muted, marginBottom: 24 }}>Track your progress and achievements!</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
        {[
          { label: "XP Points", value: xp, icon: "⚡", color: "#f59e0b" },
          { label: "Level", value: level, icon: "🏅", color: "#8b5cf6" },
          { label: "Questions Read", value: `${readCount}/${total}`, icon: "📖", color: accent },
          { label: "Bookmarks", value: bookmarks.length, icon: "🔖", color: accentBlue },
          { label: "Streak", value: `${streak} days`, icon: "🔥", color: "#ef4444" },
        ].map(s => (
          <div key={s.label} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: "1.5rem", textAlign: "center" }}>
            <div style={{ fontSize: 32 }}>{s.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ color: muted, fontSize: 13 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Level progress */}
      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: "1.5rem", marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontWeight: 700 }}>Level {level}</span>
          <span style={{ color: muted, fontSize: 13 }}>{levelXp}/100 XP to Level {level + 1}</span>
        </div>
        <div style={{ background: border, borderRadius: 99, height: 10 }}>
          <div style={{ width: `${levelXp}%`, background: `linear-gradient(90deg, #8b5cf6, ${accentBlue})`, height: "100%", borderRadius: 99, transition: "width 0.5s" }} />
        </div>
      </div>

      {/* Reading progress */}
      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: "1.5rem", marginBottom: 20 }}>
        <div style={{ fontWeight: 700, marginBottom: 12 }}>📈 Reading Progress: {pct}%</div>
        <div style={{ background: border, borderRadius: 99, height: 10, marginBottom: 16 }}>
          <div style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${accent}, ${accentBlue})`, height: "100%", borderRadius: 99 }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 8 }}>
          {QA_DATA.map(q => (
            <div key={q.id} style={{ padding: "8px 12px", borderRadius: 8, background: progress[q.id] ? accent + "22" : bg, border: `1px solid ${progress[q.id] ? accent + "44" : border}`, fontSize: 12 }}>
              <span style={{ color: progress[q.id] ? accent : muted }}>{progress[q.id] ? "✅" : "⬜"}</span>
              <span style={{ marginLeft: 6, color: progress[q.id] ? text : muted }}>{q.topic.length > 20 ? q.topic.slice(0, 20) + "..." : q.topic}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Badges */}
      <h2 style={{ fontWeight: 700, marginBottom: 16 }}>🏆 Achievement Badges</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12 }}>
        {badges.map(b => (
          <div key={b.label} style={{ background: cardBg, border: `1px solid ${b.earned ? "#f59e0b44" : border}`, borderRadius: 12, padding: "1rem", textAlign: "center", opacity: b.earned ? 1 : 0.4 }}>
            <div style={{ fontSize: 32 }}>{b.icon}</div>
            <div style={{ fontWeight: 600, fontSize: 13, marginTop: 6, color: b.earned ? "#f59e0b" : muted }}>{b.label}</div>
            <div style={{ fontSize: 11, color: muted }}>{b.earned ? "Unlocked!" : "Locked"}</div>
          </div>
        ))}
      </div>

      {/* Exam countdown */}
      <div style={{ background: `linear-gradient(135deg, ${accent}22, ${accentBlue}22)`, border: `1px solid ${accent}44`, borderRadius: 16, padding: "1.5rem", marginTop: 20, textAlign: "center" }}>
        <div style={{ fontSize: 24 }}>📅</div>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>VTU Exam Preparation Mode</div>
        <div style={{ color: muted, fontSize: 14 }}>Keep studying daily to maintain your streak and reach SDG Master level!</div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 12, flexWrap: "wrap" }}>
          {["Read all Q&As", "Complete a quiz", "Review flashcards", "Bookmark important Qs"].map((task, i) => (
            <span key={i} style={{ padding: "4px 12px", borderRadius: 20, background: accent + "22", color: accent, fontSize: 12, fontWeight: 600 }}>{task}</span>
          ))}
        </div>
      </div>
    </div>
  );
}