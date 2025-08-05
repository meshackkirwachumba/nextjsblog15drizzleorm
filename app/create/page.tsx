import { posts } from '@/db/schema'
import { db } from '@/index'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import React from 'react'

const CreatePost = () => {
  //create a new post action
  async function createPost(formData:FormData) {
    "use server"

    const title = formData.get('title') as string
    const content = formData.get('content') as string

    //save data in the db
    await db.insert(posts).values({title, content})

    revalidatePath("/")
    redirect("/")
    
  }
  return (
    <div>
     <Link href="/" className='text-blue-500 mb-4 inline-block'>&larr; Back to all posts</Link>
      <h1 className='text-2xl font-bold mb-4'>Create New Post</h1>
      <form action={createPost}>
        <div className='mb-4'>
          <label htmlFor="title">Title</label>
            <input
             type="text"
             required
             name='title'
             id='title'
             className='w-full p-2 border rounded' />
        </div>
        <div className='mb-4'>
          <label htmlFor="content">Content</label>
            <textarea 
             name="content" 
             id="content"
             required
             rows={5}
             className='w-full p-2 border rounded'>
            </textarea>
        </div>
        <button type='submit' className='bg-blue-500 text-white px-4 py-2 rounded'>Create Post</button>
      </form>
    </div>
  )
}

export default CreatePost
