import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-6 lg:px-20 text-gray-800">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md p-8 md:p-12">
        <h1 className="text-3xl md:text-4xl font-bold text-[#0D2B4E] mb-6 text-center">
          Terms and Conditions
        </h1>
        

        <div className="space-y-8 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-[#123050] mb-2">
              Welcome to Umesh.Ukvalley.com
            </h2>
            <p>
              These Terms and Conditions govern your access to and use of our website, digital products, and services, including but not limited to the digital book Attention Engineering, educational content, downloads, communications, and related offerings.

            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#123050] mb-2">
              Acceptance of Terms
            </h2>
            <p>
             By accessing, purchasing, or using our website or services, you agree to be bound by these Terms. If you do not agree with any part of these Terms, please do not use the website or services.

            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#123050] mb-2">
              Eligibility
            </h2>
            <p>
              You must be at least 18 years of age or have legal parental/guardian consent to use this website and purchase any digital products.

By using this website, you confirm that you are legally capable of entering into a binding agreement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#123050] mb-2">
              Services Provided
            </h2>
            <ul className="list-disc ml-6 space-y-2">
              <li>Digital books (PDF or other formats)</li>
              <li>Educational and informational content</li>
              <li>Communication frameworks and resources</li>
              <li>Related digital materials</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#123050] mb-2">
              Payments & Pricing
            </h2>
            <ul className="list-disc ml-6 space-y-2">
              <li>All prices are displayed in Indian Rupees (₹) unless stated otherwise.</li>
              <li>Payments are processed via secure third-party payment gateways.</li>
              <li>Ukvalley does not store your card or banking details.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#123050] mb-2">
              Refund & Cancellation Policy
            </h2>
            <ul className="list-disc ml-6 space-y-2">
              <li>All sales are final</li>
              <li>No refunds, cancellations, or exchanges are provided once access is granted</li>
            </ul>
          </section>

         

          <section>
            <h2 className="text-2xl font-semibold text-[#123050] mb-2">
              Intellectual Property
            </h2>
            <p>
              All content on this website, including but not limited to text, Books and PDFs, Frameworks and methodologies, Branding, logos, and visualsis the exclusive intellectual property of Umesh Khivasara / Ukvalley and is protected by applicable copyright and intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#123050] mb-2">
              Privacy and Data Protection
            </h2>
            <p>
              Your data is collected, used, and stored in accordance with UAE
              data protection laws (Federal Decree-Law No. 45 of 2021). Please
              review our Privacy Policy for more details.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#123050] mb-2">
             User Conduct
            </h2>
          <ul className="list-disc ml-6 space-y-2">
              <li>Misuse the website or its content</li>
              <li>Attempt unauthorized access to systems or data</li>
              <li>Distribute malware, spam, or harmful code</li>
              <li>Violate applicable laws or regulations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#123050] mb-2">
              Governing Law and Dispute Resolution
            </h2>
            <p>
              These Terms shall be governed by and interpreted in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in India.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#123050] mb-2">
              Contact Information
            </h2>
            <p>
              Email: umesh@ukvalley.com<br />
              Corporate Office: Plot No 10, near Samraat Nucleus, Mumbai Naka, Bhagwant Nagar, Dr. Homi Bhabha Nagar, Nashik, Maharashtra 422011
<br />
           
            </p>
          </section>

         
        </div>

        <p className="text-sm text-gray-500 mt-10 text-center">
          © {new Date().getFullYear()} Umesh Khivasara. All Rights Reserved.
        </p>
      </div>
    </div>
  );
};

export default TermsAndConditions;
