import type { ReactElement } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import {
  AttendanceMock,
  DashboardMock,
  FeesMock,
  FinanceMock,
  FixPicture,
  KalamIcon,
  MembersMock,
  PayrollMock,
  WalkinsMock,
  WhatsAppMock,
} from '../components/KalamMocks'
import { Reveal } from '../components/Reveal'
import {
  KALAM_SUMMARY,
  KALAM_TAGLINE,
  kalamFixes,
  kalamLinkSteps,
  kalamMessages,
  kalamProtection,
  kalamUseCases,
  type KalamUseCaseId,
} from '../data/kalam'
import { SITE_NAME, SITE_URL } from '../data/nav'

const PAGE_URL = `${SITE_URL}/kalam`
const PAGE_TITLE = `KALAM: gym management app | ${SITE_NAME}`
const PAGE_DESCRIPTION =
  'KALAM by Loraf Intelligence is a gym management app: members, plans, fees, attendance, walk-ins, staff, payroll, expenses and finance, with WhatsApp receipts and reminders from the gym’s own number.'

const useCasePictures: Record<KalamUseCaseId, () => ReactElement> = {
  members: MembersMock,
  fees: FeesMock,
  attendance: AttendanceMock,
  walkins: WalkinsMock,
  payroll: PayrollMock,
  finance: FinanceMock,
}

export function KalamPage() {
  return (
    <>
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
      </Helmet>
      <Header />
      <main className="kalam">
        {/* Intro */}
        <section className="kalam-hero">
          <div className="container kalam-hero__inner">
            <div className="kalam-hero__copy">
              <p className="kalam-hero__crumb">
                <Link to="/">Home</Link> / KALAM
              </p>
              <img
                src="/assets/kalam-logo.svg"
                alt="KALAM"
                className="kalam-hero__logo"
                width={1542}
                height={520}
              />
              <h1 className="kalam-hero__title">{KALAM_TAGLINE}</h1>
              <p className="kalam-hero__text">{KALAM_SUMMARY}</p>
              <p className="kalam-hero__owner">
                KALAM is a product of <strong>Loraf Intelligence Private Limited</strong>, India.
              </p>
              <div className="kalam-hero__actions">
                <a href="/#contact" className="btn btn--primary kalam-btn">
                  Ask for a demo
                </a>
                <a href="#whatsapp" className="btn kalam-btn--ghost">
                  See WhatsApp messages
                </a>
              </div>
            </div>
            <div className="kalam-hero__media">
              <DashboardMock />
            </div>
          </div>
        </section>

        {/* Money that slips away, and the fix */}
        <section className="section kalam-fixes">
          <div className="container">
            <div className="section__header">
              <span className="section__tag kalam-tag">Why gyms choose KALAM</span>
              <h2 className="section__title">Stop losing money in small ways</h2>
              <p className="section__desc">
                Missed renewals, unrecorded cash and forgotten walk-ins add up. KALAM fixes each one.
              </p>
            </div>
            <div className="kalam-fixes__grid">
              {kalamFixes.map((item) => (
                <Reveal key={item.kind} as="article" className="kalam-fix">
                  <FixPicture kind={item.kind} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Main use cases */}
        <section className="section kalam-uses">
          <div className="container">
            <div className="section__header">
              <span className="section__tag kalam-tag">What it does</span>
              <h2 className="section__title">Everything your gym runs on</h2>
              <p className="section__desc">
                For owners, managers, trainers and front desk staff, on phone, tablet or computer.
              </p>
            </div>
            <div className="kalam-uses__grid">
              {kalamUseCases.map((item) => {
                const Picture = useCasePictures[item.id]
                return (
                  <Reveal key={item.id} as="article" className="kalam-use">
                    <div className="kalam-use__media">
                      <Picture />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <ul className="kalam-use__points">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* WhatsApp */}
        <section className="section kalam-wa" id="whatsapp">
          <div className="container">
            <div className="section__header">
              <span className="section__tag kalam-tag">WhatsApp built in</span>
              <h2 className="section__title">Your gym’s own WhatsApp, working for you</h2>
              <p className="section__desc">
                KALAM links your gym’s WhatsApp Business account. Messages go out from your own
                number, with your gym’s name, so members know who is writing.
              </p>
            </div>
            <div className="kalam-wa__inner">
              <div className="kalam-wa__copy">
                <ul className="kalam-msgs">
                  {kalamMessages.map((m) => (
                    <li key={m.title} className="kalam-msg-type">
                      <span className="kalam-msg-type__icon" aria-hidden="true">
                        <KalamIcon name={m.icon} />
                      </span>
                      <span>
                        <b>{m.title}</b>
                        <span>{m.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <ol className="kalam-steps">
                  {kalamLinkSteps.map((step, index) => (
                    <li key={step.title} className="kalam-step">
                      <span className="kalam-step__num" aria-hidden="true">
                        {index + 1}
                      </span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="kalam-wa__media">
                <WhatsAppMock />
              </div>
            </div>
          </div>
        </section>

        {/* Data protection */}
        <section className="section kalam-privacy">
          <div className="container kalam-privacy__inner">
            <span className="section__tag kalam-tag">Your members’ data</span>
            <h2 className="section__title">We protect your members’ data</h2>
            <div className="kalam-privacy__grid">
              {kalamProtection.map((p) => (
                <div key={p.title} className="kalam-privacy__item">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              ))}
              <div className="kalam-privacy__item">
                <h3>Deleted when you ask</h3>
                <p>
                  Email <a href="mailto:info@lorafintel.com">info@lorafintel.com</a> and we delete
                  it within 30 days.{' '}
                  <Link to="/data-retention-policy#delete-your-data">See the steps</Link>.
                </p>
              </div>
            </div>
            <p className="kalam-privacy__links">
              <Link to="/privacy-policy">Privacy Policy</Link>
              <span aria-hidden="true">·</span>
              <Link to="/terms-of-service">Terms of Service</Link>
              <span aria-hidden="true">·</span>
              <Link to="/data-retention-policy">Data Retention Policy</Link>
            </p>
          </div>
        </section>

        <section className="cta-banner kalam-cta">
          <div className="container cta-banner__inner">
            <h2>Run your gym with less paperwork</h2>
            <p>Tell us about your gym and we will set KALAM up for you.</p>
            <a href="/#contact" className="btn btn--white">
              Contact us
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
