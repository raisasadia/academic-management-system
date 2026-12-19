import Icon from './Icon';

// A card with an icon, title and short description. Used by the student form and the view page.
export default function FormSection({ icon, title, description, children }) {
    return (
        <section className="card p-6">
            <div className="mb-5 flex items-center gap-3">
                <Icon name={icon} className="h-5 w-5 text-brand-600" />

                <div>
                    <h2 className="text-lg font-semibold">{title}</h2>
                    <p className="text-sm text-muted">{description}</p>
                </div>
            </div>

            {children}
        </section>
    );
}