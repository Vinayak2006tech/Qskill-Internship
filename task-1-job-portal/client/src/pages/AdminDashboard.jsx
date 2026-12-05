import { useEffect, useState, useCallback } from 'react';
import { Plus, Trash2, MapPin, Building2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../api/axios';
import ConfirmDialog from '../components/ConfirmDialog';
import SkeletonCard from '../components/SkeletonCard';

const INITIAL_FORM = {
  title: '',
  company: '',
  location: '',
  type: 'full-time',
  salary: '',
  description: '',
  requirementsText: '',
};

export default function AdminDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [targetJob, setTargetJob] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchAllJobs = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/jobs', { params: { limit: 50, page: 1 } });
      setJobs(data.jobs || []);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not load job postings.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllJobs();
  }, [fetchAllJobs]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (form.description.trim().length < 20) {
      toast.error('Please write a description of at least 20 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const requirements = form.requirementsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      const { data } = await api.post('/jobs', {
        title: form.title.trim(),
        company: form.company.trim(),
        location: form.location.trim(),
        type: form.type,
        salary: form.salary.trim() || 'Competitive',
        description: form.description.trim(),
        requirements,
      });

      setJobs((prev) => [data.job, ...prev]);
      setForm(INITIAL_FORM);
      toast.success('Job posting published!');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not publish job posting.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!targetJob) return;
    setDeleting(true);
    try {
      await api.delete(`/jobs/${targetJob._id}`);
      setJobs((prev) => prev.filter((j) => j._id !== targetJob._id));
      toast.success('Job posting removed.');
      setTargetJob(null);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not delete job posting.'));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.35rem' }}>Admin Dashboard</h1>
        <p className="muted">Publish new roles or remove filled positions.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        <section className="card">
          <h2 style={{ fontSize: '1.3rem', marginBottom: '1.25rem' }}>Post a new role</h2>
          <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div className="field">
                <label htmlFor="job-title" className="label">Job title</label>
                <input
                  id="job-title"
                  className="input"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Senior Product Designer"
                />
              </div>
              <div className="field">
                <label htmlFor="job-company" className="label">Company</label>
                <input
                  id="job-company"
                  className="input"
                  required
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="e.g. Atelier North"
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
              <div className="field">
                <label htmlFor="job-location" className="label">Location</label>
                <input
                  id="job-location"
                  className="input"
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g. Remote or New York, NY"
                />
              </div>
              <div className="field">
                <label htmlFor="job-type" className="label">Job type</label>
                <select
                  id="job-type"
                  className="select"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="remote">Remote</option>
                  <option value="internship">Internship</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="job-salary" className="label">Compensation (optional)</label>
                <input
                  id="job-salary"
                  className="input"
                  value={form.salary}
                  onChange={(e) => setForm({ ...form, salary: e.target.value })}
                  placeholder="e.g. $120k – $145k"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="job-description" className="label">Description</label>
              <textarea
                id="job-description"
                className="textarea"
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe what the person will work on and how the team collaborates..."
              />
            </div>

            <div className="field">
              <label htmlFor="job-requirements" className="label">
                Requirements (one per line, optional)
              </label>
              <textarea
                id="job-requirements"
                className="textarea"
                style={{ minHeight: '85px' }}
                value={form.requirementsText}
                onChange={(e) => setForm({ ...form, requirementsText: e.target.value })}
                placeholder={'3+ years with React and Node.js\nThoughtful written communication'}
              />
            </div>

            <div>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <Plus size={16} aria-hidden="true" />
                {submitting ? 'Publishing...' : 'Publish role'}
              </button>
            </div>
          </form>
        </section>

        <section>
          <h2 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>
            Active postings ({jobs.length})
          </h2>

          {loading ? (
            <div className="jobs-grid">
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {jobs.map((job) => (
                <div
                  key={job._id}
                  className="card"
                  style={{
                    padding: '1.1rem 1.35rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                      <strong style={{ fontSize: '1.05rem' }}>{job.title}</strong>
                      <span className="badge badge-accent">{job.type}</span>
                    </div>
                    <div className="muted" style={{ display: 'flex', gap: '0.85rem', fontSize: '0.88rem', marginTop: '0.25rem', flexWrap: 'wrap' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Building2 size={14} aria-hidden="true" /> {job.company}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <MapPin size={14} aria-hidden="true" /> {job.location}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ color: 'var(--danger)' }}
                    onClick={() => setTargetJob(job)}
                  >
                    <Trash2 size={15} aria-hidden="true" /> Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <ConfirmDialog
        open={Boolean(targetJob)}
        title="Delete this job posting?"
        message={
          targetJob
            ? `This will permanently remove "${targetJob.title}" at ${targetJob.company} and its associated applications.`
            : ''
        }
        confirmLabel="Yes, delete"
        cancelLabel="Cancel"
        onConfirm={handleDelete}
        onCancel={() => !deleting && setTargetJob(null)}
        loading={deleting}
      />
    </div>
  );
}
