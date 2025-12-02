import React from 'react'
import { memo, useMemo } from 'react'
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { useQuery } from '@apollo/client/react'
import { GetUsersDocument, GetUsersAndPostsDocument, type GetUsersQuery, type GetUsersAndPostsQuery } from '../../__generated__/graphql'
import { useState } from 'react'

import { TableFilters } from './TableFilters'
import { GenericCell } from './cells/GenericCell'
import { PostsCell } from './cells/PostsCell'
import { LoadingSpinner } from '../LoadingSpinner'

import { AddPostModal } from '../modals/AddPostModal'
import { AddUserModal } from '../modals/AddUserModal'

type UsersBase = GetUsersQuery['users'][0];

const columnHelper = createColumnHelper<UsersBase>()

const baseColumns = [
  columnHelper.accessor('id', {
    header: 'ID',
    cell: info => (<GenericCell value={info.getValue()} />),
  }),
  columnHelper.accessor('name', {
    header: 'Name',
    cell: info => (<GenericCell value={info.getValue()} />),
  }),
  columnHelper.accessor('age', {
    header: 'Age',
    cell: info => (<GenericCell value={info.getValue()} />),
  }),
  columnHelper.accessor('email', {
    header: 'Email',
    cell: info => (<GenericCell value={info.getValue()} />),
  }),
  columnHelper.accessor('phone', {
    header: 'Phone',
    cell: info => (<GenericCell value={info.getValue()} />),
  }),
]

const TableContent = memo(({searchValue, onAddPost}: {searchValue: string, onAddPost: any}) => {
  const { data: usersData, loading, error } = useQuery(GetUsersDocument, {
    variables: {
      filters: {},
    },
  })

  const { data: usersAndPostsData, loading: isUsersAndPostsLoading } = useQuery(GetUsersAndPostsDocument, {
    variables: {
      filters: {}
    }
  })
  
  const rawData: GetUsersQuery['users'] = usersData?.users ?? []
  const dataWithPosts: GetUsersAndPostsQuery['users'] = usersAndPostsData?.users ?? []

  const data = useMemo(() => {
    return rawData.filter(user => {
      if (!searchValue) return true

      const searchLower = searchValue.toLowerCase()
      return (
        user.name?.toLowerCase().includes(searchLower) ||
        user.email?.toLowerCase().includes(searchLower) ||
        user.phone?.toLowerCase().includes(searchLower) ||
        user.id?.toString().includes(searchLower)
      )
    })
  }, [rawData, searchValue]);

  const columns = useMemo(() => {
    return [
      ...baseColumns,
      columnHelper.display({
        id: 'posts',
        header: 'Posts',
        cell: info => {
          const baseUser = info.row.original;
          const enriched = dataWithPosts.find(u => u.id === baseUser.id);
          if (!enriched || isUsersAndPostsLoading) {
            return (
              <div className="group relative inline-flex items-center">
                <span className="peer cursor-defualt">{baseUser.postsCount ?? 0}</span>
                <LoadingSpinner />
              </div>
            )
          }

          const posts = enriched.posts ?? [];
          return (
            <PostsCell
              posts={posts}
              userId={baseUser.id}
              userName={baseUser.name}
              onAddPost={onAddPost} />
          )
        }
      })
    ]
  }, [dataWithPosts, isUsersAndPostsLoading])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })
  
  if (loading) return <div className="p-4">Loading users...</div>
  if (error) return <div className="p-4 text-red-500">Error: {error.message}</div>

  return (
    <table>
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          {table.getFooterGroups().map(footerGroup => (
            <tr key={footerGroup.id}>
              {footerGroup.headers.map(header => (
                <th key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.footer,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </tfoot>
    </table>
  )
})

export const Table = () => {
  const [searchValue, setSearchValue] = useState('')
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false)
  const [isAddPostModalOpen, setIsAddPostModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState({ id: null, name: '' })

  const handleAddPost = (userId: any, userName: any) => {
    setSelectedUser({ id: userId, name: userName })
    setIsAddPostModalOpen(true)
  }

  const handleClosePostModal = () => {
    setIsAddPostModalOpen(false)
    setSelectedUser({ id: null, name: '' })
  }

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <TableFilters searchValue={searchValue} setSearchValue={setSearchValue} />
        <button
          onClick={() => setIsAddUserModalOpen(true)}
          className="px-4 py-2 bg-green-300 text-white rounded hover:bg-green-500 transition-colors"
        >
          + Add User
        </button>
      </div>
      <TableContent searchValue={searchValue} onAddPost={handleAddPost} />

      <AddUserModal
        isOpen={isAddUserModalOpen}
        onClose={() => setIsAddUserModalOpen(false)}
      />

      <AddPostModal
        isOpen={isAddPostModalOpen}
        onClose={handleClosePostModal}
        userId={selectedUser.id}
        userName={selectedUser.name}
      />
    </div>
  )
}
