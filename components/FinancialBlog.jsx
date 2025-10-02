'use client'

import { useEffect, useState } from 'react'
import { client } from '@/utils/prismicClient'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'

const FinancialBlog = () => {
  const [blogs, setBlogs] = useState([])

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await client.getAllByType('blog_post')

        // Sort blogs by blog.data.date
        const sortedBlogs = response.sort((a, b) => new Date(b.data.date) - new Date(a.data.date))

        setBlogs(sortedBlogs)
      } catch (error) {
        console.error('Error fetching blog posts:', error)
      }
    }

    fetchBlogs()
  }, [])
  console.log({ blogs })
  return (
    <section className="relative bg-white pt-150 max-md:pb-0 max-md:pt-25 lg:pb-[140px] dark:bg-dark-300">
      <div className="absolute left-0 right-0 top-25 h-full w-full bg-[url('/images/core-gradient.png')] bg-[length:600px_1000px] bg-center bg-no-repeat opacity-70 md:hidden"></div>
      <div className="container">
        <div className="mb-12">
          <p className="section-tagline">What is new at pdf.energy?</p>
          <div className="md:flex md:gap-10">
            <h2 className="md:shrink-0">Our recent news & insights</h2>
            <p className="ml-auto max-w-[600px]">
              It can seem a little boring, documents, but we love it. We love it so much that we started this project
              and even created a blog about what is new in the industry.
            </p>
          </div>
        </div>

        <div className="relative z-10">
          <div className="absolute left-1/2 top-1/2 -z-10 flex -translate-x-1/2 -translate-y-1/2 max-md:hidden max-md:flex-col">
            <div className="rounded-full bg-primary-200/20 blur-[145px] max-1xl:h-[335px] max-1xl:w-[335px] 1xl:h-[442px] 1xl:w-[442px]"></div>
            <div className="-ml-[170px] rounded-full bg-primary-200/25 blur-[145px] max-1xl:h-[335px] max-1xl:w-[335px] max-md:ml-0 1xl:h-[442px] 1xl:w-[442px]"></div>
            <div className="-ml-[170px] rounded-full bg-primary-200/20 blur-[145px] max-1xl:h-[335px] max-1xl:w-[335px] max-md:ml-0 1xl:h-[442px] 1xl:w-[442px]"></div>
          </div>
          <div className="grid grid-cols-3 gap-8 max-md:grid-cols-1">
            {blogs?.map((blog, index) => (
              <article className="rounded-medium bg-white p-2.5 shadow-nav dark:bg-dark-200" key={index}>
                <div className="rounded border border-dashed border-gray-100 p-6 dark:border-borderColor-dark">
                  <Link href={`/tags/${blog.tags.join(',')}`} className="badge badge-primary">
                    {blog.tags.join(', ')}
                  </Link>
                  <Link href={`/blog/${blog.uid}`}>
                    <h3 className="mb-3 font-semibold leading-[1.33]">{blog.data.title[0]?.text}</h3>
                  </Link>
                  <div className="mb-4 flex items-center gap-x-2">
                    <p className="space-between flex">
                      <span>{new Date(blog.data.date).toLocaleDateString()}</span>
                    </p>
                  </div>

                  <ReactMarkdown className="mb-6">
                    {blog.data.blog_text
                      .map((paragraph) => paragraph.text)
                      .join(' ')
                      .slice(0, 100)}
                    ...
                  </ReactMarkdown>

                  <Link href={`/blog/${blog.uid}`} className="btn-outline btn-sm">
                    Learn More
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FinancialBlog
