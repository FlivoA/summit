/* eslint-disable @typescript-eslint/no-explicit-any */
export const summitConfig = {
  hero: {
    preHeader: "THE PREMIER AI INFRASTRUCTURE SUMMIT • BENGALURU 2026",
    headline: "Forward Deploy Any Frontier Models In Any Enterprise Space",
    subheadline: "Stop prototyping in isolation Join the top tier of VP Engineering and AI Architects to learn how to scale, orchestrate, and deploy multi-agent infrastructure directly into your CI/CD pipelines",
    techStack: "Master the autonomous stack featuring live integrations of:\nGoogle Antigravity | Claude 3.5 | GitHub Copilot | Fireworks AI",
    cta: "Apply for E-PASS",
    ctaMicrocopy: "Space is strictly limited to 250 engineering leaders Approvals are processed within 48 hours"
  },
  retrospective: {
    label: "A LEGACY OF EXCELLENCE",
    headline: "Following the overwhelming response from Enterprise AI summit SF-2025",
    description: "Last year, the Forward Deploy Enterprises summit in San Francisco brought together the world's most elite AI engineers Tickets sold out in 72 hours with a waitlist of over 2,000 leaders We are bringing the same caliber of technical depth to Bengaluru",
    stats: [
      { value: "500+", label: "VPs & Architects" },
      { value: "48", label: "Production Deployments" },
      { value: "72h", label: "To Sell Out" },
      { value: "2k+", label: "Waitlisted" }
    ]
  },
  architecture: [
    {
      title: "The Foundation",
      tech: "GitHub Copilot",
      description: "Evolution of inline coding and developer productivity"
    },
    {
      title: "Mission Control",
      tech: "Google Antigravity",
      description: "Moving from autocomplete to managing autonomous agents across workspaces"
    },
    {
      title: "Enterprise Brains",
      tech: "Claude AI",
      description: "Integrating frontier models and large context windows for complex reasoning"
    },
    {
      title: "Production Speed",
      tech: "Fireworks AI",
      description: "Architecting zero-latency inference for open-source and custom models"
    }
  ],
  schedule: [
    {
      time: "09:00 AM",
      title: "The Foundation (Copilot & Codex)"
    },
    {
      time: "10:30 AM",
      title: "Mission Control (Google Antigravity)"
    },
    {
      time: "01:00 PM",
      title: "Enterprise Brains (Claude AI)"
    },
    {
      time: "02:30 PM",
      title: "Production Speed (Fireworks AI)"
    },
    {
      time: "04:00 PM",
      title: "The Forward Deployed CI/CD Pipeline (All Partners Panel)"
    }
  ],
  registration: {
    header: "Request Your Allocation",
    subheadline: "To ensure the highest quality of technical discourse during our live architecture demos, attendance is application-based Please provide your production details below",
    fields: [
      { id: "name", label: "Full Name", placeholder: "Stuart", type: "text" },
      { id: "email", label: "Work Email", placeholder: "stuart@company.com", type: "email", note: "Freemail addresses will be automatically waitlisted" },
      { id: "role", label: "Role / Job Title", placeholder: "e.g., VP of Engineering, Lead AI Architect", type: "text" },
      { id: "company", label: "Company", placeholder: "Organization Name", type: "text" },
      { id: "bottleneck", label: "What is your current primary AI deployment bottleneck? (Optional but recommended)", placeholder: "e.g., Context window management, Agentic orchestration, Latency at edge...", type: "textarea" }
    ],
    submitText: "Submit Application",
    disclaimer: "By applying, you agree to our privacy policy Because this event features live, unthrottled API access to forward-deployed sandboxes, we must verify the technical background of all attendees to ensure network integrity You will receive an encrypted calendar hold upon approval"
  }
};
