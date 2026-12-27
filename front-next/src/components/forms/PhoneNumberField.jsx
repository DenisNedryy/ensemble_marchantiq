"use client";

import PhoneInput from "react-phone-number-input";

export function PhoneNumberField({ value, onChange }) {
    return (
        <div className="phoneNumberField">
            <label>Numéro de téléphone :</label>

            <PhoneInput
                defaultCountry="FR"
                placeholder="Entrez votre numéro"
                value={value}
                onChange={onChange}
                international
            />
        </div>
    );
}