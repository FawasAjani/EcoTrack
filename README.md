# EcoTrack 🌱

EcoTrack is a web-based carbon footprint tracking application developed as my Final Year Project. The aim of the project is to help users monitor their environmental impact by recording their everyday activities, food consumption and household electricity usage.

The application calculates carbon emissions, provides sustainability recommendations and includes an AI-powered assistant that helps users understand their environmental impact and find ways to reduce their carbon footprint.

## Features

### 1. User Authentication
- User registration and login.
- Secure authentication using Supabase.
- Protected application pages.
- Password recovery and sign-out functionality.

### 2. Dashboard
- Overview of the user's carbon emissions.
- Summary of environmental impact.
- Daily emissions breakdown.
- Sustainability information and insights.

### 3. Activity Tracker
- Record everyday activities and transport journeys.
- Calculate associated carbon emissions.
- View recorded activities and their emissions.
- Edit and delete saved activity records.

### 4. Food Tracker
- Record food consumption.
- Browse the food catalogue and its emission factors.
- Calculate food-related CO₂e emissions.
- View food consumption history and summaries.

### 5. Electricity Tracker
- Record household electricity consumption.
- Calculate electricity-related carbon emissions.
- View saved electricity records.
- Monitor electricity emissions over time.

### 6. Weekly Summary
- Review weekly carbon emissions.
- Compare environmental impact across different categories.
- Understand changes in emissions over time.

### 7. Eco Assistant
- AI-powered sustainability assistant using Google Gemini.
- Personalised recommendations based on EcoTrack data.
- Ask questions about environmental impact.
- Follow-up conversations using previous chat messages.
- Practical suggestions for reducing carbon emissions.

### 8. Settings
- View account information.
- Choose Light, Dark or System appearance.
- Sign out of the application.

## Technologies Used

### Frontend
- Angular
- TypeScript
- HTML
- CSS
- Chart.js

### Backend
- Python
- Flask
- Flask-CORS
- REST API

### Database and Authentication
- Supabase
- PostgreSQL
- Supabase Authentication

### Artificial Intelligence
- Google Gemini
- Google Gen AI Python SDK

### Testing
- Pytest
- Angular testing with Vitest

## Project Structure

```text
EcoTrack/
│
├── backend/
│   ├── emissions/
│   ├── routes/
│   ├── services/
│   ├── tests/
│   ├── app.py
│   ├── supabase_client.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── assets/
│   │   └── environments/
│   ├── package.json
│   └── angular.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Before running EcoTrack, make sure you have installed:

- Python 3.10 or later
- Node.js and npm
- Git
- A Supabase project
- A Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/FawasAjani/EcoTrack.git
cd EcoTrack
```

### 2. Set Up the Backend

Navigate to the backend folder:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the environment on Windows:

```cmd
venv\Scripts\activate
```

Install the required dependencies:

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the backend folder.

Add the following variables:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_public_anon_key
GEMINI_API_KEY=your_gemini_api_key
```

Replace the example values with your own credentials.

Never upload your `.env` file or expose private API credentials on GitHub.

### 4. Start the Backend

From the backend folder, run:

```bash
python app.py
```

The Flask backend will run locally at:

```text
http://127.0.0.1:5000
```

### 5. Configure the Frontend

Open:

```text
frontend/src/environments/environment.ts
```

Configure your Supabase project URL and public anon/publishable key in the frontend environment configuration.

Do not place Supabase service-role keys or other private credentials in frontend code.

### 6. Install Frontend Dependencies

Open a second terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

### 7. Start the Frontend

Run:

```bash
npm start
```

Open the application in your browser:

```text
http://localhost:4200
```

## Running Tests

### Backend Tests

From the backend folder, activate the virtual environment and run:

```bash
python -m pytest
```

### Frontend Tests

From the frontend folder, run:

```bash
npm test -- --watch=false
```

### Frontend Production Build

To generate a production build, run:

```bash
ng build
```

## Future Development

For Semester 2, I am planning to add a Machine Learning feature to EcoTrack. The idea is to use users' previous transport, food and electricity records to predict their future carbon emissions. This would help users get an idea of their environmental impact and understand how they can make better choices to reduce it.

## Project Information

EcoTrack is developed as my Final Year Project.

**GitHub Repository:** [FawasAjani/EcoTrack](https://github.com/FawasAjani/EcoTrack)