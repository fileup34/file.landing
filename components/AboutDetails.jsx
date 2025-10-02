'use client'

const AboutDetails = () => {
  return (
    <section className="relative">
      <div className="absolute -top-[300px] left-1/2 -z-10 h-[550px] w-full -translate-x-1/2  bg-[url('/images/hero-gradient.png')] bg-cover bg-center bg-no-repeat opacity-70 md:hidden"></div>
      <div className="container relative ">
        <div className="flex flex-col items-center justify-center md:flex-col">
          <div className="max-md:col-span-full md:col-span-6">
            <div className="w-full text-center">
              <p className="section-tagline mt-20">ALL FORMATS</p>
              <h2>Most Popular File Formats Supported</h2>
            </div>
          </div>
          <div className="max-w-[590px] py-10 text-center max-md:col-span-full md:col-span-6">
            <p>
              We support a good number of popular file formats that are available. Our team is always at work to add new
              formats to ensure it couples completely with your documents. If you need any specific file format to be
              supported, please let us know, and we&apos;ll try our best to include it in the increasing list of
              supported formats.{' '}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutDetails
