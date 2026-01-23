import { motion } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Helmet } from "react-helmet-async";

export default function PrivacyPolicy() {
    return (
        <>
            <Helmet>
                <title>Privacy Policy - Cite Solution | Data Protection & Privacy</title>
                <meta name="description" content="Cite Solution's privacy policy outlining how we collect, use, protect, and manage your personal information in compliance with GDPR, CCPA, and international data protection regulations." />
                <meta name="keywords" content="privacy policy, data protection, GDPR compliance, CCPA, personal information, data security, privacy rights" />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href="https://nextagency.com/privacy-policy" />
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
                                    Privacy Policy
                                </h1>
                                <p className="font-mono text-sm text-white/40">
                                    Last Updated: January 22, 2024
                                </p>
                            </div>

                            <div className="space-y-12 text-white/80">
                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">Introduction</h2>
                                    <p className="leading-relaxed mb-4">
                                        At Cite Solution ("we," "us," or "our"), we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you visit our website, use our services, or interact with our AI marketing and Generative Engine Optimization (GEO) solutions.
                                    </p>
                                    <p className="leading-relaxed">
                                        By accessing or using our services, you agree to the terms outlined in this Privacy Policy. If you do not agree with our practices, please do not use our services.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">Information We Collect</h2>

                                    <h3 className="font-display text-xl text-white mb-3 mt-6">Personal Information</h3>
                                    <p className="leading-relaxed mb-4">
                                        We may collect personal information that you voluntarily provide to us, including but not limited to:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>Name, email address, phone number, and company name</li>
                                        <li>Business information including industry, company size, and website URL</li>
                                        <li>Account credentials and authentication information</li>
                                        <li>Payment and billing information</li>
                                        <li>Communication preferences and marketing consent</li>
                                    </ul>

                                    <h3 className="font-display text-xl text-white mb-3 mt-6">Automatically Collected Information</h3>
                                    <p className="leading-relaxed mb-4">
                                        When you access our website or services, we automatically collect certain information:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>Device information (IP address, browser type, operating system)</li>
                                        <li>Usage data (pages viewed, time spent, navigation patterns)</li>
                                        <li>Cookies and similar tracking technologies</li>
                                        <li>Referral sources and click-through data</li>
                                    </ul>

                                    <h3 className="font-display text-xl text-white mb-3 mt-6">Business and Analytics Data</h3>
                                    <p className="leading-relaxed mb-4">
                                        For our GEO and AI marketing services, we may collect:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>Website performance metrics and SEO analytics</li>
                                        <li>AI citation data and conversational search performance</li>
                                        <li>Competitor analysis and market research data</li>
                                        <li>Content performance and engagement metrics</li>
                                    </ul>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">How We Use Your Information</h2>
                                    <p className="leading-relaxed mb-4">
                                        We use the collected information for the following purposes:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li><strong>Service Delivery:</strong> To provide, maintain, and improve our GEO and AI marketing services</li>
                                        <li><strong>Client Communication:</strong> To respond to inquiries, provide support, and send service-related notifications</li>
                                        <li><strong>Analytics and Optimization:</strong> To analyze AI search performance, citation patterns, and campaign effectiveness</li>
                                        <li><strong>Personalization:</strong> To customize our services and recommendations based on your needs</li>
                                        <li><strong>Research and Development:</strong> To develop new features, insights, and AI marketing strategies</li>
                                        <li><strong>Legal Compliance:</strong> To comply with applicable laws, regulations, and legal processes</li>
                                        <li><strong>Marketing:</strong> To send promotional materials and updates (with your consent)</li>
                                    </ul>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">Data Sharing and Disclosure</h2>
                                    <p className="leading-relaxed mb-4">
                                        We do not sell your personal information. We may share your data only in the following circumstances:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li><strong>Service Providers:</strong> With trusted third-party vendors who assist in delivering our services (e.g., analytics platforms, cloud hosting)</li>
                                        <li><strong>Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales</li>
                                        <li><strong>Legal Requirements:</strong> When required by law, court order, or government regulation</li>
                                        <li><strong>Protection of Rights:</strong> To protect our rights, property, safety, or the rights of others</li>
                                        <li><strong>With Your Consent:</strong> When you explicitly authorize us to share your information</li>
                                    </ul>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">Data Security</h2>
                                    <p className="leading-relaxed mb-4">
                                        We implement industry-standard security measures to protect your personal information, including:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li>Encryption of data in transit and at rest (SSL/TLS protocols)</li>
                                        <li>Access controls and authentication mechanisms</li>
                                        <li>Regular security audits and vulnerability assessments</li>
                                        <li>Employee training on data protection and privacy best practices</li>
                                        <li>Incident response procedures for data breaches</li>
                                    </ul>
                                    <p className="leading-relaxed mt-4">
                                        While we strive to protect your information, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">Your Privacy Rights</h2>
                                    <p className="leading-relaxed mb-4">
                                        Depending on your location, you may have the following rights regarding your personal information:
                                    </p>
                                    <ul className="list-disc list-inside space-y-2 ml-4">
                                        <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
                                        <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data</li>
                                        <li><strong>Deletion:</strong> Request deletion of your personal information (subject to legal obligations)</li>
                                        <li><strong>Opt-Out:</strong> Unsubscribe from marketing communications at any time</li>
                                        <li><strong>Data Portability:</strong> Request transfer of your data to another service provider</li>
                                        <li><strong>Restriction:</strong> Request limitation on how we process your data</li>
                                        <li><strong>Objection:</strong> Object to processing based on legitimate interests</li>
                                    </ul>
                                    <p className="leading-relaxed mt-4">
                                        To exercise these rights, please contact us at privacy@nextagency.com
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">Cookies and Tracking Technologies</h2>
                                    <p className="leading-relaxed mb-4">
                                        We use cookies and similar technologies to enhance your experience, analyze usage, and deliver personalized content. You can control cookie preferences through your browser settings. Note that disabling cookies may limit certain features.
                                    </p>
                                    <p className="leading-relaxed">
                                        For detailed information about our cookie usage, please see our Cookie Policy.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">International Data Transfers</h2>
                                    <p className="leading-relaxed mb-4">
                                        Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place for international transfers in compliance with GDPR and other applicable data protection laws.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">Children's Privacy</h2>
                                    <p className="leading-relaxed">
                                        Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you become aware that a child has provided us with personal information, please contact us immediately.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">Changes to This Privacy Policy</h2>
                                    <p className="leading-relaxed">
                                        We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. We will notify you of significant changes by posting the updated policy on our website and updating the "Last Updated" date.
                                    </p>
                                </section>

                                <section>
                                    <h2 className="font-display text-3xl text-white mb-4">Contact Us</h2>
                                    <p className="leading-relaxed mb-4">
                                        If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
                                    </p>
                                    <div className="bg-white/5 border border-white/10 p-6 font-mono text-sm">
                                        <p>Cite Solution</p>
                                        <p>Email: privacy@nextagency.com</p>
                                        <p>Address: Perth, Australia</p>
                                        <p>Data Protection Officer: dpo@nextagency.com</p>
                                    </div>
                                </section>

                                <section className="border-t border-white/10 pt-8 mt-8">
                                    <p className="text-white/60 text-sm">
                                        This Privacy Policy is compliant with GDPR (General Data Protection Regulation), CCPA (California Consumer Privacy Act), and other applicable data protection regulations.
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
