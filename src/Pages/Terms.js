import React from 'react';
import LegalPage from '../Components/LegalPage';

const sections = [
  {
    heading: 'Acceptance of these terms',
    body: [
      'These Terms of Service ("Terms") govern your use of the website and member portal of the ExxonMobil Retirees Association of Nigeria ("EMRAN", "we", "us") at https://emran.center (the "Portal"). By creating an account or using the Portal you agree to these Terms and to our Privacy Policy. If you do not agree, please do not use the Portal.',
    ],
  },
  {
    heading: 'Eligibility and membership',
    list: [
      'The Portal is intended for retired former staff of ExxonMobil in Nigeria and their authorised beneficiaries, and members must be at least 45 years old.',
      'Membership is subject to verification by EMRAN administrators. We may approve, suspend or decline an account where details cannot be verified or are found to be false.',
      'Some public pages (such as news and general information) can be viewed without an account.',
    ],
  },
  {
    heading: 'Your account',
    list: [
      'You must provide accurate, complete and current information and keep it up to date.',
      'You are responsible for keeping your password confidential and for all activity under your account. Tell us immediately if you suspect unauthorised use.',
      'Each member may hold one account. Accounts may not be shared, sold or transferred.',
    ],
  },
  {
    heading: 'Dues, payments and benefits',
    body: [
      'Membership dues and contributions are paid by bank transfer to the EMRAN account shown in the Portal. After paying, you submit the payment reference so administrators can confirm it. Your dues status updates only after a payment has been confirmed by EMRAN.',
      'Information about welfare, benefits and resources in the Portal is provided for general guidance. Entitlements are governed by EMRAN\'s constitution, resolutions and the rules of the relevant benefit providers, which prevail over anything displayed on the Portal.',
    ],
  },
  {
    heading: 'Elections and voting',
    body: [
      'Where elections are held through the Portal, only eligible members in good standing may vote. Each eligible member may cast one vote per election, and votes may not be cast on behalf of another person. Any attempt to manipulate or interfere with an election may result in suspension and referral to the association\'s disciplinary process.',
    ],
  },
  {
    heading: 'Acceptable use',
    body: ['When using the Portal you agree not to:'],
    list: [
      'provide false information or impersonate another person;',
      'harass, abuse, defame or threaten other members or administrators;',
      'post unlawful, offensive, misleading or commercial spam content;',
      'attempt to gain unauthorised access to the Portal, other accounts or our systems, or interfere with its operation (including by scraping, automated attacks or introducing malware);',
      'use the Portal for any unlawful purpose or in breach of these Terms.',
    ],
  },
  {
    heading: 'Content and intellectual property',
    body: [
      'The Portal, its design, logos and original content belong to EMRAN or its licensors. ExxonMobil and related marks belong to their respective owners and are used only to identify the retirees\' community; EMRAN is an independent association. You may not copy or redistribute Portal content except for personal, non-commercial use or with our written permission.',
      'Content you submit (such as messages and profile photos) remains yours, but you give EMRAN permission to store and display it as needed to operate the Portal and serve members.',
    ],
  },
  {
    heading: 'Third-party links and services',
    body: [
      'The Portal may link to third-party websites and display third-party advertising or services. We do not control and are not responsible for their content, availability or practices. Use of those services is at your own risk and subject to their own terms.',
    ],
  },
  {
    heading: 'Suspension and termination',
    body: [
      'We may suspend or terminate your access if you breach these Terms, if your account information is false, or where required by law or by EMRAN\'s constitution. You may stop using the Portal at any time and may ask us to close your account by contacting us.',
    ],
  },
  {
    heading: 'Disclaimers and limitation of liability',
    body: [
      'The Portal is provided "as is" and "as available". We work to keep it accurate, secure and available, but we do not guarantee uninterrupted or error-free operation. To the fullest extent permitted by law, EMRAN and its officers and volunteers are not liable for indirect or consequential loss arising from your use of the Portal. Nothing in these Terms excludes liability that cannot be excluded under Nigerian law.',
    ],
  },
  {
    heading: 'Privacy',
    body: [
      'Our Privacy Policy at https://emran.center/privacy explains how we collect and use your personal data and forms part of these Terms.',
    ],
  },
  {
    heading: 'Changes to these terms',
    body: [
      'We may update these Terms from time to time. The "Last updated" date shows when they last changed. Continued use of the Portal after a change means you accept the updated Terms.',
    ],
  },
  {
    heading: 'Governing law',
    body: [
      'These Terms are governed by the laws of the Federal Republic of Nigeria. Disputes should first be raised with EMRAN for amicable resolution; failing that, they are subject to the jurisdiction of the courts of Lagos State.',
    ],
  },
  {
    heading: 'Contact us',
    body: [
      'Questions about these Terms? Email emranannuitants@gmail.com, use the Support Center at https://emran.center/support, or write to EMRAN, No. 26 Acacia Drive, Osborne Foreshore Estate Phase 2, Ikoyi, Lagos, Nigeria.',
    ],
  },
];

const Terms = () => (
  <LegalPage
    title="Terms of Service"
    description="The terms that apply when you use the ExxonMobil Retirees Association of Nigeria (EMRAN) website and member portal."
    canonical="https://emran.center/terms"
    updated="November 30, 2026"
    intro={[
      'Please read these Terms of Service carefully. They set out the rules for using the EMRAN member portal and the responsibilities of both members and the association.',
    ]}
    sections={sections}
  />
);

export default Terms;
