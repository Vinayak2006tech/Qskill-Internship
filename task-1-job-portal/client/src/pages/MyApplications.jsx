import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Building2, MapPin, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../api/axios';
import ConfirmDialog from '../components/ConfirmDialog';
import HumanoidGuide from '../components/HumanoidGuide';
import SkeletonCard from '../components/SkeletonCard';

const STATUS_BADGE = {
  submitted: 'badge-accent',
  reviewing: 'badge-sage',
  shortlisted: 'badge-sage',
  rejected: 'badge-danger',
};

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [targetApp, setTargetApp] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchApplications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/applications/me');
      setApplications(data.applications || []);
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load your applications.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const handleConfirmDelete = async () => {
    if (!targetApp) return;
    setDeleting(true);
    try {
      await api.delete(`/applications/${targetApp._id}`);
      setApplications((prev) => prev.filter((item) => item._id !== targetApp._id));
      toast.success('Application withdrawn.');
      setTargetApp(null);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not withdraw application.'));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div style={{ maxWidth: '820px', margin: '0 auto' }}>
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.35rem' }}>My Applications</h1>
        <p className="muted">
          Keep track of the roles you&apos;ve applied to, or withdraw if your plans change.
        </p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : error ? (
        <div className="state-box" role="alert">
          <HumanoidGuide variant="shrug" size={120} />
          <h3>Could not load applications</h3>
          <p className="muted">{error}</p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={fetchApplications}>
            <RotateCcw size={15} aria-hidden="true" /> Try again
          </button>
        </div>
      ) : applications.length === 0 ? (
        <div className="state-box">
          <HumanoidGuide variant="point" size={136} />
          <h3>Nothing here yet. Let&apos;s find you something great.</h3>
          <p className="muted" style={{ maxWidth: '42ch' }}>
            You haven&apos;t applied to any roles yet. Take a look at what&apos;s open
            and send a quick note when something clicks.
          </p>
          <Link to="/jobs" className="btn btn-primary btn-sm">
            Browse open jobs
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {applications.map((app) => {
            const job = app.job;
            const appliedDate = new Date(app.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            });

            return (
              <div key={app._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                  <div>
                    {job ? (
                      <Link to={`/jobs/${job._id}`} style={{ fontSize: '1.15rem', fontWeight: 600 }}>
                        {job.title}
                      </Link>
                    ) : (
                      <span style={{ fontSize: '1.15rem', fontWeight: 600 }}>
                        Role no longer available
                      </span>
                    )}
                    {job && (
                      <div className="muted" style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', fontSize: '0.9rem', marginTop: '0.25rem', flexWrap: 'wrap' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Building2 size={14} aria-hidden="true" /> {job.company}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                          <MapPin size={14} aria-hidden="true" /> {job.location}
                        </span>
                      </div>
                    )}
                  </div>
                  <span className={`badge ${STATUS_BADGE[app.status] || ''}`}>
                    {app.status}
                  </span>
                </div>

                {app.coverNote && (
                  <p
                    style={{
                      background: 'var(--bg)',
                      border: '1px solid var(--border)',
                      borderRadius: '12px',
                      padding: '0.75rem 0.95rem',
                      fontSize: '0.92rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    “{app.coverNote}”
                  </p>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem', borderTop: '1px solid var(--border)', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <span className="muted" style={{ fontSize: '0.86rem' }}>
                    Applied on {appliedDate}
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ color: 'var(--danger)' }}
                    onClick={() => setTargetApp(app)}
                  >
                    <Trash2 size={15} aria-hidden="true" /> Withdraw application
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(targetApp)}
        title="Withdraw this application?"
        message={
          targetApp?.job
            ? `Are you sure you want to withdraw your application for ${targetApp.job.title} at ${targetApp.job.company}?`
            : 'Are you sure you want to withdraw this application?'
        }
        confirmLabel="Yes, withdraw"
        cancelLabel="Keep it"
        onConfirm={handleConfirmDelete}
        onCancel={() => !deleting && setTargetApp(null)}
        loading={deleting}
      />
    </div>
  );
}
