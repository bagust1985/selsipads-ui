// PRESALE STATUS BANNER
// Shows current presale status with appropriate styling

interface PresaleStatusBannerProps {
    status: 'draft' | 'submitted' | 'rejected' | 'ready_to_launch' | 'active';
    rejectionReason?: string;
}

export function PresaleStatusBanner({ status, rejectionReason }: PresaleStatusBannerProps) {
    const statusConfig = {
        draft: {
            bg: 'bg-gray-100',
            text: 'text-gray-800',
            icon: '📝',
            title: 'Draft',
            description: 'Complete all steps and submit for admin review',
        },
        submitted: {
            bg: 'bg-yellow-100',
            text: 'text-yellow-800',
            icon: '⏳',
            title: 'Under Review',
            description: 'Your presale is being reviewed by admin',
        },
        rejected: {
            bg: 'bg-red-100',
            text: 'text-red-800',
            icon: '❌',
            title: 'Rejected',
            description: rejectionReason || 'Your presale was rejected. Please contact admin for details.',
        },
        ready_to_launch: {
            bg: 'bg-green-100',
            text: 'text-green-800',
            icon: '✅',
            title: 'Approved',
            description: 'Your presale has been approved. Waiting for admin to deploy.',
        },
        active: {
            bg: 'bg-blue-100',
            text: 'text-blue-800',
            icon: '🚀',
            title: 'Active',
            description: 'Your presale is live!',
        },
    };

    const config = statusConfig[status];

    return (
        <div className={`${config.bg} border border-gray-300 rounded-lg p-6 mb-6`}>
            <div className="flex items-start gap-4">
                <span className="text-3xl">{config.icon}</span>
                <div className="flex-1">
                    <h3 className={`text-lg font-bold ${config.text} mb-1`}>{config.title}</h3>
                    <p className={`text-sm ${config.text}`}>{config.description}</p>
                </div>
            </div>
        </div>
    );
}
