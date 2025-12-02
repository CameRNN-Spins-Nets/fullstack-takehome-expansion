import React from 'react';
import { useMutation } from '@apollo/client/react'
import { GetUsersAndPostsDocument, CreatePostDocument } from '../../__generated__/graphql'
import { useState } from 'react'

export const AddPostModal = ({ isOpen, onClose, userId, userName }: { isOpen: any, onClose: any, userId: any, userName: any }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
  })

  const mockedUseMutation = useMutation as unknown as jest.Mock;

  const [createPost, { loading, error }] = mockedUseMutation(CreatePostDocument, {
    refetchQueries: [{ query: GetUsersAndPostsDocument, variables: { filters: {} } }],
    onCompleted: () => {
      onClose()
      setFormData({ title: '', content: '' })
    }
  })

  const handleSubmit = async () => {
    if (!formData.title || !formData.content) {
      return
    }
    
    await createPost({
      variables: {
        input: {
          userId: userId,
          title: formData.title,
          content: formData.content
        }
      }
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md text-gray-900">
        <h2 className="text-xl font-bold mb-4 text-gray-900">Add Post for {userName}</h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              id="title"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="content" className="block text-sm font-medium mb-1">Content</label>
            <textarea
              required
              id="content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-3 py-2 border rounded h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {error && <div className="text-red-500 text-sm">{error.message}</div>}
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Post'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}