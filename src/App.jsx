import { useEffect, useRef, useState } from 'react';

const PAGES = {
  LANDING: 'landing',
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

            {/* Post 1 */}
            <div className="feed-card">
              <div className="feed-card-top">
                <div
                  className="feed-avatar"
                  style={{
                    background:
                      'linear-gradient(135deg,#6c63ff,#a78bfa)'
                  }}
                >
                  JS
                </div>
                <div className="feed-meta">
                  <div className="feed-name">
                    Jordan S.{' '}
                    <span
                      style={{
                        color: 'var(--text3)',
                        fontWeight: 400
                      }}
                    >
                      {' '}
                      · MIT · CS &apos;25
                    </span>
                  </div>
                  <div className="feed-detail">
                    Software Engineer Intern → Google
                  </div>
                </div>
                <div className="feed-time">2h ago</div>
              </div>
              <div className="outcome-strip outcome-offer">
                🎉 Received Offer — $55/hr + $10K housing + $5K relocation
              </div>
              <div className="feed-body">
                Just finished the <strong>Google L3 intern loop</strong> — 3
                coding rounds + 1 Googleyness. Final round had a hard DP
                problem (similar to LC 312) and a medium graph. Total process
                was ~6 weeks from OA to offer. <strong>Key tip:</strong>{' '}
                practice STAR format hard, they weigh behavioral a lot more than
                expected.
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

            {/* Post 2 */}
            <div className="feed-card">
              <div className="feed-card-top">
                <div
                  className="feed-avatar"
                  style={{
                    background:
                      'linear-gradient(135deg,#f87171,#fb923c)'
                  }}
                >
                  MK
                </div>
                <div className="feed-meta">
                  <div className="feed-name">
                    Maya K.{' '}
                    <span
                      style={{
                        color: 'var(--text3)',
                        fontWeight: 400
                      }}
                    >
                      {' '}
                      · Stanford · CS &apos;26
                    </span>
                  </div>
                  <div className="feed-detail">SWE Intern → Meta</div>
                </div>
                <div className="feed-time">5h ago</div>
              </div>
              <div className="outcome-strip outcome-rej">
                😔 Rejected after final round — virtual onsite
              </div>
              <div className="feed-body">
                Meta virtual onsite done. 2 coding problems — one was variations
                of LC 146 (LRU Cache) with a twist, the other was a harder tree
                problem. Behavioral was about a time you disagreed with a team
                decision. <strong>I think I was too slow on problem 2.</strong>{' '}
                Good luck to others still in process!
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

            {/* Post 3 */}
            <div className="feed-card">
              <div className="feed-card-top">
                <div
                  className="feed-avatar"
                  style={{
                    background:
                      'linear-gradient(135deg,#34d399,#38bdf8)'
                  }}
                >
                  AR
                </div>
                <div className="feed-meta">
                  <div className="feed-name">
                    Alex R.{' '}
                    <span
                      style={{
                        color: 'var(--text3)',
                        fontWeight: 400
                      }}
                    >
                      {' '}
                      · Carnegie Mellon · CS &apos;25
                    </span>
                  </div>
                  <div className="feed-detail">
                    Quant Intern → Jane Street
                  </div>
                </div>
                <div className="feed-time">8h ago</div>
              </div>
              <div className="outcome-strip outcome-progress">
                ⏳ In Process — waiting after superday
              </div>
              <div className="feed-body">
                Jane Street superday done. <strong>5 rounds:</strong> mental
                math warm-up, probability theory deep dive, trading game
                simulation, market making problem, and a final interview with a
                partner. Way harder than I expected. The trading game had
                poker-like mechanics — reading opponents matters. Anyone else
                still waiting for results?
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

          {/* Right panel */}
          <div className="right-panel">
            <div className="panel-card">
              <div className="section-title" style={{ marginBottom: 14 }}>
                🔥 Hot Right Now
              </div>
              <div className="trending-item">
                <span className="trending-rank">1</span>
                <span className="trending-logo">🔵</span>
                <div style={{ flex: 1 }}>
                  <div className="trending-name">Google</div>
                  <div className="trending-count">
                    OAs out for Summer &apos;26
                  </div>
                </div>
                <span className="trending-hot">🔥 842 posts</span>
              </div>
              <div className="trending-item">
                <span className="trending-rank">2</span>
                <span className="trending-logo">🟠</span>
                <div style={{ flex: 1 }}>
                  <div className="trending-name">Amazon</div>
                  <div className="trending-count">Final rounds going out</div>
                </div>
                <span className="trending-hot">🔥 614 posts</span>
              </div>
              <div className="trending-item">
                <span className="trending-rank">3</span>
                <span className="trending-logo">🔴</span>
                <div style={{ flex: 1 }}>
                  <div className="trending-name">Netflix</div>
                  <div className="trending-count">
                    Offers extended this week
                  </div>
                </div>
                <span className="trending-hot">391 posts</span>
              </div>
              <div className="trending-item">
                <span className="trending-rank">4</span>
                <span className="trending-logo">🟣</span>
                <div style={{ flex: 1 }}>
                  <div className="trending-name">Stripe</div>
                  <div className="trending-count">Application deadline soon</div>
                </div>
                <span className="trending-hot">287 posts</span>
              </div>
              <div className="trending-item">
                <span className="trending-rank">5</span>
                <span className="trending-logo">🟤</span>
                <div style={{ flex: 1 }}>
                  <div className="trending-name">Jane Street</div>
                  <div className="trending-count">Superdays happening now</div>
                </div>
                <span className="trending-hot">241 posts</span>
              </div>
            </div>

            <div className="panel-card">
              <div className="section-title" style={{ marginBottom: 14 }}>
                ⏰ Deadlines Soon
              </div>
              <div className="upcoming-item">
                <div className="upcoming-company">
                  <span>🟢</span> Stripe
                  <span className="deadline-badge deadline-urgent">
                    2 days
                  </span>
                </div>
                <div className="upcoming-role">
                  Software Engineer Intern · San Francisco
                </div>
              </div>
              <div className="upcoming-item">
                <div className="upcoming-company">
                  <span>🔵</span> Airbnb
                  <span className="deadline-badge deadline-soon">5 days</span>
                </div>
                <div className="upcoming-role">
                  Frontend Engineer Intern · Remote
                </div>
              </div>
              <div className="upcoming-item">
                <div className="upcoming-company">
                  <span>🟡</span> Figma
                  <span className="deadline-badge deadline-soon">8 days</span>
                </div>
                <div className="upcoming-role">
                  Product Design Intern · NYC
                </div>
              </div>
              <div className="upcoming-item">
                <div className="upcoming-company">
                  <span>⚫</span> OpenAI
                  <span className="deadline-badge deadline-soon">10 days</span>
                </div>
                <div className="upcoming-role">
                  Research Intern · San Francisco
                </div>
              </div>
            </div>

            <div className="panel-card">
              <div className="section-title" style={{ marginBottom: 14 }}>
                📊 Offer Stats This Week
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 13
                    }}
                  >
                    <span style={{ color: 'var(--text2)' }}>Google</span>
                    <span
                      style={{
                        color: 'var(--green)',
                        fontFamily: "'JetBrains Mono',monospace"
                      }}
                    >
                      $55/hr
                    </span>
                  </div>
                  <div className="percent-bar">
                    <div
                      className="percent-fill-green"
                      style={{ width: '100%' }}
                    />
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 13
                    }}
                  >
                    <span style={{ color: 'var(--text2)' }}>Meta</span>
                    <span
                      style={{
                        color: 'var(--green)',
                        fontFamily: "'JetBrains Mono',monospace"
                      }}
                    >
                      $52/hr
                    </span>
                  </div>
                  <div className="percent-bar">
                    <div
                      className="percent-fill-green"
                      style={{ width: '94%' }}
                    />
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 13
                    }}
                  >
                    <span style={{ color: 'var(--text2)' }}>Amazon</span>
                    <span
                      style={{
                        color: 'var(--green)',
                        fontFamily: "'JetBrains Mono',monospace"
                      }}
                    >
                      $48/hr
                    </span>
                  </div>
                  <div className="percent-bar">
                    <div
                      className="percent-fill-purple"
                      style={{ width: '87%' }}
                    />
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 13
                    }}
                  >
                    <span style={{ color: 'var(--text2)' }}>Microsoft</span>
                    <span
                      style={{
                        color: 'var(--green)',
                        fontFamily: "'JetBrains Mono',monospace"
                      }}
                    >
                      $46/hr
                    </span>
                  </div>
                  <div className="percent-bar">
                    <div
                      className="percent-fill-purple"
                      style={{ width: '83%' }}
                    />
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 13
                    }}
                  >
                    <span style={{ color: 'var(--text2)' }}>Stripe</span>
                    <span
                      style={{
                        color: 'var(--green)',
                        fontFamily: "'JetBrains Mono',monospace"
                      }}
                    >
                      $60/hr
                    </span>
                  </div>
                  <div className="percent-bar">
                    <div
                      className="percent-fill-yellow"
                      style={{ width: '109%' }}
                    />
                  </div>
                </div>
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

  const filters = [
    'All',
    'Offers 🎉',
    'Rejections 😔',
    'OA / Phone Screen',
    'Final Rounds',
    'Questions ❓'
  ];

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <div className="page-title">📡 Recruiting Feed</div>
          <div className="page-sub">
            Real experiences from real CS students — updated in real time
          </div>
        </div>
      </div>

      <div className="compose-box">
        <div className="compose-top">
          <div
            className="user-avatar"
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background:
                'linear-gradient(135deg,var(--accent),var(--accent3))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              color: 'white',
              flexShrink: 0,
              fontSize: 13
            }}
          >
            GH
          </div>
          <textarea
            className="compose-input"
            placeholder="Share your interview experience, OA results, or ask a question... Be specific — details help everyone 🎯"
          />
        </div>
        <div className="compose-bottom">
          {tagButtons.map(tag => (
            <button
              key={tag.id}
              type="button"
              className={
                'compose-tag-btn' +
                (selectedTag === tag.id ? ' selected' : '')
              }
              onClick={() => setSelectedTag(tag.id)}
            >
              {tag.label}
            </button>
          ))}
          <button
            className="top-btn primary"
            style={{ marginLeft: 'auto', padding: '7px 18px' }}
          >
            Post
          </button>
        </div>
      </div>

      <div className="filter-row">
        {filters.map(label => (
          <button
            key={label}
            type="button"
            className={
              'filter-btn' +
              (selectedFilter === label ? ' active' : '')
            }
            onClick={() => setSelectedFilter(label)}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          className="filter-btn"
          style={{ marginLeft: 'auto' }}
        >
          🎓 My School Only
        </button>
      </div>

      {/* Reuse same feed layout as original */}
      <div className="two-col">
        <div>
          {/* Google post */}
          <div className="feed-card">
            <div className="feed-card-top">
              <div
                className="feed-avatar"
                style={{
                  background:
                    'linear-gradient(135deg,#6c63ff,#a78bfa)'
                }}
              >
                JS
              </div>
              <div className="feed-meta">
                <div className="feed-name">Jordan S. · MIT · CS &apos;25</div>
                <div className="feed-detail">
                  Software Engineer Intern → Google
                </div>
              </div>
              <div className="feed-time">2h ago</div>
            </div>
            <div className="outcome-strip outcome-offer">
              🎉 Offer — $55/hr + $10K housing
            </div>
            <div className="feed-body">
              Just finished the Google L3 intern loop — 3 coding rounds + 1
              Googleyness. Final round had a hard DP problem and a medium
              graph. Total process was ~6 weeks. <strong>Tip:</strong> practice
              STAR format hard.
            </div>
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

          {/* Apple */}
          <div className="feed-card">
            <div className="feed-card-top">
              <div
                className="feed-avatar"
                style={{
                  background:
                    'linear-gradient(135deg,#fbbf24,#fb923c)'
                }}
              >
                TC
              </div>
              <div className="feed-meta">
                <div className="feed-name">
                  Tyler C. · Cornell · ECE &apos;26
                </div>
                <div className="feed-detail">
                  Systems Engineer Intern → Apple
                </div>
              </div>
              <div className="feed-time">3h ago</div>
            </div>
            <div className="outcome-strip outcome-offer">
              🎉 Offer — $48/hr + housing stipend
            </div>
            <div className="feed-body">
              Apple process: recruiter screen → 1 technical phone screen → 2
              virtual interviews on the same day. Questions were{' '}
              <strong>C++/systems focused</strong> — memory management, virtual
              functions, OS concepts. No LeetCode grind needed for this one,
              actually surprised me.
            </div>
            <div className="tag-row">
              <span className="tag tag-company">Apple</span>
              <span className="tag tag-offer">Offer</span>
              <span className="tag tag-topic">C++</span>
              <span className="tag tag-topic">Systems</span>
              <span className="tag tag-topic">OS</span>
            </div>
            <div className="feed-actions">
              <span className="feed-action">❤️ 201</span>
              <span className="feed-action">💬 38</span>
              <span className="feed-action">🔖</span>
              <span className="feed-action">↗</span>
            </div>
          </div>

          {/* Meta */}
          <div className="feed-card">
            <div className="feed-card-top">
              <div
                className="feed-avatar"
                style={{
                  background:
                    'linear-gradient(135deg,#f87171,#fb923c)'
                }}
              >
                MK
              </div>
              <div className="feed-meta">
                <div className="feed-name">
                  Maya K. · Stanford · CS &apos;26
                </div>
                <div className="feed-detail">SWE Intern → Meta</div>
              </div>
              <div className="feed-time">5h ago</div>
            </div>
            <div className="outcome-strip outcome-rej">
              😔 Rejected after virtual onsite
            </div>
            <div className="feed-body">
              Meta virtual onsite — 2 coding problems and behavioral. LC 146
              variant and a tree problem. I think I was too slow on problem 2.
              Good luck to everyone still in process 💪
            </div>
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

          {/* Microsoft question */}
          <div className="feed-card">
            <div className="feed-card-top">
              <div
                className="feed-avatar"
                style={{
                  background:
                    'linear-gradient(135deg,#a78bfa,#6c63ff)'
                }}
              >
                PR
              </div>
              <div className="feed-meta">
                <div className="feed-name">
                  Priya R. · UC Berkeley · CS &apos;25
                </div>
                <div className="feed-detail">PM Intern → Microsoft</div>
              </div>
              <div className="feed-time">6h ago</div>
            </div>
            <div className="outcome-strip outcome-progress">
              ⏳ Question — should I reach out to my recruiter?
            </div>
            <div className="feed-body">
              I finished my Microsoft PM final round 2 weeks ago and haven&apos;t
              heard back. My recruiter said decisions would be made within a
              week. Should I follow up? Don&apos;t want to seem annoying but also
              really want this one.
            </div>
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
            <div className="section-title" style={{ marginBottom: 14 }}>
              🔥 Hot Right Now
            </div>
            <div className="trending-item">
              <span className="trending-rank">1</span>
              <span className="trending-logo">🔵</span>
              <div style={{ flex: 1 }}>
                <div className="trending-name">Google</div>
                <div className="trending-count">
                  OAs out for Summer &apos;26
                </div>
              </div>
              <span className="trending-hot">🔥 842</span>
            </div>
            <div className="trending-item">
              <span className="trending-rank">2</span>
              <span className="trending-logo">🟠</span>
              <div style={{ flex: 1 }}>
                <div className="trending-name">Amazon</div>
                <div className="trending-count">Final rounds going out</div>
              </div>
              <span className="trending-hot">🔥 614</span>
            </div>
            <div className="trending-item">
              <span className="trending-rank">3</span>
              <span className="trending-logo">🔴</span>
              <div style={{ flex: 1 }}>
                <div className="trending-name">Netflix</div>
                <div className="trending-count">Offers extended</div>
              </div>
              <span className="trending-hot">391</span>
            </div>
          </div>
          <div className="panel-card">
            <div className="section-title" style={{ marginBottom: 12 }}>
              🎓 From Your School
            </div>
            <div className="feed-body" style={{ fontSize: 13 }}>
              3 Swarthmore students posted experiences this week.
            </div>
            <div
              style={{
                display: 'flex',
                gap: 8,
                marginTop: 12,
                flexWrap: 'wrap'
              }}
            >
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
          <div className="page-sub">
            Deep intelligence on every company&apos;s recruiting process
          </div>
        </div>
      </div>

      <div className="filter-row">
        <button className="filter-btn active">All</button>
        <button className="filter-btn">Big Tech</button>
        <button className="filter-btn">Finance / Quant</button>
        <button className="filter-btn">Startup</button>
        <button className="filter-btn">Consulting</button>
        <button className="filter-btn">Hiring Now 🟢</button>
        <select
          style={{
            marginLeft: 'auto',
            background: 'var(--surface)',
            border: '1px solid var(--border2)',
            color: 'var(--text2)',
            padding: '8px 12px',
            borderRadius: 8,
            fontFamily: "'DM Sans',sans-serif",
            fontSize: 13,
            cursor: 'pointer'
          }}
        >
          <option>Most Reviews</option>
          <option>Highest Rated</option>
          <option>Best Pay</option>
          <option>Most Recent</option>
        </select>
      </div>

      <div className="companies-grid">
        <div className="company-card" onClick={onOpenGoogle}>
          <div className="company-card-top">
            <div className="company-logo">🔵</div>
            <div>
              <div className="company-name">Google</div>
              <div className="company-type">
                Big Tech · Mountain View, CA
              </div>
            </div>
            <div
              className="open-roles-badge"
              style={{ marginLeft: 'auto' }}
            >
              <div className="pulse" /> 12 open
            </div>
          </div>
          <div className="company-stats">
            <div className="company-stat">
              <div className="company-stat-val">4.7</div>
              <div className="company-stat-label">Rating</div>
            </div>
            <div className="company-stat">
              <div
                className="company-stat-val"
                style={{ color: 'var(--green)' }}
              >
                $55/hr
              </div>
              <div className="company-stat-label">Avg Pay</div>
            </div>
            <div className="company-stat">
              <div className="company-stat-val">842</div>
              <div className="company-stat-label">Posts</div>
            </div>
          </div>
          <div
            style={{
              fontSize: 11,
              color: 'var(--text3)',
              marginBottom: 8,
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            <span>Interview Difficulty</span>
            <span>Hard</span>
          </div>
          <div className="difficulty-bar">
            <div className="difficulty-fill" style={{ width: '75%' }} />
          </div>
        </div>

        <div className="company-card" onClick={onOpenGoogle}>
          <div className="company-card-top">
            <div className="company-logo">🟦</div>
            <div>
              <div className="company-name">Meta</div>
              <div className="company-type">
                Big Tech · Menlo Park, CA
              </div>
            </div>
            <div
              className="open-roles-badge"
              style={{ marginLeft: 'auto' }}
            >
              <div className="pulse" /> 8 open
            </div>
          </div>
          <div className="company-stats">
            <div className="company-stat">
              <div className="company-stat-val">4.3</div>
              <div className="company-stat-label">Rating</div>
            </div>
            <div className="company-stat">
              <div
                className="company-stat-val"
                style={{ color: 'var(--green)' }}
              >
                $52/hr
              </div>
              <div className="company-stat-label">Avg Pay</div>
            </div>
            <div className="company-stat">
              <div className="company-stat-val">614</div>
              <div className="company-stat-label">Posts</div>
            </div>
          </div>
          <div
            style={{
              fontSize: 11,
              color: 'var(--text3)',
              marginBottom: 8,
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            <span>Interview Difficulty</span>
            <span>Very Hard</span>
          </div>
          <div className="difficulty-bar">
            <div className="difficulty-fill" style={{ width: '90%' }} />
          </div>
        </div>

        <div className="company-card">
          <div className="company-card-top">
            <div className="company-logo">🟠</div>
            <div>
              <div className="company-name">Amazon</div>
              <div className="company-type">
                Big Tech · Seattle, WA
              </div>
            </div>
            <div
              className="open-roles-badge"
              style={{ marginLeft: 'auto' }}
            >
              <div className="pulse" /> 23 open
            </div>
          </div>
          <div className="company-stats">
            <div className="company-stat">
              <div className="company-stat-val">3.9</div>
              <div className="company-stat-label">Rating</div>
            </div>
            <div className="company-stat">
              <div
                className="company-stat-val"
                style={{ color: 'var(--green)' }}
              >
                $48/hr
              </div>
              <div className="company-stat-label">Avg Pay</div>
            </div>
            <div className="company-stat">
              <div className="company-stat-val">1.2K</div>
              <div className="company-stat-label">Posts</div>
            </div>
          </div>
          <div
            style={{
              fontSize: 11,
              color: 'var(--text3)',
              marginBottom: 8,
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            <span>Interview Difficulty</span>
            <span>Medium</span>
          </div>
          <div className="difficulty-bar">
            <div className="difficulty-fill" style={{ width: '55%' }} />
          </div>
        </div>

        <div className="company-card">
          <div className="company-card-top">
            <div className="company-logo">🟣</div>
            <div>
              <div className="company-name">Stripe</div>
              <div className="company-type">
                Fintech · San Francisco, CA
              </div>
            </div>
            <div
              className="open-roles-badge"
              style={{ marginLeft: 'auto' }}
            >
              <div className="pulse" /> 5 open
            </div>
          </div>
          <div className="company-stats">
            <div className="company-stat">
              <div className="company-stat-val">4.8</div>
              <div className="company-stat-label">Rating</div>
            </div>
            <div className="company-stat">
              <div
                className="company-stat-val"
                style={{ color: 'var(--green)' }}
              >
                $60/hr
              </div>
              <div className="company-stat-label">Avg Pay</div>
            </div>
            <div className="company-stat">
              <div className="company-stat-val">287</div>
              <div className="company-stat-label">Posts</div>
            </div>
          </div>
          <div
            style={{
              fontSize: 11,
              color: 'var(--text3)',
              marginBottom: 8,
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            <span>Interview Difficulty</span>
            <span>Very Hard</span>
          </div>
          <div className="difficulty-bar">
            <div className="difficulty-fill" style={{ width: '88%' }} />
          </div>
        </div>

        <div className="company-card">
          <div className="company-card-top">
            <div className="company-logo">🟤</div>
            <div>
              <div className="company-name">Jane Street</div>
              <div className="company-type">
                Quant Finance · New York, NY
              </div>
            </div>
            <div
              className="open-roles-badge"
              style={{ marginLeft: 'auto' }}
            >
              <div className="pulse" /> 3 open
            </div>
          </div>
          <div className="company-stats">
            <div className="company-stat">
              <div className="company-stat-val">4.9</div>
              <div className="company-stat-label">Rating</div>
            </div>
            <div className="company-stat">
              <div
                className="company-stat-val"
                style={{ color: 'var(--green)' }}
              >
                $120/hr
              </div>
              <div className="company-stat-label">Avg Pay</div>
            </div>
            <div className="company-stat">
              <div className="company-stat-val">241</div>
              <div className="company-stat-label">Posts</div>
            </div>
          </div>
          <div
            style={{
              fontSize: 11,
              color: 'var(--text3)',
              marginBottom: 8,
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            <span>Interview Difficulty</span>
            <span>Extreme</span>
          </div>
          <div className="difficulty-bar">
            <div className="difficulty-fill" style={{ width: '100%' }} />
          </div>
        </div>

        <div className="company-card">
          <div className="company-card-top">
            <div className="company-logo">⚫</div>
            <div>
              <div className="company-name">OpenAI</div>
              <div className="company-type">
                AI Research · San Francisco, CA
              </div>
            </div>
            <div
              className="open-roles-badge"
              style={{ marginLeft: 'auto' }}
            >
              <div className="pulse" /> 7 open
            </div>
          </div>
          <div className="company-stats">
            <div className="company-stat">
              <div className="company-stat-val">4.6</div>
              <div className="company-stat-label">Rating</div>
            </div>
            <div className="company-stat">
              <div
                className="company-stat-val"
                style={{ color: 'var(--green)' }}
              >
                $65/hr
              </div>
              <div className="company-stat-label">Avg Pay</div>
            </div>
            <div className="company-stat">
              <div className="company-stat-val">189</div>
              <div className="company-stat-label">Posts</div>
            </div>
          </div>
          <div
            style={{
              fontSize: 11,
              color: 'var(--text3)',
              marginBottom: 8,
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            <span>Interview Difficulty</span>
            <span>Very Hard</span>
          </div>
          <div className="difficulty-bar">
            <div className="difficulty-fill" style={{ width: '85%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function GoogleCompanyPage({ onBack }) {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = [
    'Overview',
    'Experiences (842)',
    'Interview Process',
    'Compensation',
    'Open Roles (12)'
  ];

  return (
    <div className="page active">
      <button type="button" className="back-btn" onClick={onBack}>
        ← Back to Companies
      </button>

      <div className="company-hero">
        <div className="company-hero-top">
          <div className="company-logo-lg">🔵</div>
          <div className="company-hero-info">
            <h1>Google</h1>
            <div className="company-hero-sub">
              Alphabet Inc. · Big Tech · Mountain View, CA · Founded 1998
            </div>
            <div className="hero-badges">
              <span className="hero-badge tag-offer">4.7 ⭐ Rating</span>
              <span className="hero-badge tag-round">842 Experiences</span>
              <span className="hero-badge tag-company">
                SWE · PM · DS · UX
              </span>
              <div className="open-roles-badge">
                <div className="pulse" /> 12 Open Roles
              </div>
            </div>
          </div>
          <button
            className="top-btn ghost"
            style={{ marginLeft: 'auto', flexShrink: 0 }}
          >
            🔔 Follow
          </button>
        </div>
        <div className="company-metrics">
          <div className="metric-box">
            <div
              className="metric-val"
              style={{ color: 'var(--green)' }}
            >
              $55
            </div>
            <div className="metric-label">Avg $/hr</div>
          </div>
          <div className="metric-box">
            <div
              className="metric-val"
              style={{ color: 'var(--yellow)' }}
            >
              $9,520
            </div>
            <div className="metric-label">Avg $/month</div>
          </div>
          <div className="metric-box">
            <div className="metric-val">6 wks</div>
            <div className="metric-label">App → Offer</div>
          </div>
          <div className="metric-box">
            <div
              className="metric-val"
              style={{ color: 'var(--accent2)' }}
            >
              62%
            </div>
            <div className="metric-label">OA Pass Rate</div>
          </div>
          <div className="metric-box">
            <div
              className="metric-val"
              style={{ color: 'var(--orange)' }}
            >
              Hard
            </div>
            <div className="metric-label">Difficulty</div>
          </div>
        </div>
      </div>

      <div className="tabs">
        {tabs.map(label => (
          <div
            key={label}
            className={
              'tab-item' + (activeTab === label ? ' active' : '')
            }
            onClick={() => setActiveTab(label)}
          >
            {label}
          </div>
        ))}
      </div>

      <div className="two-col">
        <div>
          <div className="timeline" style={{ marginBottom: 20 }}>
            <div className="section-title">
              🗓 Typical Recruiting Timeline (Summer 2026)
            </div>
            <div
              style={{
                fontSize: 13,
                color: 'var(--text3)',
                marginTop: 6
              }}
            >
              Based on 842 student reports
            </div>
            <div className="timeline-steps">
              <div className="timeline-step done">
                <div className="step-dot">✓</div>
                <div className="step-label">Applications Open</div>
                <div className="step-date">Aug 2025</div>
              </div>
              <div className="timeline-step done">
                <div className="step-dot">✓</div>
                <div className="step-label">OA Sent</div>
                <div className="step-date">Sep–Oct 2025</div>
              </div>
              <div className="timeline-step done">
                <div className="step-dot">✓</div>
                <div className="step-label">Phone Screen</div>
                <div className="step-date">Oct–Nov 2025</div>
              </div>
              <div className="timeline-step current">
                <div className="step-dot">●</div>
                <div className="step-label">Virtual Onsite</div>
                <div className="step-date">Nov 2025–Jan 2026</div>
              </div>
              <div className="timeline-step">
                <div className="step-dot">○</div>
                <div className="step-label">Offers</div>
                <div className="step-date">Jan–Feb 2026</div>
              </div>
            </div>
          </div>

          <div className="panel-card" style={{ marginBottom: 16 }}>
            <div className="section-title" style={{ marginBottom: 16 }}>
              🎤 Interview Breakdown
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 14
              }}
            >
              <div
                style={{
                  padding: 14,
                  background: 'var(--surface)',
                  borderRadius: 10,
                  border: '1px solid var(--border2)'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 8
                  }}
                >
                  <span style={{ fontSize: 18 }}>📝</span>
                  <div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: 'var(--text)'
                      }}
                    >
                      Online Assessment
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: 'var(--text3)'
                      }}
                    >
                      2 LC problems · 75 min
                    </div>
                  </div>
                  <span
                    className="chip chip-green"
                    style={{ marginLeft: 'auto' }}
                  >
                    62% pass rate
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: 'var(--text2)',
                    lineHeight: 1.6
                  }}
                >
                  Usually 1 medium + 1 hard. Topics: arrays, strings, sliding
                  window, DP.{' '}
                  <strong style={{ color: 'var(--yellow)' }}>
                    Common mistake:
                  </strong>{' '}
                  running out of time — practice speed.
                </div>
              </div>

              <div
                style={{
                  padding: 14,
                  background: 'var(--surface)',
                  borderRadius: 10,
                  border: '1px solid var(--border2)'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 8
                  }}
                >
                  <span style={{ fontSize: 18 }}>📞</span>
                  <div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: 'var(--text)'
                      }}
                    >
                      Phone Screen
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: 'var(--text3)'
                      }}
                    >
                      1 LC problem · 45 min
                    </div>
                  </div>
                  <span
                    className="chip chip-purple"
                    style={{ marginLeft: 'auto' }}
                  >
                    ~70% pass
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: 'var(--text2)',
                    lineHeight: 1.6
                  }}
                >
                  One medium coding problem. Interviewer is active — they hint
                  and guide. Explain your thought process out loud the whole
                  time.
                </div>
              </div>

              <div
                style={{
                  padding: 14,
                  background: 'var(--surface)',
                  borderRadius: 10,
                  border: '1px solid var(--border2)'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 8
                  }}
                >
                  <span style={{ fontSize: 18 }}>💻</span>
                  <div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: 'var(--text)'
                      }}
                    >
                      Virtual Onsite (3 rounds)
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: 'var(--text3)'
                      }}
                    >
                      2 coding + 1 Googleyness
                    </div>
                  </div>
                  <span
                    className="chip chip-blue"
                    style={{ marginLeft: 'auto' }}
                  >
                    ~40% pass
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: 'var(--text2)',
                    lineHeight: 1.6
                  }}
                >
                  <strong style={{ color: 'var(--text)' }}>
                    Round 1&2:
                  </strong>{' '}
                  1 medium + 1 hard LC. DP, graphs, trees most common.{` `}
                  <strong style={{ color: 'var(--text)' }}>
                    Round 3 (Googleyness):
                  </strong>{' '}
                  STAR behavioral — leadership, conflict, failure stories.
                </div>
              </div>
            </div>
          </div>

          <div className="section-header">
            <div className="section-title">📡 Recent Experiences</div>
            <button type="button" className="section-link">
              See all 842 →
            </button>
          </div>

          <div className="feed-card">
            <div className="feed-card-top">
              <div
                className="feed-avatar"
                style={{
                  background:
                    'linear-gradient(135deg,#6c63ff,#a78bfa)'
                }}
              >
                JS
              </div>
              <div className="feed-meta">
                <div className="feed-name">Jordan S. · MIT · CS &apos;25</div>
                <div className="feed-detail">
                  SWE Intern — Summer 2026
                </div>
              </div>
              <div className="feed-time">2h ago</div>
            </div>
            <div className="outcome-strip outcome-offer">
              🎉 Offer — $55/hr + $10K housing + $5K relocation
            </div>
            <div className="feed-body">
              3 coding rounds + Googleyness. Hard DP in final round (similar to
              LC 312). Total ~6 weeks. STAR format is crucial.
            </div>
            <div className="tag-row">
              <span className="tag tag-offer">Offer</span>
              <span className="tag tag-topic">DP</span>
              <span className="tag tag-topic">Graphs</span>
            </div>
            <div className="feed-actions">
              <span className="feed-action liked">❤️ 284</span>
              <span className="feed-action">💬 47</span>
              <span className="feed-action">🔖</span>
            </div>
          </div>
        </div>

        <div className="right-panel">
          <div className="panel-card">
            <div className="section-title" style={{ marginBottom: 14 }}>
              💰 Compensation (2025–26)
            </div>
            <table className="comp-table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>$/hr</th>
                  <th>$/mo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="role">SWE Intern</td>
                  <td className="highlight">$55</td>
                  <td style={{ color: 'var(--text2)' }}>$9,534</td>
                </tr>
                <tr>
                  <td className="role">SWE Intern (PhD)</td>
                  <td className="highlight">$65</td>
                  <td style={{ color: 'var(--text2)' }}>$11,267</td>
                </tr>
                <tr>
                  <td className="role">PM Intern</td>
                  <td className="highlight">$50</td>
                  <td style={{ color: 'var(--text2)' }}>$8,667</td>
                </tr>
                <tr>
                  <td className="role">Data Scientist</td>
                  <td className="highlight">$52</td>
                  <td style={{ color: 'var(--text2)' }}>$9,013</td>
                </tr>
                <tr>
                  <td className="role">UX Design Intern</td>
                  <td className="highlight">$42</td>
                  <td style={{ color: 'var(--text2)' }}>$7,280</td>
                </tr>
              </tbody>
            </table>
            <div
              style={{
                background: 'var(--surface)',
                borderRadius: 8,
                padding: 12,
                marginTop: 12
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: 'var(--text3)',
                  fontFamily: "'JetBrains Mono',monospace",
                  marginBottom: 8
                }}
              >
                ADDITIONAL BENEFITS
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: 'var(--text2)',
                  lineHeight: 1.8
                }}
              >
                🏠 Housing stipend: $10K avg
                <br />
                ✈️ Relocation: up to $5K
                <br />
                🍽 Free meals at campus
                <br />
                💻 MacBook Pro provided
                <br />
                🚌 Transport subsidy
              </div>
            </div>
          </div>

          <div className="panel-card">
            <div className="section-title" style={{ marginBottom: 14 }}>
              📊 Outcome Stats
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 13,
                    marginBottom: 6
                  }}
                >
                  <span style={{ color: 'var(--text2)' }}>Offer</span>
                  <span style={{ color: 'var(--green)' }}>22%</span>
                </div>
                <div className="percent-bar">
                  <div
                    className="percent-fill-green"
                    style={{ width: '22%' }}
                  />
                </div>
              </div>
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 13,
                    marginBottom: 6
                  }}
                >
                  <span style={{ color: 'var(--text2)' }}>Rejected</span>
                  <span style={{ color: 'var(--red)' }}>54%</span>
                </div>
                <div className="percent-bar">
                  <div
                    style={{
                      height: '100%',
                      width: '54%',
                      background: 'var(--red)',
                      borderRadius: 3
                    }}
                  />
                </div>
              </div>
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 13,
                    marginBottom: 6
                  }}
                >
                  <span style={{ color: 'var(--text2)' }}>In Process</span>
                  <span style={{ color: 'var(--yellow)' }}>24%</span>
                </div>
                <div className="percent-bar">
                  <div
                    className="percent-fill-yellow"
                    style={{ width: '24%' }}
                  />
                </div>
              </div>
            </div>
            <div
              style={{
                marginTop: 14,
                fontSize: 12,
                color: 'var(--text3)'
              }}
            >
              Based on 842 reported outcomes · Last 6 months
            </div>
          </div>

          <div className="panel-card">
            <div className="section-title" style={{ marginBottom: 14 }}>
              🔥 Hot Topics
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 6
              }}
            >
              <span className="tag tag-topic">Dynamic Programming</span>
              <span className="tag tag-topic">Graphs</span>
              <span className="tag tag-topic">Trees</span>
              <span className="tag tag-topic">Sliding Window</span>
              <span className="tag tag-topic">System Design</span>
              <span className="tag tag-topic">Googleyness</span>
              <span className="tag tag-topic">STAR Method</span>
              <span className="tag tag-topic">BFS/DFS</span>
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
          <div className="page-sub">
            Open internships and new grad roles — updated daily
          </div>
        </div>
        <button className="top-btn primary">+ Add Opportunity</button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 14,
          marginBottom: 24
        }}
      >
        <div className="stat-card">
          <div className="stat-label">Avg Intern Pay</div>
          <div className="stat-value">
            $47.20 <span>/hr</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg Monthly</div>
          <div className="stat-value">
            $8,180 <span>/mo</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Listings</div>
          <div className="stat-value">
            1,847 <span>roles</span>
          </div>
        </div>
      </div>

      <div className="filter-row">
        <button className="filter-btn active">All Roles</button>
        <button className="filter-btn">SWE</button>
        <button className="filter-btn">PM</button>
        <button className="filter-btn">Data Science</button>
        <button className="filter-btn">Quant / Finance</button>
        <button className="filter-btn">Remote Only</button>
        <select
          style={{
            marginLeft: 'auto',
            background: 'var(--surface)',
            border: '1px solid var(--border2)',
            color: 'var(--text2)',
            padding: '8px 12px',
            borderRadius: 8,
            fontFamily: "'DM Sans',sans-serif",
            fontSize: 13
          }}
        >
          <option>Highest Pay</option>
          <option>Most Recent</option>
          <option>Deadline Soon</option>
        </select>
      </div>

      <div className="opp-list">
        {/* Stripe */}
        <div className="opp-card">
          <div className="opp-logo">🟣</div>
          <div>
            <div className="opp-company">Stripe</div>
            <div className="opp-title">Software Engineer Intern</div>
            <div className="opp-tags">
              <span className="tag tag-company">San Francisco</span>
              <span className="tag tag-round">Internship</span>
              <span className="tag tag-topic">Fintech</span>
            </div>
          </div>
          <div className="opp-meta">
            <div className="opp-pay">$60/hr</div>
            <div className="opp-pay-label">$10,400/mo</div>
            <div className="opp-location">📍 San Francisco, CA</div>
            <div style={{ marginTop: 6 }}>
              <span className="deadline-badge deadline-urgent">
                ⏰ 2 days left
              </span>
            </div>
          </div>
        </div>

        {/* OpenAI */}
        <div className="opp-card">
          <div className="opp-logo">⚫</div>
          <div>
            <div className="opp-company">OpenAI</div>
            <div className="opp-title">Research Intern — AI Safety</div>
            <div className="opp-tags">
              <span className="tag tag-company">San Francisco</span>
              <span className="tag tag-round">Research</span>
              <span className="tag tag-topic">AI/ML</span>
            </div>
          </div>
          <div className="opp-meta">
            <div className="opp-pay">$65/hr</div>
            <div className="opp-pay-label">$11,267/mo</div>
            <div className="opp-location">📍 San Francisco, CA</div>
            <div style={{ marginTop: 6 }}>
              <span className="deadline-badge deadline-soon">
                📅 10 days left
              </span>
            </div>
          </div>
        </div>

        {/* Jane Street */}
        <div className="opp-card">
          <div className="opp-logo">🟤</div>
          <div>
            <div className="opp-company">Jane Street</div>
            <div className="opp-title">Software Engineering Intern</div>
            <div className="opp-tags">
              <span className="tag tag-company">New York</span>
              <span className="tag tag-round">Internship</span>
              <span className="tag tag-topic">OCaml</span>
            </div>
          </div>
          <div className="opp-meta">
            <div className="opp-pay">$120/hr</div>
            <div className="opp-pay-label">$20,800/mo</div>
            <div className="opp-location">📍 New York, NY</div>
            <div style={{ marginTop: 6 }}>
              <span className="deadline-badge deadline-soon">
                📅 14 days left
              </span>
            </div>
          </div>
        </div>

        {/* Google */}
        <div className="opp-card">
          <div className="opp-logo">🔵</div>
          <div>
            <div className="opp-company">Google</div>
            <div className="opp-title">
              Software Engineer Intern (Multiple Teams)
            </div>
            <div className="opp-tags">
              <span className="tag tag-company">Mountain View</span>
              <span className="tag tag-round">Internship</span>
              <span className="tag tag-topic">Systems</span>
            </div>
          </div>
          <div className="opp-meta">
            <div className="opp-pay">$55/hr</div>
            <div className="opp-pay-label">$9,534/mo</div>
            <div className="opp-location">📍 Mountain View, CA</div>
            <div style={{ marginTop: 6 }}>
              <span
                style={{
                  fontSize: 11,
                  color: 'var(--green)',
                  fontFamily: "'JetBrains Mono',monospace"
                }}
              >
                Rolling
              </span>
            </div>
          </div>
        </div>

        {/* Goldman */}
        <div className="opp-card">
          <div className="opp-logo">🟧</div>
          <div>
            <div className="opp-company">Goldman Sachs</div>
            <div className="opp-title">Technology Analyst Intern</div>
            <div className="opp-tags">
              <span className="tag tag-company">New York</span>
              <span className="tag tag-round">Internship</span>
              <span className="tag tag-topic">Finance</span>
            </div>
          </div>
          <div className="opp-meta">
            <div className="opp-pay">$44/hr</div>
            <div className="opp-pay-label">$7,627/mo</div>
            <div className="opp-location">📍 New York, NY</div>
            <div style={{ marginTop: 6 }}>
              <span className="deadline-badge deadline-soon">
                📅 18 days left
              </span>
            </div>
          </div>
        </div>

        {/* Netflix */}
        <div className="opp-card">
          <div className="opp-logo">🔴</div>
          <div>
            <div className="opp-company">Netflix</div>
            <div className="opp-title">
              Software Engineer Intern — Platform
            </div>
            <div className="opp-tags">
              <span className="tag tag-company">Los Gatos</span>
              <span className="tag tag-round">Internship</span>
              <span className="tag tag-topic">Distributed Systems</span>
            </div>
          </div>
          <div className="opp-meta">
            <div className="opp-pay">$58/hr</div>
            <div className="opp-pay-label">$10,053/mo</div>
            <div className="opp-location">📍 Los Gatos, CA</div>
            <div style={{ marginTop: 6 }}>
              <span
                style={{
                  fontSize: 11,
                  color: 'var(--green)',
                  fontFamily: "'JetBrains Mono',monospace"
                }}
              >
                Rolling
              </span>
            </div>
          </div>
        </div>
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
          <div className="page-sub">
            Real intern pay data reported by CS students — 4,200+ data points
          </div>
        </div>
        <button className="top-btn primary">+ Add My Offer</button>
      </div>

      <div className="stats-row" style={{ marginBottom: 28 }}>
        <div className="stat-card">
          <div className="stat-label">Avg Intern Pay</div>
          <div className="stat-value">
            $47.20 <span>/hr</span>
          </div>
          <div className="stat-change">↑ $2.40 YoY</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Highest Reported</div>
          <div className="stat-value">
            $120 <span>/hr</span>
          </div>
          <div className="stat-change">Jane Street 2026</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Data Points</div>
          <div className="stat-value">
            4,218 <span>offers</span>
          </div>
          <div className="stat-change">↑ 380 this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg Monthly (incl. housing)</div>
          <div className="stat-value">
            $10.4K <span>/mo</span>
          </div>
          <div className="stat-change">Top 10% get $18K+</div>
        </div>
      </div>

      <div className="panel-card">
        <div className="section-header">
          <div className="section-title">
            Top Paying Companies — Summer 2026 Internships
          </div>
          <div
            className="filter-row"
            style={{ marginBottom: 0, gap: 6 }}
          >
            <button
              className="filter-btn active"
              style={{ padding: '5px 12px', fontSize: 12 }}
            >
              All Roles
            </button>
            <button
              className="filter-btn"
              style={{ padding: '5px 12px', fontSize: 12 }}
            >
              SWE Only
            </button>
            <button
              className="filter-btn"
              style={{ padding: '5px 12px', fontSize: 12 }}
            >
              Quant Only
            </button>
          </div>
        </div>

        <table className="comp-table" style={{ marginTop: 8 }}>
          <thead>
            <tr>
              <th style={{ paddingBottom: 10 }}>Company</th>
              <th>Role</th>
              <th>$/hr</th>
              <th>$/mo</th>
              <th>Housing</th>
              <th>Location</th>
              <th>Reports</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <span style={{ fontSize: 16 }}>🟤</span>{' '}
                <strong style={{ color: 'var(--text)' }}>Jane Street</strong>
              </td>
              <td className="role">SWE Intern</td>
              <td className="highlight">$120</td>
              <td style={{ color: 'var(--text2)' }}>$20,800</td>
              <td style={{ color: 'var(--text3)' }}>—</td>
              <td style={{ color: 'var(--text3)' }}>New York</td>
              <td>
                <span className="chip">48</span>
              </td>
            </tr>
            <tr>
              <td>
                <span style={{ fontSize: 16 }}>⚫</span>{' '}
                <strong style={{ color: 'var(--text)' }}>OpenAI</strong>
              </td>
              <td className="role">Research Intern</td>
              <td className="highlight">$65</td>
              <td style={{ color: 'var(--text2)' }}>$11,267</td>
              <td style={{ color: 'var(--green)' }}>$8K</td>
              <td style={{ color: 'var(--text3)' }}>SF Bay Area</td>
              <td>
                <span className="chip">31</span>
              </td>
            </tr>
            <tr>
              <td>
                <span style={{ fontSize: 16 }}>🟣</span>{' '}
                <strong style={{ color: 'var(--text)' }}>Stripe</strong>
              </td>
              <td className="role">SWE Intern</td>
              <td className="highlight">$60</td>
              <td style={{ color: 'var(--text2)' }}>$10,400</td>
              <td style={{ color: 'var(--green)' }}>$3K</td>
              <td style={{ color: 'var(--text3)' }}>SF Bay Area</td>
              <td>
                <span className="chip">87</span>
              </td>
            </tr>
            <tr>
              <td>
                <span style={{ fontSize: 16 }}>🔴</span>{' '}
                <strong style={{ color: 'var(--text)' }}>Netflix</strong>
              </td>
              <td className="role">SWE Intern</td>
              <td className="highlight">$58</td>
              <td style={{ color: 'var(--text2)' }}>$10,053</td>
              <td style={{ color: 'var(--text3)' }}>—</td>
              <td style={{ color: 'var(--text3)' }}>Los Gatos</td>
              <td>
                <span className="chip">42</span>
              </td>
            </tr>
            <tr>
              <td>
                <span style={{ fontSize: 16 }}>🔵</span>{' '}
                <strong style={{ color: 'var(--text)' }}>Google</strong>
              </td>
              <td className="role">SWE Intern</td>
              <td className="highlight">$55</td>
              <td style={{ color: 'var(--text2)' }}>$9,534</td>
              <td style={{ color: 'var(--green)' }}>$10K</td>
              <td style={{ color: 'var(--text3)' }}>Mountain View</td>
              <td>
                <span className="chip">312</span>
              </td>
            </tr>
            <tr>
              <td>
                <span style={{ fontSize: 16 }}>🟦</span>{' '}
                <strong style={{ color: 'var(--text)' }}>Meta</strong>
              </td>
              <td className="role">SWE Intern</td>
              <td className="highlight">$52</td>
              <td style={{ color: 'var(--text2)' }}>$9,013</td>
              <td style={{ color: 'var(--green)' }}>$9K</td>
              <td style={{ color: 'var(--text3)' }}>Menlo Park</td>
              <td>
                <span className="chip">278</span>
              </td>
            </tr>
            <tr>
              <td>
                <span style={{ fontSize: 16 }}>🟠</span>{' '}
                <strong style={{ color: 'var(--text)' }}>Amazon</strong>
              </td>
              <td className="role">SDE Intern</td>
              <td className="highlight">$48</td>
              <td style={{ color: 'var(--text2)' }}>$8,320</td>
              <td style={{ color: 'var(--green)' }}>$5K</td>
              <td style={{ color: 'var(--text3)' }}>Seattle</td>
              <td>
                <span className="chip">401</span>
              </td>
            </tr>
            <tr>
              <td>
                <span style={{ fontSize: 16 }}>🔷</span>{' '}
                <strong style={{ color: 'var(--text)' }}>Microsoft</strong>
              </td>
              <td className="role">SWE Intern</td>
              <td className="highlight">$46</td>
              <td style={{ color: 'var(--text2)' }}>$7,973</td>
              <td style={{ color: 'var(--green)' }}>$4.5K</td>
              <td style={{ color: 'var(--text3)' }}>Redmond</td>
              <td>
                <span className="chip">367</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LandingPage({ onEnter }) {
  return (
    <div className="landing">
      <div className="landing-nav">
        <div className="landing-logo-inline">
          <div className="logo-icon">IQ</div>
          <div className="logo-text">InterviewIQ</div>
        </div>
        <div className="landing-nav-cta">
          <div className="landing-nav-links">
            <span>Product</span>
            <span>For Schools</span>
            <span>Pricing</span>
            <span>FAQ</span>
          </div>
          <button className="top-btn ghost">Log in</button>
          <button className="top-btn primary" onClick={onEnter}>
            Enter recruiting hub
          </button>
        </div>
      </div>

      <main className="landing-main">
        <section className="landing-left">
          <div className="landing-eyebrow">
            <span
              style={{
                display: 'inline-flex',
                width: 8,
                height: 8,
                borderRadius: '999px',
                background:
                  'radial-gradient(circle, var(--accent2), transparent)'
              }}
            />
            Built for CS recruiting season — not for HR
          </div>
          <h1 className="landing-hero">
            Never be{' '}
            <span className="gradient">blindsided by recruiting</span> again.
          </h1>
          <p className="landing-sub">
            InterviewIQ is the CS student recruiting intelligence layer —
            real-time company timelines, interview breakdowns, and comp data
            from thousands of students who just went through it. Before you
            apply anywhere, you check here.
          </p>
          <div className="landing-cta-row">
            <button
              className="top-btn primary"
              style={{ padding: '10px 22px', fontSize: 14 }}
              onClick={onEnter}
            >
              Get live recruiting intel
            </button>
            <button
              className="top-btn ghost"
              style={{ padding: '10px 16px', fontSize: 13 }}
              onClick={onEnter}
            >
              Browse Google & Meta data
            </button>
          </div>
          <p className="landing-secondary">
            No credit card. Unlock full access by inviting 5 CS friends.
          </p>

          <div className="landing-metrics">
            <div className="landing-metric">
              <div className="landing-metric-label">
                VERIFIED STUDENT EXPERIENCES
              </div>
              <div className="landing-metric-value">42,819+</div>
            </div>
            <div className="landing-metric">
              <div className="landing-metric-label">
                COMPANIES WITH LIVE INTEL
              </div>
              <div className="landing-metric-value">890</div>
            </div>
            <div className="landing-metric">
              <div className="landing-metric-label">
                AVG OFFER UPLIFT VS. PEERS
              </div>
              <div className="landing-metric-value">
                <span style={{ color: 'var(--green)' }}>+12%</span>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-right">
          <div className="landing-glass">
            <div className="landing-glass-header">
              <div>
                <div
                  style={{
                    fontSize: 11,
                    color: 'var(--text3)',
                    fontFamily: "'JetBrains Mono',monospace",
                    marginBottom: 2
                  }}
                >
                  LIVE SNAPSHOT
                </div>
                <div className="landing-glass-title">
                  Google SWE Intern · Summer 2026
                </div>
              </div>
              <div className="landing-glass-chip">
                842 student signals · last 90 days
              </div>
            </div>

            <div className="landing-glass-body">
              <div className="landing-mini-row">
                <div>
                  <div className="landing-mini-label">CURRENT PHASE</div>
                  <div className="landing-mini-value">Virtual Onsites</div>
                </div>
                <div>
                  <div className="landing-mini-label">AVG PAY</div>
                  <div className="landing-mini-value">$55/hr · $9.5K/mo</div>
                </div>
              </div>

              <div className="landing-steps">
                <div className="landing-step-pill">
                  <span>Apps open</span>
                  <span>✓</span>
                </div>
                <div className="landing-step-pill">
                  <span>OA sent</span>
                  <span>✓</span>
                </div>
                <div className="landing-step-pill current">
                  <span>Virtual onsites</span>
                  <span>Now</span>
                </div>
                <div className="landing-step-pill">
                  <span>Offers drop</span>
                  <span>Jan</span>
                </div>
              </div>

              <div className="landing-feed-preview">
                <div className="landing-feed-line">
                  <strong>“3 rounds, 2 DP + 1 graph.”</strong> · MIT ʼ25 ·
                  offer at $55/hr + $10K housing
                </div>
                <div className="landing-feed-line">
                  <strong>“OA this year was brutal.”</strong> 62% pass rate ·
                  most missed on time, not correctness.
                </div>
                <div className="landing-feed-line">
                  Live pings when{' '}
                  <strong style={{ color: 'var(--accent2)' }}>
                    Google OAs drop
                  </strong>{' '}
                  at your school.
                </div>
                <div className="landing-footnote">
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '999px',
                      background: 'var(--green)'
                    }}
                  />
                  Data unlocked only after you add your own outcome — no more
                  guessing in the dark.
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(PAGES.LANDING);
  const mainRef = useRef(null);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo(0, 0);
    }
  }, [currentPage]);

  if (currentPage === PAGES.LANDING) {
    return <LandingPage onEnter={() => setCurrentPage(PAGES.HOME)} />;
  }

  let pageContent;
  if (currentPage === PAGES.HOME) {
    pageContent = (
      <HomePage onNavigateFeed={() => setCurrentPage(PAGES.FEED)} />
    );
  } else if (currentPage === PAGES.FEED) {
    pageContent = <FeedPage />;
  } else if (currentPage === PAGES.COMPANIES) {
    pageContent = (
      <CompaniesPage
        onOpenGoogle={() => setCurrentPage(PAGES.COMPANY_GOOGLE)}
      />
    );
  } else if (currentPage === PAGES.COMPANY_GOOGLE) {
    pageContent = (
      <GoogleCompanyPage
        onBack={() => setCurrentPage(PAGES.COMPANIES)}
      />
    );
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

