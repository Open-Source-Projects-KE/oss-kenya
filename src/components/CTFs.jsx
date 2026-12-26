import { useState } from 'react'

// Seed data for CTFs and Bug Bounties
const SEED_CTFS = [
  {
    name: "Mobile Sasa Bug Bounty",
    org: "Mobile Sasa",
    type: "Bug Bounty",
    status: "Ongoing",
    description: "Mobile Sasa's ongoing bug bounty program for reporting security vulnerabilities in their platform.",
    reward: "Varies by severity",
    scope: "Web, Mobile API",
    url: "https://mobilesasa.com/security"
  },
  {
    name: "Meta BUg Bounty",
    org: "Meta",
    type: "Ongoing",
    description: "Meta's ongoing bug bounty program for reporting valid security vulnerabilities across their products and family technogies.",
    scope: "Whatsapp, Workplace, Meta Quest, Ray-Ban Stories, Muse, Meta Ai and open source",
    url: "https://bugbounty.meta.com"
  },
  {
    name: "Kenya Cyber Security Challenge",
    org: "Communications Authority of Kenya",
    type: "CTF",
    status: "Annual",
    description: "National cybersecurity competition with CTF challenges covering web, crypto, forensics, and more.",
    reward: "Cash prizes and recognition",
    scope: "Multi-category",
    url: "https://ca.go.ke"
  },
  {
    name: "HackTheBox Kenya Events",
    org: "HackTheBox",
    type: "CTF",
    status: "Recurring",
    description: "Regular CTF events and university competitions hosted on HackTheBox platform for Kenyan participants.",
    reward: "Swag, rankings, job opportunities",
    scope: "Web, Pwn, Crypto, Reversing",
    url: "https://hackthebox.com"
  },
  {
    name: "AfricaHackOn CTF",
    org: "AfricaHackOn",
    type: "CTF",
    status: "Annual",
    description: "Kenya's premier cybersecurity conference featuring a competitive CTF with industry-relevant challenges.",
    reward: "Cash prizes, training vouchers",
    scope: "Multi-category",
    url: "https://africahackon.com"
  },
  {
    name: "Bugcrowd Platform",
    org: "Bugcrowd",
    type: "Bug Bounty Platform",
    status: "Ongoing",
    description: "Access hundreds of bug bounty programs from companies worldwide. Many Kenyan researchers participate actively.",
    reward: "Per-program bounties",
    scope: "Varies by program",
    url: "https://bugcrowd.com"
  },
  {
    name: "HackerOne Platform",
    org: "HackerOne",
    type: "Bug Bounty Platform",
    status: "Ongoing",
    description: "Leading bug bounty platform with programs from major tech companies. Strong Kenyan researcher community.",
    reward: "Per-program bounties",
    scope: "Varies by program",
    url: "https://hackerone.com"
  }
]

export default function CTFs({ ctfList = SEED_CTFS }) {
  const [filterType, setFilterType] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const types = ['all', ...new Set(ctfList.map(c => c.type))]
  const statuses = ['all', ...new Set(ctfList.map(c => c.status))]

  const filtered = ctfList.filter(c => {
    const typeMatch = filterType === 'all' || c.type === filterType
    const statusMatch = filterStatus === 'all' || c.status === filterStatus
    return typeMatch && statusMatch
  })

  return (
    <section id="ctfs">
      <h2>CTFs & Bug Bounties</h2>
      <p className="lede">Capture The Flag competitions and bug bounty programs open to Kenyan security researchers and students.</p>

      <div className="filters">
        <label className="filter-select">
          <span>Type:</span>
          <select value={filterType} onChange={e => setFilterType(e.target.value)}>
            {types.map(t => <option key={t} value={t}>{t === 'all' ? 'All Types' : t}</option>)}
          </select>
        </label>
        <label className="filter-select">
          <span>Status:</span>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            {statuses.map(s => <option key={s} value={s}>{s === 'all' ? 'All Status' : s}</option>)}
          </select>
        </label>
      </div>

      <div className="grid">
        {filtered.length ? filtered.map(c => (
          <article className="card" key={c.name}>
            <div className="card-header">
              <h3>{c.name}</h3>
              <span className={`tag ${c.type.toLowerCase().replace(' ', '-')}`}>{c.type}</span>
            </div>
            <div className="tags">
              <span className="tag status">{c.status}</span>
              <span className="tag org">{c.org}</span>
            </div>
            <p>{c.description}</p>
            <p><b>Reward:</b> {c.reward}<br /><b>Scope:</b> {c.scope}</p>
            <div className="links">
              <a href={c.url} target="_blank" rel="noopener noreferrer">Official site</a>
            </div>
          </article>
        )) : <div className="empty">No CTFs or bug bounties match your filters.</div>}
      </div>

      <p className="note">Program details change frequently. Always verify rules, scope, and rewards on the official site before participating.</p>
    </section>
  )
}