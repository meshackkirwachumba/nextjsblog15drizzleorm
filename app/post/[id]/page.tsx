import { posts } from '@/db/schema'
import { db } from '@/index'
import { eq } from 'drizzle-orm'
import Link from 'next/link'
import React from 'react'



const DetailPost = async ({params}:{params:{id:string}}) => {
  const post = await db.select().
  from(posts).where(eq(posts.id, Number.parseInt(params.id))).then((res)=> res[0])
  return (
    <div>
      <Link href="/" className='text-blue-500 mb-4 inline-block'>&larr; Back to all posts</Link>
      <article className='bg-yellow-200'>
        <h1>{post.title}</h1>
        <p className='text-gray-600'>
          Published  on {new Date(post.createdAt).toLocaleDateString()}
          {post.updatedAt > post.createdAt && `(Updated on ${new Date(post.updatedAt).toLocaleDateString()})`}
        </p>
        <p>{post.content}</p>
      </article>

      <div className="mt-2">
        <Link href={`/edit/${post.id}`} className="text-blue-500 mr-2">Edit</Link>
        <Link href={`/delete/${post.id}`} className="text-red-500 mr-2">Delete</Link>
      </div>
    </div>
  )
}

export default DetailPost
