import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, MapPin, CheckCircle2, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import HumanoidGuide from '../components/HumanoidGuide';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [job, setJob] = useState(null);
  const [alreadyApplied, setAlreadyApplied] = useState(false);
  const [coverNote, setCoverNote] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const jobRes = await api.get(`/jobs/${id}`);
        if (!active) return;
        setJob(jobRes.data.job);

        if (isAuthenticated) {
          const appsRes = await api.get('/applications/me');
          if (!active) return;
          const applied = (appsRes.data.applications || []).some(
            (app) => app.job?._id === id || app.job === id
          );
          setAlreadyApplied(applied);
        }
      } catch (err) {
        if (active) setError(getErrorMessage(err, 'Could not load this job posting.'));
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [id, isAuthenticated]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/jobs/${id}` } } });
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post(`/jobs/${id}/apply`, { coverNote });
      setAlreadyApplied(true);
      setCoverNote('');
      toast.success(data.message || 'Application sent. Fingers crossed!');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not submit your application.'));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="card" style={{ marginTop: '1rem' }}>
        <div className="skeleton" style={{ height: '28px', width: '55%', marginBottom: '0.75rem' }} />
        <div className="skeleton" style={{ height: '16px', width: '35%', marginBottom: '2rem' }} />
        <div className="skeleton" style={{ height: '14px', width: '95%', marginBottom: '0.5rem' }} />
        <div className="skeleton" style={{ height: '14px', width: '88%', marginBottom: '0.5rem' }} />
        <div className="skeleton" style={{ height: '14px', width: '75%' }} />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="state-box">
        <HumanoidGuide variant="shrug" size={120} />
        <h3>Role not found</h3>
        <p className="muted">{error || 'This job posting may have been closed.'}</p>
        <Link to="/jobs" className="btn btn-secondary btn-sm">
          <ArrowLeft size={15} aria-hidden="true" /> Back to jobs
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto' }}>
      <Link
        to="/jobs"
        className="btn btn-ghost btn-sm"
        style={{ marginBottom: '1.25rem', paddingLeft: '0.4rem' }}
      >
        <ArrowLeft size={16} aria-hidden="true" /> Back to all jobs
      </Link>

      <article className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          <div>
            <h1 style={{ fontSize: '1.9rem', marginBottom: '0.5rem' }}>{job.title}</h1>
            <div className="muted" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', fontSize: '0.96rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Building2 size={16} aria-hidden="true" />
                {job.company}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={16} aria-hidden="true" />
                {job.location}
              </span>
              {job.salary && <span>{job.salary}</span>}
            </div>
          </div>
          <span className="badge badge-accent">{job.type}</span>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '1.25rem 0' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>About the role</h2>
            <p style={{ whiteSpace: 'pre-line', color: 'var(--text)' }}>{job.description}</p>
          </div>

          {job.requirements?.length > 0 && (
            <div>
              <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>What we&apos;re looking for</h2>
              <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {job.requirements.map((req, idx) => (
                  <li key={idx}>{req}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>

      <section className="card">
        {alreadyApplied ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <CheckCircle2 size={24} color="var(--sage)" aria-hidden="true" />
              <div>
                <h3 style={{ fontSize: '1.1rem' }}>You&apos;ve already applied</h3>
                <p className="muted" style={{ fontSize: '0.92rem' }}>
                  You can track or withdraw this application anytime.
                </p>
              </div>
            </div>
            <Link to="/applications" className="btn btn-secondary btn-sm">
              View My Applications
            </Link>
          </div>
        ) : (
          <form onSubmit={handleApply} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>
                Interested in this role?
              </h2>
              <p className="muted" style={{ fontSize: '0.94rem' }}>
                Add a short, optional note to introduce yourself.
              </p>
            </div>

            <div className="field">
              <label htmlFor="cover-note" className="label">
                Cover note (optional)
              </label>
              <textarea
                id="cover-note"
                className="textarea"
                maxLength={500}
                value={coverNote}
                onChange={(e) => setCoverNote(e.target.value)}
                placeholder="Share a quick sentence or two about why this role caught your eye..."
              />
              <span className="muted" style={{ fontSize: '0.8rem', alignSelf: 'flex-end' }}>
                {coverNote.length}/500
              </span>
            </div>

            <div>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <Send size={16} aria-hidden="true" />
                {submitting
                  ? 'Sending application...'
                  : isAuthenticated
                    ? 'Submit application'
                    : 'Sign in to apply'}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
