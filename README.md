# the-blue-cloud

A web app for sending and tracking document requests at a university IT faculty, built in 2022 with React, GraphQL and MongoDB.

At the time, students at the IT faculty of KMITL sent most requests through a Facebook group. Documents were hard to sort, and students couldn't see what had happened to a request. This project puts the forms, the uploads and the status in one place.

## What it does

Students can:

- read faculty news, search it and filter it by topic
- open a form, download the related files and upload their documents
- follow each request through waiting, in progress, and approved or rejected, with a note from staff if it is rejected

Staff can:

- write and edit news posts with images
- create forms, attach files and edit the form details
- review submissions, change their status and leave a note
- see how many posts, forms and open submissions there are

## Run it

I checked the backend and the frontend build with Node.js 16. You also need MongoDB, and a Firebase project with Storage turned on for file uploads.

1. Get the code.

   ```sh
   git clone https://github.com/pengpal/the-blue-cloud.git
   cd the-blue-cloud
   ```

2. Start the backend. Fill in `.env` first. It runs at `http://localhost:4000/graphql`.

   ```sh
   cd backend
   cp .env.example .env
   npm install
   npm start
   ```

3. There is no sign-up page, so create the first user with this GraphQL mutation. The role is `Admin` or `Student`.

   ```graphql
   mutation {
     createOneUser(
       record: {
         fullname: "Test Admin"
         email: "admin@example.com"
         password: "changeme"
         role: Admin
       }
     ) {
       recordId
     }
   }
   ```

4. In a second terminal, start the frontend. Fill in `.env` with your Firebase web config, then open the address Vite prints and go to `/login`.

   ```sh
   cd frontend
   cp .env.example .env
   npm install
   npm run dev
   ```

## Known issues

- The API doesn't check who is calling it. Roles only change what the frontend shows, so don't put this online with real documents.
- File names are read from a hardcoded Firebase Storage address in `Desc.jsx`. With your own Firebase project, the page shows the full file link until you change it.

## Built with

React, Vite, Tailwind CSS, Ant Design, Apollo, Express, Mongoose and Firebase Storage.

## Team

[@pengpal](https://github.com/pengpal), [@chayanpx](https://github.com/chayanpx) and [@jfornqz](https://github.com/jfornqz).

<br>

<a href="https://github.com/pengpal#gh-light-mode-only"><img src="https://raw.githubusercontent.com/pengpal/pengpal/main/art/headers/the-blue-cloud-light.svg" alt="Back to pengpal's profile"></a>
<a href="https://github.com/pengpal#gh-dark-mode-only"><img src="https://raw.githubusercontent.com/pengpal/pengpal/main/art/headers/the-blue-cloud-dark.svg" alt="Back to pengpal's profile"></a>
