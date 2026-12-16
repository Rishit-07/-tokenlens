export const providers = ["OpenAI", "Anthropic", "Google", "Mistral", "DeepSeek", "Groq"];

export const benefits = [
  {
    icon: "spend",
    title: "Spend less",
    description: "See where caching, batching or a lower-cost model could trim your AI bill.",
  },
  {
    icon: "compare",
    title: "Compare smarter",
    description: "Weigh model cost against the quality your workload needs.",
  },
  {
    icon: "control",
    title: "Stay in control",
    description: "See the assumptions behind each estimate and decide what makes sense for your team.",
  },
] as const;

export const steps = [
  {
    title: "Describe your workload",
    description: "Start with the model you use, your request volume and typical input and output sizes.",
  },
  {
    title: "Compare your options",
    description: "See how model choice, caching and batching could affect your monthly cost.",
  },
  {
    title: "Review your savings",
    description: "Check the projected monthly and annual impact before changing how you run your workload.",
  },
];

export const faqs = [
  {
    question: "What is TokenLens?",
    answer: "TokenLens is an LLM cost optimizer in development for teams that pay for AI APIs. It will compare ways to run the same workload and explain what drives each estimate.",
  },
  {
    question: "Is my data stored?",
    answer: "This landing page has no forms and collects no workload details. The planned calculator will show your estimate before asking whether you want to save a report by email.",
  },
  {
    question: "How accurate is this?",
    answer: "The calculator will use published provider prices and the usage figures you supply. Provider rates, negotiated discounts and actual token counts can change what you pay.",
  },
  {
    question: "Which AI providers are planned?",
    answer: "OpenAI, Anthropic, Google, Mistral, DeepSeek and Groq are planned for the calculator.",
  },
  {
    question: "What will I need for an estimate?",
    answer: "Bring your current model, estimated monthly requests, typical input and output token counts, and the kind of task you run. You’ll also be able to describe the workload in plain English.",
  },
];
