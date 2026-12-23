import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { SITE_LEGAL_NAME, SITE_NAME } from '../data/nav'

export function SocialCrmPrivacyPolicyPage() {
  return (
    <>
      <Helmet>
        <title>Social CRM Privacy Policy | {SITE_NAME}</title>
        <meta
          name="description"
          content="Privacy Policy for Social CRM by Loraf Intelligence Private Limited: what Instagram, WhatsApp and account data the app collects, how it is used, and how to delete it."
        />
        <link rel="canonical" href="https://www.lorafintel.com/socialcrm/privacy-policy" />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.lorafintel.com/socialcrm/privacy-policy" />
        <meta property="og:title" content="Social CRM Privacy Policy | Loraf Intelligence" />
      </Helmet>
      <Header />
      <main className="legal-page">
        <div className="container legal-page__inner">
          <p className="legal-page__crumb">
            <Link to="/">Home</Link> / Social CRM / Privacy Policy
          </p>
          <h1>Social CRM Privacy Policy</h1>
          <p className="legal-page__meta">
            {SITE_LEGAL_NAME} · Effective date: December 23, 2026
          </p>

          <section>
            <h2>1. Who We Are and What This Policy Covers</h2>
            <p>
              Social CRM is an application of Loraf Intelligence Private Limited (&quot;Loraf&quot;,
              &quot;we&quot;, &quot;us&quot;). Businesses use it to manage their Instagram and
              WhatsApp conversations, comments, contacts, leads, posts and campaigns in one place.
            </p>
            <p>
              This policy explains what personal data Social CRM collects, why, who receives it, and
              how to have it deleted. It covers two groups of people:
            </p>
            <ul>
              <li>
                <strong>Business users:</strong> the owners and team members who sign in to Social
                CRM.
              </li>
              <li>
                <strong>Customers of those businesses:</strong> people who message a business, comment
                on its Instagram posts, or receive its WhatsApp messages through Social CRM.
              </li>
            </ul>
            <p>
              Our website and other products are covered by our general{' '}
              <Link to="/privacy-policy">Privacy Policy</Link>. For Social CRM, this page applies if
              the two differ.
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
            <h2>2. Information We Collect</h2>
            <h3>2.1 From business users</h3>
            <ul>
              <li>
                <strong>Account details:</strong> username, email address or phone number, and
                password. We store the password only as a one-way hash.
              </li>
              <li>
                <strong>Team details:</strong> the workspace each person belongs to, their role, and a
                log of important actions, such as connecting an account or sending a broadcast.
              </li>
              <li>
                <strong>Business records:</strong> contacts, leads, notes, tasks, tags, posts,
                uploaded photos and videos, message templates and campaigns that the team adds.
              </li>
            </ul>

            <h3>2.2 From Meta, when a business connects Instagram or WhatsApp</h3>
            <ul>
              <li>
                <strong>Connection details:</strong> the Instagram account ID and username, or the
                WhatsApp Business account ID, phone number ID, phone number, business name and quality
                rating, together with an access token that lets Social CRM act for that account.
              </li>
              <li>
                <strong>Instagram messages and comments:</strong> the sender&apos;s Instagram ID, the
                message content, and the text and author of comments on the business&apos;s posts.
              </li>
              <li>
                <strong>WhatsApp messages:</strong> the sender&apos;s phone number or WhatsApp user ID,
                profile name, message content (including any location or contact card they share) and
                time. For photos, videos, audio and documents, we store a reference and fetch the file
                from Meta when a team member opens it.
              </li>
              <li>
                <strong>Message status:</strong> whether a message was sent, delivered, read or failed.
              </li>
              <li>
                <strong>Post performance:</strong> figures for the business&apos;s own Instagram posts,
                such as views, reach, likes and comments.
              </li>
              <li>
                <strong>WhatsApp templates:</strong> their content and Meta&apos;s review result.
              </li>
            </ul>
            <p>
              Businesses sign in on Meta&apos;s own screens. We never see their Facebook, Instagram or
              WhatsApp password.
            </p>

            <h3>2.3 Technical data</h3>
            <p>
              Our servers keep basic logs, such as IP address, time of access and errors. Social CRM
              uses your browser&apos;s storage to keep you signed in. The page for connecting WhatsApp
              loads Meta&apos;s login software, which may set Meta&apos;s own cookies.
            </p>
          </section>

          <section>
            <h2>3. How We Use Information</h2>
            <ul>
              <li>To let business users sign in and work with their team.</li>
              <li>To show a business its messages and comments, and send the replies it writes.</li>
              <li>To publish the Instagram posts and send the WhatsApp campaigns a business asks for.</li>
              <li>To organise contacts and leads, and show the business its results.</li>
              <li>To provide support, keep Social CRM secure, prevent misuse and fix errors.</li>
              <li>To meet legal obligations.</li>
            </ul>
            <p>
              We use data received from Meta only to provide Social CRM to the business that connected
              the account. We do not sell personal data, and we do not use it for advertising.
            </p>
          </section>

          <section>
            <h2>4. Customers of Businesses That Use Social CRM</h2>
            <p>
              Each business decides which customer data it keeps in Social CRM and whom it contacts.
              The business is responsible for having a lawful reason and any consent needed. We
              process that data on its behalf.
            </p>
            <p>
              WhatsApp campaigns go only to contacts the business has marked as opted in. To stop
              receiving them, reply <strong>STOP</strong> or <strong>UNSUBSCRIBE</strong> on WhatsApp,
              or ask the business.
            </p>
          </section>

          <section>
            <h2>5. Sharing and Disclosure</h2>
            <p>We share personal data only in these cases.</p>
            <ul>
              <li>
                <strong>The business you contacted:</strong> its team members can see your messages,
                comments and contact record in Social CRM.
              </li>
              <li>
                <strong>Meta Platforms:</strong> to connect accounts, deliver messages and replies,
                and publish posts. Meta handles this data under the{' '}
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
                </a>
                .
              </li>
              <li>
                <strong>Amazon Web Services:</strong> hosts the application, database and uploaded
                files in its India region.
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
            <p>
              Photos and videos uploaded for Instagram posts are stored at a public web address,
              because Instagram has to fetch them from there. Do not upload private files.
            </p>
          </section>

          <section>
            <h2>6. How Long We Keep Data</h2>
            <ul>
              <li>
                <strong>Access tokens:</strong> removed from the connected account&apos;s record as
                soon as the business disconnects Instagram or WhatsApp in Social CRM.
              </li>
              <li>
                <strong>Messages, contacts and other records:</strong> kept while the business&apos;s
                account is active, including after it disconnects Instagram or WhatsApp, so that it
                keeps its history.
              </li>
              <li>
                <strong>After account closure or a deletion request:</strong> deleted or anonymised
                within 30 days, unless the law requires us to keep the data longer.
              </li>
            </ul>
            <p>
              Our <Link to="/data-retention-policy">Data Retention Policy</Link> has more on logs,
              backups and legal holds.
            </p>
          </section>

          <section id="data-deletion">
            <h2>7. How to Delete Your Data</h2>
            <p>Business users and their customers can both ask us to delete their data:</p>
            <ol className="legal-page__steps">
              <li>
                Email <a href="mailto:info@lorafintel.com">info@lorafintel.com</a> with the subject{' '}
                <strong>&quot;Data deletion request: Social CRM&quot;</strong>.
              </li>
              <li>
                Tell us the email address, phone number or Instagram username the data is linked to. If
                you are a customer, also name the business you contacted.
              </li>
              <li>
                We reply within 7 days. We may ask you to prove the account or number is yours, so that
                nobody else can delete your data.
              </li>
              <li>
                We delete or anonymise the data within <strong>30 days</strong> of your request and
                email you when it is done.
              </li>
            </ol>
            <p>
              A business can disconnect Instagram or WhatsApp at any time on the Channels page in
              Social CRM. Disconnecting does not delete past messages; use the steps above for that. We
              cannot delete copies held by Meta or on another person&apos;s phone.
            </p>
          </section>

          <section>
            <h2>8. Data Security</h2>
            <p>
              Social CRM uses encrypted (HTTPS) connections, encrypts Meta access tokens before storing
              them, keeps each business&apos;s records separate, and limits sensitive actions by role.
              No system is completely secure, so we cannot guarantee absolute security. If a personal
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
                it, and we may be unable to provide Social CRM afterwards.
              </li>
              <li>
                Nominate another person to exercise your rights if you die or become unable to do so.
              </li>
              <li>Complain to us about how your data is handled (see Section 12).</li>
            </ul>
            <p>
              Email <a href="mailto:info@lorafintel.com">info@lorafintel.com</a> to use any of these
              rights. If a business holds your data in Social CRM, you can contact that business or us.
              We may need to verify your identity first, and we aim to respond within 30 days.
            </p>
          </section>

          <section>
            <h2>10. Children&apos;s Data</h2>
            <p>
              Social CRM is for businesses and is not meant to be used by anyone under 18. If you
              believe it holds a child&apos;s data without a parent&apos;s or guardian&apos;s consent,
              email <a href="mailto:info@lorafintel.com">info@lorafintel.com</a> and we will delete it.
            </p>
          </section>

          <section>
            <h2>11. Changes to This Policy</h2>
            <p>
              We may update this policy. We will post the new version here and change the effective date
              above. If a change is significant, we will also notify business users by email where we
              have their address.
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
              We aim to acknowledge complaints promptly and resolve them within 30 days. If you are not
              satisfied with our response, you may approach the Data Protection Board of India.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
