import React from "react";

const PrivacyPolicy = () => {
  return (
    <section id="privacy" className="py-16 sm:py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ---------- Header ---------- */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-cyan-500 font-semibold text-xs sm:text-sm uppercase tracking-wider">
            Legal Policy
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-4 mb-6 leading-tight">
            Privacy Policy
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Your privacy is important to us. This Privacy Policy explains how{" "}
            <strong>AKS GlobalTech</strong> collects, uses, and protects your
            personal data when you use our website and services.
          </p>
          <p className="text-sm text-slate-400 mt-3">
            <strong>Effective Date:</strong> January 2024
          </p>
        </div>

        {/* ---------- Main Content ---------- */}
        <div className="bg-white shadow-xl rounded-2xl p-6 sm:p-10 md:p-12 max-w-5xl mx-auto">
          <div className="space-y-10 text-slate-700 leading-relaxed text-sm sm:text-base">
            {/* Introduction */}
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-3">
                Introduction
              </h2>
              <p>
                This Privacy Policy describes how AKS GlobalTech and its
                affiliates (collectively “we”, “our”, “us”) collect, use, share,
                and protect your personal data when you use our website or
                interact with our services.
              </p>
            </section>

            {/* Collection of Information */}
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-3">
                Collection of Information
              </h2>
              <p>
                We may collect your personal data when you use our platform,
                services, or interact with us. This includes:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Name, date of birth, and contact details</li>
                <li>
                  Payment information (for transactions via PhonePe and other
                  gateways)
                </li>
                <li>
                  Behavioral data and preferences while using our platform
                </li>
              </ul>
            </section>

            {/* Use of Information */}
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-3">
                Use of Information
              </h2>
              <p>We use your data to provide and improve our services, including:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>
                  Processing transactions securely via PhonePe and other payment
                  methods
                </li>
                <li>Enhancing customer experience and platform functionality</li>
                <li>
                  Preventing fraud, ensuring compliance, and maintaining data
                  security
                </li>
              </ul>
            </section>

            {/* Sharing of Information */}
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-3">
                Sharing of Information
              </h2>
              <p>
                We may share your personal data with authorized partners,
                service providers, or law enforcement agencies when required to
                comply with legal obligations or to deliver services
                effectively.
              </p>
            </section>

            {/* Security Precautions */}
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-3">
                Security Precautions
              </h2>
              <p>
                We adopt strict technical and organizational measures to protect
                your data against unauthorized access, misuse, or disclosure.
                However, please note that no online platform can guarantee
                complete security.
              </p>
            </section>

            {/* PhonePe Payment Gateway */}
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-3">
                PhonePe Payment Gateway
              </h2>
              <p>
                We integrate PhonePe for seamless and secure transactions. Your
                payment details are encrypted and processed directly through
                PhonePe’s secure servers. AKS GlobalTech does not store your
                payment credentials.
              </p>
            </section>

            {/* Data Deletion & Retention */}
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-3">
                Data Deletion & Retention
              </h2>
              <p>
                You can request account deletion or data removal through your
                profile settings or by contacting us directly. Certain data may
                be retained as required by applicable laws and regulations.
              </p>
            </section>

            {/* Your Rights */}
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-3">
                Your Rights
              </h2>
              <p>
                You have the right to access, update, rectify, or delete your
                personal information at any time by contacting our support team.
                We respect your privacy choices and are committed to
                transparency.
              </p>
            </section>

            {/* Grievance Officer */}
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-3">
                Grievance Officer
              </h2>
              <p>
                <strong>Name:</strong> AKS GlobalTech <br />
                <strong>Designation:</strong> IT Solutions <br />
                <strong>Address:</strong> Kendriya Vidyalaya Number 3 Rd,
                Chandrasekharpur, Bhubaneswar, Odisha 751017 <br />
                <strong>Contact:</strong>{" "}
                <a
                  href="tel:+919777285973"
                  className="text-cyan-600 hover:underline"
                >
                  +91 9777285973
                </a>{" "}
                (Monday - Friday, 9:00 AM - 6:00 PM)
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
