# Anonymous Feedback Portal Client

This project is a frontend application for the Anonymous Feedback Portal, designed to allow users to submit feedback anonymously and for administrators to view and manage that feedback.

## Getting Started

To get started with the project, follow these steps:

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd anonymous-feedback-portal/client
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm run dev
   ```

   This will start the development server, and you can view the application in your browser at `http://localhost:3000`.

## Project Structure

- **public/**: Contains static files like `index.html`.
- **src/**: Contains the source code for the React application.
  - **components/**: Reusable components like `FeedbackForm`, `FeedbackList`, and `LoginForm`.
  - **pages/**: Different pages of the application, including `SubmitFeedback`, `ViewFeedback`, and `AdminDashboard`.
  - **hooks/**: Custom hooks such as `useAuth` for managing authentication.
  - **services/**: API service for making requests to the backend.
  - **styles/**: Global CSS styles.
  - **types/**: TypeScript types and interfaces.

## Technologies Used

- React
- TypeScript
- Vite
- CSS

## Contributing

If you would like to contribute to this project, please fork the repository and submit a pull request with your changes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.