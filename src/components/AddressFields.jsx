import FormField from './FormField';
import { countries } from '../data/studentOptions';

// One address block. `prefix` is "present" or "permanent", so the field
// names become presentCountry, presentDivision ... permanentAddress.
export default function AddressFields({
    title,
    prefix,
    values,
    onChange,
    onCountryChange,
    disabled = false,
    action = null, // e.g. the "Same as Present Address" checkbox
}) {
    const field = (name) => ({
        name: `${prefix}${name}`,
        value: values[`${prefix}${name}`],
        onChange,
        disabled,
    });

    const isBangladesh = values[`${prefix}Country`] === 'Bangladesh';

    return (
        <div className="space-y-4">
            <div className="flex min-h-6 flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-ink">{title}</h3>
                {action}
            </div>

            <FormField
                label="Country"
                type="select"
                options={countries}
                required
                {...field('Country')}
                onChange={onCountryChange}
            />

            {isBangladesh ? (
                <>
                    <FormField
                        label="Division"
                        placeholder="Enter division"
                        required
                        {...field('Division')}
                    />
                    <FormField
                        label="District"
                        placeholder="Enter district"
                        required
                        {...field('District')}
                    />
                    <FormField
                        label="Thana / Upazila"
                        placeholder="Enter thana or upazila"
                        required
                        {...field('Thana')}
                    />
                    <FormField
                        label="Postcode"
                        placeholder="Enter postcode"
                        required
                        {...field('Postcode')}
                    />
                </>
            ) : (
                <FormField
                    label="State / Province"
                    placeholder="Enter state or province"
                    required
                    {...field('StateProvince')}
                />
            )}

            <FormField
                label="Full Address"
                type="textarea"
                placeholder="House, road, area, village etc."
                required
                {...field('Address')}
            />
        </div>
    );
}