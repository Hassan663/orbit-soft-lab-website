export type LegalSection = { id: string; title: string; paragraphs: string[] };
export type LegalPage = {
  title: string;
  highlight: string;
  description: string;
  updated: string;
  sections: LegalSection[];
};

export const legalPages: Record<"privacy" | "terms" | "cookies", LegalPage> = {
  privacy: {
    title: "Privacy",
    highlight: "Policy",
    description: "How Orbit SoftLab collects, uses and protects your personal information.",
    updated: "2026-12-28",
    sections: [
      { id: "introduction", title: "Introduction", paragraphs: ["This Privacy Policy explains how Orbit SoftLab (\"we\", \"us\") collects and uses personal information when you visit our website or work with us. By using our website you agree to the practices described here."] },
      { id: "information-we-collect", title: "Information We Collect", paragraphs: ["We collect information you provide directly, such as your name, email, company and project details when you contact us or apply for a job.", "Our hosting provider also records basic technical data, such as browser type and the pages requested, to keep the website running and secure."] },
      { id: "how-we-use", title: "How We Use Information", paragraphs: ["We use your information to answer your message, provide our services and process job applications.", "We do not sell your personal information to third parties."] },
      { id: "sharing", title: "Sharing and Disclosure", paragraphs: ["We share information only with trusted service providers who help us operate our business, such as hosting and email providers, under appropriate confidentiality agreements, or where required by law."] },
      { id: "retention", title: "Data Retention", paragraphs: ["We keep personal information only as long as needed for the purposes described in this policy or as required by law, after which it is securely deleted or anonymized."] },
      { id: "your-rights", title: "Your Rights (GDPR)", paragraphs: ["Depending on your location, you may have the right to access, correct, delete or export your personal data, and to object to or restrict certain processing.", "To exercise these rights, write to us through the contact page."] },
      { id: "contact", title: "Contact Us", paragraphs: ["If you have questions about this policy, write to us through the contact page."] },
    ],
  },
  terms: {
    title: "Terms of",
    highlight: "Service",
    description: "The terms that govern your use of the Orbit SoftLab website and services.",
    updated: "2026-12-28",
    sections: [
      { id: "acceptance", title: "Acceptance of Terms", paragraphs: ["By accessing or using this website you agree to these Terms of Service. If you do not agree, please do not use the website."] },
      { id: "services", title: "Our Services", paragraphs: ["Project work is governed by a separate written agreement or statement of work. Where that agreement conflicts with these terms, the agreement takes precedence."] },
      { id: "intellectual-property", title: "Intellectual Property", paragraphs: ["All content on this website, including text, graphics and logos, belongs to Orbit SoftLab or its licensors and may not be reused without permission.", "Ownership of deliverables created for clients is defined in each client agreement."] },
      { id: "acceptable-use", title: "Acceptable Use", paragraphs: ["You agree not to misuse the website, attempt to gain unauthorized access to our systems, or use the website for any unlawful purpose."] },
      { id: "liability", title: "Limitation of Liability", paragraphs: ["The website is provided \"as is\". To the fullest extent permitted by law, Orbit SoftLab is not liable for indirect or consequential losses arising from your use of the website."] },
      { id: "changes", title: "Changes to These Terms", paragraphs: ["We may update these terms from time to time. The latest version will always be available on this page with the date of the last update."] },
      { id: "governing-law", title: "Governing Law", paragraphs: ["These terms are governed by the laws of the United Arab Emirates, and disputes are subject to the exclusive jurisdiction of the courts of Dubai."] },
    ],
  },
  cookies: {
    title: "Cookie",
    highlight: "Policy",
    description: "How Orbit SoftLab uses cookies and similar technologies on this website.",
    updated: "2026-12-28",
    sections: [
      { id: "what-are-cookies", title: "What Are Cookies", paragraphs: ["Cookies are small text files stored on your device when you visit a website. They help the website remember your preferences and understand how it is used."] },
      { id: "cookies-we-use", title: "Cookies We Use", paragraphs: ["This website works without advertising or analytics cookies.", "If that changes, we will list each cookie here and ask for your consent where the law requires it."] },
      { id: "third-party", title: "Third Party Cookies", paragraphs: ["Our hosting provider may set cookies that are needed for security. Links on this website can lead to other websites, which have their own cookie policies."] },
      { id: "managing-cookies", title: "Managing Cookies", paragraphs: ["You can block or delete cookies in your browser settings. Blocking some cookies may affect how the website works."] },
      { id: "contact", title: "Contact Us", paragraphs: ["Questions about cookies are welcome through the contact page."] },
    ],
  },
};
