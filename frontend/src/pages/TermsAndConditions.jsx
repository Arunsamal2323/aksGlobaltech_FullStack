import React from "react";

export default function TermsAndConditions() {
  return (
    <section id="terms" className="py-16 sm:py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-16">

        {/* -------- Header -------- */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-cyan-500 font-semibold text-xs sm:text-sm uppercase tracking-wider">
            Legal Information
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mt-4 mb-4 sm:mb-6 leading-tight">
            Terms & Conditions
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Please read these Terms & Conditions carefully before using our
            website and services. These terms outline your legal rights and
            obligations with AKS GlobalTech.
          </p>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            <strong>Effective Date:</strong> January 2024
          </p>
        </div>

        {/* -------- Main Content -------- */}
        <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-8 md:p-12 max-w-5xl mx-auto">
          <div className="space-y-8 sm:space-y-10 text-slate-700 leading-relaxed">

            {/* Sections */}
            {[
              {
                title: "1. Introduction",
                content: (
                  <>
                    This document is an electronic record in accordance with the
                    Information Technology Act, 2000 and related laws. By using our
                    website{" "}
                    <a
                      href="https://www.aksglobaltech.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-600 hover:underline"
                    >
                      www.aksglobaltech.com
                    </a>{" "}
                    (“Platform”), you agree to comply with these Terms and Conditions.
                  </>
                ),
              },
              {
                title: "2. Use of the Platform",
                content: (
                  <ul className="list-disc pl-6 space-y-2">
                    <li>By accessing this Platform, you confirm that you are legally capable of entering into contracts.</li>
                    <li>You must provide accurate and complete information when registering and using our services.</li>
                    <li>You agree not to engage in any unlawful or harmful activities on the Platform.</li>
                  </ul>
                ),
              },
              {
                title: "3. Disclaimer",
                content: "AKS GlobalTech does not guarantee the accuracy, completeness, or suitability of the information on this Platform. Your use of the Platform is entirely at your own risk.",
              },
              {
                title: "4. Intellectual Property",
                content: "All content on this Platform, including text, images, graphics, logos, and designs, is the property of AKS GlobalTech and may not be used, copied, or distributed without prior written permission.",
              },
              {
                title: "5. Third-Party Links",
                content: "Our Platform may contain links to third-party websites. We are not responsible for the content, privacy practices, or terms of use of any external sites.",
              },
              {
                title: "6. Payment & Services",
                content: "Users agree to pay all applicable charges for services as per the terms provided at the time of transaction.",
              },
              {
                title: "7. Refund Policy",
                content: (
                  <ul className="list-disc pl-6 space-y-2">
                    <li>If a service is not delivered as promised, users may request a refund within 7 days of purchase.</li>
                    <li>Refund requests must be submitted in writing to <a href="mailto:info@aksglobaltech.com" className="text-cyan-600 hover:underline">info@aksglobaltech.com</a> with valid proof of service failure.</li>
                    <li>Refunds will be processed within 10–15 business days after approval.</li>
                    <li>AKS GlobalTech reserves the right to approve or deny refund requests after internal investigation.</li>
                    <li>Once a service is delivered in full, it is not eligible for a refund.</li>
                  </ul>
                ),
              },
              {
                title: "8. Limitation of Liability",
                content: "AKS GlobalTech is not liable for any direct, indirect, or incidental damages resulting from your use or inability to use the Platform.",
              },
              {
                title: "9. Governing Law",
                content: "These Terms & Conditions shall be governed by and construed in accordance with the laws of India, with exclusive jurisdiction in Bhubaneswar, Odisha.",
              },
              {
                title: "10. Contact Us",
                content: (
                  <>
                    For questions or concerns regarding these Terms & Conditions, please contact us at{" "}
                    <a href="mailto:info@aksglobaltech.com" className="text-cyan-600 hover:underline">
                      info@aksglobaltech.com
                    </a>.
                  </>
                ),
              },
            ].map((section, idx) => (
              <section key={idx}>
                <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-2">
                  {section.title}
                </h2>
                <div className="text-sm sm:text-base">{section.content}</div>
              </section>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
