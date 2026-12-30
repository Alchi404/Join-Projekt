Join

Join is a Kanban project management tool built as a team project at the Developer Akademie. Tasks can be created, assigned to contacts and moved across a board by drag and drop.

Features
Sign up and log in with email and password, or use the guest login
Summary with the number of tasks per status, the next urgent deadline and a greeting based on the time of day
Add Task with title, description, due date, priority, category, assigned contacts and subtasks
Board with the columns To do, In progress, Await feedback and Done, drag and drop, search and a task detail view to edit or delete tasks
Contacts to create, edit and delete contacts. Every registered user automatically appears in the contact list
Help, Privacy Policy and Legal Notice pages
Responsive design from 320px up to large screens
Tech Stack
Angular 22 with standalone components, signals and Signal Forms
SCSS
Supabase for authentication and database
Getting Started

Requirements: Node.js and the Angular CLI.

bash
npm install
ng serve

Then open http://localhost:4200/ in your browser. The Supabase connection is configured in src/environments.

Build and Deployment
bash
ng build

The build is created in dist/join/browser. Upload the content of this folder to the web server. Join uses hash routing (for example /#/board), so reloading a page works on every server without extra configuration.

Team
Sebastian
David
Jonas