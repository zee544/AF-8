export default function Testimonial({ quote, name, photo }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', border: '1px solid #eee' }}>
      <img src={photo} alt={name} style={{ width: '60px', height: '60px', borderRadius: '50%' }} />
      <div>
        <p>"{quote}"</p>
        <strong>- {name}</strong>
      </div>
    </div>
  );
}