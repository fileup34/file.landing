import React from 'react'
import Image from 'next/image'
import Marquee from 'react-fast-marquee'
import { ClientData } from '@/data/data'
const Clients = ({
  sectionTitle = true,
  spacing = 'pt-[140px] pb-[145px] max-lg:py-20 bg-white dark:bg-dark-300 ',
}) => {
  return (
    <section className={`client ${spacing} `}>
      <div className="container mt-10 overflow-hidden max-lg:!px-0">
        {sectionTitle && (
          <div className=" px-10px mx-auto max-w-[550px] text-center max-lg:px-2.5">
            <p className="section-tagline mt-20">Internal Tooling</p>
            <h2 className="mb-10">Flexible Integration Options </h2>
            <p className="text-light mb-15">Our simple API integrates with easy into most popular tools</p>
          </div>
        )}

        <div className="relative py-8 before:absolute before:-right-0.5 before:top-1/2 before:z-10 before:h-[40px] before:w-[120px] before:-translate-y-1/2  before:bg-gradient-to-l before:from-white before:from-[37.5%] after:absolute after:-left-0.5 after:top-1/2 after:z-10 after:h-[40px] after:w-[120px] after:-translate-y-1/2  after:bg-gradient-to-r after:from-white  after:from-[37.5%] dark:before:from-dark-gradient dark:after:from-dark-gradient">
          <Marquee pauseOnHover>
            {ClientData.map((clients) => (
              <div className="h-30 marquee-content-list relative w-[215px] px-10 text-center" key={clients.id}>
                <Image
                  src={clients.imageLight}
                  alt="group"
                  className="inline-block h-auto w-auto dark:hidden"
                  width={50}
                  height={22}
                />
                <Image
                  src={clients.imageDark}
                  alt="group"
                  className="hidden h-auto w-auto dark:inline-block"
                  width={50}
                  height={22}
                />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  )
}

export default Clients
