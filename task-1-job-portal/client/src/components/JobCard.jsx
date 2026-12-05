import { Link } from 'react-router-dom';
import { MapPin, Building2, ArrowRight } from 'lucide-react';

export default function JobCard({ job }) {
  const postedDate = new Date(job.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <Link to={`/jobs/${job._id}`} className="card card-interactive" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
        <div>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '0.25rem' }}>{job.title}</h3>
          <div className="muted" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.92rem' }}>
            <Building2 size={15} aria-hidden="true" />
            <span>{job.company}</span>
          </div>
        </div>
        <span className="badge badge-accent">{job.type}</span>
      </div>

      <p className="muted" style={{ fontSize: '0.94rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {job.description}
      </p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '0.5rem', borderTop: '1px solid var(--border)', fontSize: '0.88rem' }}>
        <div className="muted" style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <MapPin size={14} aria-hidden="true" />
            {job.location}
          </span>
          {job.salary && <span>{job.salary}</span>}
          <span>Posted {postedDate}</span>
        </div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: 'var(--accent)', fontWeight: 500 }}>
          View <ArrowRight size={14} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
