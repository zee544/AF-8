export default function Banner({ message, backgroundColor }) {
  const bannerStyles = {
    backgroundColor: backgroundColor,
    color: '#fff',
    padding: '20px',
    textAlign: 'center',
    borderRadius: '8px',
    marginBottom: '20px'
  };

  return (
    <div style={bannerStyles}>
      <h2>{message}</h2>
      <button style={{ padding: '10px 20px', cursor: 'pointer' }}>Learn More</button>
    </div>
  );
}