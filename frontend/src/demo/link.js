// Demo mode: answers GraphQL inside the browser, so the site runs without the
// backend. Data stays in sessionStorage and disappears when the tab closes.
import { SchemaLink } from '@apollo/client/link/schema'
import { buildSchema } from 'graphql'
import seed from './seed'

const KEY = 'blue-cloud-demo'

const schema = buildSchema(`
    scalar MongoID
    type User { _id: MongoID! email: String fullname: String role: String forms: [Form] }
    type Post {
        _id: MongoID! title: String desc: String timestamp: String
        images: [String] topic: String post_by: User
    }
    type Form {
        _id: MongoID! title: String desc: String timestamp: String
        file: [String] status: String post_by: User submissions: [Submission]
    }
    type Submission {
        _id: MongoID! status: String file: [String] timestamp: String
        note: String submitted_by: User form_id: Form
    }
    input FilterFindManySubmissionInput { submitted_by: MongoID form_id: MongoID }
    input CreateOnePostInput {
        title: String! desc: String! topic: String! images: [String] post_by: MongoID!
    }
    input UpdateByIdPostInput { title: String desc: String topic: String }
    input CreateOneFormInput {
        title: String! desc: String! file: [String] post_by: MongoID!
    }
    input UpdateByIdFormInput {
        title: String desc: String status: String file: [String] post_by: MongoID
    }
    input CreateOneSubmissionInput {
        file: [String]! submitted_by: MongoID! form_id: MongoID!
    }
    input UpdateByIdSubmissionInput { status: String note: String file: [String] }
    type Login { token: String user: User }
    type PostPayload { record: Post }
    type FormPayload { record: Form }
    type SubmissionPayload { record: Submission }
    type Query {
        me(_id: MongoID!): User
        posts: [Post]
        postId(_id: MongoID!): Post
        forms: [Form]
        formId(_id: MongoID!): Form
        submissions(filter: FilterFindManySubmissionInput): [Submission]
        submissionId(_id: MongoID!): Submission
    }
    type Mutation {
        login(email: String, password: String!): Login
        createOnePost(record: CreateOnePostInput!): PostPayload
        updatePostId(_id: MongoID!, record: UpdateByIdPostInput!): PostPayload
        deletePostId(_id: MongoID!): PostPayload
        createOneForm(record: CreateOneFormInput!): FormPayload
        updateFormId(_id: MongoID!, record: UpdateByIdFormInput!): FormPayload
        createOneSubmission(record: CreateOneSubmissionInput!): SubmissionPayload
        updateSubmissionId(_id: MongoID!, record: UpdateByIdSubmissionInput!): SubmissionPayload
    }
`)

const saved = sessionStorage.getItem(KEY)
const db = saved ? JSON.parse(saved) : seed()
const save = () => sessionStorage.setItem(KEY, JSON.stringify(db))

const byId = (list, id) => list.find((item) => item._id === id)

// Related records are functions, so they are only looked up when asked for
const user = (id) => {
    const found = byId(db.users, id)
    return (
        found && {
            ...found,
            forms: () => db.forms.filter((f) => f.post_by === id).map(form),
        }
    )
}
const post = (item) => item && { ...item, post_by: () => user(item.post_by) }
const form = (item) =>
    item && {
        ...item,
        post_by: () => user(item.post_by),
        submissions: () =>
            db.submissions.filter((s) => s.form_id === item._id).map(submission),
    }
const submission = (item) =>
    item && {
        ...item,
        submitted_by: () => user(item.submitted_by),
        form_id: () => form(byId(db.forms, item.form_id)),
    }

const create = (list, record, wrap) => {
    const item = {
        _id: `${Date.now()}${list.length}`,
        timestamp: new Date().toISOString(),
        ...record,
    }
    list.push(item)
    save()
    return { record: wrap(item) }
}
const update = (list, id, record, wrap) => {
    const item = Object.assign(byId(list, id), record)
    save()
    return { record: wrap(item) }
}

// The app reads the user id from the token, so it needs the shape of a JWT
const token = (id) =>
    ['demo', btoa(JSON.stringify({ _id: id })), 'demo'].join('.')

const rootValue = {
    me: ({ _id }) => user(_id),
    posts: () => db.posts.map(post),
    postId: ({ _id }) => post(byId(db.posts, _id)),
    forms: () => db.forms.map(form),
    formId: ({ _id }) => form(byId(db.forms, _id)),
    submissions: ({ filter = {} }) =>
        db.submissions
            .filter((s) =>
                Object.entries(filter).every(([key, value]) => s[key] === value)
            )
            .map(submission),
    submissionId: ({ _id }) => submission(byId(db.submissions, _id)),

    login: ({ email, password }) => {
        const found = db.users.find((u) => u.email === email)
        if (!found) throw new Error('Email not found')
        if (found.password !== password) throw new Error('Incorrect password!')
        return { token: token(found._id), user: user(found._id) }
    },
    createOnePost: ({ record }) =>
        create(db.posts, { images: [], ...record }, post),
    updatePostId: ({ _id, record }) => update(db.posts, _id, record, post),
    deletePostId: ({ _id }) => {
        const item = byId(db.posts, _id)
        db.posts = db.posts.filter((p) => p !== item)
        save()
        return { record: post(item) }
    },
    createOneForm: ({ record }) =>
        create(db.forms, { file: [], status: 'Active', ...record }, form),
    updateFormId: ({ _id, record }) => update(db.forms, _id, record, form),
    createOneSubmission: ({ record }) =>
        create(
            db.submissions,
            { status: 'Waiting', note: '', ...record },
            submission
        ),
    updateSubmissionId: ({ _id, record }) =>
        update(db.submissions, _id, record, submission),
}

export default new SchemaLink({ schema, rootValue })
