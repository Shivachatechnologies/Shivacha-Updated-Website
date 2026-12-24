/**
 * Editable legal content. These pages are templates written in plain language and must be
 * reviewed by qualified counsel before publication. They make no regulatory claims.
 */
export interface LegalPage {
  slug: string;
  title: string;
  description: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
}

const updated = "2026-12-24";

export const legalPages: LegalPage[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description: "How Shivacha Technologies collects, uses and protects personal information.",
    updated,
    sections: [
      { heading: "Who we are", body: ["This website is operated by Shivacha Technologies Solutions Private Limited, India, on behalf of the Shivacha Technologies group, which also includes Shivacha Technologies LLC (United States) and Shivacha Technologies Limited (United Kingdom) (together \"Shivacha\", \"we\"). Questions about this policy can be sent to info@shivacha.com."] },
      { heading: "Information we collect", body: ["Information you provide through forms — such as your name, business email, company, country, role and project details — and any documents you choose to upload.", "Technical information such as device, browser and usage data collected through cookies and analytics tools where you have consented to them."] },
      { heading: "How we use information", body: ["To respond to enquiries, provide requested resources, arrange meetings, evaluate job applications, improve our website and — with consent where required — send relevant communications."] },
      { heading: "Legal bases and consent", body: ["We process personal information on the basis of your consent, our legitimate interests in responding to business enquiries, or to take steps before entering a contract. You may withdraw consent at any time."] },
      { heading: "Sharing", body: ["We use service providers for hosting, analytics, customer relationship management and communications. They process data on our behalf under appropriate agreements. We do not sell personal information, and we do not share it for cross-context behavioural advertising."] },
      { heading: "EU, UK and US privacy", body: ["For visitors and clients in the European Economic Area and the United Kingdom, we handle personal data in line with GDPR and UK GDPR principles: lawful basis, purpose limitation, data minimisation, accuracy, storage limitation, integrity and accountability. For US residents, we respect applicable state privacy rights, including under the California Consumer Privacy Act as amended by the CPRA."] },
      { heading: "Client data and DPAs", body: ["When we build or operate systems for a client, the client is the controller of its end-user data and Shivacha acts as a processor under the signed agreement. A Data Processing Agreement, including Standard Contractual Clauses where required, is available as part of our contracting process. Sub-processors used on an engagement are disclosed to the client on request."] },
      { heading: "International transfers", body: ["Our team works across countries. Where personal data is transferred internationally, we apply appropriate safeguards, such as Standard Contractual Clauses, and we support data-residency requirements by deploying client systems in the client's chosen cloud region where agreed."] },
      { heading: "Retention", body: ["We keep personal information only as long as necessary for the purposes described or as required by law. Client data is returned or deleted at the end of an engagement as agreed in the contract."] },
      { heading: "Your rights", body: ["Depending on your location, you may have rights to access, correct, delete, restrict or port your personal information, to object to processing, and to not be discriminated against for exercising your rights. Contact info@shivacha.com to exercise these rights; we respond within the timeframe required by applicable law. You may also complain to your local data protection authority."] },
      { heading: "Changes", body: ["We may update this policy. The date above shows when it was last revised."] },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Use",
    description: "Terms governing use of the Shivacha website.",
    updated,
    sections: [
      { heading: "Acceptance", body: ["By using this website you agree to these terms. If you do not agree, please do not use the website."] },
      { heading: "Information only", body: ["Content on this website is provided for general information. It does not constitute legal, financial, investment, tax or regulatory advice, and does not create a client relationship. Services are provided only under a signed agreement."] },
      { heading: "Intellectual property", body: ["Website content, branding and design are owned by Shivacha or its licensors. You may not reproduce them without permission, except for personal, non-commercial reference."] },
      { heading: "Acceptable use", body: ["You agree not to misuse the website, attempt unauthorised access, interfere with its operation or submit unlawful content through forms."] },
      { heading: "Third-party links", body: ["Links to third-party sites are provided for convenience. We are not responsible for their content or practices."] },
      { heading: "Limitation of liability", body: ["To the extent permitted by law, Shivacha is not liable for losses arising from use of this website or reliance on its content."] },
      { heading: "Governing law", body: ["These terms are governed by the laws applicable at Shivacha's registered location, unless otherwise required by law."] },
    ],
  },
  {
    slug: "cookie-policy",
    title: "Cookie Policy",
    description: "How the Shivacha website uses cookies and similar technologies.",
    updated,
    sections: [
      { heading: "What cookies are", body: ["Cookies are small files stored on your device that help websites function and understand usage."] },
      { heading: "Cookies we use", body: ["Strictly necessary cookies for security and core functionality.", "Analytics and marketing cookies (for example Google Analytics, Meta Pixel and LinkedIn Insight Tag) — only when configured and, where required, with your consent."] },
      { heading: "Managing cookies", body: ["You can control cookies through your browser settings and any consent controls presented on the website."] },
    ],
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    description: "Important information about the nature of Shivacha's services and website content.",
    updated,
    sections: [
      { heading: "Technology services only", body: ["Shivacha is a technology company. We do not hold banking, payment, e-money, custody, securities, lending or virtual asset licences. Regulated activities described on this website are performed by clients or licensed third parties."] },
      { heading: "No advice", body: ["Nothing on this website is legal, regulatory, tax, investment or financial advice. References to tokenization, digital assets, stablecoins or financial products describe technology capabilities only. Consult qualified advisors for your circumstances."] },
      { heading: "Security work", body: ["Our smart contract and security services are engineering services and internal reviews. They are not independent audits or certifications unless explicitly stated in a signed agreement."] },
      { heading: "Reference architectures", body: ["Case studies labelled as reference architectures describe Shivacha's approach to a class of system and do not describe specific client engagements or results."] },
      { heading: "Third-party names", body: ["Technology names and trademarks belong to their respective owners. Their mention does not imply partnership or endorsement."] },
    ],
  },
  {
    slug: "security",
    title: "Security",
    description: "How Shivacha approaches security in our operations and in the systems we build.",
    updated,
    sections: [
      { heading: "Our approach", body: ["Security is built into our engineering practices: threat modelling, least-privilege access, secrets management, dependency scanning, encryption and code review are defaults on client work. See our Trust Center at /trust for the full picture."] },
      { heading: "Identity and access", body: ["Access is granted per project on a least-privilege basis, protected by multi-factor authentication, and revoked when work ends. Production access is limited to the people who need it."] },
      { heading: "Data protection", body: ["Client data stays in environments agreed in the contract, including the client's own cloud account and region where required. Encryption in transit (TLS) is standard; encryption at rest is enabled where the platform supports it. Secrets are managed outside source code."] },
      { heading: "Secure delivery", body: ["Automated builds, tests and security scans run in CI/CD. Dependencies are pinned and scanned, environments are separated, and releases are staged and accepted before production."] },
      { heading: "Operational security", body: ["Engineers work on company-managed devices. Confidentiality agreements apply to all team members, and an NDA is signed before client discovery begins."] },
      { heading: "Incident handling", body: ["If an incident affects client data, we notify the client contact named in the agreement without undue delay and cooperate with the client's investigation and regulatory obligations."] },
      { heading: "Certifications", body: ["Shivacha does not currently claim formal security certifications such as ISO 27001, SOC 2 or PCI DSS. When certifications are obtained, they will be listed here with verification details. For regulated workloads we build to the control requirements of the client's framework and support their auditors with architecture and evidence."] },
      { heading: "Responsible disclosure", body: ["If you believe you have found a security vulnerability in our website or services, please email info@shivacha.com with details. Please do not access data that is not yours or disrupt services. We will acknowledge and investigate reports promptly and will not pursue good-faith researchers."] },
    ],
  },
  {
    slug: "accessibility",
    title: "Accessibility",
    description: "Our commitment to an accessible website.",
    updated,
    sections: [
      { heading: "Commitment", body: ["We aim for this website to be usable by everyone and design towards the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA."] },
      { heading: "Measures", body: ["Semantic HTML, keyboard navigation, visible focus states, sufficient colour contrast, reduced-motion support, text alternatives and accessible forms."] },
      { heading: "Feedback", body: ["If you encounter an accessibility barrier, please contact info@shivacha.com and we will work to address it."] },
    ],
  },
];

export const getLegalPage = (slug: string) => legalPages.find((p) => p.slug === slug)!;
