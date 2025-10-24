const variantStyles = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white',
  secondary: 'bg-gray-300 hover:bg-gray-400 text-black',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
};

export default function Button({ label, onClick, variant = 'primary' }) {
  const baseStyles = 'font-semibold py-2 px-4 rounded transition duration-200';
  const styles = `${variantStyles[variant]} ${baseStyles}`;

  return (
    <button className={styles} onClick={onClick}>
      {label}
    </button>
  );
}