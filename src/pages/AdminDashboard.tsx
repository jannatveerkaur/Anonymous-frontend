import React, { useEffect, useState } from 'react';
import { fetchFeedbackAnalytics } from '../services/api';

const AdminDashboard: React.FC = () => {
    const [analytics, setAnalytics] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getAnalytics = async () => {
            try {
                const data = await fetchFeedbackAnalytics();
                setAnalytics(data);
            } catch (err) {
                setError('Failed to fetch analytics');
            } finally {
                setLoading(false);
            }
        };

        getAnalytics();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h1>Admin Dashboard</h1>
            <h2>Feedback Analytics</h2>
            {analytics && (
                <div>
                    <p>Total Feedback: {analytics.totalFeedback}</p>
                    <p>Average Rating: {analytics.averageRating}</p>
                    {/* Add more analytics as needed */}
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;