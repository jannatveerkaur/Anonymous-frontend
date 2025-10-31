import React, { useEffect, useState } from 'react';
import { fetchFeedback } from '../services/api';
import FeedbackList from '../components/FeedbackList';

const ViewFeedback: React.FC = () => {
    const [feedbackData, setFeedbackData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getFeedback = async () => {
            try {
                const data = await fetchFeedback();
                setFeedbackData(data);
            } catch (err) {
                setError('Failed to fetch feedback');
            } finally {
                setLoading(false);
            }
        };

        getFeedback();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h1>Feedback Overview</h1>
            <FeedbackList feedback={feedbackData} />
        </div>
    );
};

export default ViewFeedback;