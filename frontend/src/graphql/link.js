import { HttpLink } from '@apollo/client'

export default new HttpLink({ uri: 'http://localhost:4000/graphql' })
