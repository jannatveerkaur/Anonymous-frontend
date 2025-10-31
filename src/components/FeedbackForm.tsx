import React, { useState, useEffect } from 'react';

interface College {
    _id: string;
    name: string;
    location: string;
}

interface Props {
    onSubmit?: (feedbackData: any) => Promise<void> | void;
}

const FeedbackForm: React.FC<Props> = ({ onSubmit }) => {
    const [college, setCollege] = useState('');
    const [colleges, setColleges] = useState<College[]>([]);
    const [department, setDepartment] = useState('');
    const [year, setYear] = useState('');
    const [category, setCategory] = useState('');
    const [message, setMessage] = useState('');
    const [rating, setRating] = useState(1);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    // Fetch colleges on component mount (optional - kept for backward compatibility)
    useEffect(() => {
        const fetchColleges = async () => {
            try {
                const response = await fetch('/api/colleges');
                if (response.ok) {
                    const data = await response.json();
                    setColleges(data.colleges || []);
                }
            } catch (err) {
                console.error('Failed to fetch colleges:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchColleges();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Require department and year (new fields). College remains optional for backwards-compatibility.
        if (!department || !year || !category || !message) {
            setError('Please fill in all required fields.');
            return;
        }

        const feedbackData: any = { department, year, category, message, rating };
        if (college) feedbackData.college = college; // optional legacy field

        try {
            if (onSubmit) {
                await onSubmit(feedbackData);
            } else {
                const response = await fetch('/api/feedback', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(feedbackData),
                });

                if (!response.ok) {
                    throw new Error('Failed to submit feedback');
                }
            }

            // Reset form fields
            setCollege('');
            setDepartment('');
            setYear('');
            setCategory('');
            setMessage('');
            setRating(1);
            setError('');
            alert('Feedback submitted successfully!');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Submit Feedback</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div>
                <label>
                    Department: *
                    <select value={department} onChange={(e) => setDepartment(e.target.value)} required>
                        <option value="">Select your department</option>
                        <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                        <option value="Information Technology">Information Technology</option>
                        <option value="Electronics & Communication">Electronics & Communication</option>
                        <option value="Electrical Engineering">Electrical Engineering</option>
                        <option value="Mechanical Engineering">Mechanical Engineering</option>
                        <option value="Civil Engineering">Civil Engineering</option>
                        <option value="Business Administration">Business Administration</option>
                        <option value="Commerce">Commerce</option>
                        <option value="Arts & Humanities">Arts & Humanities</option>
                        <option value="Science">Science</option>
                    </select>
                </label>
            </div>

            <div>
                <label>
                    Year: *
                    <select value={year} onChange={(e) => setYear(e.target.value)} required>
                        <option value="">Select your year</option>
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th Year">4th Year</option>
                    </select>
                </label>
            </div>

            <div>
                <label>
                    College (optional):
                    <select
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        disabled={loading}
                    >
                        <option value="">
                            {loading ? 'Loading colleges...' : 'Select your college (optional)'}
                        </option>
                        {colleges.map((col) => (
                            <option key={col._id} value={col.name}>
                                {col.name} - {col.location}
                            </option>
                        ))}
                    </select>
                </label>
            </div>
            <div>
                <label>
                    Category:
                    <input
                        type="text"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    />
                </label>
            </div>
            <div>
                <label>
                    Message:
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />
                </label>
            </div>
            <div>
                <label>
                    Rating:
                    <select
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                    >
                        <option value={1}>1</option>
                        <option value={2}>2</option>
                        <option value={3}>3</option>
                        <option value={4}>4</option>
                        <option value={5}>5</option>
                    </select>
                </label>
            </div>
            <button type="submit">Submit</button>
        </form>
    );
};

export default FeedbackForm;