// Pictures of KALAM screens for the website, built in HTML with sample data.
// All names and numbers are made-up examples. They animate in when scrolled into view.
import { useEffect, useRef, useState, type ReactNode } from 'react'

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [ready, setReady] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    setReady(true)
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const className = ready ? (inView ? 'km-ready km-in' : 'km-ready') : ''
  return { ref, inView, className }
}

function CountUp({ to, run, prefix = '', suffix = '' }: { to: number; run: boolean; prefix?: string; suffix?: string }) {
  const [value, setValue] = useState(to)
  const started = useRef(false)

  useEffect(() => {
    if (!run || started.current) return
    started.current = true
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const start = performance.now()
    const duration = 900
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    setValue(0)
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [run, to])

  return (
    <>
      {prefix}
      {value.toLocaleString('en-IN')}
      {suffix}
    </>
  )
}

function Window({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`km-window ${className}`}>
      <div className="km-window__bar">
        <span className="km-dot km-dot--r" />
        <span className="km-dot km-dot--y" />
        <span className="km-dot km-dot--g" />
        <span className="km-window__title">{title}</span>
      </div>
      <div className="km-window__body">{children}</div>
    </div>
  )
}

type Tone = 'green' | 'amber' | 'red' | 'grey' | 'purple' | 'blue'

function Chip({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`km-chip km-chip--${tone}`}>{children}</span>
}

function Initials({ name, tone = 'purple' }: { name: string; tone?: Tone }) {
  const letters = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
  return (
    <span className={`km-avatar km-avatar--${tone}`} aria-hidden="true">
      {letters}
    </span>
  )
}

function Ticks() {
  return (
    <svg className="km-ticks" viewBox="0 0 18 10" aria-label="Read">
      <path d="M1 5l3 3 6-7M7 8l1 1 6-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

/* ---------- Dashboard ---------- */

const money = [
  { m: 'Jul', income: 3.1, expense: 1.9 },
  { m: 'Aug', income: 3.4, expense: 2.0 },
  { m: 'Sep', income: 3.2, expense: 2.1 },
  { m: 'Oct', income: 3.8, expense: 2.0 },
  { m: 'Nov', income: 4.1, expense: 2.2 },
  { m: 'Dec', income: 4.4, expense: 2.3 },
]

export function DashboardMock({ compact = false }: { compact?: boolean }) {
  const { ref, inView, className } = useInView<HTMLDivElement>()
  const max = 4.5

  return (
    <div ref={ref} className={className}>
      <Window title="KALAM · Dashboard · FitZone Gym">
        <div className="km-tiles">
          <div className="km-tile">
            <span className="km-tile__label">Active members</span>
            <span className="km-tile__big">
              <CountUp to={248} run={inView} />
            </span>
            <Chip tone="green">of 310</Chip>
          </div>
          <div className="km-tile">
            <span className="km-tile__label">Present today</span>
            <span className="km-tile__big">
              <CountUp to={86} run={inView} />
            </span>
            <Chip tone="grey">of 142</Chip>
          </div>
          <div className="km-tile">
            <span className="km-tile__label">Fees due</span>
            <span className="km-tile__big">
              <CountUp to={14} run={inView} />
            </span>
            <Chip tone="red">9 expired</Chip>
          </div>
          <div className="km-tile">
            <span className="km-tile__label">Walk-ins to call</span>
            <span className="km-tile__big">
              <CountUp to={10} run={inView} />
            </span>
            <Chip tone="amber">7 overdue</Chip>
          </div>
        </div>

        <div className={`km-panels${compact ? ' km-panels--compact' : ''}`}>
          <div className="km-panel">
            <div className="km-panel__head">
              <b>Money</b>
              <span className="km-legend">
                <i className="km-key km-key--in" /> Income <i className="km-key km-key--out" /> Expenses
              </span>
            </div>
            <div className="km-chart" role="img" aria-label="Income and expenses by month, July to December, rising to 4.4 lakh income in December">
              {money.map((d) => (
                <div key={d.m} className="km-chart__col">
                  <div className="km-chart__bars">
                    <span className="km-bar km-bar--in" style={{ height: `${(d.income / max) * 100}%` }} />
                    <span className="km-bar km-bar--out" style={{ height: `${(d.expense / max) * 100}%` }} />
                  </div>
                  <span className="km-chart__label">{d.m}</span>
                </div>
              ))}
            </div>
            <div className="km-panel__foot">
              December: <b>₹4.4 L in</b> · ₹2.3 L out · <b className="km-green">₹2.1 L net</b>
            </div>
          </div>

          {compact ? null : (
            <div className="km-panel">
              <div className="km-panel__head">
                <b>Fees due: call first</b>
              </div>
              <ul className="km-list">
                <li>
                  <Initials name="Arun Mani" tone="red" />
                  <span className="km-list__main">
                    Arun Mani
                    <small>Gold · 3 months</small>
                  </span>
                  <Chip tone="red">Expired 5 days</Chip>
                </li>
                <li>
                  <Initials name="Priya Sundar" tone="amber" />
                  <span className="km-list__main">
                    Priya Sundar
                    <small>Silver · 1 month</small>
                  </span>
                  <Chip tone="amber">Ends today</Chip>
                </li>
                <li>
                  <Initials name="Karthik Raj" tone="amber" />
                  <span className="km-list__main">
                    Karthik Raj
                    <small>Gold · 6 months</small>
                  </span>
                  <Chip tone="amber">Ends in 2 days</Chip>
                </li>
              </ul>
              <div className="km-panel__foot km-wa-note">
                <span className="km-wa-dot" aria-hidden="true" /> WhatsApp reminders sent automatically
              </div>
            </div>
          )}
        </div>
      </Window>
    </div>
  )
}

/* ---------- Use case pictures ---------- */

export function MembersMock() {
  return (
    <Window title="Members">
      <ul className="km-list">
        <li>
          <Initials name="Ravi Kumar" />
          <span className="km-list__main">
            Ravi Kumar
            <small>Gold · 3 months · till 15 Mar</small>
          </span>
          <Chip tone="green">Active</Chip>
        </li>
        <li>
          <Initials name="Priya Sundar" />
          <span className="km-list__main">
            Priya Sundar
            <small>Silver · 1 month · ends today</small>
          </span>
          <Chip tone="amber">Expiring</Chip>
        </li>
        <li>
          <Initials name="Arun Mani" />
          <span className="km-list__main">
            Arun Mani
            <small>Gold · 3 months · ended 5 Dec</small>
          </span>
          <Chip tone="red">Expired</Chip>
        </li>
        <li>
          <Initials name="Divya Ramesh" />
          <span className="km-list__main">
            Divya Ramesh
            <small>Platinum · 12 months</small>
          </span>
          <Chip tone="blue">On hold</Chip>
        </li>
      </ul>
    </Window>
  )
}

export function FeesMock() {
  return (
    <Window title="Receipt">
      <div className="km-receipt">
        <div className="km-receipt__top">
          <span>
            <b>Receipt #1042</b>
            <small>10 Dec 2026 · UPI</small>
          </span>
          <Chip tone="green">Paid</Chip>
        </div>
        <div className="km-receipt__amount">₹4,500</div>
        <div className="km-receipt__rows">
          <span>Member</span>
          <b>Ravi Kumar</b>
          <span>Plan</span>
          <b>Gold · 3 months</b>
          <span>Valid</span>
          <b>16 Dec – 15 Mar</b>
        </div>
        <div className="km-wa-note">
          <span className="km-wa-dot" aria-hidden="true" /> PDF receipt sent on WhatsApp <Ticks />
        </div>
      </div>
    </Window>
  )
}

export function AttendanceMock() {
  const { ref, className } = useInView<HTMLDivElement>()
  const rows: { name: string; mark: 'P' | 'A' | '' }[] = [
    { name: 'Ravi Kumar', mark: 'P' },
    { name: 'Divya Ramesh', mark: 'P' },
    { name: 'Arun Mani', mark: 'A' },
    { name: 'Karthik Raj', mark: '' },
  ]
  return (
    <div ref={ref} className={className}>
      <Window title="Attendance · Thu 10 Dec · Morning">
        <div className="km-stack" role="img" aria-label="86 present, 12 absent, 44 not marked">
          <span className="km-stack__seg km-stack__seg--p" style={{ width: '60%' }} />
          <span className="km-stack__seg km-stack__seg--a" style={{ width: '9%' }} />
        </div>
        <div className="km-stack__legend">
          <span>
            <b className="km-green">86</b> present
          </span>
          <span>
            <b className="km-red">12</b> absent
          </span>
          <span>
            <b>44</b> not marked
          </span>
        </div>
        <ul className="km-list km-list--tight">
          {rows.map((r) => (
            <li key={r.name}>
              <Initials name={r.name} />
              <span className="km-list__main">{r.name}</span>
              <span className="km-marks">
                <span className={`km-mark${r.mark === 'P' ? ' km-mark--p' : ''}`}>Present</span>
                <span className={`km-mark${r.mark === 'A' ? ' km-mark--a' : ''}`}>Absent</span>
              </span>
            </li>
          ))}
        </ul>
      </Window>
    </div>
  )
}

export function WalkinsMock() {
  return (
    <Window title="Walk-ins">
      <div className="km-mini-stats">
        <span>
          <b>24</b> enquiries this month
        </span>
        <span>
          <b className="km-green">9</b> joined
        </span>
      </div>
      <ul className="km-list km-list--tight">
        <li>
          <Initials name="Meena Lakshmi" tone="amber" />
          <span className="km-list__main">
            Meena Lakshmi
            <small>Call · overdue 2 days</small>
          </span>
          <Chip tone="purple">Open</Chip>
        </li>
        <li>
          <Initials name="Suresh Vel" tone="amber" />
          <span className="km-list__main">
            Suresh Vel
            <small>Call · today</small>
          </span>
          <Chip tone="purple">Open</Chip>
        </li>
        <li>
          <Initials name="Nisha Prabhu" tone="green" />
          <span className="km-list__main">
            Nisha Prabhu
            <small>Joined · Gold 3 months</small>
          </span>
          <Chip tone="green">Converted</Chip>
        </li>
      </ul>
    </Window>
  )
}

export function PayrollMock() {
  return (
    <Window title="Payroll · November 2026">
      <ul className="km-list km-list--tight">
        <li>
          <Initials name="Anand Kumar" tone="blue" />
          <span className="km-list__main">
            Anand Kumar
            <small>Trainer · 26 of 26 days</small>
          </span>
          <span className="km-amount">₹18,000</span>
          <Chip tone="green">Paid</Chip>
        </li>
        <li>
          <Initials name="Lakshmi Devi" tone="blue" />
          <span className="km-list__main">
            Lakshmi Devi
            <small>Front desk · 25 of 26 days</small>
          </span>
          <span className="km-amount">₹14,500</span>
          <Chip tone="green">Paid</Chip>
        </li>
        <li>
          <Initials name="Vijay Shankar" tone="blue" />
          <span className="km-list__main">
            Vijay Shankar
            <small>Zumba · 12% commission</small>
          </span>
          <span className="km-amount">₹21,200</span>
          <Chip tone="amber">Draft</Chip>
        </li>
      </ul>
      <div className="km-total">
        <span>8 staff · total</span>
        <b>₹1,24,000</b>
      </div>
    </Window>
  )
}

export function FinanceMock() {
  const { ref, className } = useInView<HTMLDivElement>()
  const costs = [
    { label: 'Salaries', value: 124000 },
    { label: 'Rent', value: 60000 },
    { label: 'Electricity', value: 28000 },
    { label: 'Equipment', value: 18000 },
  ]
  return (
    <div ref={ref} className={className}>
      <Window title="Finance · December">
        <div className="km-money">
          <span>
            <small>Income</small>
            <b>₹4,40,000</b>
          </span>
          <span>
            <small>Expenses</small>
            <b>₹2,30,000</b>
          </span>
          <span>
            <small>Net</small>
            <b className="km-green">₹2,10,000</b>
          </span>
        </div>
        <ul className="km-hbars">
          {costs.map((c) => (
            <li key={c.label}>
              <span className="km-hbars__label">{c.label}</span>
              <span className="km-hbars__track">
                <span className="km-hbars__fill" style={{ width: `${(c.value / 124000) * 100}%` }} />
              </span>
              <span className="km-hbars__value">₹{c.value.toLocaleString('en-IN')}</span>
            </li>
          ))}
        </ul>
      </Window>
    </div>
  )
}

/* ---------- WhatsApp phone ---------- */

function Svg({ d, className = 'km-ico' }: { d: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const ICONS = {
  back: 'M15 18l-6-6 6-6',
  phone: 'M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  dots: 'M12 5h.01M12 12h.01M12 19h.01',
  emoji: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01',
  clip: 'M21 11.5l-8.6 8.6a5 5 0 0 1-7.1-7.1l8.6-8.6a3.4 3.4 0 0 1 4.8 4.8l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.9-7.9',
  camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  mic: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM6 11a6 6 0 0 0 12 0M12 17v4',
  reply: 'M10 8L5 12l5 4M5 12h9a5 5 0 0 1 5 5',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0',
  calendar: 'M4 6h16v14H4zM8 3v5M16 3v5M4 10h16M9 15l2 2 4-4',
  walkin: 'M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6',
  chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12zM8 11h8M8 14h5',
}

export type KalamIconName = keyof typeof ICONS

export function KalamIcon({ name }: { name: KalamIconName }) {
  return <Svg d={ICONS[name]} />
}

function Verified() {
  return (
    <svg className="km-verified" viewBox="0 0 24 24" aria-label="Verified business">
      <path
        d="M12 2l2.4 1.8 3-.2 1 2.8 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-1 2.8-3-.2L12 22l-2.4-1.8-3 .2-1-2.8-2.5-1.7.9-2.9-.9-2.9 2.5-1.7 1-2.8 3 .2z"
        fill="#25d366"
      />
      <path d="M8 12.2l2.6 2.6L16 9.4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Template({
  title,
  lines,
  time,
  file,
  buttons,
}: {
  title: string
  lines: ReactNode[]
  time: string
  file?: string
  buttons?: string[]
}) {
  return (
    <div className="km-tpl">
      {file ? (
        <div className="km-tpl__file">
          <span className="km-tpl__pdf">PDF</span>
          <span>
            <b>{file}</b>
            <small>1 page · PDF</small>
          </span>
        </div>
      ) : null}
      <div className="km-tpl__body">
        <b>{title}</b>
        {lines.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
        <small className="km-tpl__footer">FitZone Gym</small>
        <span className="km-msg__time">
          {time} <Ticks />
        </span>
      </div>
      {buttons?.map((b) => (
        <span key={b} className="km-tpl__btn">
          <Svg d={ICONS.reply} className="km-ico km-ico--sm" /> {b}
        </span>
      ))}
    </div>
  )
}

export function WhatsAppMock() {
  return (
    <div
      className="km-phone"
      role="img"
      aria-label="WhatsApp chat on a phone: FitZone Gym's business account sends automatic messages: a payment receipt with a PDF, a renewal reminder with quick reply buttons, and a monthly attendance summary. The member taps I'll renew."
    >
      <span className="km-phone__btn km-phone__btn--power" aria-hidden="true" />
      <span className="km-phone__btn km-phone__btn--vol" aria-hidden="true" />
      <div className="km-phone__screen">
        <div className="km-phone__status">
          <span>9:41</span>
          <span className="km-phone__island" aria-hidden="true" />
          <span className="km-phone__signal" aria-hidden="true">
            <i />
            <i />
            <i />
            <b />
          </span>
        </div>
        <div className="km-phone__head">
          <Svg d={ICONS.back} />
          <span className="km-phone__logo" aria-hidden="true">
            FZ
          </span>
          <span className="km-phone__name">
            <b>
              FitZone Gym <Verified />
            </b>
            <small>Business account</small>
          </span>
          <Svg d={ICONS.phone} />
          <Svg d={ICONS.dots} />
        </div>
        <div className="km-phone__chat">
          <span className="km-daychip">Yesterday</span>
          <Template
            title="Payment received"
            file="Receipt-1042.pdf"
            lines={[
              'Hi Ravi Kumar, thank you for your payment.',
              <>
                Amount: <b>₹4,500</b>
              </>,
              'Plan: Gold · 3 months',
              'Valid till: 15 Mar 2027',
            ]}
            time="10:02"
          />
          <span className="km-daychip">Today</span>
          <Template
            title="Membership renewal reminder"
            lines={[
              <>
                Hi Ravi Kumar, your Gold · 3 months plan ends on <b>15 Mar 2027</b>.
              </>,
              'Renew before it ends to keep training without a break.',
            ]}
            time="09:00"
            buttons={['I’ll renew', 'Call me']}
          />
          <div className="km-msg km-msg--in">
            I’ll renew
            <span className="km-msg__time">09:14</span>
          </div>
        </div>
        <div className="km-phone__input">
          <span className="km-phone__field">
            <Svg d={ICONS.emoji} />
            <span>Message</span>
            <Svg d={ICONS.clip} />
            <Svg d={ICONS.camera} />
          </span>
          <span className="km-phone__mic">
            <Svg d={ICONS.mic} />
          </span>
        </div>
        <span className="km-phone__home" aria-hidden="true" />
      </div>
    </div>
  )
}

/* ---------- Small pictures for the "money" cards ---------- */

export function FixPicture({ kind }: { kind: 'renewals' | 'cash' | 'walkins' | 'payroll' }) {
  if (kind === 'renewals') {
    return (
      <div className="km-fixpic">
        <span className="km-fixpic__row">
          <Initials name="Priya Sundar" tone="amber" /> Priya · <Chip tone="amber">Ends today</Chip>
        </span>
        <span className="km-wa-note">
          <span className="km-wa-dot" aria-hidden="true" /> Reminder sent <Ticks />
        </span>
      </div>
    )
  }
  if (kind === 'cash') {
    return (
      <div className="km-fixpic">
        <span className="km-fixpic__row">
          <b>Receipt #1042</b> · ₹4,500 · UPI
        </span>
        <span className="km-fixpic__row km-muted">
          Today: <b className="km-green">₹38,500</b> collected · 11 receipts
        </span>
      </div>
    )
  }
  if (kind === 'walkins') {
    return (
      <div className="km-fixpic">
        <span className="km-fixpic__row">
          <Initials name="Suresh Vel" tone="amber" /> Suresh · <Chip tone="amber">Call today</Chip>
        </span>
        <span className="km-fixpic__row km-muted">
          This month: <b className="km-green">9 of 24</b> joined
        </span>
      </div>
    )
  }
  return (
    <div className="km-fixpic">
      <span className="km-fixpic__row">
        <b>November payroll</b> · 8 staff
      </span>
      <span className="km-fixpic__row km-muted">
        <b>₹1,24,000</b> · <Chip tone="green">Ready to pay</Chip>
      </span>
    </div>
  )
}
