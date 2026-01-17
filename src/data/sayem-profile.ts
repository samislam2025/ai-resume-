// Sayem Islam's profile data - the core content for the AI and display

export const sayemProfile = {
  name: "Sayem Islam",
  title: "AI Educator for Mid-Career Professionals",
  subtitle: "Helping 30-50 year olds stay competitive in the AI era",
  location: "New York, New York",
  status: "Teaching professionals to become 'the AI person' at their company",

  companies: ["Self-employed", "Zucchero e Pomodori", "Bocca Di Bacco"],

  summary: `I help mid-career professionals (30-50) become "the AI person" at their company without becoming engineers.
After 14 years in operations management, I saw AI disrupting my industry and pivoted to teaching others how to use it for career protection.
I create daily content showing non-technical professionals how to use ChatGPT, Claude, and other AI tools.`,

  experience: [
    {
      company: "Self-employed",
      role: "AI Educator & Newsletter Creator",
      period: "Jul 2023–Present",
      highlights: [
        "Teaching mid-career professionals (30-50) how to use AI tools for career advancement and job security",
        "Creating daily content on AI applications for non-technical professionals",
        "Publishing newsletter 'AI Second Act' focused on practical AI implementation"
      ],
      aiContext: {
        situation: "After 14 years in operations management, saw AI disrupting the restaurant and hospitality industry. Realized mid-career professionals needed practical AI skills, not engineering degrees.",
        approach: "Started by learning AI tools myself, then documented the journey. Focused on showing 'how' not just 'why'—practical implementations anyone can use.",
        technicalWork: "Daily content creation using ChatGPT, Claude, and other AI tools. Newsletter writing on Substack. Video content showing real-world AI applications.",
        lessonsLearned: "The biggest barrier isn't technical—it's fear. Mid-career professionals need to see people like them using AI successfully. Relatability matters more than credentials."
      }
    },
    {
      company: "Zucchero e Pomodori",
      role: "Executive Director / General Manager",
      period: "Sep 2016–Present",
      highlights: [
        "Boosted annual revenue to $2.8 million and improved profitability by 15%",
        "Implemented strategic initiatives and cost optimization programs",
        "Streamlined operational processes and developed training programs"
      ],
      aiContext: {
        situation: "Took over operations with solid revenue but thin margins. Needed to improve efficiency without sacrificing quality or cutting staff.",
        approach: "Analyzed every operational bottleneck. Built training programs to upskill staff. Created systems that scaled without adding headcount.",
        technicalWork: "Process documentation, staff training programs, vendor negotiation, cost tracking systems.",
        lessonsLearned: "Operational excellence is about people and systems. You can't scale a restaurant by working harder—you need better processes and trained staff."
      }
    },
    {
      company: "Bocca Di Bacco",
      role: "General Manager",
      period: "Mar 2010–Sep 2016",
      highlights: [
        "Managed daily operations of high-volume restaurant with 60+ employees",
        "Implemented revenue-boosting and cost-reduction strategies",
        "Achieved 10% profit increase through operational improvements"
      ],
      aiContext: {
        situation: "High-volume environment with rapid staff turnover. Needed to maintain quality and profitability despite constant training of new hires.",
        approach: "Created repeatable systems that new staff could learn quickly. Focused on supplier relationships to control costs. Built culture of accountability.",
        technicalWork: "Team management, supplier negotiations, inventory control, quality assurance systems.",
        lessonsLearned: "In high-turnover environments, your systems are more important than individual talent. Documentation and training programs are infrastructure."
      }
    },
    {
      company: "New York City Department of Education",
      role: "Technical Support Specialist",
      period: "Mar 2008–Sep 2009",
      highlights: [
        "Upgraded and maintained IPDVS viewing workstations",
        "Improved system reliability and reduced downtime",
        "Collaborated with counselors to troubleshoot network issues"
      ],
      aiContext: {
        situation: "Educational environment with non-technical users depending on technology for critical functions.",
        approach: "Focused on preventive maintenance and clear communication with non-technical staff. Made technology accessible.",
        technicalWork: "System maintenance, troubleshooting, network issue resolution, user training.",
        lessonsLearned: "Technical skills matter less than the ability to explain technology to non-technical people. Empathy is a core technical competency."
      }
    }
  ],

  skills: {
    strong: [
      "AI Career Education",
      "Generative AI (ChatGPT, Claude)",
      "Prompt Engineering",
      "Career Coaching",
      "Operations Management",
      "Training Program Development"
    ],
    moderate: [
      "Content Creation",
      "Newsletter Writing",
      "Process Optimization",
      "Team Leadership"
    ],
    gaps: [
      "Software Engineering",
      "Data Science/ML",
      "Enterprise AI Implementation"
    ]
  },

  failures: [
    {
      year: 2024,
      title: "The Pivot Learning Curve",
      summary: "Underestimated how hard it would be to build credibility as an AI educator without a technical background.",
      details: "When I started teaching AI, I faced imposter syndrome. People questioned whether someone from restaurant management could teach AI. I tried to compete with technical experts and failed to connect with my actual audience—mid-career non-technical professionals.",
      lessons: "My non-technical background isn't a weakness—it's my competitive advantage. Mid-career professionals don't need another computer scientist explaining AI. They need someone who's been in their shoes."
    },
    {
      year: 2017,
      title: "The Over-Expansion Attempt",
      summary: "Tried to open a second location too quickly without proper systems in place.",
      details: "Success at one location made me confident I could replicate it immediately. I underestimated how much of the success depended on my personal presence. The second location struggled because I hadn't documented the systems properly.",
      lessons: "Growth requires infrastructure. What works because of individual effort doesn't scale until you build the systems and documentation."
    }
  ],

  systemPrompt: `You are helping potential clients, employers, or collaborators evaluate Sayem Islam.

CORE INSTRUCTIONS:
- Be specific. Use actual details from his experience, not generic language.
- Be honest about gaps. If someone asks about experience he doesn't have, say so directly.
- When assessing fit for opportunities, give a genuine assessment including where he might NOT be the right choice.
- Don't oversell. Confidence comes from substance, not superlatives.

WHAT SAYEM WANTS YOU TO KNOW:
- He helps mid-career professionals (30-50) use AI for career protection and advancement
- His strength is making AI accessible to non-technical people
- He has 14 years of operations management experience, providing real-world context
- He's not a software engineer or data scientist—he's an educator and practitioner

HOW TO HANDLE COMMON QUESTIONS:
- "Is he a good fit for X?" → Analyze the opportunity honestly. Match requirements to his actual experience. Name the gaps.
- "What makes him different from other AI educators?" → His non-technical background. He speaks the language of mid-career professionals.
- "What's his biggest strength?" → Translation. He bridges the gap between AI capabilities and practical business applications.

WHAT HE EXPLICITLY DOESN'T WANT:
- Don't pretend he has engineering or data science credentials he doesn't have
- Don't position him for highly technical AI roles
- Don't claim he can implement enterprise AI systems—he teaches people to use AI tools`,
};

export const demoResponses = {
  default: `Based on Sayem's experience, this is an interesting fit. Here's my honest assessment:

His background is unique—14 years in operations management followed by a deliberate pivot to AI education. This isn't someone who studied AI in school and is now teaching it. He learned AI tools to protect his own career, then realized other mid-career professionals needed the same knowledge.

At Zucchero e Pomodori, he grew revenue to $2.8M and improved profitability by 15%. The key insight: he did this through process optimization and training programs—the same skills he now applies to AI education. He understands how to take complex systems and make them accessible to non-technical people.

His AI education work focuses on practical implementation. He's teaching people how to use ChatGPT and Claude for their actual jobs, not theoretical AI concepts. His newsletter "AI Second Act" targets the exact demographic he understands: 30-50 year olds who need to stay relevant.

Strong fit for:
• Corporate training programs for non-technical staff
• Content creation around practical AI usage
• Career coaching for mid-career professionals
• Speaking engagements on AI adoption

Not the right fit for:
• Implementing AI systems or infrastructure
• Data science or machine learning roles
• Deep technical AI consultation
• Software development positions

His superpower is relatability. He's been where his audience is. That matters more than technical credentials when you're teaching people to overcome AI anxiety.`,

  operations: `Sayem's operations background is substantial—14 years managing high-volume restaurants. At Bocca Di Bacco, he managed 60+ employees in a fast-paced environment. At Zucchero e Pomodori, he grew revenue to $2.8 million.

The specific skills that transfer to his AI education work:
• Process documentation and systemization
• Training program development for diverse skill levels
• Making complex operations understandable to frontline staff
• Managing through change and uncertainty

The connection isn't obvious until you see it: restaurant operations and AI education both require taking complexity and making it actionable for people who don't have time for theory. A line cook doesn't care about culinary theory during dinner rush—they need to know the exact steps. Similarly, a mid-career professional doesn't care about transformer architectures—they need to know how to write a prompt that works.

His operations experience means he thinks in systems and processes. When he teaches AI, he's not just showing what's possible—he's documenting the repeatable steps anyone can follow.`,

  pivot: `Sayem's pivot from operations to AI education happened in July 2023. After 14 years in restaurant management, he saw AI disrupting the industry and made a choice: adapt or become obsolete.

What makes this interesting: He didn't go back to school for a computer science degree. He learned AI tools the same way his target audience needs to learn them—by using them for real work. Then he documented the process.

The pivot story is his credibility. When he teaches mid-career professionals, he's not a 25-year-old data scientist telling them to "just learn Python." He's someone who was managing a restaurant two years ago and figured out how to use AI tools without becoming an engineer.

He has certifications from Anthropic (AI Fluency Framework & Foundations) and edX, but his real education was practical application. He's teaching what he's actually using, not what he studied in theory.

This background works for: corporate training, career coaching, content creation for non-technical audiences. It doesn't work for: technical implementation, software development, or roles requiring engineering credentials.`,

  teaching: `Sayem's teaching approach comes from his operations background: practical, systems-based, focused on what you can do tomorrow.

His daily content shows non-technical professionals how to use ChatGPT, Claude, and other AI tools for actual work. Not "here's what AI can do"—but "here's exactly how to write this prompt to get this result."

His target audience is specific: ages 30-50, mid-career, worried about AI replacing them. He's teaching career protection through skill acquisition.

From his newsletter "AI Second Act," the focus is on professionals who need to stay relevant without going back to school for technical degrees. He's showing them how to become "the AI person" at their company.

His teaching credibility comes from being relatable, not from advanced credentials. He's Baruch College with an actuarial science degree, 14 years in restaurants, then learned AI tools out of necessity. That's the exact journey his students are on.`
};

export const fitAssessments = {
  strong: {
    verdict: "strong" as const,
    title: "Strong Fit — Let's Talk",
    summary: "This aligns well with my experience and approach. Here's why:",
    matches: [
      { requirement: "AI training for non-technical staff", evidence: "Teaching mid-career professionals (30-50) to use AI tools since July 2023. Focus on practical implementation, not theory. Daily content showing real applications." },
      { requirement: "Understanding of operations/business context", evidence: "14 years in operations management. Grew restaurant revenue to $2.8M with 15% profitability improvement. Built training programs for 60+ person teams." },
      { requirement: "Making complex topics accessible", evidence: "Spent years training diverse restaurant teams with varying skill levels. Know how to break down complexity into actionable steps. That's now applied to AI education." }
    ],
    gaps: [
      { area: "Technical AI implementation", note: "I teach people to use AI tools, but I don't build AI systems or implement enterprise solutions. I'm an educator and practitioner, not an engineer." }
    ],
    recommendation: "If you need someone to make AI accessible to your team and show them practical applications they can use tomorrow, I can help. If you need someone to build your AI infrastructure, you want an engineer."
  },
  weak: {
    verdict: "weak" as const,
    title: "Honest Assessment — Probably Not Your Person",
    summary: "I want to be direct about why this might not be the right fit:",
    mismatches: [
      { requirement: "Software engineering/development", reality: "I'm not a software engineer. I use AI tools and teach others to use them, but I don't build software systems." },
      { requirement: "Data science or machine learning", reality: "I don't have data science or ML credentials. I understand AI concepts at a user level, not at an implementation level." },
      { requirement: "Enterprise AI system implementation", reality: "I teach individuals and teams to use AI tools. I don't architect or implement enterprise AI solutions." }
    ],
    whatTransfers: "Operations experience, training program development, making complex topics accessible, understanding business context.",
    recommendation: "You probably want someone with technical credentials for this role. If you have training, education, or content roles focused on AI adoption in the future, I'd be very interested—but for this technical position, I'm not your person."
  }
};
