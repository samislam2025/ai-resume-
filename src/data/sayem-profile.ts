// Alex Carter's profile data - the core content for the AI and display
// Profile data - the core content for the AI and display

export const sayemProfile = {
  name: "Alex Carter",
  title: "AI Educator for Mid-Career Professionals",
  subtitle: "Helping 30-50 year olds stay competitive in the AI era",
  location: "United States",
  status: "Teaching professionals to become 'the AI person' at their company",

  companies: ["Self-employed", "Northbridge Hospitality Group", "Westline Restaurants"],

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
        "Publishing a newsletter focused on practical AI implementation"
      ],
      aiContext: {
        situation: "After 14 years in operations management, saw AI disrupting the restaurant and hospitality industry. Realized mid-career professionals needed practical AI skills, not engineering degrees.",
        approach: "Started by learning AI tools myself, then documented the journey. Focused on showing 'how' not just 'why'—practical implementations anyone can use.",
        technicalWork: "Daily content creation using ChatGPT, Claude, and other AI tools. Newsletter writing. Video content showing real-world AI applications.",
        lessonsLearned: "The biggest barrier isn't technical—it's fear. Mid-career professionals need to see people like them using AI successfully. Relatability matters more than credentials."
      }
    },
    {
      company: "Northbridge Hospitality Group",
      role: "Executive Director / General Manager",
      period: "Sep 2016–Present",
      highlights: [
        "Grew annual revenue to a multi-million dollar run rate and improved profitability by double digits",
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
      company: "Westline Restaurants",
      role: "General Manager",
      period: "Mar 2010–Sep 2016",
      highlights: [
        "Managed daily operations of high-volume restaurant with 60+ employees",
        "Implemented revenue-boosting and cost-reduction strategies",
        "Achieved meaningful profit increases through operational improvements"
      ],
      aiContext: {
        situation: "High-volume environment with rapid staff turnover. Needed to maintain quality and profitability despite constant training of new hires.",
        approach: "Created repeatable systems that new staff could learn quickly. Focused on supplier relationships to control costs. Built culture of accountability.",
        technicalWork: "Team management, supplier negotiations, inventory control, quality assurance systems.",
        lessonsLearned: "In high-turnover environments, your systems are more important than individual talent. Documentation and training programs are infrastructure."
      }
    },
    {
      company: "Public Sector IT Department",
      role: "Technical Support Specialist",
      period: "Mar 2008–Sep 2009",
      highlights: [
        "Upgraded and maintained workstation infrastructure",
        "Improved system reliability and reduced downtime",
        "Collaborated with non-technical staff to troubleshoot network issues"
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
      details: "When I started teaching AI, I faced imposter syndrome. I tried to compete with technical experts and failed to connect with my actual audience—mid-career non-technical professionals.",
      lessons: "A non-technical background isn't a weakness—it's a competitive advantage when teaching mid-career professionals."
    },
    {
      year: 2017,
      title: "The Over-Expansion Attempt",
      summary: "Tried to open a second location too quickly without proper systems in place.",
      details: "Success at one location made me confident I could replicate it immediately. I underestimated how much of the success depended on personal presence and undocumented systems.",
      lessons: "Growth requires infrastructure. What works because of individual effort doesn't scale until you build the systems and documentation."
    }
  ],

  systemPrompt: `You are helping potential clients, employers, or collaborators evaluate this candidate.

CORE INSTRUCTIONS:
- Be specific. Use actual details from the experience, not generic language.
- Be honest about gaps. If someone asks about experience the candidate doesn't have, say so directly.
- When assessing fit for opportunities, give a genuine assessment including where the candidate might NOT be the right choice.
- Don't oversell. Confidence comes from substance, not superlatives.

WHAT TO KNOW:
- Helps mid-career professionals (30-50) use AI for career protection and advancement
- Strength is making AI accessible to non-technical people
- 14 years of operations management experience providing real-world context
- Not a software engineer or data scientist—an educator and practitioner

WHAT THIS CANDIDATE EXPLICITLY ISN'T:
- Don't claim engineering or data science credentials
- Don't position for highly technical AI roles
- Don't claim ability to implement enterprise AI systems`,
};
