import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Newspaper, 
  Briefcase, 
  Store, 
  User, 
  X, 
  Eye, 
  PhoneCall, 
  MousePointerClick,
  CheckCircle,
  TrendingUp,
  Settings
} from 'lucide-react';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isComparisonState, setIsComparisonState] = useState(false);
  const [language, setLanguage] = useState('en'); // 'en' or 'hi'
  const [isRenewed, setIsRenewed] = useState(false);

  // Sample Data for first vs second listing
  const reportData = {
    first: {
      reach: '1,400',
      visits: '215',
      calls: '6',
      reachDelta: null,
      visitsDelta: null,
      callsDelta: null
    },
    second: {
      reach: '1,650',
      visits: '250',
      calls: '9',
      reachDelta: '+18%',
      visitsDelta: '+16%',
      callsDelta: '+50%'
    }
  };

  const currentData = isComparisonState ? reportData.second : reportData.first;

  // Translations
  const t = {
    en: {
      intro: `Your ad reached **${currentData.reach}** people in Warangal district.`,
      reachLabel: 'Total Reach',
      visitsLabel: 'Profile Visits',
      callsLabel: 'Call Clicks',
      renewCTA: 'Renew for 7 more days',
      vsLast: 'vs your last listing'
    },
    hi: {
      intro: `आपके विज्ञापन ने वारंगल जिले में **${currentData.reach}** लोगों तक पहुँच बनाई।`,
      reachLabel: 'कुल पहुँच',
      visitsLabel: 'प्रोफ़ाइल विज़िट',
      callsLabel: 'कॉल क्लिक',
      renewCTA: 'अगले 7 दिनों के लिए नवीनीकृत करें',
      vsLast: 'पिछले विज्ञापन की तुलना में'
    }
  };

  const handleRenew = () => {
    setIsRenewed(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsRenewed(false);
    }, 3000);
  };

  const openModal = () => {
    setIsModalOpen(true);
    setIsRenewed(false);
  };

  return (
    <>
      {/* Dev Demo Controls */}
      <div className="demo-controls">
        <div className="demo-title"><Settings size={16} style={{display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom'}}/> Prototype Controls</div>
        <div className="control-group">
          <span className="control-label">Listing Data State</span>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={isComparisonState} 
              onChange={(e) => setIsComparisonState(e.target.checked)} 
            />
            <span className="slider"></span>
            <span className="toggle-text">{isComparisonState ? '2nd Listing (vs last)' : '1st Listing (Baseline)'}</span>
          </label>
        </div>
        <div className="control-group">
          <span className="control-label">Card Language</span>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={language === 'hi'} 
              onChange={(e) => setLanguage(e.target.checked ? 'hi' : 'en')} 
            />
            <span className="slider"></span>
            <span className="toggle-text">{language === 'hi' ? 'Hindi (hi)' : 'English (en)'}</span>
          </label>
        </div>
      </div>

      <div className="mobile-container">
        {/* Header */}
        <div className="top-bar">
          <MapPin className="location-icon" size={18} />
          Warangal
        </div>

        {/* Main Content */}
        <div className="main-content">
          <div className="dashboard-card">
            <div className="biz-header">
              <div className="biz-avatar">S</div>
              <div className="biz-info">
                <h2>Sharma Electronics</h2>
                <p>Electronics Store • Warangal</p>
              </div>
            </div>
            
            <div className="status-badge">
              <div className="status-dot"></div>
              Live (Day 7 of 7)
            </div>

            <button className="primary-btn" onClick={openModal}>
              View Report Card
            </button>
          </div>
          
          <h3 style={{fontSize: '1rem', marginBottom: '12px', color: 'var(--text-main)'}}>Recent Updates in Warangal</h3>
          
          {/* Dummy skeleton content to make it look like a feed */}
          {[1,2,3].map(i => (
            <div key={i} style={{background: 'white', padding: '16px', borderRadius: '12px', marginBottom: '16px', display: 'flex', gap: '12px'}}>
              <div style={{width: '60px', height: '60px', borderRadius: '8px', background: '#E5E7EB'}}></div>
              <div style={{flex: 1}}>
                <div style={{height: '14px', background: '#E5E7EB', borderRadius: '4px', marginBottom: '8px', width: '90%'}}></div>
                <div style={{height: '14px', background: '#E5E7EB', borderRadius: '4px', marginBottom: '8px', width: '60%'}}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Nav */}
        <div className="bottom-nav">
          <div className="nav-item">
            <Newspaper className="nav-icon" size={24} />
            <span>News</span>
          </div>
          <div className="nav-item">
            <Briefcase className="nav-icon" size={24} />
            <span>Jobs</span>
          </div>
          <div className="nav-item">
            <Store className="nav-icon" size={24} />
            <span>Classifieds</span>
          </div>
          <div className="nav-item active">
            <User className="nav-icon" size={24} />
            <span>Profile</span>
          </div>
        </div>

        {/* Modal Overlay */}
        <div className={`modal-overlay ${isModalOpen ? 'open' : ''}`}>
          <div className="bottom-sheet">
            <div className="sheet-handle"></div>
            
            {!isRenewed ? (
              <div className="report-message-card">
                <button className="close-btn" onClick={() => setIsModalOpen(false)}>
                  <X size={18} />
                </button>
                
                <div className="report-header">
                  <div className="report-title">📊 Report Card</div>
                  <div className="lang-toggle">
                    <button 
                      className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                      onClick={() => setLanguage('en')}
                    >
                      EN
                    </button>
                    <button 
                      className={`lang-btn ${language === 'hi' ? 'active' : ''}`}
                      onClick={() => setLanguage('hi')}
                    >
                      हिं
                    </button>
                  </div>
                </div>

                <div 
                  className="report-intro" 
                  dangerouslySetInnerHTML={{
                    __html: t[language].intro.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  }} 
                />

                <div className="stats-grid">
                  <div className="stat-row">
                    <div className="stat-icon"><Eye size={20} /></div>
                    <div className="stat-info">
                      <div className="stat-value">{currentData.reach}</div>
                      <div className="stat-label">{t[language].reachLabel}</div>
                    </div>
                    {isComparisonState && currentData.reachDelta && (
                      <div className="stat-comparison">
                        <TrendingUp size={12} className="arrow" /> {currentData.reachDelta} <span style={{color: 'var(--text-muted)', fontWeight: 'normal', marginLeft: '4px'}}>{t[language].vsLast}</span>
                      </div>
                    )}
                  </div>

                  <div className="stat-row">
                    <div className="stat-icon"><MousePointerClick size={20} /></div>
                    <div className="stat-info">
                      <div className="stat-value">{currentData.visits}</div>
                      <div className="stat-label">{t[language].visitsLabel}</div>
                    </div>
                    {isComparisonState && currentData.visitsDelta && (
                      <div className="stat-comparison">
                        <TrendingUp size={12} className="arrow" /> {currentData.visitsDelta} <span style={{color: 'var(--text-muted)', fontWeight: 'normal', marginLeft: '4px'}}>{t[language].vsLast}</span>
                      </div>
                    )}
                  </div>

                  <div className="stat-row">
                    <div className="stat-icon"><PhoneCall size={20} /></div>
                    <div className="stat-info">
                      <div className="stat-value">{currentData.calls}</div>
                      <div className="stat-label">{t[language].callsLabel}</div>
                    </div>
                    {isComparisonState && currentData.callsDelta && (
                      <div className="stat-comparison">
                        <TrendingUp size={12} className="arrow" /> {currentData.callsDelta} <span style={{color: 'var(--text-muted)', fontWeight: 'normal', marginLeft: '4px'}}>{t[language].vsLast}</span>
                      </div>
                    )}
                  </div>
                </div>

                <button className="primary-btn" onClick={handleRenew}>
                  {t[language].renewCTA}
                </button>
              </div>
            ) : (
              <div className="report-message-card confirmation-state">
                <div className="check-circle">
                  <CheckCircle size={40} />
                </div>
                <h3>Ad Renewed Successfully</h3>
                <p>Your ad will continue to be shown in Warangal for another 7 days.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
