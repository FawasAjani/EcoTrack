\# EcoTrack 🌱



EcoTrack is a web-based carbon footprint tracking application developed as a Final Year Project. It allows users to track their environmental impact by recording everyday activities, food consumption, and household electricity usage.

The application calculates carbon emissions, offers personalized sustainability tips, and includes an AI-powered assistant that helps users learn how to reduce their carbon footprint and make more environmentally friendly choices.

\## Features



\### 1. User Authentication

\- User registration and login.

\- Secure authentication using Supabase.

\- Protected application pages.

\- Password recovery and sign-out functionality.



\### 2. Dashboard

\- Overview of the user's carbon emissions.

\- Summary of environmental impact.

\- Daily emissions breakdown.

\- Sustainability tips.



\### 3. Activity Tracker

\- Record everyday activities and transport journeys.

\- Calculate associated carbon emissions.

\- View recorded activities and their emissions.

\- Manage saved activity records.



\### 4. Food Tracker

\- Record food consumption.

\- Browse the food catalogue and its emission factors.

\- Calculate food-related CO2e emissions.

\- View food consumption history and summaries.



\### 5. Electricity Tracker

\- Record household electricity consumption.

\- Calculate electricity-related carbon emissions.

\- View saved electricity records and emissions summaries.



\### 6. Weekly Summary

\- Review weekly carbon emissions.

\- Compare environmental impact across different categories.

\- Understand changes in emissions over time.



\### 7. Eco Assistant

\- AI-powered sustainability assistant using Google Gemini.

\- Personalised recommendations based on EcoTrack data.

\- Natural-language questions about environmental impact.

\- Conversation context for follow-up questions.

\- Practical suggestions for reducing carbon emissions.



\### 8. Settings

\- View account information.

\- Choose Light, Dark or System appearance.

\- Sign out securely.



\## Technologies Used



\### Frontend

\- Angular

\- TypeScript

\- HTML

\- CSS

\- Chart.js



\### Backend

\- Python

\- Flask

\- Flask-CORS

\- REST API



\### Database and Authentication

\- Supabase

\- PostgreSQL

\- Supabase Authentication



\### Artificial Intelligence

\- Google Gemini

\- Google Gen AI Python SDK



\### Testing

\- Pytest

\- Angular testing with Vitest



\## Project Structure



```text

EcoTrack/

│

├── backend/

│   ├── emissions/

│   ├── routes/

│   ├── services/

│   ├── tests/

│   ├── app.py

│   ├── supabase\_client.py

│   ├── requirements.txt

│   └── .env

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



\## Installation and Setup



\### Prerequisites



Make sure you have installed:



\- Python 3.10 or later

\- Node.js and npm

\- Git

\- A Supabase project

\- A Google Gemini API key



\### 1. Clone the Repository



```bash

git clone https://github.com/FawasAjani/EcoTrack.git

cd EcoTrack

```



\### 2. Set Up the Backend



Navigate to the backend folder:



```bash

cd backend

```



Create a Python virtual environment:



```bash

python -m venv venv

```



Activate the environment on Windows:



```bash

venv\\Scripts\\activate

```



Install the Python dependencies:



```bash

python -m pip install --upgrade pip

pip install -r requirements.txt

```



\### 3. Configure Backend Environment Variables



Create a `.env` file inside the backend folder.



Add the following configuration:



```env

SUPABASE\_URL=your\_supabase\_project\_url

SUPABASE\_KEY=your\_supabase\_public\_anon\_key

GEMINI\_API\_KEY=your\_gemini\_api\_key

```



Replace the example values with your own credentials.



Never commit the `.env` file or expose private API credentials.



\### 4. Start the Backend



From the backend folder, run:



```bash

python app.py

```



The Flask backend runs locally at:



```text

http://127.0.0.1:5000

```



\### 5. Configure the Frontend



Open:



```text

frontend/src/environments/environment.ts

```



Configure the application with your Supabase project URL and public anon/publishable key.



Do not place Supabase service-role or secret keys in frontend code.



\### 6. Install Frontend Dependencies



Open a second terminal and navigate to the frontend folder:



```bash

cd frontend

```



Install the dependencies:



```bash

npm install

```



\### 7. Start the Frontend



Run:



```bash

npm start

```



Open the application in your browser:



```text

http://localhost:4200

```



\## Running Tests



\### Backend Tests



From the backend folder, activate the virtual environment and run:



```bash

python -m pytest

```



\### Frontend Tests



From the frontend folder, run:



```bash

npm test -- --watch=false

```



\### Frontend Production Build



```bash

ng build

```



\## Future Development



For Semester 2, I am planning to add a Machine Learning feature to EcoTrack. The idea is to use users previous transport, food and electricity records to predict their future carbon emissions. This would help users get an idea of their environmental impact and understand how they can make better choices to reduce it.

\## Project Information



EcoTrack is developed as a Final Year Project.



\*\*Repository:\*\* https://github.com/FawasAjani/EcoTrack



