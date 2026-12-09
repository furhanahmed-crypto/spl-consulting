/** UI-only assistant copy. Replace SAMPLE_REPLY with a real integration later. */
export const ASSISTANT = {
  name: "SPL Assistant",
  status: "Preview",
  greeting: "How can we help?",
  intro: "Ask about our Oracle, Salesforce and Data Analytics services, PROPEL or industries.",
  placeholder: "Ask SPL anything…",
  sampleReply: "This is a sample reply as assistant is not integrated yet.",
  suggestions: [
    "What Oracle services do you offer?",
    "How does the PROPEL framework work?",
    "Which industries do you serve?",
  ],
  /** Pause before the reply starts streaming, as if the assistant is thinking. */
  thinkingMs: 650,
  /** Delay between streamed characters. */
  charMs: 22,
  maxInputLength: 500,
} as const
