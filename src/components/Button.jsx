export default function Button({ label, color, size }) {
  const buttonStyles = {
    backgroundColor: color,
    padding: size === 'large' ? '12px 24px' : '8px 16px',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: size === 'large' ? '18px' : '14px'
  };

  return (
    <button style={buttonStyles}>
      {label}
    </button>
  );
}