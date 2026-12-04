// Approved page copy for the RealDeal IT inner pages (source: client "page copies" deck, Dec 2026).
// Items the client still has to confirm (shown as [brackets] in the deck) are left out of the live copy
// and their sections are switched off with the flags below until the facts arrive.

export const SHOW = {
  caseHighlight: false, // Industries: hide until an approved case study is received
  partnerLogos: false,  // Partners: hide the logo grid until partnerships are confirmed
  aboutNumbers: true,   // About: shown with [placeholder] figures until the client confirms them
};

export const SEO = {
  '/': ['RealDeal IT | Enterprise IT Hardware, Support & Business Process Services', 'RealDeal IT sources, configures and supports enterprise hardware, and runs the IT processes behind it. One accountable partner from order to retirement.'],
  '/services': ['IT Services | Hardware Outsourcing, Support & Business Processes | RealDeal IT', 'Hardware outsourcing, technology support and business process services from one partner. See how RealDeal IT covers the full IT lifecycle.'],
  '/services/it-hardware-outsourcing': ['IT Hardware Outsourcing | Sourcing, Configuration & Deployment | RealDeal IT', 'Hand off hardware sourcing, verification, imaging, logistics and installation to one team. Genuine, configured equipment delivered ready to use.'],
  '/services/technology-support': ['IT Support Services | Help Desk, On-site & Managed IT | RealDeal IT', '24/7 help desk, on-site engineers, maintenance and managed IT services under one contract. Support from the team that knows your hardware.'],
  '/services/business-process-services': ['IT Business Process Services | Asset & Vendor Management | RealDeal IT', 'IT asset management, vendor and contract management, onboarding and offboarding kits, and monthly spend reporting, run for you by RealDeal IT.'],
  '/industries': ['Industries We Serve | Big Tech, SaaS, AI, Finance & Healthcare | RealDeal IT', 'Enterprise hardware, support and IT operations shaped around the pace and compliance needs of tech, AI, finance and healthcare teams.'],
  '/partners': ['Technology Partners | Authorised Sourcing | RealDeal IT', 'RealDeal IT sources through authorised manufacturer and distributor channels, so every product is genuine, warrantied and fully supported.'],
  '/about': ['About RealDeal IT | Your Enterprise Hardware & IT Partner', 'RealDeal IT is the hardware, support and IT operations partner technology teams rely on when timelines are tight and the stakes are high.'],
  '/faqs': ['FAQs | Ordering, Shipping, Warranty & Support | RealDeal IT', 'Answers to common questions about ordering hardware, lead times, warranty, returns, support and payments with RealDeal IT.'],
  '/privacy-policy': ['Privacy Policy | RealDeal IT', 'How RealDeal IT collects, uses and protects the information you share with us.'],
  '/terms': ['Terms & Conditions | RealDeal IT', 'The terms that apply when you use the RealDeal IT website and our services.'],
  '/return-warranty-policy': ['Return & Warranty Policy | RealDeal IT', 'How returns, replacements and warranty claims work for products supplied by RealDeal IT.'],
  '/contact': ['Contact RealDeal IT | Get a Quote', 'Tell us what you need. RealDeal IT replies within one business day with options, pricing and timelines for hardware, support or IT services.'],
};

export const GLOBAL = {
  cta: { title: 'Ready for technology you can count on?', body: 'Tell us what you need. Our team will come back with options, pricing and timelines within one business day.', primary: 'Get a quote', secondary: 'Talk to an expert' },
  footerTagline: 'Enterprise hardware, support and IT operations, delivered by one accountable team.',
};

export const HUB = {
  hero: { tag: 'Our services', title: 'One partner. Every step.', desc: 'From the first purchase order to the day a device is retired, we handle the hardware, the support and the admin in between.', cta: 'Get a quote' },
  cards: [
    'Sourcing, verification, configuration and delivery under one team and one SLA.',
    'Help desk, on-site engineers and warranty handling under one contract.',
    'The admin behind IT, run for you and reported every month.',
  ],
  lifecycleBody: 'Most companies juggle a different vendor for every stage. We cover all six.',
  lifecycle: [
    ['Source', 'Right hardware, right price, right time.'],
    ['Verify', 'Genuine, tested and serial-logged.'],
    ['Configure', 'Imaged and tagged to your standard.'],
    ['Deliver', 'Staged and tracked to every location.'],
    ['Support', 'Help desk, on-site and warranty cover.'],
    ['Retire', 'Certified data wiping, recycling and value recovery.'],
  ],
  why: [
    ['Speed', 'One request starts the whole chain. No hand-offs between vendors, no waiting on someone else’s queue.'],
    ['Savings', 'Consolidated orders and fewer contracts lower the total cost of running your IT.'],
    ['Verified hardware', 'The team that supports your devices is the team that checked them, so problems are caught early.'],
    ['One accountable team', 'One contact, one invoice and one SLA, from quote to retirement.'],
  ],
};

export const SERVICE = {
  'IT Hardware Outsourcing': {
    hero: { desc: 'Hand us the hardware. We source it, check it, set it up and deliver it ready to run.', cta: 'Get a hardware quote' },
    overview: ['Hardware that arrives ready to work.', 'Buying enterprise hardware usually means chasing stock, checking authenticity and unboxing devices for weeks. We take that off your team. You tell us what you need, and we deliver it genuine, configured and installed, under one SLA.'],
    capabilities: [
      ['Access to leading manufacturers and authorised distributors, volume pricing, and like-for-like alternatives when stock runs short.'],
      ['Every unit is checked for authenticity and condition, serial-logged and fully traceable before it ships.'],
      ['BIOS, firmware, RAID, operating system images and asset tags applied to your standard, so devices are ready out of the box.'],
      ['Orders staged by site, tracked freight and the paperwork handled, whether you ship to one office or many.'],
      ['Our engineers rack servers, run cabling and set up desks, then confirm everything is live.'],
      ['Collection of old equipment, certified data sanitisation with a certificate per serial number, resale credit where possible and responsible recycling.', 'Schedule a collection'],
    ],
    process: [
      ['Source', 'We match your spec to available stock and pricing.'],
      ['Verify', 'Each unit is inspected, tested and logged.'],
      ['Configure', 'Images, settings and tags applied on our bench.'],
      ['Deliver', 'Staged, tracked shipments to every location.'],
      ['Support', 'Warranty and break/fix handled after go-live.'],
      ['Retire', 'Secure wiping and recycling at end of life.'],
    ],
    benefits: [
      ['Speed', 'Quotes within one business day and devices that arrive ready, not in boxes.'],
      ['Savings', 'Volume pricing and fewer vendors to pay.'],
      ['Verified hardware', 'No grey market stock and no surprises after delivery.'],
      ['One accountable team', 'One contact for the order, the setup and the support.'],
    ],
    industries: ['Large rollouts and data center supply on tight timelines.', 'Developer laptops and infrastructure for fast-growing teams.', 'GPU servers and high-performance compute, tested before delivery.', 'Traceable hardware with audit-ready records.', 'Dependable devices for critical systems.'],
    faqs: [
      ['What does this service include?', 'Sourcing, verification, configuration, delivery and installation of enterprise hardware, plus secure disposal of old equipment. You can use all of it or only the steps you need.'],
      ['How do we get started?', 'Send us your requirements through the quote form. We reply within one business day with options, pricing and timelines.'],
      ['How is pricing determined?', 'By product, quantity and the setup work required. Volume orders and ongoing programs receive better pricing.'],
    ],
  },
  'Technology Support': {
    hero: { desc: 'Support from the people who know your hardware. Help desk, on-site engineers and warranty handling under one contract.', cta: 'Talk to support sales' },
    overview: ['Keep your people working and your systems running.', 'When a laptop fails or a switch goes down, every hour costs money. Our support team answers fast, fixes remotely where it can, and sends an engineer when it cannot. Because we often supplied and configured the hardware, we already know how it is set up.'],
    capabilities: [
      ['Remote support for your users and IT team by phone, email and portal, with clear response times and a ticket for every request.'],
      ['Engineers at your locations for installs, swaps, moves and fixes that cannot be solved remotely.'],
      ['Break/fix repairs, advance replacements and warranty claims handled for you, so nobody on your team chases a manufacturer.'],
      ['Ongoing monitoring and management of your devices, network and servers, with issues caught before users notice.'],
    ],
    process: [
      ['Report', 'Users raise a request by phone, email or portal.'],
      ['Triage', 'We log it, set the priority and assign the right engineer.'],
      ['Resolve', 'Fixed remotely where possible, on site when needed.'],
      ['Follow up', 'We confirm with the user that the issue is closed.'],
      ['Review', 'Monthly reports on tickets, response times and recurring issues.'],
    ],
    benefits: [
      ['Speed', 'Clear response times and one number to call.'],
      ['Savings', 'One support contract instead of several, and fewer repeat issues.'],
      ['Verified hardware', 'We know your equipment because we checked and configured it.'],
      ['One accountable team', 'Support, repairs and warranty claims in one place.'],
    ],
    industries: ['Support at scale across offices and remote teams.', 'Fast fixes that keep developers shipping.', 'Care for high-value compute and lab equipment.', 'Support with strict access and audit controls.', 'Dependable support for systems that cannot go down.'],
    faqs: [
      ['What does this service include?', 'Help desk, on-site engineers, maintenance and warranty handling, and managed IT services. Choose the level of cover that fits your team.'],
      ['How do we get started?', 'Tell us your users, locations and current setup through the quote form. We will propose a support plan within one business day.'],
      ['How is pricing determined?', 'By number of users or devices, locations covered and the response times you need.'],
    ],
  },
  'Business Process Services': {
    hero: { desc: 'The admin behind IT, taken off your plate. We run the processes that keep your hardware organised, compliant and on budget.', cta: 'Book a process review' },
    overview: ['Know what you own, what you pay and what is due.', 'Spreadsheets of serial numbers, missed renewals and laptops that never come back from leavers all cost money. We keep one accurate record of your IT, manage the vendors and contracts around it, and report on it every month.'],
    capabilities: [
      ['One register for every device: who has it, where it is, its warranty status and when it is due for refresh.'],
      ['Renewals, warranties, support contracts and licences tracked in one place, with reminders before anything lapses.'],
      ['Devices and accessories ready for new starters on day one, and recovered, wiped and reissued when people leave.'],
      ['Monthly reports on spend, stock, device age and lifecycle, so budget decisions are based on real numbers.'],
    ],
    process: [
      ['Assess', 'We review your current assets, vendors and processes.'],
      ['Set up', 'One register and one set of workflows, built around your team.'],
      ['Run', 'We handle the day-to-day: renewals, joiners, leavers and updates.'],
      ['Report', 'Monthly reports on spend, stock and lifecycle.'],
      ['Improve', 'Quarterly reviews to cut cost and close gaps.'],
    ],
    benefits: [
      ['Speed', 'New starters get their kit on day one, every time.'],
      ['Savings', 'No missed renewals, no lost devices and no paying for unused licences.'],
      ['Verified records', 'An accurate, audit-ready record of every device you own.'],
      ['One accountable team', 'One partner for your assets, vendors and reports.'],
    ],
    industries: ['Asset control across thousands of devices and many sites.', 'Smooth onboarding for teams that hire fast.', 'Tracking for high-value equipment and research grants.', 'Audit-ready asset and contract records.', 'Clear records for compliance and device accountability.'],
    faqs: [
      ['What does this service include?', 'IT asset management, vendor and contract management, onboarding and offboarding kits, and monthly reporting. Start with one and add the rest later.'],
      ['How do we get started?', 'Book a process review. We look at how you track assets and vendors today and propose a plan.'],
      ['How is pricing determined?', 'By the number of devices and users managed and the services you choose, billed monthly.'],
    ],
  },
};

export const INDUSTRIES = {
  hero: { tag: 'Industries', title: 'Technology for demanding industries.', desc: 'Every sector runs on hardware, but each has its own pace, scale and rules. We shape our services around yours.', cta: 'Get a quote' },
  list: [
    ['Big tech', 'Thousands of devices, many sites and launch dates that do not move.', 'Large-scale rollouts, data center supply and staged deliveries planned around your timeline.'],
    ['SaaS', 'Teams that hire fast and need powerful machines from day one.', 'Developer laptops imaged and shipped per person, plus support that keeps engineers productive.'],
    ['AI & research', 'Scarce GPU hardware and workloads that cannot wait.', 'GPU servers, storage and networking sourced, burn-in tested and installed ready for training.'],
    ['Finance', 'Strict security, audits and zero tolerance for unknown hardware.', 'Traceable, verified equipment with serial-level records and certified data wiping.'],
    ['Healthcare', 'Critical systems where downtime affects patients.', 'Dependable devices, fast replacements and clear records for compliance.'],
  ],
};

export const PARTNERS = {
  hero: { tag: 'Partners', title: 'Built on trusted relationships.', desc: 'We work with leading manufacturers and authorised distributors, so every product we supply is genuine and fully supported.', cta: 'Get a quote' },
  network: 'Our sourcing network covers servers, networking, storage, workstations, laptops and accessories from the brands enterprise IT teams already trust.',
  why: [
    ['Warranty', 'Products bought through authorised channels keep their full manufacturer warranty and support.'],
    ['Genuine hardware', 'No counterfeit or grey market parts that fail early or void your support.'],
    ['Traceability', 'Every unit has a clear origin and serial record, ready for audits.'],
  ],
};

export const ABOUT = {
  hero: { tag: 'About us', title: 'The real deal, from order to rack.', desc: 'RealDeal IT is the partner technology teams rely on when timelines are tight and the stakes are high.', cta: 'Get a quote' },
  // Founding year and client/country counts are still to be confirmed, so those clauses are left out for now.
  story: [
    'RealDeal IT was founded to fix a simple problem: buying and running enterprise hardware should not be a gamble. Too many companies were stuck with grey market stock, slow deliveries and a different vendor for every step.',
    'We built one team that sources, verifies, configures, supports and retires IT equipment, and runs the admin around it, for teams from fast-growing startups to global enterprises.',
  ],
  mission: [
    ['Our mission', 'Make enterprise technology simple to buy, easy to run and safe to retire.'],
    ['Our values', 'Honesty in every quote. Genuine hardware only. Ownership of every outcome.'],
    ['Our approach', 'One accountable team, clear timelines and regular reporting, so you always know where things stand.'],
  ],
  numbers: [['[00]+', 'Enterprise clients'], ['[00]k', 'Products available'], ['[00] days', 'Average deployment time'], ['100%', 'Verified hardware']],
  why: [
    ['Speed', 'Quotes within one business day, deployments in days.'],
    ['Savings', 'Volume pricing and fewer vendors to manage.'],
    ['Verified hardware', 'Every unit checked, logged and traceable.'],
    ['One accountable team', 'One contact from first quote to final support ticket.'],
  ],
};

export const FAQS = {
  hero: { tag: 'FAQs', title: 'How can we help?', desc: 'Quick answers about ordering, delivery, warranty, support and payments. Cannot find what you need? Our team is one message away.' },
  groups: [
    ['Ordering', [
      ['How do I request a quote?', 'Fill in the quote form on our Contact page with the products, quantities and timeline you need. We reply within one business day.'],
      ['Can I order in bulk?', 'Yes. Most of our orders are volume orders, from tens of laptops to full data center build-outs, and volume pricing applies.'],
      ['Can you source a model that is hard to find?', 'Usually, yes. Send us the exact spec and we will find stock or suggest a like-for-like alternative.'],
    ]],
    ['Shipping & lead times', [
      ['How are delivery timelines determined?', 'By stock availability, quantity and the configuration work required. Your quote includes a confirmed timeline.'],
      ['Do you deliver to multiple locations?', 'Yes. We stage orders by site and can ship to offices, data centers or individual employees’ homes.'],
      ['Can I track my order?', 'Yes. You receive tracking details for every shipment.'],
    ]],
    ['Warranty & returns', [
      ['How do I request warranty support?', 'Contact our support team with the serial number and a short description of the issue. We handle the claim with the manufacturer for you.'],
      ['Do products keep their manufacturer warranty?', 'Yes. Products sourced through authorised channels keep their full manufacturer warranty.'],
      ['What is your return policy?', 'Returns are accepted under the terms in our Return & Warranty Policy. Contact us before sending anything back.'],
    ]],
    ['Support', [
      ['How can I request technical support?', 'By phone, email or our support portal. Every request gets a ticket and a clear response time.'],
      ['Do you offer on-site support?', 'Yes. Our engineers can visit your locations for installs, swaps and repairs.'],
      ['Can you support hardware you did not supply?', 'Yes. We assess it first, then add it to your support plan.'],
    ]],
    ['Payments', [
      // Accepted payment methods and business credit terms are still to be confirmed by the client.
      ['What payment options are available?', 'Payment terms are confirmed on your quote.'],
      ['Do you offer credit terms for businesses?', '[Confirm: e.g. net 30 for approved accounts.]'],
      ['Will I receive a single invoice for mixed orders?', 'Yes. One order, one invoice, even when it includes products from several manufacturers.'],
    ]],
  ],
  cta: { title: 'Still have questions?', body: 'Talk to our team. We usually reply within one business day.', button: 'Contact us' },
};

export const CONTACT = {
  hero: { tag: 'Contact', title: 'Every enterprise starts with one conversation.', desc: 'Tell us what you need. Our team will come back with options, pricing and timelines within one business day.' },
  intro: 'Share a few details and the right specialist will get in touch.',
  fields: [
    ['name', 'Name', 'text', 'Your full name', true, 'name'],
    ['company', 'Company', 'text', 'Company name', true, 'organization'],
    ['email', 'Work email', 'email', 'you@company.com', true, 'email'],
    ['phone', 'Phone', 'tel', 'Best number to reach you', false, 'tel'],
  ],
  serviceOptions: ['IT Hardware Outsourcing', 'Technology Support', 'Business Process Services', 'Not sure yet'],
  quantity: ['Quantity / timeline', 'e.g. 50 laptops by March'],
  message: ['Message', 'Tell us about your project, specs or questions'],
  submit: 'Send request',
  note: 'We reply within one business day. Your details are only used to respond to your request.',
  sending: 'Sending…',
  success: 'Thanks, your request is in. A member of our team will contact you within one business day.',
  error: email => `Something went wrong. Please try again or email us at ${email}.`,
};

// Legal pages: client starter drafts (subject to legal review). Facts still to be confirmed by the client
// (registered company name, day counts, fee percentages, jurisdiction, cookie tools) are not stated.
export const LEGAL_UPDATED = 'December 4, 2026';
export const LEGAL = {
  'Privacy Policy': {
    intro: 'How RealDeal IT collects, uses and protects the information you share with us.',
    items: c => [
      ['Who we are', `RealDeal IT, ${c.address}, ${c.city}, is responsible for the personal data collected through this website.`],
      ['Information we collect', 'Details you submit through our forms (name, company, email, phone, message) and basic usage data collected through cookies and analytics.'],
      ['How we use it', 'To respond to your requests, prepare quotes, deliver our services and improve our website. We do not sell your data.'],
      ['Sharing', 'Only with service providers who help us run our business (for example hosting, email and shipping), under confidentiality obligations.'],
      ['Retention', 'We keep your data only as long as needed for the purpose it was collected or as required by law.'],
      ['Your rights', `You can ask to access, correct or delete your data by emailing ${c.email}.`],
      ['Contact', `Questions about this policy: ${c.email}.`],
    ],
  },
  'Terms & Conditions': {
    intro: 'The terms that apply when you use the RealDeal IT website and our services.',
    items: c => [
      ['Use of this website', 'Content is for general information. Do not misuse the site or attempt to access it without permission.'],
      ['Quotes and orders', 'Quotes are valid for the period stated on each quote. Orders are confirmed in writing and governed by the agreed quote.'],
      ['Pricing and payment', 'Prices exclude taxes and shipping unless stated. Payment terms are set out on each quote or invoice.'],
      ['Delivery', 'Delivery dates are estimates based on stock and configuration work. We will tell you promptly about any delay.'],
      ['Warranty', 'Products carry the manufacturer’s warranty. See our Return & Warranty Policy.'],
      ['Limitation of liability', '[To be written by legal advisor.]'],
      ['Governing law', 'These terms are governed by the laws of [Jurisdiction].'],
      ['Contact', `Questions about these terms: ${c.email}.`],
    ],
  },
  'Return & Warranty Policy': {
    intro: 'How returns, replacements and warranty claims work for products supplied by RealDeal IT.',
    items: c => [
      ['Manufacturer warranty', 'Products supplied through authorised channels carry the full manufacturer warranty. We manage claims on your behalf.'],
      ['Dead on arrival', 'Report faulty or damaged items promptly after delivery, within the period stated on your order confirmation, and we will arrange a replacement.'],
      ['Returns', 'Unopened, non-configured items may be returned within the period stated on your order confirmation, subject to a restocking fee. Configured or custom-built items cannot be returned unless faulty.'],
      ['How to request a return', `Email ${c.email} with your order number and serial numbers. Do not ship items back without a return authorisation number.`],
      ['Refunds', 'Approved refunds are issued to the original payment method once we have received and checked the items.'],
      ['Contact', `${c.email} · ${c.phone}`],
    ],
  },
};
