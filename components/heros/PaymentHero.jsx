'use client'
import React from 'react'
import PaymentImage from '../../public/images/robot.png'
import Image from 'next/image'
import { fadeUpAnimation } from '@/data/animation'
import { motion } from 'framer-motion'
const PaymentHero = () => {
  return (
    <section className="hero relative overflow-hidden pb-[140px] max-lg:pt-[160px] lg:pt-[160px]">
      <div className="container">
        <div className="relative z-10 grid grid-cols-12 items-end gap-5">
          <motion.div
            className="max-md:col-span-full max-md:mb-[50px] md:col-span-7"
            initial="initial"
            animate="animate"
            variants={fadeUpAnimation}>
            <p className=" mb-4 font-medium uppercase">FILE ENERGY</p>
            <h1 className="mb-10">
              Interact with your{' '}
              <span className="inline-block px-5 pb-2.5 pt-0.5  font-playfair italic leading-none">Documents</span>
              <br />
              now powered by AI.
            </h1>
            <p className="mb-12 max-w-[590px]" style={{ fontSize: 28 }}>
              2024: When AI is changing the world, let File.energy ⚡ help you save your time on documents, and give
              your energy to things that really matter.
            </p>
          </motion.div>
          <motion.div
            className="relative max-md:col-span-full md:z-10 md:col-span-5"
            initial="initial"
            animate="animate"
            variants={fadeUpAnimation}>
            <div className="absolute left-1/2 top-1/2 -z-10 flex -translate-x-1/2 -translate-y-1/2 max-md:hidden">
              <div className="rounded-full bg-primary-200/20 blur-[145px]  max-1xl:h-[335px] max-1xl:w-[335px] max-lg:hidden 1xl:h-[442px] 1xl:w-[442px]"></div>
              <div className="-ml-[170px] -mt-150 rounded-full  bg-primary-200/25 blur-[145px] max-1xl:h-[335px] max-1xl:blur-[80px] max-lg:w-[335px] max-md:ml-0 1xl:h-[442px] 1xl:w-[442px]"></div>
              <div className="-ml-[170px] rounded-full bg-primary-200/20  blur-[145px] max-1xl:h-[335px] max-1xl:w-[335px] max-lg:hidden 1xl:h-[442px] 1xl:w-[442px]"></div>
            </div>

            <div className="h-full w-full">
              <div className="relative">
                <Image src={PaymentImage} alt="hero Image" className="inline-block w-full rounded-medium dark:hidden" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default PaymentHero
