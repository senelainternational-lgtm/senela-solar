import { banner } from '../data/banners';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { siteConfig } from '../data/siteConfig';
import '../styles/flipcrm.css';

const demoLink = siteConfig.phoneLink;

const plans = [
  { label: 'Monthly price', values: ['₹3,499', '₹8,999', '₹22,999'] },
  { label: '12 months (pay for 10)', values: ['₹34,990', '₹89,990', '₹2,29,990'] },
  { label: 'Employees', values: ['3', '10', '30'] },
  { label: 'AI replies per month', values: ['1,000', '5,000', '20,000'] },
  { label: 'Bulk messages per month', values: ['500', '2,000', '5,000'] },
  {
    label: 'Best for',
    values: [
      'Small teams starting out',
      'Growing sales and support teams',
      'Large teams and multi-branch businesses',
    ],
  },
];

const bundles = [
  { name: 'Starter + Calls', monthly: '₹6,499', minutes: '250', yearly: '₹64,990' },
  { name: 'Growth + Calls', monthly: '₹14,999', minutes: '600', yearly: '₹1,49,990' },
  { name: 'Pro + Calls', monthly: '₹34,999', minutes: '1,400', yearly: '₹3,49,990' },
];

const faqs = [
  {
    question: 'Do I need the WhatsApp Business API?',
    answer:
      'Yes. We help you connect your number to the official WhatsApp Business API, which FlipCRM is built on.',
  },
  {
    question: 'Can my whole team use one WhatsApp number?',
    answer:
      'Yes. Every plan includes 1 number that all your employees share through the inbox. Extra numbers cost ₹850 per month each.',
  },
  {
    question: 'What happens when the AI cannot answer?',
    answer:
      'The chat is handed to an employee with the full history and lead tags, so the customer does not repeat anything.',
  },
  {
    question: 'Are WhatsApp message charges included?',
    answer:
      'Plan limits cover FlipCRM features. WhatsApp conversation charges are set by Meta and billed at Meta’s rates.',
  },
  {
    question: 'How does the yearly plan work?',
    answer: 'Pay for 10 months and get 12. Monthly allowances reset each month.',
  },
  {
    question: 'Can I try it before I buy?',
    answer: 'Yes. Book a free demo and we will walk through FlipCRM with your use case.',
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="flipcrm-heading">
      {eyebrow && <p className="flipcrm-heading__eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function FeatureList({ items }) {
  return (
    <ul className="flipcrm-feature-list">
      {items.map((item) => (
        <li key={item}>
          <CheckCircle2 size={20} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function PricingTable({ headers, rows, caption }) {
  return (
    <div className="flipcrm-table-wrap" role="region" aria-label={caption} tabIndex="0">
      <table className="flipcrm-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {headers.map((header) => <th key={header} scope="col">{header}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => (
                index === 0
                  ? <th key={cell} scope="row">{cell}</th>
                  : <td key={`${row[0]}-${index}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function FlipCrmPage() {
  const planRows = plans.map((plan) => [plan.label, ...plan.values]);
  const bundleRows = bundles.map((bundle) => [
    bundle.name,
    bundle.monthly,
    bundle.minutes,
    bundle.yearly,
  ]);

  return (
    <div className="flipcrm">
      <Seo
        title="FlipCRM: WhatsApp CRM with AI Chatbot, Bulk Messaging and AI Calling"
        description="FlipCRM by Senela Digital manages WhatsApp leads, AI replies, bulk messages, AI calling and HR in one CRM. Plans from ₹3,499 a month. Book a free demo."
      />

      <section className="flipcrm-hero" style={{ '--hero-image': `url(${banner('crm-management')})` }}>
        <div className="container flipcrm-hero__inner">
          <nav className="flipcrm-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">CRM Management</span>
          </nav>
          <p className="flipcrm-hero__eyebrow">FlipCRM by Senela Digital</p>
          <h1>Turn every WhatsApp chat into a customer.</h1>
          <p className="flipcrm-hero__subtitle">
            FlipCRM by Senela Digital brings your WhatsApp leads, AI replies, bulk campaigns,
            AI calling and team management into one workspace.
          </p>
          <div className="flipcrm-hero__actions">
            <a href={demoLink} className="btn btn--primary btn--lg">
              Book a free demo <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#flipcrm-pricing" className="btn btn--ghost btn--lg">
              See plans and pricing
            </a>
          </div>
          <p className="flipcrm-hero__trust">
            Built on the official WhatsApp Business API. Made by Senela Digital, Chennai.
          </p>
        </div>
      </section>

      <section className="flipcrm-section" aria-labelledby="flipcrm-problems">
        <div className="container">
          <SectionHeading
            eyebrow="Why businesses lose leads on WhatsApp"
            title="Your best leads are already messaging you. Don’t let them go cold."
          />
          <div className="flipcrm-problems">
            <article>
              <h3>Chats live on personal phones.</h3>
              <p>When the person who answers is away, the customer waits and the lead goes elsewhere.</p>
            </article>
            <article>
              <h3>Nobody sees the full picture.</h3>
              <p>Who asked what, who replied, who needs a follow-up: it sits in scattered chats and spreadsheets.</p>
            </article>
            <article>
              <h3>Teams run on guesswork.</h3>
              <p>Attendance, daily tasks and performance are tracked in separate tools, if at all.</p>
            </article>
          </div>
          <p className="flipcrm-callout">FlipCRM puts all three problems in one place.</p>
        </div>
      </section>

      <section className="flipcrm-section flipcrm-section--tint" aria-labelledby="flipcrm-inbox">
        <div className="container">
          <SectionHeading
            eyebrow="WhatsApp lead management"
            title="Every WhatsApp lead in one shared inbox."
            description="FlipCRM connects to the WhatsApp Business API, so your whole team works from one inbox instead of one phone."
          />
          <div className="flipcrm-feature-grid flipcrm-feature-grid--four">
            <article><h3>Leads created automatically</h3><p>A new message becomes a lead with its full chat history attached.</p></article>
            <article><h3>AI lead categorization</h3><p>FlipCRM reads each conversation and tags the lead by experience, job preference and requirement, then places it in the right pipeline stage.</p></article>
            <article><h3>Assign and track</h3><p>Give each lead an owner, see its timeline, and never lose track of the next follow-up.</p></article>
            <article><h3>One view for the team</h3><p>Managers see who is handling what, without asking.</p></article>
          </div>
        </div>
      </section>

      <section className="flipcrm-section" aria-labelledby="flipcrm-chatbot">
        <div className="container">
          <SectionHeading
            eyebrow="AI chatbot and human handoff"
            title="Let AI answer first. Let your team take over when it matters."
          />
          <FeatureList items={[
            'Instant first replies. The AI answers common questions from your own FAQs and collects the details you need from each customer.',
            'Smart handoff. When a customer asks for a person, the AI is unsure, or the lead is high priority, the chat moves to one of your employees and the AI steps back.',
            'No repeating. Your employee sees the full conversation and lead tags, so the customer never has to start over.',
            'Agent assist. Employees can get suggested replies while they chat.',
          ]} />
        </div>
      </section>

      <section className="flipcrm-section flipcrm-section--tint" aria-labelledby="flipcrm-campaigns">
        <div className="container">
          <SectionHeading
            eyebrow="Bulk WhatsApp messaging"
            title="Reach hundreds of customers in a few clicks."
          />
          <FeatureList items={[
            'Campaigns with approved templates. Send offers, updates and reminders using WhatsApp-approved message templates.',
            'Send to the right people. Pick contacts by lead tag, category or stage instead of blasting everyone.',
            'Schedule and track. Plan campaigns ahead and see delivery results afterwards.',
            'Replies land in your inbox. When a customer responds, the conversation continues in the same shared inbox, with the AI or your team.',
          ]} />
        </div>
      </section>

      <section className="flipcrm-section" aria-labelledby="flipcrm-calling">
        <div className="container">
          <SectionHeading
            eyebrow="AI calling"
            title="An AI voice agent that calls your leads, so your team talks only to the interested ones."
          />
          <FeatureList items={[
            'Calls leads for you. The AI phones new enquiries, confirms their requirement and asks your qualifying questions.',
            'Results flow back into the CRM. Call outcome and notes are saved on the lead, and interested leads are tagged for your team to follow up.',
            'Pay for what you use. Calling is available as a CRM + AI Calling bundle with included minutes, and extra minutes are billed separately. Unanswered calls are not charged.',
            'Add it when you are ready. Start with the CRM alone and move to a bundle any time.',
          ]} />
        </div>
      </section>

      <section className="flipcrm-section flipcrm-section--tint" aria-labelledby="flipcrm-team">
        <div className="container">
          <SectionHeading
            eyebrow="HR portal, team performance and Super Admin dashboard"
            title="Manage your people in the same place you manage your leads."
          />
          <div className="flipcrm-feature-grid flipcrm-feature-grid--four">
            <article><h3>Attendance and login history</h3><p>Employees check in and out, and you see who logged in, when and for how long.</p></article>
            <article><h3>Daily tasks</h3><p>Assign tasks each day and track what is done, pending or overdue.</p></article>
            <article><h3>Performance tracking</h3><p>See how many leads each employee handled, replied to and converted.</p></article>
            <article><h3>Super Admin dashboard</h3><p>One screen for owners with leads, campaigns, calls, attendance and team output across the business.</p></article>
          </div>
        </div>
      </section>

      <section className="flipcrm-section" id="flipcrm-pricing" aria-labelledby="flipcrm-pricing-title">
        <div className="container">
          <SectionHeading
            eyebrow="Plans and pricing"
            title="Simple monthly plans. Pay for 10 months and get 12 on the yearly option."
            description="Prices are per month, excluding GST. Every plan includes 1 WhatsApp number, the shared inbox, lead tracking and the HR portal."
          />
          <PricingTable
            caption="FlipCRM plans and pricing"
            headers={['Plan', 'Starter', 'Growth', 'Pro']}
            rows={planRows}
          />
          <div className="flipcrm-plan-notes">
            <p><strong>Growth adds:</strong> AI lead categorization, AI-to-human handoff, tasks and performance tracking, and email and WhatsApp support.</p>
            <p><strong>Pro adds:</strong> the Super Admin dashboard and priority support.</p>
          </div>

          <h3 className="flipcrm-subheading">CRM + AI Calling bundles</h3>
          <PricingTable
            caption="CRM and AI Calling bundle prices"
            headers={['Bundle', 'Monthly price', 'Call minutes', '12 months (pay for 10)']}
            rows={bundleRows}
          />
          <p className="flipcrm-pricing-note">
            Each bundle keeps the employee, AI reply and bulk message limits of its base plan.
          </p>

          <h3 className="flipcrm-subheading">Add-ons</h3>
          <ul className="flipcrm-addons">
            <li><span>Extra WhatsApp number</span><strong>₹850 per month</strong></li>
            <li><span>Extra bulk messages</span><strong>₹1.10 each</strong></li>
            <li><span>Extra call minutes</span><strong>₹14 per minute</strong></li>
          </ul>
          <p className="flipcrm-pricing-note">
            WhatsApp’s own conversation charges are set by Meta and billed at Meta’s published rates.
          </p>
        </div>
      </section>

      <section className="flipcrm-section flipcrm-section--tint" aria-labelledby="flipcrm-steps">
        <div className="container">
          <SectionHeading eyebrow="How it works" title="Live in four steps." />
          <ol className="flipcrm-steps">
            <li><strong>Book a demo.</strong><span>We show FlipCRM with your own use case.</span></li>
            <li><strong>Connect your WhatsApp number.</strong><span>We link your number through the official WhatsApp Business API.</span></li>
            <li><strong>Set up your team and AI.</strong><span>Add employees, lead categories, FAQs and your AI reply rules.</span></li>
            <li><strong>Start converting.</strong><span>Leads arrive in the shared inbox, the AI replies, and your team takes over.</span></li>
          </ol>
          <h3 className="flipcrm-subheading">Who it is for</h3>
          <FeatureList items={[
            'Recruitment and staffing agencies handling candidate enquiries',
            'Real estate, education and coaching businesses with high enquiry volume',
            'Construction, solar and industrial suppliers following up on quotations',
            'Any sales or support team that works mainly on WhatsApp',
          ]} />
        </div>
      </section>

      <section className="flipcrm-section" aria-labelledby="flipcrm-faq">
        <div className="container flipcrm-faq">
          <SectionHeading eyebrow="FAQ" title="Common questions about FlipCRM." />
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="flipcrm-final">
        <div className="container">
          <p className="flipcrm-heading__eyebrow">FlipCRM by Senela Digital</p>
          <h2>Ready to stop losing WhatsApp leads?</h2>
          <p>Book a free FlipCRM demo and see your leads, AI replies, bulk campaigns, calling and team in one place.</p>
          <a href={demoLink} className="btn btn--primary btn--lg">
            Book a free demo <ArrowRight size={18} aria-hidden="true" />
          </a>
          <address className="flipcrm-contact">
            <a href={siteConfig.phoneLink}>{siteConfig.phone}</a>
            <span aria-hidden="true">·</span>
            <a href={siteConfig.emailLink}>{siteConfig.email}</a>
            <span aria-hidden="true">·</span>
            <Link to="/">Senela Digital website</Link>
          </address>
        </div>
      </section>
    </div>
  );
}
