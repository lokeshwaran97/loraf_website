import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { SITE_LEGAL_NAME, SITE_NAME } from '../data/nav'

export function DataRetentionPolicyPage() {
  return (
    <>
      <Helmet>
        <title>Data Retention Policy | {SITE_NAME}</title>
        <meta
          name="description"
          content="Data Retention Policy of Loraf Intelligence Private Limited for our products and services, including KALAM and Social CRM: how long we keep personal data and how to request deletion."
        />
        <link rel="canonical" href="https://www.lorafintel.com/data-retention-policy" />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.lorafintel.com/data-retention-policy" />
        <meta property="og:title" content="Data Retention Policy | Loraf Intelligence" />
      </Helmet>
      <Header />
      <main className="legal-page">
        <div className="container legal-page__inner">
          <p className="legal-page__crumb">
            <Link to="/">Home</Link> / Data Retention Policy
          </p>
          <h1>Data Retention Policy</h1>
          <p className="legal-page__meta">
            {SITE_LEGAL_NAME} · Effective date: December 23, 2026
          </p>

          <section>
            <h2>1. Introduction</h2>
            <p>
              This Data Retention Policy explains how long Loraf Intelligence Private Limited
              (&quot;Loraf&quot;, &quot;we&quot;, &quot;us&quot;) keeps personal data across our
              website and all our products and services, and how to ask us to delete it. It should be
              read together with our <Link to="/privacy-policy">Privacy Policy</Link> and{' '}
              <Link to="/terms-of-service">Terms of Service</Link>.
            </p>
            <p>
              Products covered: <Link to="/kalam">KALAM</Link> (gym management application) and
              Social CRM (Instagram and WhatsApp management application; see its{' '}
              <Link to="/socialcrm/privacy-policy">Privacy Policy</Link>). When we add a product, we will add its data to the table in Section 3.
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
          </section>

          <section>
            <h2>2. Purpose of Retention</h2>
            <p>We keep personal data only as long as reasonably needed to:</p>
            <ul>
              <li>Provide and run our products and services.</li>
              <li>Keep your account working and answer support requests.</li>
              <li>Keep our services secure and prevent misuse.</li>
              <li>Meet legal, tax, regulatory or contract obligations.</li>
            </ul>
          </section>

          <section>
            <h2>3. Retention Periods</h2>
            <p>
              The table below shows how long we keep each kind of data. A longer period applies only
              where the law requires it or a dispute is ongoing.
            </p>
            <div className="pharm-table-wrap legal-page__table-wrap">
              <table className="legal-page__table">
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Examples</th>
                    <th>How long we keep it</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="legal-page__table-group">
                    <td colSpan={3}>All products and our website</td>
                  </tr>
                  <tr>
                    <td>Enquiries and support</td>
                    <td>Emails, calls and support requests</td>
                    <td>Until the request is resolved, then up to 2 years for our records</td>
                  </tr>
                  <tr>
                    <td>Account details</td>
                    <td>Name, phone number, email, role</td>
                    <td>While the account is active; deleted within 30 days of closure or a deletion request</td>
                  </tr>
                  <tr>
                    <td>Technical logs</td>
                    <td>IP address, browser, time of access, errors</td>
                    <td>Up to 90 days, unless needed to investigate a security issue</td>
                  </tr>
                  <tr className="legal-page__table-group">
                    <td colSpan={3}>KALAM (gym management application)</td>
                  </tr>
                  <tr>
                    <td>Gym member records</td>
                    <td>Contact details, date of birth, health notes, plan, payments and receipts, attendance</td>
                    <td>While the gym&apos;s account is active; deleted within 30 days of closure or a deletion request</td>
                  </tr>
                  <tr>
                    <td>Walk-in enquiries</td>
                    <td>Name, phone number, follow-up dates and notes</td>
                    <td>While the gym&apos;s account is active; deleted within 30 days of closure or a deletion request</td>
                  </tr>
                  <tr>
                    <td>Staff and payslip records</td>
                    <td>Name, phone number, pay terms, payslips, ID proof</td>
                    <td>While the gym&apos;s account is active, or longer only where tax or labour law requires; then deleted within 30 days</td>
                  </tr>
                  <tr>
                    <td>WhatsApp connection details</td>
                    <td>WhatsApp Business account and phone number identifiers, access token from Meta</td>
                    <td>While the gym&apos;s WhatsApp account stays linked; removed within 30 days of unlinking or account closure</td>
                  </tr>
                  <tr>
                    <td>WhatsApp message records</td>
                    <td>Phone number, message text, replies, time, delivery status (sent, delivered, read, failed)</td>
                    <td>While the gym&apos;s account is active; deleted within 30 days of closure or a deletion request</td>
                  </tr>
                  <tr className="legal-page__table-group">
                    <td colSpan={3}>Social CRM (Instagram and WhatsApp management application)</td>
                  </tr>
                  <tr>
                    <td>Instagram and WhatsApp access tokens</td>
                    <td>Tokens from Meta that let Social CRM act for the connected account</td>
                    <td>While the account stays connected; removed from its record as soon as the business disconnects it</td>
                  </tr>
                  <tr>
                    <td>Connected account details</td>
                    <td>Instagram account ID and username, WhatsApp Business account and phone number identifiers</td>
                    <td>While the business&apos;s account is active, including after it disconnects Instagram or WhatsApp; deleted within 30 days of closure or a deletion request</td>
                  </tr>
                  <tr>
                    <td>Messages and comments</td>
                    <td>Instagram and WhatsApp messages, Instagram comments, sender&apos;s ID, phone number or name, time, delivery status</td>
                    <td>While the business&apos;s account is active, including after it disconnects Instagram or WhatsApp; deleted within 30 days of closure or a deletion request</td>
                  </tr>
                  <tr>
                    <td>Contacts, leads and team records</td>
                    <td>Contact details, opt-in status, leads, notes, tasks, tags, log of team actions</td>
                    <td>While the business&apos;s account is active; deleted within 30 days of closure or a deletion request</td>
                  </tr>
                  <tr>
                    <td>Posts and campaigns</td>
                    <td>Posts, uploaded photos and videos, post performance, message templates, broadcasts and their recipients</td>
                    <td>While the business&apos;s account is active; deleted within 30 days of closure or a deletion request</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="delete-your-data">
            <h2>4. How to Delete Your Data</h2>
            <p>
              Anyone whose data we hold can ask us to delete it, for any of our products. For KALAM,
              that includes a gym owner, a gym&apos;s staff member, and a gym member or walk-in
              visitor who received WhatsApp messages from a gym through KALAM. For Social CRM, that
              includes a business&apos;s team members and anyone who messaged the business, commented
              on its Instagram posts or received its WhatsApp messages.
            </p>
            <ol className="legal-page__steps">
              <li>
                Email <a href="mailto:info@lorafintel.com">info@lorafintel.com</a> with the subject{' '}
                <strong>&quot;Data deletion request&quot;</strong> and the product name (for
                example, &quot;Data deletion request: KALAM&quot; or &quot;Data deletion request:
                Social CRM&quot;).
              </li>
              <li>
                Tell us the phone number, email address or Instagram username the data is linked to,
                and the name of the gym (for KALAM) or business (for Social CRM). Say whether you want all of it deleted or only part (for example,
                only WhatsApp messages).
              </li>
              <li>
                We reply within 7 days to confirm we have your request. We may ask you to prove the
                phone number, email or Instagram account is yours, so that nobody else can delete your data.
              </li>
              <li>
                We delete or anonymise the data within <strong>30 days</strong> of your request and
                email you when it is done.
              </li>
            </ol>
            <p>
              A business that closes its account with us, or a gym that unlinks its WhatsApp
              Business account from KALAM, or a business that disconnects Instagram or WhatsApp from
              Social CRM, can ask us to delete all of its data in the same way. We
              keep data longer only where the law requires it (for example, tax records), to resolve
              a dispute, or to enforce our agreements, and only for as long as needed.
            </p>
            <p>
              WhatsApp messages already delivered stay on the recipient&apos;s phone, and Meta keeps
              its own copies under its own policies (see Section 6). We cannot delete those.
            </p>
          </section>
          <section>
            <h2>5. Anonymisation and Backups</h2>
            <p>
              Where full deletion is not immediately practical (for example, in encrypted backups),
              we may anonymise data so it can no longer reasonably identify you. Backup copies are
              overwritten or purged on a rolling schedule and are not used for active processing
              once deletion has been requested.
            </p>
          </section>

          <section>
            <h2>6. Third-Party Retention (Meta)</h2>
            <p>
              KALAM&apos;s WhatsApp messages, and Social CRM&apos;s WhatsApp and Instagram messages and
              posts, are delivered by Meta Platforms. Meta may retain this content and related data
              under its own policies. Please review the{' '}
              <a
                href="https://www.facebook.com/privacy/policy/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Meta Privacy Policy
              </a>{' '}
              and{' '}
              <a
                href="https://www.whatsapp.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp&apos;s Privacy Policy
              </a>{' '}
              for how Meta handles retention. This policy covers only data held by Loraf.
            </p>
          </section>

          <section>
            <h2>7. Legal Holds</h2>
            <p>
              If we receive a lawful request, court order, or need to preserve data for an
              investigation or legal claim, we may retain relevant information beyond the periods
              above until the matter is resolved.
            </p>
          </section>

          <section>
            <h2>8. Changes to This Policy</h2>
            <p>
              We may update this Data Retention Policy from time to time. When we do, we will post
              the new version on our website and update the effective date. If a change is
              significant, we will also notify you by email where appropriate. Continued use of the
              application after an update means you accept the revised policy.
            </p>
          </section>

          <section>
            <h2>9. Contact</h2>
            <p>
              For questions about retention or to request deletion of your personal data, contact:
            </p>
            <p>
              <strong>Loraf Intelligence Private Limited</strong>
              <br />
              7, Muthaiah Pillai Layout, Udumalaipettai, Tiruppur 642126, Tamil Nadu, India
              <br />
              <strong>Email:</strong>{' '}
              <a href="mailto:info@lorafintel.com">info@lorafintel.com</a>
            </p>
            <p>
              Related documents:{' '}
              <Link to="/privacy-policy">Privacy Policy</Link> ·{' '}
              <Link to="/terms-of-service">Terms of Service</Link>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
