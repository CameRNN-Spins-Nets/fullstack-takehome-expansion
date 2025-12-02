import { gql } from "@apollo/client";

export const GET_USERS_AND_POSTS = gql`
  query GetUsersAndPosts($filters: UserFilters!) {
    users(filters: $filters) {
      id
      name
      age
      email
      phone
      postsCount
      posts {
        id
        title
        content
        createdAt
        updatedAt
      }
    }
  }
`
