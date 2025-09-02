School Management System
This is a two-page web application designed to manage school data. The project was built as a mini-project for a web development assignment, using React or Next.js for the front end and MySQL for the database.
Features
 * Add School: A form to input new school information, including fields for name, address, contact details, and an image. The form uses validation to ensure data is correct.
 * View Schools: A page that displays a list of all schools stored in the database.
Technologies Used
 * Frontend Framework: React or Next.js
 * Database: MySQL
 * Form Management: React Hook Form
 * Other: (You can add any other technologies here, like a CSS framework, e.g., Tailwind CSS, Material-UI, etc.)
Setup and Installation
Follow these steps to get the project up and running on your local machine.
1. Database Setup
First, you need to create the schools table in your MySQL database. Use the following SQL command:
CREATE TABLE `schools` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` TEXT,
  `address` TEXT,
  `city` TEXT,
  `state` TEXT,
  `contact` TEXT,
  `number` TEXT,
  `image` TEXT,
  `email` TEXT,
  `id_text` TEXT
);

2. Project Installation
Clone the repository to your local machine and install the required dependencies.
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
npm install

3. Running the Application
Start the development server. The application will be available at http://localhost:3000.
npm start
# or if using Next.js
npm run dev

Project Structure
 * pages/addSchool.jsx: The page containing the form to add new schools.
 * pages/showSchools.jsx: The page that fetches and displays the list of schools from the database.
 * public/schoolImages: This folder is used to store images of the schools.
Submission Guidelines
This project was submitted according to the following guidelines:
 * The code is hosted on a GitHub repository.
 * The project is deployed and accessible via a public URL.
 * All required features as outlined in the assignment brief are implemented.
