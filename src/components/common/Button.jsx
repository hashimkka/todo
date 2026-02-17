function Button({ children, variant = 'primary', onClick, type = 'button', className = '', ...props }) {
    const baseStyles = 'px-4 py-2 rounded-lg font-medium transition duration-200 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-primary-500 hover:bg-primary-600 text-white shadow-lg',
        secondary: 'bg-dark-hover hover:bg-dark-border text-white border border-dark-border',
        danger: 'bg-danger hover:bg-red-600 text-white shadow-lg',
        success: 'bg-success hover:bg-green-600 text-white shadow-lg',
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;
