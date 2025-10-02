'use client'
import { PrismicRichText } from '@prismicio/react'
import { client } from '@/utils/prismicClient'
import { useEffect, useState } from 'react'
import PageHero from '@/components/heros/PageHero'
import Image from 'next/image'

const BlogDetails = (props) => {
  const [blog, setBlog] = useState(null)
  const slug = props.params.slug

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await client.getByUID('blog_post', slug)
        setBlog(response)

        // Post message to parent window with new URL
        window.parent.postMessage(`/blog/${slug}`, '*')
        window.scrollTo(0, 0)
      } catch (error) {
        console.error('Error fetching blog post:', error)
      }
    }

    fetchBlog()
  }, [slug])

  useEffect(() => {
    const handleScrollToTop = () => {
      window.scrollTo(0, 0)
    }

    window.addEventListener('message', handleScrollToTop)

    return () => {
      window.removeEventListener('message', handleScrollToTop)
    }
  }, [])

  if (!blog) {
    return <p>Loading...</p>
  }

  const postParams = blog.data
  console.log({ postParams })

  return (
    <>
      <PageHero subtitle={new Date(postParams.date).toLocaleDateString()} title={postParams.title[0]?.text} />
      <article className="relative pb-150">
        <div className="absolute -top-[250px] left-1/2 -z-10 h-[550px] w-full -translate-x-1/2 bg-[url('/images/hero-gradient.png')] bg-cover bg-center bg-no-repeat opacity-70 md:hidden"></div>
        <div className="container relative">
          {postParams.blog_image?.url?.length > 0 && (
            <div className="mb-16 overflow-hidden rounded-medium bg-white p-2.5 shadow-box max-md:h-[400px] dark:bg-dark-200">
              <Image
                src={postParams.blog_image.url}
                alt={postParams.blog_image.alt}
                className="w-full rounded max-md:h-full max-md:object-cover max-md:object-center"
                width={1000}
                height={550}
              />
            </div>
          )}

          <div className="blog-details-body">
            <PrismicRichText field={postParams.blog_text} />
          </div>
        </div>
      </article>
    </>
  )
}

export default BlogDetails
