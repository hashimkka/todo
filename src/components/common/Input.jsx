function Input({ label, id, error, ...props }) {
    return (
        <div className="w-full">
            {label && (
                <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">
                    {label}
                </label>
            )}
            <input
                id={id}
                className={`
          block w-full px-4 py-3 bg-dark-bg border rounded-lg text-white 
          placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 
          focus:border-transparent transition
          ${error ? 'border-danger' : 'border-dark-border'}
        `}
                {...props}
            />
            {error && <p className="mt-1 text-sm text-danger">{error}</p>}
        </div>
    );
}

export default Input;
