import { motion } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Helmet } from "react-helmet-async";

export default function TermsOfService() {
    return (
        <>
            <Helmet>
                <title>Terms of Service - NEXT_AGENCY | Legal Terms & Conditions</title>
                <meta name="description" content="NEXT_AGENCY's Terms of Service governing the use of our AI marketing, GEO optimization, and conversational search services. Understand your rights, responsibilities, and our service agreements." />
                <meta name="keywords" content="terms of service, legal terms, service agreement, terms and conditions, user agreement, AI marketing terms, GEO services agreement" />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href="https://nextagency.com/terms-of-service" />
            </Helmet>

            <div className="min-h-screen bg-background text-foreground">
                <Navbar />

                <main className="pt-32 pb-20 px-6">
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="mb-12">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-2 h-2 rounded-full bg-accent" />
                                    <span className="font-mono text-xs text-white/40 uppercase">Legal</span>
                                </div>
                                <h1 className="font-display text-5xl md:text-6xl text-white mb-4">
                                    Terms of Service
                                </h1>
                                <p className="font-mono text-sm text-white/40">
                                    Last Updated: January 22, 2024
                                </p>
                            </div>

                            <div className="space-y-12 text-white/80">
                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">1. Acceptance of Terms</h2>
                                    <p className="leading-relaxed mb-4">
                                        Welcome to NEXT_AGENCY. By accessing our website at nextagency.com ("Website") or using our Generative Engine Optimization (GEO), AI marketing services, and related offerings ("Services"), you agree to be bound by these Terms of Service ("Terms").
                                    </p>
                                    <p className="leading-relaxed">
                                        If you do not agree to these Terms, you may not access or use our Services. These Terms constitute a legally binding agreement between you ("Client," "you," or "your") and NEXT_AGENCY ("we," "us," or "our").
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">2. Description of Services</h2>
                                    <p className="leading-relaxed mb-4">
                                        NEXT_AGENCY provides AI-first marketing and optimization services, including but not limited to:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li><strong>Generative Engine Optimization (GEO):</strong> Strategies to enhance brand visibility in AI-powered search platforms including ChatGPT, Claude, SearchGPT, Perplexity, and Gemini</li>
                                        <li><strong>Conversational Ad Architecture:</strong> Data structuring, schema markup, and content optimization for AI comprehension</li>
                                        <li><strong>AI Visibility Audits:</strong> Analysis and reporting on brand presence within large language models</li>
                                        <li><strong>Content Strategy and Development:</strong> Creation of authoritative, AI-optimized content</li>
                                        <li><strong>Consulting and Advisory Services:</strong> Strategic guidance on AI-first marketing approaches</li>
                                    </ul>
                                    <p className="leading-relaxed mt-4">
                                        Service specifications, deliverables, timelines, and pricing are detailed in individual Service Agreements or Statements of Work (SOW).
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">3. Account Registration and Security</h2>
                                    <p className="leading-relaxed mb-4">
                                        To access certain Services, you may need to create an account. You agree to:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>Provide accurate, current, and complete information during registration</li>
                                        <li>Maintain and promptly update your account information</li>
                                        <li>Maintain the security and confidentiality of your account credentials</li>
                                        <li>Notify us immediately of any unauthorized account access</li>
                                        <li>Accept responsibility for all activities under your account</li>
                                    </ul>
                                    <p className="leading-relaxed mt-4">
                                        We reserve the right to suspend or terminate accounts that violate these Terms or engage in fraudulent activity.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">4. Client Responsibilities</h2>
                                    <p className="leading-relaxed mb-4">
                                        As a client, you agree to:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>Provide necessary access, information, and resources for service delivery</li>
                                        <li>Respond to requests for feedback and approvals within agreed timeframes</li>
                                        <li>Ensure that all materials provided to us do not infringe third-party rights</li>
                                        <li>Comply with applicable laws and regulations in your use of our Services</li>
                                        <li>Use our Services only for lawful business purposes</li>
                                        <li>Not misrepresent or manipulate data provided for optimization purposes</li>
                                    </ul>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">5. Payment Terms</h2>

                                    <h3 className="font-display text-xl text-white mb-3 mt-6">Fees and Billing</h3>
                                    <p className="leading-relaxed mb-4">
                                        Service fees are specified in your Service Agreement or SOW. Unless otherwise stated:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>Fees are due according to the payment schedule outlined in your agreement</li>
                                        <li>All fees are in U.S. Dollars (USD) unless otherwise specified</li>
                                        <li>Invoices are payable within 30 days of issue unless otherwise agreed</li>
                                        <li>Late payments may incur interest charges of 1.5% per month or the maximum allowed by law</li>
                                    </ul>

                                    <h3 className="font-display text-xl text-white mb-3 mt-6">Refunds and Cancellations</h3>
                                    <p className="leading-relaxed mb-4">
                                        Due to the custom nature of our Services:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>Fees paid for completed work are non-refundable</li>
                                        <li>Cancellation policies are detailed in individual Service Agreements</li>
                                        <li>Early termination may result in fees for work completed and committed resources</li>
                                        <li>Refund requests are evaluated on a case-by-case basis at our sole discretion</li>
                                    </ul>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">6. Intellectual Property</h2>

                                    <h3 className="font-display text-xl text-white mb-3 mt-6">Our Intellectual Property</h3>
                                    <p className="leading-relaxed mb-4">
                                        All content, methodologies, tools, software, frameworks, research, and materials developed by NEXT_AGENCY ("Our IP") remain our exclusive property. This includes but is not limited to:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>GEO methodologies and optimization frameworks</li>
                                        <li>Proprietary research, data, and insights</li>
                                        <li>Analytics tools and reporting dashboards</li>
                                        <li>Website content, branding, and design</li>
                                    </ul>

                                    <h3 className="font-display text-xl text-white mb-3 mt-6">Client Deliverables</h3>
                                    <p className="leading-relaxed mb-4">
                                        Upon full payment, clients receive limited, non-exclusive rights to use deliverables created specifically for them (e.g., content, reports) for their intended business purposes. This does not include underlying methodologies, tools, or templates.
                                    </p>

                                    <h3 className="font-display text-xl text-white mb-3 mt-6">Client Materials</h3>
                                    <p className="leading-relaxed">
                                        You retain ownership of materials provided to us. By providing materials, you grant us a license to use them solely for delivering Services.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">7. Confidentiality</h2>
                                    <p className="leading-relaxed mb-4">
                                        Both parties agree to maintain the confidentiality of proprietary information shared during the engagement. Confidential information includes:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>Business strategies, financial information, and trade secrets</li>
                                        <li>Proprietary methodologies and technical processes</li>
                                        <li>Client data, analytics, and performance metrics</li>
                                        <li>Any information designated as confidential</li>
                                    </ul>
                                    <p className="leading-relaxed mt-4">
                                        Confidentiality obligations survive termination of Services. Exceptions include information that is publicly available, independently developed, or required to be disclosed by law.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">8. Service Performance and Disclaimers</h2>

                                    <h3 className="font-display text-xl text-white mb-3 mt-6">No Guaranteed Results</h3>
                                    <p className="leading-relaxed mb-4">
                                        While we employ industry-leading strategies, AI search optimization outcomes depend on numerous factors beyond our control, including:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>Changes in AI platform algorithms and policies</li>
                                        <li>Competitive landscape and market conditions</li>
                                        <li>Quality and authority of client's existing digital presence</li>
                                        <li>Client cooperation and adherence to recommendations</li>
                                    </ul>
                                    <p className="leading-relaxed mt-4">
                                        <strong>We do not guarantee specific rankings, citation volumes, traffic levels, or business outcomes.</strong> Performance projections are estimates based on historical data and industry benchmarks.
                                    </p>

                                    <h3 className="font-display text-xl text-white mb-3 mt-6">Service Availability</h3>
                                    <p className="leading-relaxed">
                                        We strive for uninterrupted service delivery but do not guarantee that our Website or Services will be error-free, uninterrupted, or free from security vulnerabilities. We reserve the right to modify, suspend, or discontinue Services with reasonable notice.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">9. Limitation of Liability</h2>
                                    <p className="leading-relaxed mb-4">
                                        TO THE MAXIMUM EXTENT PERMITTED BY LAW:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>NEXT_AGENCY SHALL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES</li>
                                        <li>OUR TOTAL LIABILITY SHALL NOT EXCEED THE FEES PAID BY CLIENT IN THE 12 MONTHS PRECEDING THE CLAIM</li>
                                        <li>WE ARE NOT LIABLE FOR LOSSES DUE TO ALGORITHM CHANGES, THIRD-PARTY ACTIONS, OR FACTORS BEYOND OUR REASONABLE CONTROL</li>
                                        <li>CLAIMS MUST BE BROUGHT WITHIN ONE YEAR OF THE EVENT GIVING RISE TO THE CLAIM</li>
                                    </ul>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">10. Indemnification</h2>
                                    <p className="leading-relaxed">
                                        You agree to indemnify and hold NEXT_AGENCY harmless from claims, damages, and expenses (including legal fees) arising from: (a) your use of our Services, (b) violation of these Terms, (c) infringement of third-party rights by your materials, or (d) your violation of applicable laws.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">11. Termination</h2>
                                    <p className="leading-relaxed mb-4">
                                        Either party may terminate Services according to the terms of the Service Agreement. Upon termination:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>Client remains responsible for payment of fees for work completed</li>
                                        <li>We will provide deliverables completed up to the termination date</li>
                                        <li>Confidentiality and intellectual property provisions survive termination</li>
                                        <li>We may immediately terminate accounts that violate these Terms</li>
                                    </ul>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">12. Dispute Resolution</h2>
                                    <p className="leading-relaxed mb-4">
                                        In the event of a dispute:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>Parties agree to first attempt good-faith negotiations</li>
                                        <li>If negotiations fail, disputes shall be resolved through binding arbitration in San Francisco, California</li>
                                        <li>Arbitration shall be conducted under the rules of the American Arbitration Association</li>
                                        <li>The prevailing party may recover reasonable attorney's fees</li>
                                    </ul>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">13. General Provisions</h2>
                                    <p className="leading-relaxed mb-4">
                                        <strong>Governing Law:</strong> These Terms are governed by the laws of the State of California, without regard to conflict of law principles.
                                    </p>
                                    <p className="leading-relaxed mb-4">
                                        <strong>Modifications:</strong> We reserve the right to modify these Terms at any time. Material changes will be communicated via email or Website notice.
                                    </p>
                                    <p className="leading-relaxed mb-4">
                                        <strong>Severability:</strong> If any provision is found unenforceable, remaining provisions remain in full effect.
                                    </p>
                                    <p className="leading-relaxed mb-4">
                                        <strong>Entire Agreement:</strong> These Terms, together with Service Agreements, constitute the entire agreement between parties.
                                    </p>
                                    <p className="leading-relaxed">
                                        <strong>Assignment:</strong> You may not assign these Terms without our written consent. We may assign our rights and obligations to affiliates or successors.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">14. Contact Information</h2>
                                    <p className="leading-relaxed mb-4">
                                        For questions about these Terms of Service, please contact:
                                    </p>
                                    <div className="bg-white/5 border border-white/10 p-6 font-mono text-sm">
                                        <p>NEXT_AGENCY</p>
                                        <p>Email: legal@nextagency.com</p>
                                        <p>Address: San Francisco, CA</p>
                                    </div>
                                </section>

                                <section className="border-t border-white/10 pt-8 mt-8">
                                    <p className="text-white/60 text-sm">
                                        By using our Services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                                    </p>
                                </section>
                            </div>
                        </motion.div>
                    </div>
                </main>

                <Footer />
            </div>
        </>
    );
}
