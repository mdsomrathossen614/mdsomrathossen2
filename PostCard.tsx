
import React from 'react';
import { Post, MediaType } from '../types';

interface PostCardProps {
  post: Post;
  cardColor: string;
}

const PostCard: React.FC<PostCardProps> = ({ post, cardColor }) => {
  return (
    <article className="rounded-xl shadow-md border overflow-hidden" style={{ backgroundColor: cardColor }}>
      <div className="p-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
          A
        </div>
        <div>
          <h3 className="font-bold text-sm leading-tight">Admin</h3>
          <time className="text-xs text-gray-500">{new Date(post.createdAt).toLocaleString()}</time>
        </div>
      </div>

      <div className="px-4 pb-3">
        {post.type === MediaType.TEXT && (
          <p className="text-lg whitespace-pre-wrap">{post.content}</p>
        )}
        {post.caption && post.type !== MediaType.TEXT && (
           <p className="text-sm mb-3">{post.caption}</p>
        )}
      </div>

      {post.type === MediaType.IMAGE && (
        <img src={post.content} alt="Post Content" className="w-full h-auto max-h-[500px] object-cover" />
      )}
      {post.type === MediaType.VIDEO && (
        <video src={post.content} controls className="w-full bg-black max-h-[500px]" />
      )}
      {post.type === MediaType.AUDIO && (
        <div className="px-4 py-4 bg-gray-50 border-t border-b">
           <audio src={post.content} controls className="w-full" />
        </div>
      )}

      <div className="p-2 border-t flex items-center justify-around opacity-70">
        <button className="flex-1 py-2 hover:bg-gray-100 rounded flex items-center justify-center gap-2 text-sm font-semibold transition-colors">
          <i className="fa-regular fa-thumbs-up"></i> Like
        </button>
        <button className="flex-1 py-2 hover:bg-gray-100 rounded flex items-center justify-center gap-2 text-sm font-semibold transition-colors">
          <i className="fa-regular fa-comment"></i> Comment
        </button>
        <button className="flex-1 py-2 hover:bg-gray-100 rounded flex items-center justify-center gap-2 text-sm font-semibold transition-colors">
          <i className="fa-solid fa-share"></i> Share
        </button>
      </div>
    </article>
  );
};

export default PostCard;
