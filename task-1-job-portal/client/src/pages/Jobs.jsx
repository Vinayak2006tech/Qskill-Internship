import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import api, { getErrorMessage } from '../api/axios';
import JobCard from '../components/JobCard';
import SkeletonCard from '../components/SkeletonCard';
import HumanoidGuide from '../components/HumanoidGuide';

const JOB_TYPES = [
  { value: '', label: 'All job types' },
  { value: 'full-time', label: 'Full-time' },
  { value: 'part-time', label: 'Part-time' },
  { value: 'remote', label: 'Remote' },
  { value: 'internship', label: 'Internship' },
];

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const [debouncedSearch, setDebouncedSearch] = useState(searchParams.get('search') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [type, setType] = useState(searchParams.get('type') || '');
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1);

  const [jobs, setJobs] = useState([]);
  const [locations, setLocations] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Debounce search input (350ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Keep URL query params in sync
  useEffect(() => {
    const next = {};
    if (debouncedSearch.trim()) next.search = debouncedSearch.trim();
    if (location) next.location = location;
    if (type) next.type = type;
    if (page > 1) next.page = String(page);
    setSearchParams(next, { replace: true });
  }, [debouncedSearch, location, type, page, setSearchParams]);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/jobs', {
        params: {
          search: debouncedSearch.trim() || undefined,
          location: location || undefined,
          type: type || undefined,
          page,
          limit: 6,
        },
      });
      setJobs(data.jobs || []);
      setLocations(data.locations || []);
      setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load jobs right now.'));
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, location, type, page]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const resetFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setLocation('');
    setType('');
    setPage(1);
  };

  const hasFilters = Boolean(searchInput.trim() || location || type);

  return (
    <div>
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.4rem' }}>Open positions</h1>
        <p className="muted">
          {loading
            ? 'Looking through available roles...'
            : `${pagination.total} ${pagination.total === 1 ? 'role' : 'roles'} matching your preferences`}
        </p>
      </div>

      <div className="filters-bar">
        <div className="field">
          <label htmlFor="jobs-search" className="label">
            Search
          </label>
          <div style={{ position: 'relative' }}>
            <Search
              size={17}
              className="muted"
              aria-hidden="true"
              style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              id="jobs-search"
              type="search"
              className="input"
              style={{ paddingLeft: '2.5rem' }}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Title, company, or keyword..."
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="jobs-location" className="label">
            Location
          </label>
          <select
            id="jobs-location"
            className="select"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="jobs-type" className="label">
            Job type
          </label>
          <select
            id="jobs-type"
            className="select"
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setPage(1);
            }}
          >
            {JOB_TYPES.map((t) => (
              <option key={t.value || 'all'} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="jobs-grid">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : error ? (
        <div className="state-box" role="alert">
          <HumanoidGuide variant="shrug" size={120} />
          <h3>We hit a small snag</h3>
          <p className="muted">{error}</p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={fetchJobs}>
            <RotateCcw size={15} aria-hidden="true" /> Try again
          </button>
        </div>
      ) : jobs.length === 0 ? (
        <div className="state-box">
          <HumanoidGuide variant="shrug" size={136} />
          <h3>Nothing here yet. Let&apos;s find you something great.</h3>
          <p className="muted" style={{ maxWidth: '42ch' }}>
            No roles matched those filters. Try broadening your search or clearing
            a filter to see what else is open.
          </p>
          {hasFilters && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={resetFilters}>
              Clear all filters
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="jobs-grid">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>

          {pagination.totalPages > 1 && (
            <nav className="pagination" aria-label="Pagination">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft size={16} aria-hidden="true" /> Previous
              </button>
              <span className="muted" style={{ fontSize: '0.92rem' }}>
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next <ChevronRight size={16} aria-hidden="true" />
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
