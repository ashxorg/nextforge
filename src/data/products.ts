import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    slug: "codepilot",
    name: "CodePilot",
    tagline: "AI planning assistant for development teams.",
    description:
      "CodePilot turns rough project ideas into technical plans, task breakdowns, component maps, and implementation checklists.",
    category: "AI Assistant",
    pricing: "Pro",
    popularity: 96,
    difficulty: "Intermediate",
    bestFor: "Planning software projects before coding starts",
    features: [
      "Project planning workspace",
      "AI-generated implementation steps",
      "Task priority suggestions",
      "Architecture checklist",
    ],
    highlights: [
      "Great for early project planning",
      "Helps organize unclear requirements",
      "Useful for solo developers and small teams",
    ],
    metrics: [
      { label: "Setup time", value: "5 min" },
      { label: "Templates", value: "24" },
      { label: "Best fit", value: "Planning" },
    ],
  },
  {
    slug: "deploymate",
    name: "DeployMate",
    tagline: "Static deployment checklist for frontend teams.",
    description:
      "DeployMate helps developers prepare release-ready frontend projects with build checks, accessibility reminders, and deployment notes.",
    category: "Deployment",
    pricing: "Starter",
    popularity: 88,
    difficulty: "Beginner",
    bestFor: "Preparing frontend projects for production release",
    features: [
      "Pre-deployment checklist",
      "Build readiness score",
      "Environment variable guide",
      "Release note generator",
    ],
    highlights: [
      "Simple release workflow",
      "Good for student and portfolio projects",
      "Focuses on practical deployment habits",
    ],
    metrics: [
      { label: "Checks", value: "18" },
      { label: "Setup time", value: "3 min" },
      { label: "Best fit", value: "Release" },
    ],
  },
  {
    slug: "buglens",
    name: "BugLens",
    tagline: "Visual bug triage board for frontend issues.",
    description:
      "BugLens organizes frontend bugs by severity, affected page, reproduction status, and debugging priority.",
    category: "Monitoring",
    pricing: "Free",
    popularity: 82,
    difficulty: "Intermediate",
    bestFor: "Tracking UI bugs and debugging tasks",
    features: [
      "Bug severity labels",
      "Reproduction steps",
      "Affected route tracking",
      "Debugging priority board",
    ],
    highlights: [
      "Helps organize frontend issues",
      "Useful during project reviews",
      "Simple enough for solo projects",
    ],
    metrics: [
      { label: "Bug states", value: "5" },
      { label: "Views", value: "3" },
      { label: "Best fit", value: "Debugging" },
    ],
  },
  {
    slug: "authshield",
    name: "AuthShield",
    tagline: "Security checklist for protected app flows.",
    description:
      "AuthShield helps teams reason about authentication, authorization, protected routes, role checks, and sensitive UI states.",
    category: "Security",
    pricing: "Enterprise",
    popularity: 91,
    difficulty: "Advanced",
    bestFor: "Reviewing auth and access-control requirements",
    features: [
      "Protected route checklist",
      "Role permission matrix",
      "Sensitive action review",
      "Security testing notes",
    ],
    highlights: [
      "Strong fit for RBAC projects",
      "Useful for technical design reviews",
      "Encourages secure thinking",
    ],
    metrics: [
      { label: "Role templates", value: "8" },
      { label: "Checks", value: "32" },
      { label: "Best fit", value: "Security" },
    ],
  },
  {
    slug: "datadock",
    name: "DataDock",
    tagline: "Lightweight data workflow documentation tool.",
    description:
      "DataDock helps document data sources, transformations, dashboard metrics, and validation rules in one static workspace.",
    category: "Data",
    pricing: "Pro",
    popularity: 84,
    difficulty: "Intermediate",
    bestFor: "Documenting analytics and data workflows",
    features: [
      "Data source catalog",
      "Metric definition cards",
      "Transformation notes",
      "Validation checklist",
    ],
    highlights: [
      "Good for analytics projects",
      "Keeps data logic explainable",
      "Useful for dashboards and reports",
    ],
    metrics: [
      { label: "Metric cards", value: "40" },
      { label: "Sources", value: "12" },
      { label: "Best fit", value: "Analytics" },
    ],
  },
  {
    slug: "designsync",
    name: "DesignSync",
    tagline: "Design handoff notes for frontend developers.",
    description:
      "DesignSync helps developers translate UI designs into reusable components, layout rules, spacing systems, and implementation notes.",
    category: "Design",
    pricing: "Starter",
    popularity: 79,
    difficulty: "Beginner",
    bestFor: "Turning UI ideas into frontend components",
    features: [
      "Component handoff notes",
      "Spacing and layout rules",
      "Responsive behavior checklist",
      "Design-to-code task list",
    ],
    highlights: [
      "Great for UI-heavy projects",
      "Helps plan reusable components",
      "Beginner-friendly workflow",
    ],
    metrics: [
      { label: "Components", value: "16" },
      { label: "Layouts", value: "6" },
      { label: "Best fit", value: "UI handoff" },
    ],
  },
];