export default function FormField({
    label,
    name,
    value,
    onChange,
    type = 'text',
    options = [],
    required = false,
    disabled = false,
    readOnly = false,
    placeholder,
    hint,
    className = '',
    ...rest
}) {
    const locked = disabled || readOnly;

    const controlProps = {
        id: name,
        name,
        value,
        onChange,
        required,
        disabled,
        className: `field ${locked ? 'cursor-not-allowed bg-gray-100' : ''} ${
            type === 'textarea' ? 'min-h-24' : ''
        }`,
        ...rest,
    };

    let control;

    if (type === 'select') {
        control = (
            <select {...controlProps}>
                {placeholder && <option value="">{placeholder}</option>}

                {options.map((option) => {
                    const item =
                        typeof option === 'object'
                            ? option
                            : { value: option, label: option };

                    return (
                        <option key={item.value} value={item.value}>
                            {item.label}
                        </option>
                    );
                })}
            </select>
        );
    } else if (type === 'textarea') {
        control = (
            <textarea {...controlProps} readOnly={readOnly} placeholder={placeholder} />
        );
    } else {
        control = (
            <input
                type={type}
                {...controlProps}
                readOnly={readOnly}
                placeholder={placeholder}
            />
        );
    }

    return (
        <div className={className}>
            <label htmlFor={name} className="mb-1 block text-sm font-medium">
                {label}
                {required && ' *'}
            </label>

            {control}

            {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
        </div>
    );
}