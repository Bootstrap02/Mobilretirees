import React from 'react';
import LegalPage from '../Components/LegalPage';

const sections = [
  {
    heading: 'Who we are',
    body: [
      'EMRAN is the ExxonMobil Retirees Association of Nigeria, a members\' association of former ExxonMobil staff in Nigeria. We operate the website and member portal at https://emran.center (the "Portal").',
      'EMRAN is the controller of the personal data collected through the Portal. Office: No. 26 Acacia Drive, Osborne Foreshore Estate Phase 2, Ikoyi, Lagos, Nigeria. Email: emranannuitants@gmail.com.',
    ],
  },
  {
    heading: 'Information we collect',
    body: ['We collect only what we need to run the association and serve our members:'],
    list: [
      'Account details: first name, surname, email address, phone number and a password (stored in hashed form, never in plain text).',
      'Membership details: date of birth, date of retirement, company, location and department at retirement.',
      'Family and beneficiary details you choose to provide: next of kin, beneficiary and spouse names, phone numbers and email addresses. You must have permission from these people to share their details with us.',
      'Profile photo, if you upload one.',
      'Dues and payment information: payment references and receipt details (for example the last 6 digits of a bank transfer reference) that you submit so we can confirm your dues. We do not collect or store your card numbers or bank login details.',
      'Portal activity: elections and voting participation, messages and support requests you send us, and notifications delivered to you.',
      'Sign-in with Google: if you choose "Sign in with Google", we receive your name, email address and profile picture from your Google account. We do not receive your Google password and we do not access your Gmail, Drive, contacts or any other Google data.',
      'Technical data: device and browser type, IP address, pages visited, and cookies or similar technologies (see section 5).',
    ],
  },
  {
    heading: 'How we use your information',
    list: [
      'To create and manage your membership account and verify that you are an eligible retiree.',
      'To record and confirm membership dues and welfare contributions.',
      'To run association elections and keep voting fair and accountable.',
      'To send you notices, news, events, benefit information and replies to your support requests.',
      'To keep the Portal secure, prevent fraud and fix technical problems.',
      'To meet our legal obligations and to protect the rights of EMRAN and its members.',
    ],
    after: ['We do not sell your personal data.'],
  },
  {
    heading: 'Google user data',
    body: [
      'If you sign in with Google, we use the information we receive (name, email address and profile picture) only to create and sign you in to your EMRAN account and to show your identity inside the Portal. We do not use it for advertising, we do not sell it, and we do not share it with third parties except the service providers that host the Portal on our behalf.',
      'EMRAN\'s use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. You can withdraw EMRAN\'s access at any time at https://myaccount.google.com/permissions.',
    ],
  },
  {
    heading: 'Cookies and advertising',
    body: [
      'The Portal uses cookies and local browser storage to keep you signed in and to remember your preferences. Some public pages of the Portal display advertising and measurement services from third parties, including Google AdSense, Ezoic and Infolinks. These providers may use cookies, device identifiers and similar technology to show and measure ads.',
      'You can control cookies in your browser settings. Google\'s advertising controls are available at https://adssettings.google.com. Member account information (such as your date of birth, family details or payment references) is never shared with advertising providers.',
    ],
  },
  {
    heading: 'Who we share information with',
    body: ['We share personal data only where necessary:'],
    list: [
      'Association officers and administrators who manage membership, dues, welfare and elections, on a need-to-know basis.',
      'Service providers who host and support the Portal (for example cloud hosting, database and email services). They may only use data to provide their service to us.',
      'Authorities or other parties where the law requires it or to protect rights, safety and the security of the Portal.',
    ],
    after: [
      'Other members can see only the limited profile information that the Portal displays to members. Your sensitive details (date of birth, phone number, family and beneficiary details) are visible to you and to authorised administrators.',
    ],
  },
  {
    heading: 'Data retention',
    body: [
      'We keep your information for as long as you are a member and for a reasonable period afterwards for record keeping, dues reconciliation, elections records and legal compliance. Beneficiary and next-of-kin details are kept so long as they are needed for welfare and benefit administration. When data is no longer needed, we delete or anonymise it.',
    ],
  },
  {
    heading: 'Security',
    body: [
      'We use reasonable technical and organisational measures to protect your data, including encrypted connections (HTTPS), hashed passwords and restricted administrator access. No online service is completely secure, so please use a strong, unique password and keep it private.',
    ],
  },
  {
    heading: 'Your rights',
    body: [
      'Under the Nigeria Data Protection Act 2023 and other applicable law, you have the right to access your personal data, correct inaccurate data, request deletion, object to or restrict certain processing, withdraw consent where we rely on it, and lodge a complaint with the Nigeria Data Protection Commission.',
      'To exercise any right, email emranannuitants@gmail.com. We will respond within a reasonable time and may need to verify your identity first. You can also update many of your details yourself from your Profile page.',
    ],
  },
  {
    heading: 'Children',
    body: [
      'The Portal is for retired adults. Membership requires a minimum age of 45 and we do not knowingly collect personal data from children. If you believe a child has given us personal data, contact us and we will delete it.',
    ],
  },
  {
    heading: 'Changes to this policy',
    body: [
      'We may update this Privacy Policy from time to time. The "Last updated" date at the top shows when it last changed. If we make significant changes, we will notify members through the Portal or by email.',
    ],
  },
  {
    heading: 'Contact us',
    body: [
      'Questions about this policy or your data? Email emranannuitants@gmail.com, use the Support Center at https://emran.center/support, or write to EMRAN, No. 26 Acacia Drive, Osborne Foreshore Estate Phase 2, Ikoyi, Lagos, Nigeria.',
    ],
  },
];

const Privacy = () => (
  <LegalPage
    title="Privacy Policy"
    description="How the ExxonMobil Retirees Association of Nigeria (EMRAN) collects, uses and protects your personal information."
    canonical="https://emran.center/privacy"
    updated="November 30, 2026"
    intro={[
      'This Privacy Policy explains what personal information EMRAN collects through https://emran.center, how we use it, who we share it with, and the choices you have. By using the Portal you agree to the practices described here.',
    ]}
    sections={sections}
  />
);

export default Privacy;
