<div align="center">

<img src="icon.svg" alt="" width="112">

# the-blue-cloud

A web app for sending and tracking document requests at a university IT faculty, built in 2022.

`React 18` `Vite` `Tailwind CSS` `Apollo` `GraphQL` `Express` `MongoDB`

</div>

<img src="preview.png" alt="The student dashboard with four made-up requests: approved, in progress, waiting and rejected" width="100%">

At the time, students at the IT faculty of KMITL sent most requests through a Facebook group. Documents were hard to sort, you had to contact the person in charge yourself, and nobody could see what had happened to a request. This project puts the forms, the uploads and the status in one place.

## Quick start

You need Node.js 16, MongoDB and a Firebase project with Storage turned on for file uploads.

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

## How it works

Students read faculty news, download forms, upload documents and follow each request. Staff write the news, create the forms, and approve or reject requests with a note.

```
Waiting ──> In progress ──> Approved
                       └──> Reject, with a note
```

There are four Mongoose models: user, post, form and submission. [graphql-compose-mongoose](https://github.com/graphql-compose/graphql-compose-mongoose) turns them into GraphQL types, so most queries and mutations are one line:

```js
exports.createOneSubmission = SubmissionTC.getResolver("createOne")
exports.updateSubmissionId = SubmissionTC.getResolver("updateById")
```

Relations are added on top, so one query can fetch a form with its submissions and who sent them. Uploaded files go to Firebase Storage, and MongoDB only keeps the links.

```
backend/src/
├── models/             Mongoose schemas
└── graphql/            queries, mutations, relations
frontend/src/
├── pages/admin/        dashboard, posts, forms, submissions
├── pages/student/      news, forms, requests
└── routes/Router.jsx   shows pages by role
```

## Known issues

- The API doesn't check who is calling it. Roles only change what the frontend shows, so don't put this online with real documents.
- File names are read from a hardcoded Firebase Storage address in `Desc.jsx`. With your own Firebase project, the page shows the full file link until you change it.

## Team

[@pengpal](https://github.com/pengpal), [@chayanpx](https://github.com/chayanpx), [@jfornqz](https://github.com/jfornqz)

<br>

<a href="https://github.com/pengpal#gh-light-mode-only"><img src="https://raw.githubusercontent.com/pengpal/pengpal/main/art/headers/the-blue-cloud-light.svg" alt="Back to pengpal's profile"></a>
<a href="https://github.com/pengpal#gh-dark-mode-only"><img src="https://raw.githubusercontent.com/pengpal/pengpal/main/art/headers/the-blue-cloud-dark.svg" alt="Back to pengpal's profile"></a>
