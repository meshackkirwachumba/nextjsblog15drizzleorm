import { posts } from '@/db/schema'
import { db } from '@/index'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import React from 'react'



const EditPost = async ({params}: {params:{id:string}}) => {
   const postId = await params.id
  const post = await db.select().
    from(posts).where(eq(posts.id, Number.parseInt(postId))).then((res)=> res[0])

     //create a new post action
      async function editPost(formData:FormData) {
        "use server"
    
        const title = formData.get('title') as string
        const content = formData.get('content') as string
    
        //save data in the db
         await db.update(posts).set({title, content, updatedAt: new Date()}).where(eq(
          posts.id, Number.parseInt(postId)
         ))
    
    
        revalidatePath("/")
        redirect("/")
        
      }
  return (
    <div>
      <Link href="/" className='text-blue-500 mb-4 inline-block'>&larr; Back to all posts</Link>
      <h1 className='text-2xl font-bold mb-4'>Edit Post</h1>
      <form action={editPost}>
        <div className='mb-4'>
          <label htmlFor="title">Title</label>
            <input
             type="text"
             required
             name='title'
             id='title'
             defaultValue={post.title}
             className='w-full p-2 border rounded' />
        </div>
        <div className='mb-4'>
          <label htmlFor="content">Content</label>
            <textarea 
             name="content" 
             id="content"
             defaultValue={post.content}
             required
             rows={5}
             className='w-full p-2 border rounded'>
            </textarea>
        </div>
        <button type='submit' className='bg-blue-500 text-white px-4 py-2 rounded'>Update Post</button>
      </form>
    </div>
  )
}

export default EditPost
