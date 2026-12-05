import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import api from '../api/axios';
import HumanoidGuide from '../components/HumanoidGuide';
import JobCard from '../components/JobCard';
import SkeletonCard from '../components/SkeletonCard';

export default function Home() {
  const [query, setQuery] = useState('');
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    api
      .get('/jobs', { params: { limit: 4, page: 1 } })
      .then(({ data }) => {
        if (active) setFeaturedJobs(data.jobs || []);
      })
      .catch(() => {
        if (active) setFeaturedJobs([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/jobs?search=${encodeURIComponent(trimmed)}` : '/jobs');
  };

  return (
    <div>
      <section className="hero">
        <div>
          <span className="badge badge-sage" style={{ marginBottom: '1rem' }}>
            Thoughtful roles, zero noise
          </span>
          <h1 className="hero-title">Looking for your next role?</h1>
          <p className="hero-subtitle">
            Browse curated openings from teams that value craft, clarity, and
            human-paced work. Apply in seconds with a short note.
          </p>

          <form onSubmit={handleSearch} className="search-bar-pill" role="search">
            <label htmlFor="home-search" className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)' }}>
              Search jobs by title, company, or keyword
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flex: 1 }}>
              <Search size={18} className="muted" aria-hidden="true" />
              <input
                id="home-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try “Product Designer”, “Remote”, or “React”..."
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Explore jobs
            </button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <HumanoidGuide variant="wave" size={172} />
          <p className="muted" style={{ fontSize: '0.9rem', marginTop: '0.25rem' }}>
            “Hi! I&apos;m here to help you find a great fit.”
          </p>
        </div>
      </section>

      <section style={{ marginTop: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem' }}>Freshly posted roles</h2>
            <p className="muted" style={{ fontSize: '0.95rem' }}>
              A few recent openings to get you started.
            </p>
          </div>
          <Link to="/jobs" className="btn btn-secondary btn-sm">
            View all jobs <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {loading ? (
          <div className="jobs-grid">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : featuredJobs.length > 0 ? (
          <div className="jobs-grid">
            {featuredJobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        ) : (
          <div className="state-box">
            <HumanoidGuide variant="shrug" size={120} />
            <h3>Nothing here yet.</h3>
            <p className="muted">Check back soon—new roles are added regularly.</p>
          </div>
        )}
      </section>
    </div>
  );
}
