export const siteContent = {
  navbar: {
    logo: "TinkerEth",
    links: [
      { name: "Products", path: "/products" },
      { name: "Pricing", path: "/pricing" },
      { name: "About", path: "/about" },
      { name: "Blog", path: "/blog" },
      { name: "Contact", path: "/contact" }
    ],
    cta: "Book a Free Consultation"
  },
  hero: {
    eyebrow: "Early Access — Now Onboarding Founding Partners",
    headline: "Automate the busywork. Understand your data. Never lose a customer to silence.",
    subheadline: "TinkerEth helps growing businesses automate their workflows, talk to customers smarter, and turn raw data into clear decisions — without ever storing your data.",
    primaryCta: "Book a Demo",
    secondaryCta: "See How It Works",
    trustMicrocopy: "Zero data retention, by design. Not a setting — an architecture."
  },
  problem: {
    eyebrow: "The Problem",
    heading: "Most growing businesses are running on manual work and guesswork.",
    body: "Missed follow-ups. Customer calls that go unanswered. Spreadsheets nobody has time to read. Growing businesses don't lack effort — they lack systems that work quietly in the background, so the team can focus on the business instead of the busywork."
  },
  privacyPromise: {
    eyebrow: "Our Promise",
    heading: "We never store your data. That's not a policy — it's how we built the product.",
    body: "Every product at TinkerEth — the voice agent, the dashboards, the automations — processes your data in real time and discards it afterward. No retention, no exceptions, no toggle to turn it off. The AI models we use operate under the same rule.",
    pillars: [
      { title: "Voice Agent", desc: "Transcripts processed live, never stored." },
      { title: "Data Intelligence", desc: "Files used to build your dashboard, then discarded." },
      { title: "Automation & WhatsApp", desc: "Workflow data cleared immediately after each run." }
    ],
    closing: "Built for healthcare, finance, and any business that can't afford to gamble with customer data."
  },
  whoItsFor: {
    eyebrow: "Built For",
    heading: "For businesses doing too much by hand.",
    body: "TinkerEth is built for SMEs and growing teams — not enterprise procurement cycles. If you're a business owner, ops manager, or founder in healthcare, real estate, e-commerce, education, financial services, hospitality, logistics, or professional services, this is for you.",
    tags: [
      "Healthcare",
      "Real Estate",
      "E-commerce",
      "Education",
      "Financial Services",
      "Hospitality",
      "Logistics",
      "Professional Services"
    ]
  },
  earlyAccess: {
    eyebrow: "Early Access",
    heading: "We're early. We'd rather be honest than impressive.",
    body: "TinkerEth is pre-launch. No inflated numbers, no manufactured case studies — just a product team obsessed with building the right thing. We're opening a limited number of Founding Partner spots: free setup, direct access to the product team, and pricing locked in before public launch.",
    cta: "Join Early Access"
  },
  finalCtaBand: {
    heading: "Ready to take the busywork off your plate?",
    body: "Book a free consultation and we'll show you exactly how TinkerEth fits your business.",
    cta: "Book a Free Consultation"
  },
  products: [
    {
      id: "whatsapp-api",
      slug: "whatsapp-api-integration",
      name: "WhatsApp API Integration",
      tagline: "Reach customers where they already are.",
      isComingSoon: true,
      description: "Connect your business to WhatsApp at scale — without losing the personal touch. Ideal for appointment reminders, automated broadcasts, customer chat, and seamless booking sync.",
      capabilities: [
        "Bulk messaging & broadcast — segmented, scheduled, and automated",
        "Two-way customer communication — automatic responses or seamless routing to a human support agent",
        "Automated chatbot flows — handles FAQs, bookings, order updates, and proactive reminders",
        "Direct CRM & booking system integration — sync client communication with your existing tools"
      ],
      useCases: [
        "Appointment Reminders",
        "Lead Nurture Sequences",
        "Order Status Updates",
        "Re-engagement Campaigns",
        "Post-service Follow-ups",
        "Payment Reminders"
      ],
      howItWorks: [
        "Create & register your WhatsApp business profile via the API",
        "Connect your CRM, scheduling database, or booking tool",
        "Set automated triggers (e.g., send reminder 24h before an appointment)",
        "Build broadcasts or interactive flows with our visual builder",
        "Go live and watch your customer response rates surge"
      ]
    },
    {
      id: "automation-suite",
      slug: "business-automation-suite",
      name: "Business Automation Suite",
      tagline: "No-code automation for the work that eats your week.",
      description: "Four core business functions, automated without writing a line of code. Connect your CRM, organize client files, streamline bookings, and automate calendar events effortlessly.",
      capabilities: [
        "CRM Automation — Auto-capture leads, prompt follow-ups, trigger status updates, and automate pipeline management",
        "File & Document Management — Automatically organize, rename, route, and share client documents based on system actions",
        "Booking & Scheduling — Streamline appointment scheduling, trigger confirmations, send reminders, and enable self-rescheduling",
        "Calendar Management — Unified multi-platform calendar integration, automated availability syncing, and automated calendar events"
      ],
      useCases: [
        "Auto-routing new website leads to correct CRM pipelines",
        "Organizing client invoice PDFs automatically to dedicated cloud folders",
        "Syncing client consultation calendars to prevent double-booking",
        "Triggering post-appointment recap sheets and reminder surveys"
      ],
      howItWorks: [
        "Connect your daily business tools in a few clicks",
        "Configure visual automation rules using custom triggers & actions (no coding required)",
        "Test workflows safely in our isolated sandbox environment",
        "Launch to production and watch files and tasks execute automatically",
        "Monitor live performance and logs directly from your central dashboard"
      ]
    },
    {
      id: "voice-agent",
      slug: "ai-voice-calling-agent",
      name: "AI Voice Calling Agent",
      tagline: "An AI phone agent that actually sounds like it gets it.",
      badge: "Hero Product",
      featured: true,
      description: "Real inbound and outbound conversations, handled 24/7 — like a trained team member who never clocks out. Perfectly configured for support, appointment booking, follow-up calls, and automated drop-off recovery.",
      capabilities: [
        "Real-time speech synthesis and NLP tailored for fast-paced phone calls",
        "Natural conversation steering — can handle interruptions, deviations, and questions fluidly",
        "Smart human handoff — transfers call to live human with complete summarized transcript and context",
        "Highly configurable tone and language profiles to align with your exact brand identity"
      ],
      useCasesDetailed: [
        {
          title: "Customer Support & Helpdesk",
          desc: "Answers complex FAQs, explains order status, logs incoming complaints, and escalates to specialists when required.",
          outcome: "24/7 instant coverage, zero hold time."
        },
        {
          title: "Sales & Lead Qualification",
          desc: "Places outbound qualification calls to fresh leads, asks customized diagnostic questions, scores intent, and logs scheduled meetings.",
          outcome: "A consistent, pre-qualified sales pipeline."
        },
        {
          title: "Appointment Reminders & Booking",
          desc: "Proactively calls clients to confirm upcoming visits, handles rescheduling requests, and updates calendar records.",
          outcome: "Dramatic reduction in business no-shows."
        },
        {
          title: "Follow-Up Calls",
          desc: "Performs post-purchase check-ins, gathers direct feedback, and introduces contextual upsell opportunities naturally.",
          outcome: "Substantially higher customer retention rates."
        },
        {
          title: "Drop-off Recovery / Onboarding Re-engagement",
          desc: "Identifies users who went silent mid-form or abandoned onboarding. Places a friendly check-in call and restarts exactly where they left off.",
          outcome: "Recovered pipeline from lost signup flows."
        }
      ],
      useCases: [
        "Customer Support Helpdesks",
        "Outbound Lead Qualification",
        "Appointment Booking & Confirmations",
        "Automated Follow-up Calls",
        "Onboarding Drop-off Recovery"
      ],
      toneTable: [
        { tone: "Bold & Direct", sound: "Confident, assertive, fast-paced", bestFor: "Outbound sales, qualifying cold leads, direct bookings" },
        { tone: "Friendly & Warm", sound: "Conversational, reassuring, empathetic", bestFor: "Patient support, healthcare clinics, hospitality helpdesks" },
        { tone: "Professional & Formal", sound: "Precise, structured, calm, respectful", bestFor: "Financial consulting, wealth advisory, legal inquiries, enterprise" },
        { tone: "Balanced", sound: "Natural, polite, neutral, highly responsive", bestFor: "General-purpose support, basic feedback, parcel dispatch" }
      ],
      languages: ["English", "Hindi", "Regional languages (with seamless mid-call switching)"],
      smartHandoff: "When a call needs manual attention, your human staff receives a complete, structured picture: a concise call summary, details collected so far, reason for escalation, and the exact handoff point. Your customer never has to repeat themselves.",
      howItWorks: [
        "Define the exact role, responsibilities, and scripts for your agent",
        "Select the appropriate vocal profile, tone settings, and primary languages",
        "Provide your system FAQs, product specs, or CRM context files",
        "Run interactive test calls inside our sandbox environment to fine-tune responses",
        "Deploy the voice agent to your live phone numbers and start fielding calls instantly"
      ]
    },
    {
      id: "data-intelligence",
      slug: "data-intelligence-visualization",
      name: "Data Intelligence & Visualization",
      tagline: "Turn raw data into decisions, in minutes.",
      badge: "Hero Product",
      featured: true,
      isComingSoon: true,
      description: "Convert raw, unorganized business spreadsheets into polished interactive dashboards that immediately highlight business gaps. Specifically engineered for business owners, not data scientists — no SQL, code, or analyst background required.",
      capabilities: [
        "Raw spreadsheet auto-cleaning, deduplication, and schema mapping",
        "Proactive 'Gap Detection' that automatically flags revenue leakages or drop-offs",
        "Generation of clean, presentation-ready PDF reports for board or team review",
        "Interactive web dashboard links that let you filter and drill down without technical lag"
      ],
      worksWith: ["CSV files", "Excel spreadsheets", "Google Sheets links", "CRM exports", "Sales and revenue tables", "Booking records", "Operational logs"],
      useCases: [
        "Auditing weekly revenue leaks across store branches",
        "Uncovering peak hours and bottleneck days in clinic bookings",
        "Analyzing conversion bottlenecks in real estate pipelines",
        "Identifying churn indicators in SaaS user usage spreadsheets"
      ],
      industryTable: [
        { business: "Retail Store", data: "Daily sales CSV", revealed: "Best and worst-performing products, peak traffic hours, stock-outs" },
        { business: "Clinic", data: "Appointment logs", revealed: "No-show rates, underutilized clinician times, revenue gaps" },
        { business: "Real Estate", data: "Lead & deal sheets", revealed: "Conversion drop-off stages, individual agent performance" },
        { business: "E-commerce", data: "Order & return data", revealed: "Product return rates, customer lifetime value, revenue by channel" },
        { business: "Restaurant", data: "POS transaction log", revealed: "High-margin best-sellers, slow periods, ingredient wastage" },
        { business: "Logistics", data: "Delivery spreadsheets", revealed: "Systemic delay patterns, sub-optimal route efficiencies" },
        { business: "SaaS Startup", data: "User activity charts", revealed: "Customer churn triggers, underutilized software features" },
        { business: "Coaching Business", data: "Progress sheets", revealed: "Student drop-off weeks, course outcome success trends" }
      ],
      howItWorks: [
        "Upload your unformatted raw spreadsheet or spreadsheet export",
        "TinkerEth programmatically structures, standardizes, and audits your inputs",
        "A customized dashboard is compiled in minutes, charting vital performance parameters",
        "Hidden business gaps, revenue drops, and conversion leaks are flagged automatically",
        "Export the generated graphics, compile a static PDF, or share an interactive dashboard link"
      ]
    }
  ],
  demo: {
    eyebrow: "See It In Action",
    heading: "Watch how TinkerEth works, in under a minute.",
    body: "Reading about automation only gets you so far — here's what it actually looks like in action.",
    videos: [
      {
        id: "voice-agent-demo",
        title: "AI Voice Calling Agent",
        desc: "Watch a real call flow from greeting to handoff — see how the agent picks up context, responds in the right tone, and loops in a human only when it needs to.",
        placeholderImg: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&q=80&w=600",
        cta: "Book a Demo"
      },
      {
        id: "automation-demo",
        title: "Business Automation Suite",
        desc: "See a workflow get set up end-to-end — connecting a tool, configuring a rule, and watching it run live in the sandbox before going to production.",
        placeholderImg: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600",
        cta: "Book a Demo"
      }
    ]
  },
  pricing: {
    eyebrow: "Pricing",
    heading: "Custom pricing, built around your business — not a one-size plan.",
    subheading: "We're in Early Access, so pricing isn't a fixed menu yet. Tell us what you need, and we'll build a plan around it — with Founding Partner terms locked in.",
    foundingPartner: {
      title: "Become a Founding Partner",
      body: "We're onboarding a limited number of early clients before public launch. In exchange for early trust, you get:",
      perks: [
        "Free professional setup and white-glove onboarding",
        "Direct access to our core product team — not a standard support queue",
        "Pricing locked in at Early Access rates forever, before the public launch",
        "A direct hand in shaping our product roadmap and features"
      ],
      cta: "Join Early Access"
    },
    whatToExpect: {
      title: "What to expect",
      body: "Every business uses TinkerEth differently — some need just the voice agent, others want the full suite. Rather than force you into a generic tier, we'll scope pricing to:",
      factors: [
        "Which product(s) you need — WhatsApp, Automation Suite, Voice Agent, Data Intelligence, or a custom bundle",
        "Your expected usage and volume requirements",
        "Your onboarding complexity and custom tool integrations"
      ],
      cta: "Book a Free Consultation"
    },
    faqs: [
      {
        question: "Is there a free trial?",
        answer: "We are currently defining our trial offerings as part of our exclusive Early Access program. Book a consultation and we will walk you through the trial and pilot options available for your specific use cases."
      },
      {
        question: "Do you charge per product or as a bundle?",
        answer: "Pricing is completely modular. You can use a single product (like our AI Voice Agent) or combine them. We work with you to design a custom cost structure tailored strictly to your actual usage."
      },
      {
        question: "Is there a contract or can I cancel anytime?",
        answer: "We are keeping terms flexible for our Founding Partners. We will align on transparent, fair agreements before any integration work begins, with easy cancelation paths."
      }
    ]
  },
  about: {
    eyebrow: "About Us",
    heading: "We're TinkerEth. We're early, and we're building in the open.",
    body: "TinkerEth is an early-stage B2B SaaS company building tools that help growing businesses automate their workflows, talk to customers smarter, and finally understand their own data — all without compromising on privacy. We are pre-launch. We don't have corporate logos or manufactured case studies to show you yet, and we'd rather tell you that plainly than pretend otherwise.",
    ourStory: {
      title: "Why we're building TinkerEth",
      isPlaceholder: true,
      placeholderText: "Coming Soon — Founder Story"
    },
    beliefs: {
      heading: "Three things we won't compromise on.",
      list: [
        "Privacy is architecture, not a policy. We do not store client data — not as a setting you toggle, but as a non-negotiable decision baked into how every single line of code is written.",
        "Plain language over marketing buzzwords. We'd rather explain exactly how our systems execute than sound artificially clever or impressive.",
        "Early doesn't mean unproven. We are a young team, but every tool we release is stress-tested in the sandbox to handle messy, real-world business data from day one."
      ]
    },
    direction: {
      body: "TinkerEth is India-first today, with a platform designed to scale globally. We are opening a small number of Founding Partner slots before our public launch. If you want to help shape what we build next, this is the perfect moment to get involved.",
      cta: "Join Early Access"
    }
  },
  contact: {
    eyebrow: "Contact",
    heading: "Let's talk about what's slowing your business down.",
    subheading: "Whether you're curious about one product or our full suite, we will walk you through it — with no pressure and no pre-written sales script.",
    options: [
      {
        title: "Book a Free Consultation",
        desc: "A quick, friendly call to analyze your manual bottlenecks and see what fits.",
        cta: "Book a Consultation"
      },
      {
        title: "Book a Product Demo",
        desc: "See our AI Voice Agent call flow or our Data Dashboard generator execute in real-time.",
        cta: "Request a Demo"
      },
      {
        title: "Email Us Directly",
        desc: "Send us your questions, logs, or custom system integration queries anytime.",
        cta: "Send an Email",
        value: "tinkereth.innovations@gmail.com"
      }
    ],
    formPrivacy: "Anything you share here is used only to respond to you — consistent with the zero-retention architecture we build every product on."
  },
  privacyPolicy: {
    heading: "Privacy Policy",
    subheading: "Draft Version — Pre-launch. For informational purposes only.",
    introduction: "TinkerEth does not store any company data belonging to our clients. This is a foundational architectural decision — not a policy setting that can be toggled or disabled. Here is exactly how we handle data flow:",
    pillars: [
      {
        title: "AI Voice Calling Agent",
        desc: "Call audio stream is parsed and transcripts are processed entirely in real-time to power live natural responses. These transcripts are never retained or saved on our servers once the call logs terminate."
      },
      {
        title: "Data Intelligence & Visualization",
        desc: "Spreadsheets (CSV, Excel) and report sheets you upload are held transiently in memory to compile your custom dashboard graphics, after which the files are immediately scrubbed and discarded."
      },
      {
        title: "WhatsApp & Business Automation",
        desc: "All workflow data, file transfers, and message contents are held purely during automation execution, and cleared immediately once the triggers successfully finish running."
      },
      {
        title: "Zero-Training Guarantee",
        desc: "The AI and Large Language Models integrated within our products are accessed via zero-data-retention APIs. None of your business data or conversations will ever be logged, saved, or used for model training."
      }
    ],
    whyThisMatters: "We built TinkerEth with this architecture specifically because of who we serve: healthcare providers handling confidential patient details, financial service desks under strict compliance, and any business owner who refuses to gamble with operational integrity. If your client contracts or regulatory bodies require absolute data safeguards, our architecture matches that bar by default.",
    contactLine: "If you have questions about our zero-retention infrastructure or technical architecture, reach out directly to our engineering team at: tinkereth.innovations@gmail.com",
    todoList: [
      "Note: This draft outlines our core data-handling architecture. A legally-binding Privacy Policy covering administrative account data, billing, cookies, sub-processors, and local jurisdictional guidelines will be published upon public release."
    ]
  },
  blog: {
    eyebrow: "Blog",
    heading: "Ideas on automation, data, and running a leaner business.",
    subheading: "No fluff, no recycled listicles — just what we're learning as we build.",
    emptyState: {
      heading: "We're just getting started.",
      body: "Our first operational posts are currently on the way — covering how growing businesses can eliminate manual work, audit spreadsheet insights, and avoid losing customers to silent phone lines. Join our early access newsletter to receive notifications when these posts go live.",
      cta: "Join Early Access"
    }
  },
  footer: {
    tagline: "Strategic automation and AI-driven products tailored to drive real, privacy-first business results.",
    columns: [
      {
        title: "Company",
        links: [
          { name: "About Us", path: "/about" },
          { name: "Pricing", path: "/pricing" },
          { name: "Contact Us", path: "/contact" },
          { name: "See It In Action", path: "/demo" }
        ]
      },
      {
        title: "Products",
        links: [
          { name: "AI Voice Agent", path: "/products/ai-voice-calling-agent" },
          { name: "Data Intelligence", path: "/products/data-intelligence-visualization" },
          { name: "WhatsApp API", path: "/products/whatsapp-api-integration" },
          { name: "Automation Suite", path: "/products/business-automation-suite" }
        ]
      },
      {
        title: "Legal",
        links: [
          { name: "Privacy Policy", path: "/privacy" }
        ]
      }
    ],
    socials: [
      { name: "Facebook", href: "#" },
      { name: "Instagram", href: "#" },
      { name: "LinkedIn", href: "#" }
    ],
    copyright: "© 2026 TinkerEth. All rights reserved."
  }
};
