import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Home, 
  Briefcase, 
  Newspaper, 
  User, 
  ChevronLeft, 
  X, 
  Clock, 
  Share2, 
  Bookmark,
  ChevronRight,
  IndianRupee,
  GraduationCap
} from 'lucide-react';
import './index.css';

const MOCK_NEWS = [
  {
    id: 1,
    title: "City council announces new development projects for local parks",
    time: "2 hours ago",
    district: "Warangal",
    isJobAdjacent: false,
    content: "The city council today unveiled a comprehensive plan to upgrade three major parks in the district, adding new walking trails, children's play areas, and improved lighting.",
    image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&q=80&w=400&h=300"
  },
  {
    id: 2,
    title: "Mega Factory hiring 200 workers in Warangal district next week",
    time: "4 hours ago",
    district: "Warangal",
    isJobAdjacent: true,
    content: "A major manufacturing unit just outside the city has announced a mass recruitment drive to fill 200 open positions, ranging from assembly line workers to shift supervisors. The walk-in interviews are scheduled for next Monday.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400&h=300"
  },
  {
    id: 3,
    title: "Local cricket tournament finals scheduled for Sunday at Main Stadium",
    time: "6 hours ago",
    district: "Warangal",
    isJobAdjacent: false,
    content: "The highly anticipated district cricket tournament will conclude this Sunday. Expect heavy traffic around the stadium area.",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=400&h=300"
  },
  {
    id: 4,
    title: "New tech park expected to generate thousands of employment opportunities",
    time: "1 day ago",
    district: "Warangal",
    isJobAdjacent: true,
    content: "The foundation stone for the new IT park was laid yesterday. Officials expect it to be operational within 18 months, creating significant job opportunities for local youth.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400&h=300"
  },
  {
    id: 5,
    title: "Monsoon arrives early, farmers advised to prepare for heavy rainfall",
    time: "1 day ago",
    district: "Warangal",
    isJobAdjacent: false,
    content: "The meteorological department has issued a yellow alert for the district, advising farmers to take necessary precautions for their crops.",
    image: "https://images.unsplash.com/photo-1534088568595-a066f410cbda?auto=format&fit=crop&q=80&w=400&h=300"
  }
];

const MOCK_JOBS = [
  { id: 101, title: "Delivery Executive", company: "FastLogistics", salary: "₹18,000 - ₹22,000", location: "Warangal", exp: "Fresher" },
  { id: 102, title: "Retail Sales Associate", company: "MegaMart Stores", salary: "₹12,000 - ₹15,000", location: "Warangal", exp: "1-2 Years" },
  { id: 103, title: "Warehouse Worker", company: "SupplyChain Inc", salary: "₹15,000 - ₹20,000", location: "Warangal", exp: "Fresher" },
  { id: 104, title: "Data Entry Operator", company: "TechSolutions", salary: "₹14,000 - ₹16,000", location: "Warangal", exp: "6+ Months" },
];

export default function App() {
  const [demoMode, setDemoMode] = useState(true);
  const [currentScreen, setCurrentScreen] = useState('feed'); // feed, news_detail, jobs_preview, job_detail
  const [activeArticle, setActiveArticle] = useState(null);
  const [activeJob, setActiveJob] = useState(null);
  const [hasInteractedWithJobContent, setHasInteractedWithJobContent] = useState(false);
  const [nudgeDismissed, setNudgeDismissed] = useState(false);
  
  // Reset nudge state when demo mode toggles
  useEffect(() => {
    setHasInteractedWithJobContent(false);
    setNudgeDismissed(false);
  }, [demoMode]);

  const handleArticleClick = (article) => {
    setActiveArticle(article);
    setCurrentScreen('news_detail');
    if (article.isJobAdjacent) {
      setHasInteractedWithJobContent(true);
    }
  };

  const handleBackToFeed = () => {
    setCurrentScreen('feed');
    setActiveArticle(null);
  };

  const handleSeeAllJobs = () => {
    setCurrentScreen('jobs_preview');
  };
  
  const handleJobClick = (job) => {
    setActiveJob(job);
    setCurrentScreen('job_detail');
  };
  
  const handleBackToJobs = () => {
    setCurrentScreen('jobs_preview');
    setActiveJob(null);
  };
  
  const handleDismissNudge = (e) => {
    e.stopPropagation();
    setNudgeDismissed(true);
  };

  return (
    <>
      {/* DEMO CONTROLS */}
      <div className="demo-controls">
        <div className="demo-title">Prototype Controls</div>
        <div className="demo-toggle" onClick={() => setDemoMode(!demoMode)}>
          <div className={`toggle-switch ${demoMode ? 'on' : ''}`}>
            <div className="toggle-knob"></div>
          </div>
          <span>Show Nudge Feature</span>
        </div>
        <div className="demo-note">
          <strong>Note:</strong> Trigger condition shown here as a fixed demo state for illustration. 
          Production version would require a real cross-app identity and signal layer, not shown in this prototype.
        </div>
      </div>

      {/* MOBILE APP FRAME */}
      <div className="mobile-container">
        
        {/* APP RENDERER */}
        {currentScreen === 'feed' && (
          <>
            <div className="header">
              <div className="header-title">
                Lokal
              </div>
              <div className="header-location">
                <MapPin size={16} /> Warangal District
              </div>
            </div>
            
            <div className="content-area">
              <div className="news-feed">
                {MOCK_NEWS.map((news, index) => {
                  const showNudgeAfterThis = index === 1; // Inject nudge after the 2nd article (which is job-adjacent)
                  const shouldShowNudge = demoMode && hasInteractedWithJobContent && !nudgeDismissed;

                  return (
                    <React.Fragment key={news.id}>
                      <div className="news-card" onClick={() => handleArticleClick(news)}>
                        <div className="news-content">
                          <h3 className="news-title">{news.title}</h3>
                          <div className="news-meta">
                            <span>{news.time}</span> • <span>{news.district}</span>
                          </div>
                        </div>
                        <img className="news-image" src={news.image} alt={news.title} />
                      </div>
                      
                      {showNudgeAfterThis && shouldShowNudge && (
                        <div className="nudge-card">
                          <div className="nudge-header">
                            <div className="nudge-title-container">
                              <Briefcase size={20} color="#EA580C" />
                              <span className="nudge-brand">Sahi Jobs</span>
                            </div>
                            <button className="nudge-close" onClick={handleDismissNudge}>
                              <X size={16} />
                            </button>
                          </div>
                          
                          <h4 className="nudge-title">Looking for work nearby? See open jobs in Warangal district</h4>
                          
                          <div className="nudge-jobs-preview">
                            {MOCK_JOBS.slice(0, 2).map(job => (
                              <div key={job.id} className="nudge-job-item">
                                <div className="nudge-job-info">
                                  <span className="nudge-job-title">{job.title}</span>
                                  <span className="nudge-job-salary">{job.salary}</span>
                                </div>
                                <ChevronRight size={16} color="#9CA3AF" />
                              </div>
                            ))}
                          </div>
                          
                          <button className="nudge-cta" onClick={handleSeeAllJobs}>
                            See all jobs on Sahi Jobs
                          </button>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            <div className="bottom-nav">
              <div className="nav-item active"><Home size={24} /><span>News</span></div>
              <div className="nav-item"><Briefcase size={24} /><span>Jobs</span></div>
              <div className="nav-item"><Newspaper size={24} /><span>Classifieds</span></div>
              <div className="nav-item"><User size={24} /><span>Profile</span></div>
            </div>
          </>
        )}

        {currentScreen === 'news_detail' && activeArticle && (
          <div className="detail-screen">
            <div className="screen-header">
              <button className="back-btn" onClick={handleBackToFeed}>
                <ChevronLeft size={24} />
              </button>
              <span className="screen-title">Article</span>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: '16px' }}>
                <Bookmark size={20} color="#4B5563" />
                <Share2 size={20} color="#4B5563" />
              </div>
            </div>
            <div className="content-area" style={{ paddingBottom: 0 }}>
              <div className="article-content">
                <h1 className="article-title">{activeArticle.title}</h1>
                <div className="article-meta">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '12px' }}>
                    <Clock size={14} /> {activeArticle.time}
                  </div>
                </div>
                <img className="article-image" src={activeArticle.image} alt="" />
                <div className="article-body">
                  {activeArticle.content}
                </div>
              </div>
            </div>
          </div>
        )}

        {currentScreen === 'jobs_preview' && (
          <div className="jobs-screen">
            <div className="screen-header" style={{ backgroundColor: '#FFF7ED', borderBottom: '1px solid #FED7AA' }}>
              <button className="back-btn" onClick={handleBackToFeed}>
                <ChevronLeft size={24} />
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Briefcase size={20} color="#EA580C" />
                <span className="screen-title" style={{ color: '#EA580C' }}>Sahi Jobs Warangal</span>
              </div>
            </div>
            
            <div className="content-area">
              <div className="jobs-list">
                {MOCK_JOBS.map(job => (
                  <div key={job.id} className="job-card" onClick={() => handleJobClick(job)}>
                    <div className="job-card-header">
                      <div>
                        <h3 className="job-card-title">{job.title}</h3>
                        <div className="job-card-company">{job.company}</div>
                      </div>
                      <span className="job-tag">Hiring</span>
                    </div>
                    
                    <div className="job-details-row">
                      <div className="job-detail-item">
                        <IndianRupee size={16} />
                        {job.salary}
                      </div>
                      <div className="job-detail-item">
                        <MapPin size={16} />
                        {job.location}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {currentScreen === 'job_detail' && activeJob && (
          <div className="detail-screen">
            <div className="screen-header">
              <button className="back-btn" onClick={handleBackToJobs}>
                <ChevronLeft size={24} />
              </button>
              <span className="screen-title">Job Details</span>
            </div>
            <div className="content-area" style={{ paddingBottom: '90px' }}>
              <div style={{ padding: '24px 20px', backgroundColor: '#FFF7ED', borderBottom: '1px solid #FED7AA' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>{activeJob.title}</h1>
                <div style={{ fontSize: '1rem', color: '#4B5563', marginBottom: '16px' }}>{activeJob.company}</div>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'white', padding: '6px 12px', borderRadius: '100px', fontSize: '0.875rem', fontWeight: 500, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                    <IndianRupee size={16} color="#059669" />
                    {activeJob.salary}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'white', padding: '6px 12px', borderRadius: '100px', fontSize: '0.875rem', fontWeight: 500, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                    <GraduationCap size={16} color="#2563EB" />
                    {activeJob.exp}
                  </div>
                </div>
              </div>
              
              <div style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '12px' }}>Job Description</h3>
                <p style={{ color: '#4B5563', lineHeight: 1.6, marginBottom: '24px' }}>
                  We are looking for a responsible {activeJob.title} to join our team in {activeJob.location}. 
                  The ideal candidate will have a strong work ethic and the ability to work independently.
                </p>
                
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '12px' }}>Requirements</h3>
                <ul style={{ color: '#4B5563', lineHeight: 1.6, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <li>Valid identification and address proof</li>
                  <li>Ability to communicate in local language</li>
                  <li>Willingness to work flexible hours</li>
                </ul>
              </div>
            </div>
            
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 20px', backgroundColor: 'white', borderTop: '1px solid #E5E7EB', zIndex: 10 }}>
              <button style={{ width: '100%', padding: '14px', backgroundColor: '#EA580C', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer' }}>
                Apply Now
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
