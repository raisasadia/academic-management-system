import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Icon from '../../components/Icon';
import FormField from '../../components/FormField';
import FormSection from '../../components/FormSection';
import AddressFields from '../../components/AddressFields';
import {
    emptyTeacher,
    departments,
    designations,
    teacherStatuses,
    teacherEmploymentStatuses,
    genders,
    bloodGroups,
    eduEmailStatuses,
} from '../../data/teacherOptions';

const grid = 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3';
const addressParts = ['Country', 'Division', 'District', 'Thana', 'Postcode', 'StateProvince', 'Address'];

// Copy every present-address value into the matching permanent-address field
const mirrorPresentAddress = (teacher) =>
    Object.fromEntries(
        addressParts.map((part) => [`permanent${part}`, teacher[`present${part}`]])
    );

// One form for both "Add Teacher" (mode="create") and "Edit Teacher" (mode="edit").
export default function TeacherForm({ mode, initialValues = emptyTeacher, onSubmit }) {
    const navigate = useNavigate();
    const isEdit = mode === 'edit';

    const [teacher, setTeacher] = useState(initialValues);
    const [sameAsPresent, setSameAsPresent] = useState(false);

    // While "Same as Present Address" is ticked, the permanent address follows the present one
    const shown = sameAsPresent ? { ...teacher, ...mirrorPresentAddress(teacher) } : teacher;

    const handleChange = (event) => {
        const { name, value } = event.target;
        setTeacher((prev) => ({ ...prev, [name]: value }));
    };

    // Changing a country clears that address's other fields (they depend on the country)
    const handleCountryChange = (event) => {
        const { name, value } = event.target;
        const prefix = name.replace('Country', '');

        setTeacher((prev) => ({
            ...prev,
            [name]: value,
            [`${prefix}Division`]: '',
            [`${prefix}District`]: '',
            [`${prefix}Thana`]: '',
            [`${prefix}Postcode`]: '',
            [`${prefix}StateProvince`]: '',
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onSubmit(shown);
    };

    // Props every field needs: name, current value, change handler
    const field = (name) => ({ 
        name, 
        value: shown[name], 
        onChange: handleChange 
    });

    const eduEmailAssigned = shown.eduEmailStatus === 'Assigned';

    return (
        <form onSubmit={handleSubmit} className="space-y-6">

            {/* Employment Information */}
            <FormSection
                icon="book"
                title="Employment Information"
                description="Department, designation and joining details."
            >
                <div className={grid}>
                    <FormField
                        label="Department"
                        type="select"
                        options={departments}
                        placeholder="Select Department"
                        required
                        {...field('department')}
                    />

                    <FormField
                        label="Designation"
                        type="select"
                        options={designations}
                        placeholder="Select Designation"
                        required
                        {...field('designation')}
                    />

                    <FormField
                        label="Joining Date"
                        type="date"
                        required
                        {...field('joiningDate')}
                    />

                    <FormField
                        label="Employment Status"
                        type="select"
                        options={teacherEmploymentStatuses}
                        placeholder="Select Employment Status"
                        required
                        {...field('employmentStatus')}
                    />

                    <FormField
                        label="Teacher Status"
                        type="select"
                        options={teacherStatuses}
                        {...field('status')}
                    />
                </div>
            </FormSection>

            {/* Personal Information */}
            <FormSection
                icon="user"
                title="Personal Information"
                description="Basic information about the teacher."
            >
                <div className={grid}>
                    <FormField
                        label="Full Name"
                        placeholder="Enter full name"
                        required
                        {...field('fullName')}
                    />

                    <FormField
                        label="Date of Birth"
                        type="date"
                        required
                        {...field('dateOfBirth')}
                    />

                    <FormField
                        label="Gender"
                        type="select"
                        options={genders}
                        placeholder="Select Gender"
                        required
                        {...field('gender')}
                    />

                    <FormField
                        label="Blood Group"
                        type="select"
                        options={bloodGroups}
                        placeholder="Select Blood Group"
                        {...field('bloodGroup')}
                    />

                    <FormField label="Nationality" {...field('nationality')} />
                </div>
            </FormSection>

            {/* Contact Information */}
            <FormSection
                icon="phone"
                title="Contact Information"
                description="Teacher's contact details."
            >
                <div className={grid}>
                    <FormField
                        label="Phone Number"
                        type="tel"
                        placeholder="01XXXXXXXXX"
                        required
                        {...field('phone')}
                    />

                    <FormField
                        label="Personal Email"
                        type="email"
                        required
                        {...field('personalEmail')}
                    />

                    <FormField
                        label="Educational Email Status"
                        type="select"
                        options={eduEmailStatuses}
                        {...field('eduEmailStatus')}
                    />

                    <FormField
                        label="University Email"
                        type="email"
                        disabled={!eduEmailAssigned}
                        placeholder={
                            eduEmailAssigned
                                ? 'Enter university email'
                                : 'Email is not assigned yet'
                        }
                        hint="Educational email will be provided after admission and administrative approval."
                        {...field('eduEmail')}
                    />
                </div>
            </FormSection>

            {/* Emergency Contact */}
            <FormSection
                icon="users"
                title="Emergency Contact"
                description="Person to contact in an emergency."
            >
                <div className={grid}>
                    <FormField label="Contact Person's Name" required {...field('emergencyContact')} />

                    <FormField
                        label="Contact Person's Phone"
                        type="tel"
                        placeholder="01XXXXXXXXX"
                        required
                        {...field('emergencyContactPhone')}
                    />
                </div>
            </FormSection>

            {/* Address Information */}
            <FormSection
                icon="map-pin"
                title="Address Information"
                description="Present and permanent address."
            >
                <div className="grid gap-6 lg:grid-cols-2">
                    <AddressFields
                        title="Present Address"
                        prefix="present"
                        values={shown}
                        onChange={handleChange}
                        onCountryChange={handleCountryChange}
                    />

                    <AddressFields
                        title="Permanent Address"
                        prefix="permanent"
                        values={shown}
                        onChange={handleChange}
                        onCountryChange={handleCountryChange}
                        disabled={sameAsPresent}
                        action={
                            <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-brand-600">
                                <input
                                    type="checkbox"
                                    checked={sameAsPresent}
                                    onChange={(event) => setSameAsPresent(event.target.checked)}
                                    className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                                />
                                Same as Present Address
                            </label>
                        }
                    />
                </div>
            </FormSection>

            {/* Form Actions */}
            <div className="flex flex-wrap justify-end gap-3">
                <button
                    type="button"
                    onClick={() => navigate('/admin/teachers')}
                    className="btn-secondary"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="btn-primary"
                >
                    <Icon name={isEdit ? 'edit' : 'plus'} className="h-4 w-4" />
                    {isEdit ? 'Update Teacher' : 'Create Teacher'}
                </button>
            </div>

        </form>
    );
}