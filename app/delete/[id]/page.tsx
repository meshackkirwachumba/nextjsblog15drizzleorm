import { posts } from '@/db/schema'
import { db } from '@/index'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import React from 'react'

const DeletePost = async({params}: {params:{id:string}}) => {
     const postId = await params.id
    const post = await db.select().
      from(posts).where(eq(posts.id, Number.parseInt(postId))).then((res)=> res[0])

      //delete post
      async function deletePost() {
        "use server"
        await db.delete(posts).where(eq(posts.id, Number.parseInt(postId)))

        revalidatePath("/")
        redirect("/")
      }
  return (
    <div>
      <Link href="/" className='text-blue-500 mb-4 inline-block'>&larr; Back to all posts</Link>
      <h2 className='text-2xl font-bold'>Delete Post</h2>
      <p>Are you sure you want to delete post{""}
        <span className='font-bold underline'>{post.title}</span>
      </p>
      <form action={deletePost}>
        <button
         type='submit'
         className='bg-red-500 text-white px-4 py-2 rounded'
        >Delete Post</button>
      </form>
    </div>
  )
}

export default DeletePost
