import { useEffect, useRef, useState } from 'react';

const PAGES = {
  HOME: 'home',
  FEED: 'feed',
  COMPANIES: 'companies',
  COMPANY_GOOGLE: 'company-google',
  OPPORTUNITIES: 'opportunities',
  COMP: 'comp'
};

function Sidebar({ currentPage, onNavigate }) {
  const mainNavItems = [
    { id: PAGES.HOME, icon: '🏠', label: 'Home' },
    { id: PAGES.FEED, icon: '📡', label: 'Feed', badge: '24' },
    { id: PAGES.COMPANIES, icon: '🏢', label: 'Companies' },
    { id: PAGES.OPPORTUNITIES, icon: '💼', label: 'Opportunities' }
  ];

  const insightItems = [
    { id: PAGES.COMP, icon: '💰', label: 'Compensation' },
    { id: 'resources', icon: '📚', label: 'Resources' },
    { id: 'referrals', icon: '🤝', label: 'Referrals' }
  ];

  const youItems = [
    { id: 'applications', icon: '🎯', label: 'My Applications' },
    { id: 'saved', icon: '⭐', label: 'Saved' },
    { id: 'resume', icon: '📄', label: 'Resume Check' }
  ];

  const effectivePage =
    currentPage === PAGES.COMPANY_GOOGLE ? PAGES.COMPANIES : currentPage;

  return (
    <nav className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">
          <div className="logo-icon">IQ</div>
          <div className="logo-text">InterviewIQ</div>
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-label">Main</div>
        {mainNavItems.map(item => (
          <div
            key={item.id}
            className={
              'nav-item' + (effectivePage === item.id ? ' active' : '')
            }
            onClick={() => onNavigate(item.id)}
          >
            <span className="icon">{item.icon}</span>
            {item.label}
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </div>
        ))}
      </div>

      <div className="sidebar-section">
        <div className="sidebar-label">Insights</div>
        {insightItems.map(item => (
          <div
            key={item.id}
            className={
              'nav-item' + (effectivePage === item.id ? ' active' : '')
            }
            onClick={() =>
              item.id === PAGES.COMP ? onNavigate(PAGES.COMP) : null
            }
          >
            <span className="icon">{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>

      <div className="sidebar-section">
        <div className="sidebar-label">You</div>
        {youItems.map(item => (
          <div key={item.id} className="nav-item">
            <span className="icon">{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>

      <div className="sidebar-bottom">
        <div className="user-card">
          <div className="user-avatar">GH</div>
          <div className="user-info">
            <div className="user-name">Germain H.</div>
            <div className="user-school">Swarthmore · CS '26</div>
          </div>
          <span style={{ color: 'var(--text3)', fontSize: 12 }}>⚙️</span>
        </div>
      </div>
    </nav>
  );
}

function Topbar({ onShareClick }) {
  return (
    <div className="topbar">
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          type="text"
          placeholder="Search companies, experiences, questions..."
        />
      </div>
      <div className="topbar-right">
        <button className="top-btn ghost">🔔</button>
        <button className="top-btn primary" onClick={onShareClick}>
          + Share Experience
        </button>
      </div>
    </div>
  );
}

function HomePage({ onNavigateFeed }) {
  useEffect(() => {
    const cards = document.querySelectorAll('.stat-card, .feed-card, .company-card');
    cards.forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(12px)';
      setTimeout(() => {
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, i * 60);
    });
  }, []);

  return (
    <div className="page active">
      <div style={{ padding: 0 }}>
        <div className="invite-banner">
          <div className="invite-icon">🚀</div>
          <div>
            <div className="invite-title">
              Unlock full access — invite 5 friends
            </div>
            <div className="invite-sub">
              You&apos;ve invited 2 friends. 3 more to unlock premium features
              for free.
            </div>
          </div>
          <div className="invite-progress">
            <div className="invite-dot filled">✓</div>
            <div className="invite-dot filled">✓</div>
            <div className="invite-dot">3</div>
            <div className="invite-dot">4</div>
            <div className="invite-dot">5</div>
            <button
              className="top-btn primary"
              style={{ marginLeft: 10, whiteSpace: 'nowrap' }}
            >
              Invite Friends
            </button>
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-label">Total Posts</div>
            <div className="stat-value">
              42,819 <span>experiences</span>
            </div>
            <div className="stat-change">↑ 1,240 this week</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Companies Tracked</div>
            <div className="stat-value">
              890 <span>companies</span>
            </div>
            <div className="stat-change">↑ 12 added today</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Avg Intern Pay</div>
            <div className="stat-value">
              $47 <span>/hr</span>
            </div>
            <div className="stat-change">↑ $2.40 from last year</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Active Students</div>
            <div className="stat-value">
              28.4K <span>members</span>
            </div>
            <div className="stat-change">↑ 840 this week</div>
          </div>
        </div>

        <div className="two-col">
          <div>
            <div className="section-header">
              <div className="section-title">🔥 Trending Experiences</div>
              <button
                className="section-link"
                type="button"
                onClick={onNavigateFeed}
              >
                View all →
              </button>
            </div>

            <div className="feed-card">
              <div className="feed-card-top">
                <div className="feed-avatar" style={{ background: 'linear-gradient(135deg,#6c63ff,#a78bfa)' }}>JS</div>
                <div className="feed-meta">
                  <div className="feed-name">Jordan S. <span style={{ color: 'var(--text3)', fontWeight: 400 }}> · MIT · CS &apos;25</span></div>
                  <div className="feed-detail">Software Engineer Intern → Google</div>
                </div>
                <div className="feed-time">2h ago</div>
              </div>
              <div className="outcome-strip outcome-offer">🎉 Received Offer — $55/hr + $10K housing + $5K relocation</div>
              <div className="feed-body">
                Just finished the <strong>Google L3 intern loop</strong> — 3 coding rounds + 1 Googleyness. Final round had a hard DP problem (similar to LC 312) and a medium graph. Total process was ~6 weeks from OA to offer. <strong>Key tip:</strong> practice STAR format hard, they weigh behavioral a lot more than expected.
              </div>
              <div className="tag-row">
                <span className="tag tag-company">Google</span>
                <span className="tag tag-offer">Offer</span>
                <span className="tag tag-round">SWE Intern</span>
                <span className="tag tag-topic">Dynamic Programming</span>
                <span className="tag tag-topic">System Design</span>
              </div>
              <div className="feed-actions">
                <span className="feed-action liked">❤️ 284</span>
                <span className="feed-action">💬 47 comments</span>
                <span className="feed-action">🔖 Save</span>
                <span className="feed-action">↗ Share</span>
              </div>
            </div>

            <div className="feed-card">
              <div className="feed-card-top">
                <div className="feed-avatar" style={{ background: 'linear-gradient(135deg,#f87171,#fb923c)' }}>MK</div>
                <div className="feed-meta">
                  <div className="feed-name">Maya K. <span style={{ color: 'var(--text3)', fontWeight: 400 }}> · Stanford · CS &apos;26</span></div>
                  <div className="feed-detail">SWE Intern → Meta</div>
                </div>
                <div className="feed-time">5h ago</div>
              </div>
              <div className="outcome-strip outcome-rej">😔 Rejected after final round — virtual onsite</div>
              <div className="feed-body">
                Meta virtual onsite done. 2 coding problems — one was variations of LC 146 (LRU Cache) with a twist, the other was a harder tree problem. Behavioral was about a time you disagreed with a team decision. <strong>I think I was too slow on problem 2.</strong> Good luck to others still in process!
              </div>
              <div className="tag-row">
                <span className="tag tag-company">Meta</span>
                <span className="tag tag-rej">Rejected</span>
                <span className="tag tag-round">Final Round</span>
                <span className="tag tag-topic">LRU Cache</span>
                <span className="tag tag-topic">Trees</span>
              </div>
              <div className="feed-actions">
                <span className="feed-action">❤️ 189</span>
                <span className="feed-action">💬 63 comments</span>
                <span className="feed-action">🔖 Save</span>
                <span className="feed-action">↗ Share</span>
              </div>
            </div>

            <div className="feed-card">
              <div className="feed-card-top">
                <div className="feed-avatar" style={{ background: 'linear-gradient(135deg,#34d399,#38bdf8)' }}>AR</div>
                <div className="feed-meta">
                  <div className="feed-name">Alex R. <span style={{ color: 'var(--text3)', fontWeight: 400 }}> · Carnegie Mellon · CS &apos;25</span></div>
                  <div className="feed-detail">Quant Intern → Jane Street</div>
                </div>
                <div className="feed-time">8h ago</div>
              </div>
              <div className="outcome-strip outcome-progress">⏳ In Process — waiting after superday</div>
              <div className="feed-body">
                Jane Street superday done. <strong>5 rounds:</strong> mental math warm-up, probability theory deep dive, trading game simulation, market making problem, and a final interview with a partner. Way harder than I expected. The trading game had poker-like mechanics — reading opponents matters. Anyone else still waiting for results?
              </div>
              <div className="tag-row">
                <span className="tag tag-company">Jane Street</span>
                <span className="tag tag-oa">In Process</span>
                <span className="tag tag-round">Superday</span>
                <span className="tag tag-topic">Probability</span>
                <span className="tag tag-topic">Market Making</span>
              </div>
              <div className="feed-actions">
                <span className="feed-action">❤️ 312</span>
                <span className="feed-action">💬 91 comments</span>
                <span className="feed-action">🔖 Save</span>
                <span className="feed-action">↗ Share</span>
              </div>
            </div>
          </div>

          <div className="right-panel">
            <div className="panel-card">
              <div className="section-title" style={{ marginBottom: 14 }}>🔥 Hot Right Now</div>
              <div className="trending-item">
                <span className="trending-rank">1</span>
                <span className="trending-logo">🔵</span>
                <div style={{ flex: 1 }}><div className="trending-name">Google</div><div className="trending-count">OAs out for Summer &apos;26</div></div>
                <span className="trending-hot">🔥 842 posts</span>
              </div>
              <div className="trending-item">
                <span className="trending-rank">2</span>
                <span className="trending-logo">🟠</span>
                <div style={{ flex: 1 }}><div className="trending-name">Amazon</div><div className="trending-count">Final rounds going out</div></div>
                <span className="trending-hot">🔥 614 posts</span>
              </div>
              <div className="trending-item">
                <span className="trending-rank">3</span>
                <span className="trending-logo">🔴</span>
                <div style={{ flex: 1 }}><div className="trending-name">Netflix</div><div className="trending-count">Offers extended this week</div></div>
                <span className="trending-hot">391 posts</span>
              </div>
              <div className="trending-item">
                <span className="trending-rank">4</span>
                <span className="trending-logo">🟣</span>
                <div style={{ flex: 1 }}><div className="trending-name">Stripe</div><div className="trending-count">Application deadline soon</div></div>
                <span className="trending-hot">287 posts</span>
              </div>
              <div className="trending-item">
                <span className="trending-rank">5</span>
                <span className="trending-logo">🟤</span>
                <div style={{ flex: 1 }}><div className="trending-name">Jane Street</div><div className="trending-count">Superdays happening now</div></div>
                <span className="trending-hot">241 posts</span>
              </div>
            </div>

            <div className="panel-card">
              <div className="section-title" style={{ marginBottom: 14 }}>⏰ Deadlines Soon</div>
              <div className="upcoming-item">
                <div className="upcoming-company"><span>🟢</span> Stripe <span className="deadline-badge deadline-urgent">2 days</span></div>
                <div className="upcoming-role">Software Engineer Intern · San Francisco</div>
              </div>
              <div className="upcoming-item">
                <div className="upcoming-company"><span>🔵</span> Airbnb <span className="deadline-badge deadline-soon">5 days</span></div>
                <div className="upcoming-role">Frontend Engineer Intern · Remote</div>
              </div>
              <div className="upcoming-item">
                <div className="upcoming-company"><span>🟡</span> Figma <span className="deadline-badge deadline-soon">8 days</span></div>
                <div className="upcoming-role">Product Design Intern · NYC</div>
              </div>
              <div className="upcoming-item">
                <div className="upcoming-company"><span>⚫</span> OpenAI <span className="deadline-badge deadline-soon">10 days</span></div>
                <div className="upcoming-role">Research Intern · San Francisco</div>
              </div>
            </div>

            <div className="panel-card">
              <div className="section-title" style={{ marginBottom: 14 }}>📊 Offer Stats This Week</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { name: 'Google', pay: '$55/hr', width: '100%', cls: 'percent-fill-green' },
                  { name: 'Meta', pay: '$52/hr', width: '94%', cls: 'percent-fill-green' },
                  { name: 'Amazon', pay: '$48/hr', width: '87%', cls: 'percent-fill-purple' },
                  { name: 'Microsoft', pay: '$46/hr', width: '83%', cls: 'percent-fill-purple' },
                  { name: 'Stripe', pay: '$60/hr', width: '109%', cls: 'percent-fill-yellow' },
                ].map(item => (
                  <div key={item.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                      <span style={{ color: 'var(--text2)' }}>{item.name}</span>
                      <span style={{ color: 'var(--green)', fontFamily: "'JetBrains Mono',monospace" }}>{item.pay}</span>
                    </div>
                    <div className="percent-bar">
                      <div className={item.cls} style={{ width: item.width }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeedPage() {
  const [selectedTag, setSelectedTag] = useState('OA');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const tagButtons = [
    { id: 'OA', label: '📅 OA Received' },
    { id: 'Interview', label: '🎤 Interview' },
    { id: 'Offer', label: '🎉 Offer' },
    { id: 'Rejection', label: '😔 Rejection' },
    { id: 'Question', label: '❓ Question' }
  ];

  const filters = ['All', 'Offers 🎉', 'Rejections 😔', 'OA / Phone Screen', 'Final Rounds', 'Questions ❓'];

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <div className="page-title">📡 Recruiting Feed</div>
          <div className="page-sub">Real experiences from real CS students — updated in real time</div>
        </div>
      </div>

      <div className="compose-box">
        <div className="compose-top">
          <div className="user-avatar" style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg,var(--accent),var(--accent3))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'white', flexShrink: 0, fontSize: 13 }}>GH</div>
          <textarea className="compose-input" placeholder="Share your interview experience, OA results, or ask a question... Be specific — details help everyone 🎯" />
        </div>
        <div className="compose-bottom">
          {tagButtons.map(tag => (
            <button key={tag.id} type="button" className={'compose-tag-btn' + (selectedTag === tag.id ? ' selected' : '')} onClick={() => setSelectedTag(tag.id)}>{tag.label}</button>
          ))}
          <button className="top-btn primary" style={{ marginLeft: 'auto', padding: '7px 18px' }}>Post</button>
        </div>
      </div>

      <div className="filter-row">
        {filters.map(label => (
          <button key={label} type="button" className={'filter-btn' + (selectedFilter === label ? ' active' : '')} onClick={() => setSelectedFilter(label)}>{label}</button>
        ))}
        <button type="button" className="filter-btn" style={{ marginLeft: 'auto' }}>🎓 My School Only</button>
      </div>

      <div className="two-col">
        <div>
          <div className="feed-card">
            <div className="feed-card-top">
              <div className="feed-avatar" style={{ background: 'linear-gradient(135deg,#6c63ff,#a78bfa)' }}>JS</div>
              <div className="feed-meta">
                <div className="feed-name">Jordan S. · MIT · CS &apos;25</div>
                <div className="feed-detail">Software Engineer Intern → Google</div>
              </div>
              <div className="feed-time">2h ago</div>
            </div>
            <div className="outcome-strip outcome-offer">🎉 Offer — $55/hr + $10K housing</div>
            <div className="feed-body">Just finished the Google L3 intern loop — 3 coding rounds + 1 Googleyness. Final round had a hard DP problem and a medium graph. Total process was ~6 weeks. <strong>Tip:</strong> practice STAR format hard.</div>
            <div className="tag-row">
              <span className="tag tag-company">Google</span>
              <span className="tag tag-offer">Offer</span>
              <span className="tag tag-topic">Dynamic Programming</span>
              <span className="tag tag-topic">Graphs</span>
            </div>
            <div className="feed-actions">
              <span className="feed-action liked">❤️ 284</span>
              <span className="feed-action">💬 47</span>
              <span className="feed-action">🔖</span>
              <span className="feed-action">↗</span>
            </div>
          </div>

          <div className="feed-card">
            <div className="feed-card-top">
              <div className="feed-avatar" style={{ background: 'linear-gradient(135deg,#fbbf24,#fb923c)' }}>TC</div>
              <div className="feed-meta">
                <div className="feed-name">Tyler C. · Cornell · ECE &apos;26</div>
                <div className="feed-detail">Systems Engineer Intern → Apple</div>
              </div>
              <div className="feed-time">3h ago</div>
            </div>
            <div className="outcome-strip outcome-offer">🎉 Offer — $48/hr + housing stipend</div>
            <div className="feed-body">Apple process: recruiter screen → 1 technical phone screen → 2 virtual interviews on the same day. Questions were <strong>C++/systems focused</strong> — memory management, virtual functions, OS concepts. No LeetCode grind needed.</div>
            <div className="tag-row">
              <span className="tag tag-company">Apple</span>
              <span className="tag tag-offer">Offer</span>
              <span className="tag tag-topic">C++</span>
              <span className="tag tag-topic">Systems</span>
            </div>
            <div className="feed-actions">
              <span className="feed-action">❤️ 201</span>
              <span className="feed-action">💬 38</span>
              <span className="feed-action">🔖</span>
              <span className="feed-action">↗</span>
            </div>
          </div>

          <div className="feed-card">
            <div className="feed-card-top">
              <div className="feed-avatar" style={{ background: 'linear-gradient(135deg,#f87171,#fb923c)' }}>MK</div>
              <div className="feed-meta">
                <div className="feed-name">Maya K. · Stanford · CS &apos;26</div>
                <div className="feed-detail">SWE Intern → Meta</div>
              </div>
              <div className="feed-time">5h ago</div>
            </div>
            <div className="outcome-strip outcome-rej">😔 Rejected after virtual onsite</div>
            <div className="feed-body">Meta virtual onsite — 2 coding problems and behavioral. LC 146 variant and a tree problem. I think I was too slow on problem 2. Good luck to everyone still in process 💪</div>
            <div className="tag-row">
              <span className="tag tag-company">Meta</span>
              <span className="tag tag-rej">Rejected</span>
              <span className="tag tag-topic">LRU Cache</span>
              <span className="tag tag-topic">Trees</span>
            </div>
            <div className="feed-actions">
              <span className="feed-action">❤️ 189</span>
              <span className="feed-action">💬 63</span>
              <span className="feed-action">🔖</span>
              <span className="feed-action">↗</span>
            </div>
          </div>

          <div className="feed-card">
            <div className="feed-card-top">
              <div className="feed-avatar" style={{ background: 'linear-gradient(135deg,#a78bfa,#6c63ff)' }}>PR</div>
              <div className="feed-meta">
                <div className="feed-name">Priya R. · UC Berkeley · CS &apos;25</div>
                <div className="feed-detail">PM Intern → Microsoft</div>
              </div>
              <div className="feed-time">6h ago</div>
            </div>
            <div className="outcome-strip outcome-progress">⏳ Question — should I reach out to my recruiter?</div>
            <div className="feed-body">I finished my Microsoft PM final round 2 weeks ago and haven&apos;t heard back. My recruiter said decisions would be made within a week. Should I follow up? Don&apos;t want to seem annoying but also really want this one.</div>
            <div className="tag-row">
              <span className="tag tag-company">Microsoft</span>
              <span className="tag tag-oa">Question</span>
              <span className="tag tag-round">PM Intern</span>
            </div>
            <div className="feed-actions">
              <span className="feed-action">❤️ 44</span>
              <span className="feed-action">💬 28</span>
              <span className="feed-action">🔖</span>
              <span className="feed-action">↗</span>
            </div>
          </div>
        </div>

        <div className="right-panel">
          <div className="panel-card">
            <div className="section-title" style={{ marginBottom: 14 }}>🔥 Hot Right Now</div>
            <div className="trending-item"><span className="trending-rank">1</span><span className="trending-logo">🔵</span><div style={{ flex: 1 }}><div className="trending-name">Google</div><div className="trending-count">OAs out for Summer &apos;26</div></div><span className="trending-hot">🔥 842</span></div>
            <div className="trending-item"><span className="trending-rank">2</span><span className="trending-logo">🟠</span><div style={{ flex: 1 }}><div className="trending-name">Amazon</div><div className="trending-count">Final rounds going out</div></div><span className="trending-hot">🔥 614</span></div>
            <div className="trending-item"><span className="trending-rank">3</span><span className="trending-logo">🔴</span><div style={{ flex: 1 }}><div className="trending-name">Netflix</div><div className="trending-count">Offers extended</div></div><span className="trending-hot">391</span></div>
          </div>
          <div className="panel-card">
            <div className="section-title" style={{ marginBottom: 12 }}>🎓 From Your School</div>
            <div className="feed-body" style={{ fontSize: 13 }}>3 Swarthmore students posted experiences this week.</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
              <span className="chip chip-green">Google · Offer</span>
              <span className="chip chip-blue">Stripe · OA</span>
              <span className="chip chip-purple">Capital One · Interview</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CompaniesPage({ onOpenGoogle }) {
  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <div className="page-title">🏢 Companies</div>
          <div className="page-sub">Deep intelligence on every company&apos;s recruiting process</div>
        </div>
      </div>

      <div className="filter-row">
        <button className="filter-btn active">All</button>
        <button className="filter-btn">Big Tech</button>
        <button className="filter-btn">Finance / Quant</button>
        <button className="filter-btn">Startup</button>
        <button className="filter-btn">Consulting</button>
        <button className="filter-btn">Hiring Now 🟢</button>
        <select style={{ marginLeft: 'auto', background: 'var(--surface)', border: '1px solid var(--border2)', color: 'var(--text2)', padding: '8px 12px', borderRadius: 8, fontFamily: "'DM Sans',sans-serif", fontSize: 13, cursor: 'pointer' }}>
          <option>Most Reviews</option>
          <option>Highest Rated</option>
          <option>Best Pay</option>
          <option>Most Recent</option>
        </select>
      </div>

      <div className="companies-grid">
        {[
          { logo: '🔵', name: 'Google', type: 'Big Tech · Mountain View, CA', open: 12, rating: '4.7', pay: '$55/hr', posts: '842', diff: 'Hard', diffPct: '75%' },
          { logo: '🟦', name: 'Meta', type: 'Big Tech · Menlo Park, CA', open: 8, rating: '4.3', pay: '$52/hr', posts: '614', diff: 'Very Hard', diffPct: '90%' },
          { logo: '🟠', name: 'Amazon', type: 'Big Tech · Seattle, WA', open: 23, rating: '3.9', pay: '$48/hr', posts: '1.2K', diff: 'Medium', diffPct: '55%' },
          { logo: '🟣', name: 'Stripe', type: 'Fintech · San Francisco, CA', open: 5, rating: '4.8', pay: '$60/hr', posts: '287', diff: 'Very Hard', diffPct: '88%' },
          { logo: '🟤', name: 'Jane Street', type: 'Quant Finance · New York, NY', open: 3, rating: '4.9', pay: '$120/hr', posts: '241', diff: 'Extreme', diffPct: '100%' },
          { logo: '⚫', name: 'OpenAI', type: 'AI Research · San Francisco, CA', open: 7, rating: '4.6', pay: '$65/hr', posts: '189', diff: 'Very Hard', diffPct: '85%' },
        ].map(c => (
          <div key={c.name} className="company-card" onClick={c.name === 'Google' || c.name === 'Meta' ? onOpenGoogle : undefined}>
            <div className="company-card-top">
              <div className="company-logo">{c.logo}</div>
              <div><div className="company-name">{c.name}</div><div className="company-type">{c.type}</div></div>
              <div className="open-roles-badge" style={{ marginLeft: 'auto' }}><div className="pulse" /> {c.open} open</div>
            </div>
            <div className="company-stats">
              <div className="company-stat"><div className="company-stat-val">{c.rating}</div><div className="company-stat-label">Rating</div></div>
              <div className="company-stat"><div className="company-stat-val" style={{ color: 'var(--green)' }}>{c.pay}</div><div className="company-stat-label">Avg Pay</div></div>
              <div className="company-stat"><div className="company-stat-val">{c.posts}</div><div className="company-stat-label">Posts</div></div>
            </div>
            <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
              <span>Interview Difficulty</span><span>{c.diff}</span>
            </div>
            <div className="difficulty-bar"><div className="difficulty-fill" style={{ width: c.diffPct }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GoogleCompanyPage({ onBack }) {
  const [activeTab, setActiveTab] = useState('Overview');
  const tabs = ['Overview', 'Experiences (842)', 'Interview Process', 'Compensation', 'Open Roles (12)'];

  return (
    <div className="page active">
      <button type="button" className="back-btn" onClick={onBack}>← Back to Companies</button>

      <div className="company-hero">
        <div className="company-hero-top">
          <div className="company-logo-lg">🔵</div>
          <div className="company-hero-info">
            <h1>Google</h1>
            <div className="company-hero-sub">Alphabet Inc. · Big Tech · Mountain View, CA · Founded 1998</div>
            <div className="hero-badges">
              <span className="hero-badge tag-offer">4.7 ⭐ Rating</span>
              <span className="hero-badge tag-round">842 Experiences</span>
              <span className="hero-badge tag-company">SWE · PM · DS · UX</span>
              <div className="open-roles-badge"><div className="pulse" /> 12 Open Roles</div>
            </div>
          </div>
          <button className="top-btn ghost" style={{ marginLeft: 'auto', flexShrink: 0 }}>🔔 Follow</button>
        </div>
        <div className="company-metrics">
          <div className="metric-box"><div className="metric-val" style={{ color: 'var(--green)' }}>$55</div><div className="metric-label">Avg $/hr</div></div>
          <div className="metric-box"><div className="metric-val" style={{ color: 'var(--yellow)' }}>$9,520</div><div className="metric-label">Avg $/month</div></div>
          <div className="metric-box"><div className="metric-val">6 wks</div><div className="metric-label">App → Offer</div></div>
          <div className="metric-box"><div className="metric-val" style={{ color: 'var(--accent2)' }}>62%</div><div className="metric-label">OA Pass Rate</div></div>
          <div className="metric-box"><div className="metric-val" style={{ color: 'var(--orange)' }}>Hard</div><div className="metric-label">Difficulty</div></div>
        </div>
      </div>

      <div className="tabs">
        {tabs.map(label => (
          <div key={label} className={'tab-item' + (activeTab === label ? ' active' : '')} onClick={() => setActiveTab(label)}>{label}</div>
        ))}
      </div>

      <div className="two-col">
        <div>
          <div className="timeline" style={{ marginBottom: 20 }}>
            <div className="section-title">🗓 Typical Recruiting Timeline (Summer 2026)</div>
            <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 6 }}>Based on 842 student reports</div>
            <div className="timeline-steps">
              <div className="timeline-step done"><div className="step-dot">✓</div><div className="step-label">Applications Open</div><div className="step-date">Aug 2025</div></div>
              <div className="timeline-step done"><div className="step-dot">✓</div><div className="step-label">OA Sent</div><div className="step-date">Sep–Oct 2025</div></div>
              <div className="timeline-step done"><div className="step-dot">✓</div><div className="step-label">Phone Screen</div><div className="step-date">Oct–Nov 2025</div></div>
              <div className="timeline-step current"><div className="step-dot">●</div><div className="step-label">Virtual Onsite</div><div className="step-date">Nov 2025–Jan 2026</div></div>
              <div className="timeline-step"><div className="step-dot">○</div><div className="step-label">Offers</div><div className="step-date">Jan–Feb 2026</div></div>
            </div>
          </div>

          <div className="panel-card" style={{ marginBottom: 16 }}>
            <div className="section-title" style={{ marginBottom: 16 }}>🎤 Interview Breakdown</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { icon: '📝', title: 'Online Assessment', sub: '2 LC problems · 75 min', chip: '62% pass rate', chipCls: 'chip-green', body: 'Usually 1 medium + 1 hard. Topics: arrays, strings, sliding window, DP. Common mistake: running out of time — practice speed.' },
                { icon: '📞', title: 'Phone Screen', sub: '1 LC problem · 45 min', chip: '~70% pass', chipCls: 'chip-purple', body: 'One medium coding problem. Interviewer is active — they hint and guide. Explain your thought process out loud the whole time.' },
                { icon: '💻', title: 'Virtual Onsite (3 rounds)', sub: '2 coding + 1 Googleyness', chip: '~40% pass', chipCls: 'chip-blue', body: 'Round 1&2: 1 medium + 1 hard LC. DP, graphs, trees most common. Round 3 (Googleyness): STAR behavioral — leadership, conflict, failure stories.' },
              ].map(r => (
                <div key={r.title} style={{ padding: 14, background: 'var(--surface)', borderRadius: 10, border: '1px solid var(--border2)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <span style={{ fontSize: 18 }}>{r.icon}</span>
                    <div><div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{r.title}</div><div style={{ fontSize: 12, color: 'var(--text3)' }}>{r.sub}</div></div>
                    <span className={`chip ${r.chipCls}`} style={{ marginLeft: 'auto' }}>{r.chip}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{r.body}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="section-header">
            <div className="section-title">📡 Recent Experiences</div>
            <button type="button" className="section-link">See all 842 →</button>
          </div>

          <div className="feed-card">
            <div className="feed-card-top">
              <div className="feed-avatar" style={{ background: 'linear-gradient(135deg,#6c63ff,#a78bfa)' }}>JS</div>
              <div className="feed-meta">
                <div className="feed-name">Jordan S. · MIT · CS &apos;25</div>
                <div className="feed-detail">SWE Intern — Summer 2026</div>
              </div>
              <div className="feed-time">2h ago</div>
            </div>
            <div className="outcome-strip outcome-offer">🎉 Offer — $55/hr + $10K housing + $5K relocation</div>
            <div className="feed-body">3 coding rounds + Googleyness. Hard DP in final round (similar to LC 312). Total ~6 weeks. STAR format is crucial.</div>
            <div className="tag-row"><span className="tag tag-offer">Offer</span><span className="tag tag-topic">DP</span><span className="tag tag-topic">Graphs</span></div>
            <div className="feed-actions"><span className="feed-action liked">❤️ 284</span><span className="feed-action">💬 47</span><span className="feed-action">🔖</span></div>
          </div>
        </div>

        <div className="right-panel">
          <div className="panel-card">
            <div className="section-title" style={{ marginBottom: 14 }}>💰 Compensation (2025–26)</div>
            <table className="comp-table">
              <thead><tr><th>Role</th><th>$/hr</th><th>$/mo</th></tr></thead>
              <tbody>
                <tr><td className="role">SWE Intern</td><td className="highlight">$55</td><td style={{ color: 'var(--text2)' }}>$9,534</td></tr>
                <tr><td className="role">SWE Intern (PhD)</td><td className="highlight">$65</td><td style={{ color: 'var(--text2)' }}>$11,267</td></tr>
                <tr><td className="role">PM Intern</td><td className="highlight">$50</td><td style={{ color: 'var(--text2)' }}>$8,667</td></tr>
                <tr><td className="role">Data Scientist</td><td className="highlight">$52</td><td style={{ color: 'var(--text2)' }}>$9,013</td></tr>
                <tr><td className="role">UX Design Intern</td><td className="highlight">$42</td><td style={{ color: 'var(--text2)' }}>$7,280</td></tr>
              </tbody>
            </table>
            <div style={{ background: 'var(--surface)', borderRadius: 8, padding: 12, marginTop: 12 }}>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: "'JetBrains Mono',monospace", marginBottom: 8 }}>ADDITIONAL BENEFITS</div>
              <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.8 }}>🏠 Housing stipend: $10K avg<br />✈️ Relocation: up to $5K<br />🍽 Free meals at campus<br />💻 MacBook Pro provided<br />🚌 Transport subsidy</div>
            </div>
          </div>

          <div className="panel-card">
            <div className="section-title" style={{ marginBottom: 14 }}>📊 Outcome Stats</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Offer', pct: '22%', width: '22%', color: 'var(--green)', fillCls: 'percent-fill-green' },
                { label: 'Rejected', pct: '54%', width: '54%', color: 'var(--red)', fillStyle: { height: '100%', width: '54%', background: 'var(--red)', borderRadius: 3 } },
                { label: 'In Process', pct: '24%', width: '24%', color: 'var(--yellow)', fillCls: 'percent-fill-yellow' },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                    <span style={{ color: 'var(--text2)' }}>{s.label}</span>
                    <span style={{ color: s.color }}>{s.pct}</span>
                  </div>
                  <div className="percent-bar">
                    {s.fillCls ? <div className={s.fillCls} style={{ width: s.width }} /> : <div style={s.fillStyle} />}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, fontSize: 12, color: 'var(--text3)' }}>Based on 842 reported outcomes · Last 6 months</div>
          </div>

          <div className="panel-card">
            <div className="section-title" style={{ marginBottom: 14 }}>🔥 Hot Topics</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['Dynamic Programming', 'Graphs', 'Trees', 'Sliding Window', 'System Design', 'Googleyness', 'STAR Method', 'BFS/DFS'].map(t => (
                <span key={t} className="tag tag-topic">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OpportunitiesPage() {
  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <div className="page-title">💼 Opportunities</div>
          <div className="page-sub">Open internships and new grad roles — updated daily</div>
        </div>
        <button className="top-btn primary">+ Add Opportunity</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 24 }}>
        <div className="stat-card"><div className="stat-label">Avg Intern Pay</div><div className="stat-value">$47.20 <span>/hr</span></div></div>
        <div className="stat-card"><div className="stat-label">Avg Monthly</div><div className="stat-value">$8,180 <span>/mo</span></div></div>
        <div className="stat-card"><div className="stat-label">Total Listings</div><div className="stat-value">1,847 <span>roles</span></div></div>
      </div>

      <div className="filter-row">
        <button className="filter-btn active">All Roles</button>
        <button className="filter-btn">SWE</button>
        <button className="filter-btn">PM</button>
        <button className="filter-btn">Data Science</button>
        <button className="filter-btn">Quant / Finance</button>
        <button className="filter-btn">Remote Only</button>
        <select style={{ marginLeft: 'auto', background: 'var(--surface)', border: '1px solid var(--border2)', color: 'var(--text2)', padding: '8px 12px', borderRadius: 8, fontFamily: "'DM Sans',sans-serif", fontSize: 13 }}>
          <option>Highest Pay</option>
          <option>Most Recent</option>
          <option>Deadline Soon</option>
        </select>
      </div>

      <div className="opp-list">
        {[
          { logo: '🟣', company: 'Stripe', title: 'Software Engineer Intern', tags: ['San Francisco', 'Internship', 'Fintech'], pay: '$60/hr', mo: '$10,400/mo', loc: 'San Francisco, CA', badge: <span className="deadline-badge deadline-urgent">⏰ 2 days left</span> },
          { logo: '⚫', company: 'OpenAI', title: 'Research Intern — AI Safety', tags: ['San Francisco', 'Research', 'AI/ML'], pay: '$65/hr', mo: '$11,267/mo', loc: 'San Francisco, CA', badge: <span className="deadline-badge deadline-soon">📅 10 days left</span> },
          { logo: '🟤', company: 'Jane Street', title: 'Software Engineering Intern', tags: ['New York', 'Internship', 'OCaml'], pay: '$120/hr', mo: '$20,800/mo', loc: 'New York, NY', badge: <span className="deadline-badge deadline-soon">📅 14 days left</span> },
          { logo: '🔵', company: 'Google', title: 'Software Engineer Intern (Multiple Teams)', tags: ['Mountain View', 'Internship', 'Systems'], pay: '$55/hr', mo: '$9,534/mo', loc: 'Mountain View, CA', badge: <span style={{ fontSize: 11, color: 'var(--green)', fontFamily: "'JetBrains Mono',monospace" }}>Rolling</span> },
          { logo: '🟧', company: 'Goldman Sachs', title: 'Technology Analyst Intern', tags: ['New York', 'Internship', 'Finance'], pay: '$44/hr', mo: '$7,627/mo', loc: 'New York, NY', badge: <span className="deadline-badge deadline-soon">📅 18 days left</span> },
          { logo: '🔴', company: 'Netflix', title: 'Software Engineer Intern — Platform', tags: ['Los Gatos', 'Internship', 'Distributed Systems'], pay: '$58/hr', mo: '$10,053/mo', loc: 'Los Gatos, CA', badge: <span style={{ fontSize: 11, color: 'var(--green)', fontFamily: "'JetBrains Mono',monospace" }}>Rolling</span> },
        ].map(o => (
          <div key={o.company + o.title} className="opp-card">
            <div className="opp-logo">{o.logo}</div>
            <div>
              <div className="opp-company">{o.company}</div>
              <div className="opp-title">{o.title}</div>
              <div className="opp-tags">{o.tags.map(t => <span key={t} className="tag tag-company">{t}</span>)}</div>
            </div>
            <div className="opp-meta">
              <div className="opp-pay">{o.pay}</div>
              <div className="opp-pay-label">{o.mo}</div>
              <div className="opp-location">📍 {o.loc}</div>
              <div style={{ marginTop: 6 }}>{o.badge}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CompensationPage() {
  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <div className="page-title">💰 Compensation</div>
          <div className="page-sub">Real intern pay data reported by CS students — 4,200+ data points</div>
        </div>
        <button className="top-btn primary">+ Add My Offer</button>
      </div>

      <div className="stats-row" style={{ marginBottom: 28 }}>
        <div className="stat-card"><div className="stat-label">Avg Intern Pay</div><div className="stat-value">$47.20 <span>/hr</span></div><div className="stat-change">↑ $2.40 YoY</div></div>
        <div className="stat-card"><div className="stat-label">Highest Reported</div><div className="stat-value">$120 <span>/hr</span></div><div className="stat-change">Jane Street 2026</div></div>
        <div className="stat-card"><div className="stat-label">Total Data Points</div><div className="stat-value">4,218 <span>offers</span></div><div className="stat-change">↑ 380 this month</div></div>
        <div className="stat-card"><div className="stat-label">Avg Monthly (incl. housing)</div><div className="stat-value">$10.4K <span>/mo</span></div><div className="stat-change">Top 10% get $18K+</div></div>
      </div>

      <div className="panel-card">
        <div className="section-header">
          <div className="section-title">Top Paying Companies — Summer 2026 Internships</div>
          <div className="filter-row" style={{ marginBottom: 0, gap: 6 }}>
            <button className="filter-btn active" style={{ padding: '5px 12px', fontSize: 12 }}>All Roles</button>
            <button className="filter-btn" style={{ padding: '5px 12px', fontSize: 12 }}>SWE Only</button>
            <button className="filter-btn" style={{ padding: '5px 12px', fontSize: 12 }}>Quant Only</button>
          </div>
        </div>

        <table className="comp-table" style={{ marginTop: 8 }}>
          <thead>
            <tr><th>Company</th><th>Role</th><th>$/hr</th><th>$/mo</th><th>Housing</th><th>Location</th><th>Reports</th></tr>
          </thead>
          <tbody>
            {[
              { logo: '🟤', name: 'Jane Street', role: 'SWE Intern', hr: '$120', mo: '$20,800', housing: '—', loc: 'New York', reports: 48 },
              { logo: '⚫', name: 'OpenAI', role: 'Research Intern', hr: '$65', mo: '$11,267', housing: '$8K', loc: 'SF Bay Area', reports: 31 },
              { logo: '🟣', name: 'Stripe', role: 'SWE Intern', hr: '$60', mo: '$10,400', housing: '$3K', loc: 'SF Bay Area', reports: 87 },
              { logo: '🔴', name: 'Netflix', role: 'SWE Intern', hr: '$58', mo: '$10,053', housing: '—', loc: 'Los Gatos', reports: 42 },
              { logo: '🔵', name: 'Google', role: 'SWE Intern', hr: '$55', mo: '$9,534', housing: '$10K', loc: 'Mountain View', reports: 312 },
              { logo: '🟦', name: 'Meta', role: 'SWE Intern', hr: '$52', mo: '$9,013', housing: '$9K', loc: 'Menlo Park', reports: 278 },
              { logo: '🟠', name: 'Amazon', role: 'SDE Intern', hr: '$48', mo: '$8,320', housing: '$5K', loc: 'Seattle', reports: 401 },
              { logo: '🔷', name: 'Microsoft', role: 'SWE Intern', hr: '$46', mo: '$7,973', housing: '$4.5K', loc: 'Redmond', reports: 367 },
            ].map(r => (
              <tr key={r.name}>
                <td><span style={{ fontSize: 16 }}>{r.logo}</span> <strong style={{ color: 'var(--text)' }}>{r.name}</strong></td>
                <td className="role">{r.role}</td>
                <td className="highlight">{r.hr}</td>
                <td style={{ color: 'var(--text2)' }}>{r.mo}</td>
                <td style={{ color: r.housing === '—' ? 'var(--text3)' : 'var(--green)' }}>{r.housing}</td>
                <td style={{ color: 'var(--text3)' }}>{r.loc}</td>
                <td><span className="chip">{r.reports}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(PAGES.HOME);
  const mainRef = useRef(null);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo(0, 0);
    }
  }, [currentPage]);

  let pageContent;
  if (currentPage === PAGES.HOME) {
    pageContent = <HomePage onNavigateFeed={() => setCurrentPage(PAGES.FEED)} />;
  } else if (currentPage === PAGES.FEED) {
    pageContent = <FeedPage />;
  } else if (currentPage === PAGES.COMPANIES) {
    pageContent = <CompaniesPage onOpenGoogle={() => setCurrentPage(PAGES.COMPANY_GOOGLE)} />;
  } else if (currentPage === PAGES.COMPANY_GOOGLE) {
    pageContent = <GoogleCompanyPage onBack={() => setCurrentPage(PAGES.COMPANIES)} />;
  } else if (currentPage === PAGES.OPPORTUNITIES) {
    pageContent = <OpportunitiesPage />;
  } else if (currentPage === PAGES.COMP) {
    pageContent = <CompensationPage />;
  } else {
    pageContent = <HomePage onNavigateFeed={() => setCurrentPage(PAGES.FEED)} />;
  }

  return (
    <div className="app">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="main" ref={mainRef}>
        <Topbar onShareClick={() => setCurrentPage(PAGES.FEED)} />
        {pageContent}
      </div>
    </div>
  );
}