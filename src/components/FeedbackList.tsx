import React, { useEffect, useState } from 'react';
import { Feedback } from '../types';

interface Props {
    feedback?: Feedback[];
}

const FeedbackList: React.FC<Props> = ({ feedback }) => {
    const [feedbacks, setFeedbacks] = useState<Feedback[]>(feedback || []);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchFeedbacks = async () => {
            try {
                if (!feedback) {
                    const response = await fetch('/api/feedback');
                    const data = await response.json();
                    setFeedbacks(data);
                }
            } catch (error) {
                console.error('Error fetching feedbacks:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchFeedbacks();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>Feedback List</h2>
            <ul>
                {feedbacks.map(feedback => (
                    <li key={feedback.feedbackId}>
                        <p><strong>Category:</strong> {feedback.category}</p>
                        <p><strong>Message:</strong> {feedback.message}</p>
                        <p><strong>Rating:</strong> {feedback.rating}</p>
                        <p><strong>Submitted on:</strong> {new Date(feedback.timestamp).toLocaleString()}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default FeedbackList;