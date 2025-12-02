import React from 'react';
import { type Post } from '../../../__generated__/graphql'

interface DisplayProps {
    posts: Array<Post>;
    userId: Number,
    userName: String | null | undefined,
    onAddPost: Function,
}

export const PostsCell: React.FC<DisplayProps> = (props) => {
    const posts = props.posts;
    const count = posts.length;
    const userId = props.userId;
    const userName = props.userName;
    const onAddPost = props.onAddPost;

    if (!count) return (
        <div>
            <span>0</span>
            <button
                onClick={() => onAddPost(userId, userName)}
                className="text-blue-300 hover:text-blue-500 text-sm"
            >
                +
            </button>
        </div>
    );

    return (
        <div className="relative group inline-flex items-center">
            <span>{count}</span>
            <div className="opacity-70 absolute z-10 hidden group-hover:block bg-white border shadow-lg p-2 w-80 rounded text-sm left-full top-0">
                <ul className="space-y-1 max-h-64 overflow-auto">
                {posts.map((post) => (
                    <li key={post.id}>
                    <div className="text-gray-800">{post.title}</div>
                    <div className="text-gray-600 p-3">- {post.content ?? "No content"}</div>
                    </li>
                ))}
                </ul>
            </div>
            <button
                onClick={() => onAddPost(userId, userName)}
                className="cursor-pointer text-blue-300 hover:text-blue-500 text-sm"
            >
                +
            </button>
        </div>
    )
}