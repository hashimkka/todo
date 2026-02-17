import { FileQuestion } from 'lucide-react';

function EmptyState({ icon: Icon = FileQuestion, title, description }) {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center">
            <div className="w-16 h-16 bg-dark-hover rounded-full flex items-center justify-center mb-4">
                <Icon className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
            {description && <p className="text-gray-400 max-w-md">{description}</p>}
        </div>
    );
}

export default EmptyState;
