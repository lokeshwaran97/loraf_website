import type { KalamIconName } from '../components/KalamMocks'

export const KALAM_TAGLINE = 'Run your whole gym from one app'

export const KALAM_SUMMARY =
  'KALAM is a gym management app for owners and staff. Members, plans, fees, attendance, walk-ins, staff, payroll, expenses and finance live in one place. Your members get receipts, renewal reminders and attendance updates on WhatsApp, from your gym’s own number.'

export type KalamFixKind = 'renewals' | 'cash' | 'walkins' | 'payroll'

export const kalamFixes: { kind: KalamFixKind; title: string; text: string }[] = [
  {
    kind: 'renewals',
    title: 'No missed renewals',
    text: 'KALAM lists who has expired or ends soon, and reminds each member on WhatsApp.',
  },
  {
    kind: 'cash',
    title: 'Every rupee on record',
    text: 'Each payment gets a numbered receipt. Every correction keeps a reason, so the day’s cash adds up.',
  },
  {
    kind: 'walkins',
    title: 'More walk-ins join',
    text: 'Every enquiry gets a follow-up date and a WhatsApp follow-up, so no visitor is forgotten.',
  },
  {
    kind: 'payroll',
    title: 'Payroll in minutes',
    text: 'Salaries and commission are worked out at month end. Check, mark paid and lock the month.',
  },
]

export type KalamUseCaseId = 'members' | 'fees' | 'attendance' | 'walkins' | 'payroll' | 'finance'

export const kalamUseCases: { id: KalamUseCaseId; title: string; text: string; points: string[] }[] = [
  {
    id: 'members',
    title: 'Members and plans',
    text: 'Every member’s plan, payments and visits on one profile.',
    points: ['Sell, renew, hold or extend a plan', 'See who is active, expiring or expired'],
  },
  {
    id: 'fees',
    title: 'Fees and receipts',
    text: 'Collect by cash, UPI, card or bank transfer.',
    points: ['PDF receipt sent to the member on WhatsApp', 'Fees due list, most overdue first'],
  },
  {
    id: 'attendance',
    title: 'Attendance',
    text: 'Mark members and staff present with one tap.',
    points: ['Live count of present, absent and not marked', 'Monthly attendance sent to each member'],
  },
  {
    id: 'walkins',
    title: 'Walk-ins and enquiries',
    text: 'Turn visitors into members.',
    points: ['Follow-up dates with reminders', 'See how many walk-ins joined'],
  },
  {
    id: 'payroll',
    title: 'Staff and payroll',
    text: 'Roles, attendance and pay for every staff member.',
    points: ['Each person sees only what their role allows', 'Salaries and commission worked out each month'],
  },
  {
    id: 'finance',
    title: 'Expenses and finance',
    text: 'Know where every rupee goes.',
    points: ['Record rent, salaries, bills and more', 'Income, expenses and profit for each branch'],
  },
]

export const kalamMessages: { icon: KalamIconName; title: string; text: string }[] = [
  { icon: 'receipt', title: 'Payment receipts', text: 'The bill reaches the member as soon as they pay.' },
  { icon: 'bell', title: 'Renewal reminders', text: 'Sent before a plan ends, and again if it expires.' },
  { icon: 'calendar', title: 'Monthly attendance', text: 'Each member gets their own monthly summary.' },
  { icon: 'walkin', title: 'Walk-in follow-ups', text: 'Visitors hear from you on the date you set.' },
  { icon: 'chat', title: 'Member replies', text: 'Members reply on WhatsApp, and staff answer from KALAM.' },
]

export const kalamLinkSteps: { title: string; text: string }[] = [
  {
    title: 'Link your WhatsApp Business account',
    text: 'Sign in through Meta’s own secure window. KALAM never sees your WhatsApp password.',
  },
  {
    title: 'Messages go out on time',
    text: 'Receipts, reminders and updates are sent automatically, using message formats approved by Meta.',
  },
  {
    title: 'See what happened',
    text: 'Every message shows sent, delivered or read, and each member’s chat stays in one place.',
  },
]

export const kalamProtection: { title: string; text: string }[] = [
  {
    title: 'Only your staff see it',
    text: 'Each staff member sees only what their role and branch allow.',
  },
  {
    title: 'Kept safe',
    text: 'Data travels over encrypted connections and is stored on secure servers in India.',
  },
  {
    title: 'Never sold',
    text: 'We never sell member data or use it for advertising.',
  },
]
