const Button = ({ children, variant = 'primary', loading = false, ...props }) => {
  const variantClass = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    error: 'btn-error',
    ghost: 'btn-ghost',
  }[variant];

  return (
    <button 
      className={`btn ${variantClass} ${loading ? 'loading' : ''}`}
      disabled={loading}
      {...props}
    >
      {!loading && children}
    </button>
  );
};

export default Button;
