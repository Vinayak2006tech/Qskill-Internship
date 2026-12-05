export default function SkeletonCard() {
  return (
    <div className="card" aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ width: '60%' }}>
          <div className="skeleton" style={{ height: '20px', marginBottom: '0.45rem' }} />
          <div className="skeleton" style={{ height: '14px', width: '55%' }} />
        </div>
        <div className="skeleton" style={{ height: '24px', width: '76px', borderRadius: '999px' }} />
      </div>
      <div className="skeleton" style={{ height: '14px', width: '95%' }} />
      <div className="skeleton" style={{ height: '14px', width: '78%' }} />
      <div className="skeleton" style={{ height: '14px', width: '45%', marginTop: '0.5rem' }} />
    </div>
  );
}
