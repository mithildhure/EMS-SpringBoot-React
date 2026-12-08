
import React, { useRef } from 'react';

const OtpInput = ({ value, onChange }) => {
    const inputs = useRef([]);

    const handleChange = (e, index) => {
        const digit = e.target.value.replace(/\D/g, '').slice(-1);
        const otp = value.split('');

        otp[index] = digit;

        onChange(otp.join(''));

        if (digit && index < 5) {
            inputs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace' && !value[index] && index > 0) {
            inputs.current[index - 1].focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();

        const pasted = e.clipboardData
            .getData('text')
            .replace(/\D/g, '')
            .slice(0, 6);

        onChange(pasted);

        inputs.current[Math.min(pasted.length, 5)]?.focus();
    };

    return (
        <div className="otp-input-container">
            {Array.from({ length: 6 }).map((_, index) => (
                <input
                    key={index}
                    ref={(el) => inputs.current[index] = el}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    maxLength={1}
                    value={value[index] || ''}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                    className="otp-input"
                    aria-label={`OTP digit ${index + 1}`}
                />
            ))}
        </div>
    );
};

export default OtpInput;