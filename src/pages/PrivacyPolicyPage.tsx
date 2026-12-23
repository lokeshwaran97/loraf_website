import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { SITE_LEGAL_NAME, SITE_NAME } from '../data/nav'

export function PrivacyPolicyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | {SITE_NAME}</title>
        <meta
          name="description"
          content="Privacy Policy of Loraf Intelligence Private Limited for our website, products and services, including KALAM and Social CRM: how we collect, use and protect personal data."
        />
        <link rel="canonical" href="https://www.lorafintel.com/privacy-policy" />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.lorafintel.com/privacy-policy" />
        <meta property="og:title" content="Privacy Policy | Loraf Intelligence" />
      </Helmet>
      <Header />
      <main className="legal-page">
        <div className="container legal-page__inner">
          <p className="legal-page__crumb">
            <Link to="/">Home</Link> / Privacy Policy
          </p>
          <h1>Privacy Policy</h1>
          <p className="legal-page__meta">
            {SITE_LEGAL_NAME} · Effective date: December 23, 2026
          </p>

          <section>
            <h2>1. Who We Are and What This Policy Covers</h2>
            <p>
              Loraf Intelligence Private Limited (&quot;Loraf&quot;, &quot;we&quot;, &quot;us&quot;)
              builds automation, robotics, AI and software products. This Privacy Policy explains
              what personal data we collect, why we collect it, how we protect it, and the rights you
              have over it. It applies to our website (www.lorafintel.com) and to all our products
              and services (together, the &quot;Services&quot;).
            </p>
            <p>Products covered by this policy:</p>
            <ul>
              <li>
                <strong>
                  <Link to="/kalam">KALAM</Link>
                </strong>
                : a gym management application. KALAM is a product of Loraf Intelligence Private
                Limited. Details specific to KALAM are in Section 5.
              </li>
              <li>
                <strong>Social CRM</strong>: an application businesses use to manage their Instagram
                and WhatsApp messages, comments, contacts, leads, posts and campaigns. Details
                specific to it are in the{' '}
                <Link to="/socialcrm/privacy-policy">Social CRM Privacy Policy</Link>, which applies
                if it differs from this one.
              </li>
            </ul>
            <p>
              When we add a new product, we will list it here and explain anything specific to it, in
              a section of this policy or on its own page.
            </p>
            <ul>
              <li>
                <strong>Company:</strong> Loraf Intelligence Private Limited
              </li>
              <li>
                <strong>Registered address:</strong> 7, Muthaiah Pillai Layout, Udumalaipettai,
                Tiruppur 642126, Tamil Nadu, India
              </li>
              <li>
                <strong>Contact:</strong>{' '}
                <a href="mailto:info@lorafintel.com">info@lorafintel.com</a>
              </li>
            </ul>
            <p>
              By using our Services, you agree to this policy. If you do not agree, please do not use
              them.
            </p>
          </section>

          <section>
            <h2>2. Information We Collect</h2>
            <p>We collect only the personal data we need to provide our Services.</p>
            <ul>
              <li>
                <strong>Contact and enquiry details:</strong> your name, phone number, email address
                and message when you contact us about our Services.
              </li>
              <li>
                <strong>Account details:</strong> your name, phone number and email address when you
                or your organisation get a login to one of our products.
              </li>
              <li>
                <strong>Business records you add:</strong> information you or your staff enter into
                our products to run your business, which may include personal data about your own
                customers and staff. We process this data on your behalf.
              </li>
              <li>
                <strong>Technical data:</strong> basic logs (such as IP address, browser type, time
                of access and errors) that keep our Services secure and working. Where enabled, our
                website uses Google Analytics to count visits.
              </li>
            </ul>
            <p>
              We do not collect payment card or bank account numbers through our Services.
            </p>
          </section>

          <section>
            <h2>3. How We Use Information</h2>
            <ul>
              <li>To provide, run and support our Services, and to let you sign in.</li>
              <li>To answer your enquiries and send service notices about your account.</li>
              <li>To keep our Services secure and prevent misuse.</li>
              <li>To improve our Services using the technical data above.</li>
              <li>To meet legal obligations.</li>
            </ul>
            <p>We do not sell personal data, and we do not use it for advertising.</p>
          </section>

          <section>
            <h2>4. Data You Add About Other People</h2>
            <p>
              When a business uses our products, that business decides what data about its own
              customers and staff it enters, and why. For that data, the business is responsible for
              having a lawful reason and any consent needed, and we act on its instructions. We use
              that data only to provide the product to that business.
            </p>
          </section>

          <section id="kalam">
            <h2>5. KALAM (Gym Management Application)</h2>
            <p>
              KALAM is used by the owners and staff of gyms and fitness centres. Gym members do not
              sign in to KALAM. This section explains what is specific to KALAM.
            </p>
            <h3>5.1 What KALAM stores</h3>
            <ul>
              <li>
                <strong>Gym member records:</strong> name, gender, date of birth, phone, optional
                email, address, photo, emergency contacts, height, weight, blood group and health
                notes, membership plan, payments and receipts, and attendance. Blood group and health
                notes are kept for the member&apos;s safety during training.
              </li>
              <li>
                <strong>Walk-in enquiries:</strong> name, phone number, follow-up dates and notes.
              </li>
              <li>
                <strong>Staff records:</strong> name, phone number, email, role, branch, attendance,
                pay terms, payslips and, if the gym chooses, an ID proof.
              </li>
              <li>
                <strong>WhatsApp message records:</strong> the member&apos;s or enquirer&apos;s phone
                number, the text of each message sent from KALAM and of each reply sent to the
                gym&apos;s number, the time, and the delivery status (sent, delivered, read or
                failed).
              </li>
            </ul>
            <p>
              KALAM records only how a payment was made (cash, UPI, card or bank), never card or bank
              account numbers. Health notes, pay and ID proof are visible only to staff whose role
              allows it, and they are never sent over WhatsApp or shared with Meta.
            </p>

            <h3>5.2 WhatsApp messages</h3>
            <p>
              A gym can link its own WhatsApp Business account to KALAM. KALAM then sends that
              gym&apos;s members and walk-in enquiries messages about their own membership or
              enquiry: payment receipts, renewal reminders, monthly attendance summaries, walk-in
              follow-ups and replies to people who write to the gym. These messages are sent
              automatically or by the gym&apos;s staff, from the gym&apos;s own number, using
              message formats approved by Meta.
            </p>

            <h3>5.3 WhatsApp Embedded Signup and Meta</h3>
            <p>
              The gym links its WhatsApp Business account through WhatsApp Embedded Signup, a
              service of Meta Platforms. The gym signs in on Meta&apos;s own screens, under
              Meta&apos;s terms and privacy policy, and we never see the WhatsApp password.
            </p>
            <p>
              We receive from Meta only what is needed to run the linked account: the WhatsApp
              Business account and phone number identifiers, an access token to send messages on the
              gym&apos;s behalf, the delivery status of each message, and the replies people send to
              the gym&apos;s number. We use this data only to provide KALAM to that gym. Meta
              processes message content to deliver messages; see{' '}
              <a
                href="https://www.whatsapp.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp&apos;s Privacy Policy
              </a>
              .
            </p>
          </section>

          <section>
            <h2>6. Sharing and Disclosure</h2>
            <p>We share personal data only in these cases.</p>
            <ul>
              <li>
                <strong>Service providers:</strong> Amazon Web Services (hosting and database, India
                region) and email providers that help us run our Services, bound by confidentiality
                obligations.
              </li>
              <li>
                <strong>Meta Platforms (KALAM):</strong> to link a gym&apos;s WhatsApp Business
                account and deliver its messages.
              </li>
              <li>
                <strong>Meta Platforms (Social CRM):</strong> to connect a business&apos;s Instagram
                and WhatsApp accounts, deliver messages and replies, and publish posts.
              </li>
              <li>
                <strong>Legal requirements:</strong> where a court, government authority or law
                requires it, or to protect our rights and users&apos; safety.
              </li>
              <li>
                <strong>Business transfer:</strong> if Loraf is merged with or acquired by another
                company, data may transfer to it, and we will tell you first.
              </li>
            </ul>
            <p>We do not sell or rent personal data to anyone.</p>
          </section>

          <section id="data-deletion">
            <h2>7. Data Retention and Deletion</h2>
            <p>
              We keep personal data only as long as needed to provide our Services. After an account
              is closed or deletion is requested, we delete or anonymise the data within 30 days,
              unless the law requires us to keep it longer. To request deletion for any of our
              products, email <a href="mailto:info@lorafintel.com">info@lorafintel.com</a> and name
              the product (for example, &quot;Data deletion request: KALAM&quot; or
              &quot;Data deletion request: Social CRM&quot;). The step-by-step
              instructions are in{' '}
              <Link to="/data-retention-policy#delete-your-data">How to delete your data</Link>.
            </p>
          </section>

          <section>
            <h2>8. Data Security</h2>
            <p>
              We use reasonable safeguards to protect personal data, such as encrypted connections,
              access limited by role, and access to our systems limited to authorised staff. No
              system is completely secure, so we cannot guarantee absolute security. If a personal
              data breach affects you, we will notify you and the authorities as the law requires.
            </p>
          </section>

          <section>
            <h2>9. Your Rights</h2>
            <p>Under the Digital Personal Data Protection Act, 2023, you have the right to:</p>
            <ul>
              <li>Ask for a summary of the personal data we hold about you and how we use it.</li>
              <li>Ask us to correct, complete or update your data.</li>
              <li>Ask us to erase your data when it is no longer needed.</li>
              <li>
                Withdraw your consent at any time. Withdrawal does not affect processing done before
                it, and we may be unable to provide the Service afterwards.
              </li>
              <li>
                Nominate another person to exercise your rights if you die or become unable to do so.
              </li>
              <li>Complain to us about how your data is handled (see Section 12).</li>
            </ul>
            <p>
              Email <a href="mailto:info@lorafintel.com">info@lorafintel.com</a> to use any of these
              rights. If your data was added by a business that uses our products (for example, your
              gym), you can contact that business or us. We may need to verify your identity first,
              and we aim to respond within 30 days.
            </p>
          </section>

          <section>
            <h2>10. Children&apos;s Data</h2>
            <p>
              Our Services are for businesses and are not meant to be used by anyone under 18. A
              business may add records of members under 18 (for example, a gym member) only with a
              parent&apos;s or guardian&apos;s consent. If you believe we hold a child&apos;s data
              without that consent, email{' '}
              <a href="mailto:info@lorafintel.com">info@lorafintel.com</a> and we will delete it.
            </p>
          </section>

          <section>
            <h2>11. Changes to This Policy</h2>
            <p>
              We may update this policy, for example when we add a new product. We will post the new
              version here and change the effective date above. If a change is significant, we will
              also notify affected users by email. Continued use of our Services after an update
              means you accept it.
            </p>
          </section>

          <section>
            <h2>12. Grievance Officer and Contact</h2>
            <p>
              For questions, requests or complaints about your personal data, contact our Grievance
              Officer:
            </p>
            <ul>
              <li>
                <strong>Company:</strong> Loraf Intelligence Private Limited
              </li>
              <li>
                <strong>Address:</strong> 7, Muthaiah Pillai Layout, Udumalaipettai, Tiruppur 642126,
                Tamil Nadu, India
              </li>
              <li>
                <strong>Email:</strong>{' '}
                <a href="mailto:info@lorafintel.com">info@lorafintel.com</a>
              </li>
            </ul>
            <p>
              We aim to acknowledge complaints promptly and resolve them within 30 days. If you are
              not satisfied with our response, you may approach the Data Protection Board of India.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
