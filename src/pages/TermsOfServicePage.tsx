import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { SITE_LEGAL_NAME, SITE_NAME } from '../data/nav'

export function TermsOfServicePage() {
  return (
    <>
      <Helmet>
        <title>Terms of Service | {SITE_NAME}</title>
        <meta
          name="description"
          content="Terms of Service of Loraf Intelligence Private Limited for our products and services, including KALAM and Social CRM."
        />
        <link rel="canonical" href="https://www.lorafintel.com/terms-of-service" />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.lorafintel.com/terms-of-service" />
        <meta property="og:title" content="Terms of Service | Loraf Intelligence" />
      </Helmet>
      <Header />
      <main className="legal-page">
        <div className="container legal-page__inner">
          <p className="legal-page__crumb">
            <Link to="/">Home</Link> / Terms of Service
          </p>
          <h1>Terms of Service</h1>
          <p className="legal-page__meta">
            {SITE_LEGAL_NAME} · Effective date: December 23, 2026
          </p>

          <section>
            <h2>1. Acceptance of Terms</h2>
            <p>
              These Terms of Service (&quot;Terms&quot;) are an agreement between you and Loraf
              Intelligence Private Limited (&quot;Loraf&quot;, &quot;we&quot;, &quot;us&quot;),
              registered at 7, Muthaiah Pillai Layout, Udumalaipettai, Tiruppur 642126, Tamil Nadu,
              India. They apply to our website and to all our products and services (together, the
              &quot;Services&quot;).
            </p>
            <p>
              By using the Services, you agree to these Terms and to our{' '}
              <Link to="/privacy-policy">Privacy Policy</Link>. If you use the Services for a
              business, you confirm you have authority to bind that business. If you do not agree, do
              not use the Services.
            </p>
          </section>

          <section>
            <h2>2. Our Services</h2>
            <p>
              Loraf builds automation, robotics, AI and software products. These Terms apply to all
              of them. Where a product has extra terms of its own, they are in Section 11 and apply
              together with these Terms. Products with extra terms today:
            </p>
            <ul>
              <li>
                <strong>
                  <Link to="/kalam">KALAM</Link>
                </strong>
                : a gym management application (Section 11.1).
              </li>
              <li>
                <strong>Social CRM</strong>: an Instagram and WhatsApp management application (Section
                11.2).
              </li>
            </ul>
            <p>
              We may improve, change or discontinue features at any time, and we will try to give
              notice of major changes.
            </p>
          </section>

          <section>
            <h2>3. Eligibility and Accounts</h2>
            <ul>
              <li>You must be at least 18 and legally able to enter a contract under Indian law.</li>
              <li>
                You must give accurate name, phone number and email details, and keep them up to
                date.
              </li>
              <li>
                You are responsible for all activity under your account and your staff&apos;s
                accounts. Tell us at once at{' '}
                <a href="mailto:info@lorafintel.com">info@lorafintel.com</a> if you suspect
                unauthorised access.
              </li>
              <li>
                One account may not be shared across unrelated businesses without our written
                consent.
              </li>
            </ul>
          </section>

          <section>
            <h2>4. Your Responsibilities for Data You Add</h2>
            <p>
              You decide what data about your own customers and staff you add to our products. You
              confirm that:
            </p>
            <ul>
              <li>
                You have a lawful reason and any consent needed before you add a person&apos;s
                details or contact them through our products.
              </li>
              <li>You will honour requests to stop contacting a person promptly.</li>
              <li>
                Your use complies with applicable Indian laws, including the Digital Personal Data
                Protection Act, 2023.
              </li>
            </ul>
            <p>
              We process that data only on your instructions and only to provide the Services to
              you.
            </p>
          </section>

          <section>
            <h2>5. Acceptable Use</h2>
            <p>You must not use the Services to:</p>
            <ul>
              <li>
                Send spam, unsolicited bulk messages, or messages to people who have not agreed to
                receive them.
              </li>
              <li>
                Send or store unlawful, misleading, abusive, harassing, defamatory or fraudulent
                content.
              </li>
              <li>Break anyone&apos;s rights or the rules of a third-party service we connect to.</li>
              <li>
                Attempt to break, reverse-engineer, overload or gain unauthorised access to the
                Services.
              </li>
              <li>Resell or give access to the Services to others without our written consent.</li>
            </ul>
          </section>

          <section>
            <h2>6. Intellectual Property</h2>
            <p>
              Loraf owns the Services, including their software, hardware designs, documentation and
              branding. We give you a limited, non-exclusive, non-transferable right to use the
              Services for your business while these Terms apply. You keep ownership of your content
              and your customers&apos; data, and you give us permission to process them only as
              needed to provide the Services.
            </p>
          </section>

          <section>
            <h2>7. Suspension and Termination</h2>
            <p>
              You may stop using a Service and close your account at any time by emailing{' '}
              <a href="mailto:info@lorafintel.com">info@lorafintel.com</a>. We may suspend or end
              your access immediately if you break these Terms, misuse the Services, or if the law
              requires. After termination, we handle your data as described in our{' '}
              <Link to="/privacy-policy">Privacy Policy</Link> and{' '}
              <Link to="/data-retention-policy">Data Retention Policy</Link>.
            </p>
          </section>

          <section>
            <h2>8. Disclaimers and Limitation of Liability</h2>
            <p>
              The Services are provided &quot;as is&quot; and &quot;as available&quot;. We do not
              promise they will be uninterrupted or error-free, or that services run by third parties
              (such as messaging platforms) will always be available.
            </p>
            <p>
              To the extent the law allows, Loraf is not liable for indirect, incidental or
              consequential losses, or for loss of profit, data or goodwill. Our total liability for
              any claim is limited to the amount you paid us for the Service concerned in the 12
              months before the claim arose, or INR 5,000 if you paid nothing.
            </p>
          </section>

          <section>
            <h2>9. Indemnity</h2>
            <p>
              You agree to cover Loraf against claims, losses and costs (including reasonable legal
              fees) that arise from your content, your customers&apos; data, your messages, your
              breach of these Terms, or your breach of any law or third-party policy.
            </p>
          </section>

          <section>
            <h2>10. Governing Law and Disputes</h2>
            <p>
              These Terms are governed by the laws of India. We will first try to settle any dispute
              through good-faith discussion. If that fails, the courts at Tiruppur, Tamil Nadu, have
              exclusive jurisdiction.
            </p>
          </section>

          <section id="product-terms">
            <h2>11. Product-Specific Terms</h2>

            <h3 id="kalam">11.1 KALAM</h3>
            <p>
              KALAM is a gym management application made by Loraf Intelligence Private Limited. It
              lets a gym&apos;s owners and staff manage members, plans, fees, attendance, enquiries,
              staff, payroll, expenses and finance. Gym members do not sign in to KALAM.
            </p>
            <p>
              <strong>WhatsApp messages.</strong> A gym can link its own WhatsApp Business account
              through WhatsApp Embedded Signup. KALAM then sends the gym&apos;s own members and walk-in
              enquiries messages about their own membership or enquiry, such as payment receipts,
              renewal reminders, monthly attendance summaries, walk-in follow-ups and replies to
              people who write to the gym. These are sent automatically or by the gym&apos;s staff,
              using message formats approved by Meta. The gym is responsible for having each
              person&apos;s agreement to receive these messages.
            </p>
            <p>
              <strong>Meta&apos;s terms.</strong> KALAM&apos;s WhatsApp features depend on the
              WhatsApp Business Platform, which Meta Platforms provides. By linking a WhatsApp
              Business account, the gym agrees to follow Meta&apos;s{' '}
              <a
                href="https://www.whatsapp.com/legal/business-terms"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Business Terms of Service
              </a>{' '}
              and its messaging and commerce policies. Meta may limit, suspend or ban a WhatsApp
              account or its messaging at any time. We are not responsible for Meta&apos;s decisions
              or for interruptions in Meta&apos;s services, and we may suspend KALAM&apos;s WhatsApp
              features for a gym whose WhatsApp account Meta suspends.
            </p>
            <p>
              <strong>Message charges.</strong> WhatsApp message charges are billed by Meta directly
              to the payment method the gym adds in its WhatsApp Business account. Loraf does not pay
              or collect these charges.
            </p>

            <h3 id="social-crm">11.2 Social CRM</h3>
            <p>
              Social CRM is an application made by Loraf Intelligence Private Limited. It lets a
              business and its team manage Instagram and WhatsApp messages, Instagram comments and
              posts, contacts, leads and WhatsApp campaigns. The business&apos;s own customers do not
              sign in to Social CRM. The{' '}
              <Link to="/socialcrm/privacy-policy">Social CRM Privacy Policy</Link> explains how it
              handles personal data.
            </p>
            <p>
              <strong>Connected accounts.</strong> A business may connect only Instagram and WhatsApp
              Business accounts that it owns or is authorised to manage. By connecting an account, it
              allows Social CRM to receive that account&apos;s messages and comments, and to send
              messages, reply to comments and publish posts when its team asks. The business can
              disconnect an account at any time on the Channels page.
            </p>
            <p>
              <strong>Messages and posts.</strong> The business is responsible for everything its
              team sends or publishes through Social CRM, and for having the rights to the photos,
              videos and text it uses. It must send WhatsApp campaigns only to people who have agreed
              to receive them, mark a contact as opted in only when that is true, and respect every
              request to stop. Meta limits when a business may message a person and must approve
              WhatsApp message templates.
            </p>
            <p>
              <strong>Meta&apos;s terms.</strong> Social CRM depends on Instagram and the WhatsApp
              Business Platform, which Meta Platforms provides. By connecting an account, the business
              agrees to follow the{' '}
              <a
                href="https://help.instagram.com/581066165581870"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram Terms of Use
              </a>
              , the{' '}
              <a
                href="https://www.whatsapp.com/legal/business-terms"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Business Terms of Service
              </a>{' '}
              and Meta&apos;s messaging and commerce policies, as they apply to the accounts it
              connects. Meta may limit, suspend or ban an account at any time. We are not responsible
              for Meta&apos;s decisions or for interruptions in Meta&apos;s services, and we may
              suspend the related Social CRM features for a business whose account Meta suspends.
            </p>
            <p>
              <strong>Message charges.</strong> WhatsApp message charges are billed by Meta directly
              to the payment method the business adds in its WhatsApp Business account. Loraf does not
              pay or collect these charges.
            </p>
          </section>

          <section>
            <h2>12. Changes and Contact</h2>
            <p>
              We may update these Terms, for example when we add a new product. We will post the new
              version and change the effective date, and notify you by email if the change is
              significant. Continued use after an update means you accept it.
            </p>
            <p>
              <strong>Loraf Intelligence Private Limited</strong>
              <br />
              7, Muthaiah Pillai Layout, Udumalaipettai, Tiruppur 642126, Tamil Nadu, India
              <br />
              <strong>Email:</strong>{' '}
              <a href="mailto:info@lorafintel.com">info@lorafintel.com</a>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
