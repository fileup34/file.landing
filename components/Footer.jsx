import React from 'react'
import { FooterData } from '@/data/data.js'
import Link from 'next/link'
import Image from 'next/image'
import { menuData } from '@/data/data'

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-gray bg-white dark:bg-dark-300">
      <div className="container">
        <div className="py-10 max-lg:text-center">
          <div className="flex max-lg:flex-col lg:items-center">
            <p className="max-lg:mb-10">{FooterData.copyright}</p>
            <ul className="flex items-center gap-15 max-lg:justify-center  lg:ml-auto">
              <li>
                <Link
                  href="https://www.trustpilot.com/review/file.energy"
                  className="relative inline-block overflow-hidden text-base capitalize text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500  before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-white dark:before:bg-white">
                  Trustpilot
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="relative inline-block overflow-hidden text-base capitalize text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500  before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-white dark:before:bg-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="relative inline-block overflow-hidden text-base capitalize text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500  before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-white dark:before:bg-white">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/">
                  <Image src={menuData.logoLight} alt="logo" width={100} height={40} />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
