import React from 'react'

export default function Conditions() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Page Heading */}
        <h1 className="text-4xl font-bold text-[#0F172B] text-center mb-10">
          Terms & Conditions
        </h1>

        {/* White Card */}
        <div className="bg-white shadow-lg rounded-xl p-8 lg:p-12 leading-relaxed text-gray-700">
          
          {/* Intro Paragraph */}
          <p className="mb-6">
            Welcome to our website. By accessing or using this site, you agree to be bound by the following
            terms and conditions. Please read them carefully before using our services.
          </p>

          {/* Section 1 */}
          <h2 className="text-2xl font-semibold text-[#0F172B] mt-8 mb-4">
            1. Acceptance of Terms
          </h2>
          <p className="mb-6">
            By using our website, you acknowledge that you have read, understood, and agree to be bound 
            by these Terms & Conditions, along with our Privacy Policy. If you do not agree with any part,
            please discontinue using the platform.
          </p>

          {/* Section 2 */}
          <h2 className="text-2xl font-semibold text-[#0F172B] mt-8 mb-4">
            2. Use of Our Services
          </h2>
          <p className="mb-6">
            You agree to use our services only for lawful purposes. You must not violate any applicable 
            laws, regulations, or rules while using the website. Any misuse of content or website features 
            may result in termination of your access.
          </p>

          {/* Section 3 */}
          <h2 className="text-2xl font-semibold text-[#0F172B] mt-8 mb-4">
            3. User Responsibilities
          </h2>
          <p className="mb-6">
            You are responsible for maintaining the confidentiality of your account details and ensuring 
            the accuracy of the information you provide. Any activity under your account will be considered 
            your responsibility.
          </p>

          {/* Section 4 */}
          <h2 className="text-2xl font-semibold text-[#0F172B] mt-8 mb-4">
            4. Intellectual Property Rights
          </h2>
          <p className="mb-6">
            All content, images, design, text, and graphics displayed on this website are owned by us 
            or licensed to us. Unauthorized duplication, modification, or reuse of any material is 
            strictly prohibited.
          </p>

          {/* Section 5 */}
          <h2 className="text-2xl font-semibold text-[#0F172B] mt-8 mb-4">
            5. Limitation of Liability
          </h2>
          <p className="mb-6">
            We shall not be held liable for any direct, indirect, incidental, or consequential damages 
            resulting from your use or inability to use the website or services. All use is at your own risk.
          </p>

          {/* Section 6 */}
          <h2 className="text-2xl font-semibold text-[#0F172B] mt-8 mb-4">
            6. Changes to Terms
          </h2>
          <p className="mb-6">
            We reserve the right to update or modify these Terms & Conditions anytime without prior notice. 
            Continued use of the website constitutes acceptance of the updated terms.
          </p>

          {/* Final Paragraph */}
          <p className="mt-10 text-[#0F172B] font-semibold">
            If you have any questions regarding these Terms & Conditions, feel free to contact us.
          </p>
        </div>
      </div>
    </section>
  );
}

