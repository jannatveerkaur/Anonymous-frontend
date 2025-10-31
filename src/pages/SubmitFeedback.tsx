import React, { useState } from 'react';
import FeedbackForm from '../components/FeedbackForm';

const SubmitFeedback: React.FC = () => {
    const [submissionStatus, setSubmissionStatus] = useState<string | null>(null);

    const handleFeedbackSubmit = async (feedbackData: any) => {
        try {
            const response = await fetch('/api/feedback', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(feedbackData),
            });

            if (response.ok) {
                setSubmissionStatus('Feedback submitted successfully!');
            } else {
                setSubmissionStatus('Failed to submit feedback. Please try again.');
            }
        } catch (error) {
            setSubmissionStatus('An error occurred. Please try again later.');
        }
    };

    return (
        <div>
            <h1>Submit Feedback</h1>
            <FeedbackForm onSubmit={handleFeedbackSubmit} />
            {submissionStatus && <p>{submissionStatus}</p>}
        </div>
    );
};

export default SubmitFeedback;