'use client'
import { menuData } from '@/data/data'
import { cn } from '@/utils/cn'
import { faAngleDown, faTimes } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import SearchOption from '../SearchOption'

const PrimaryNavbar = () => {
  const [showSearch, setShowSearch] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [sticky, setSticky] = useState(false)

  const handleStickyNavbar = () => {
    if (window.scrollY >= 20) {
      setSticky(true)
    } else {
      setSticky(false)
    }
  }

  useEffect(() => {
    window.addEventListener('scroll', handleStickyNavbar)

    return () => {
      window.removeEventListener('scroll', handleStickyNavbar)
    }
  }, [])

  // onClick={(event) => {
  //   event.preventDefault()
  //   const target = event.target
  //   const id = target.getAttribute('href')?.replace('#', '')
  //   const element = document.getElementById(String(id))
  //   element?.scrollIntoView({ behavior: 'smooth' })
  // }}

  return (
    <>
      <header
        className={cn(
          'fixed left-0 z-50 w-full bg-transparent pt-8 transition-all duration-500 max-md:z-[500]',
          sticky ? 'nav-sticky' : '',
        )}>
        <nav className="container flex items-center">
          <div className="nav-logo xl:min-w-[266px]">
            <Link href="/">
              <Image src={menuData.logoLight} alt="logo" width={140} height={70} />
            </Link>
          </div>

          <ul className="nav-list mx-auto hidden rounded-large bg-white p-2.5 shadow-nav lg:flex dark:bg-dark-200 [&>*:not(:last-child)]:me-1">
            {menuData.menuContent.map((menuItem) => (
              <li key={menuItem.id}>
                <a
                  href={menuItem.href}
                  className={cn(
                    'flex items-center rounded-large border border-transparent px-5 py-[5px] font-Inter text-base font-medium capitalize leading-8 text-paragraph transition-colors duration-500 hover:border-borderColor hover:bg-white hover:duration-500 lg:px-4 xl:px-5 dark:text-white dark:hover:border-borderColor/10 dark:hover:bg-dark-200',
                  )}>
                  {menuItem.title}
                </a>
              </li>
            ))}
          </ul>

          <ul className="ml-auto flex items-center [&>*:not(:last-child)]:me-2.5">
            <li className="max-lg:inline-block lg:hidden">
              <button
                className="mobile-menu-button relative h-10 w-10 rounded-full bg-white outline-none dark:bg-dark-200"
                onClick={() => setShowMobileMenu(!showMobileMenu)}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="14"
                  viewBox="0 0 22 14"
                  fill="none"
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <path
                    d="M0 1C0 0.447715 0.447715 0 1 0H21C21.5523 0 22 0.447715 22 1C22 1.55228 21.5523 2 21 2H1C0.447716 2 0 1.55228 0 1Z"
                    fill=""
                    className="fill-paragraph dark:fill-white"
                  />
                  <path
                    d="M8 7C8 6.44772 8.44772 6 9 6H21C21.5523 6 22 6.44772 22 7C22 7.55228 21.5523 8 21 8H9C8.44772 8 8 7.55228 8 7Z"
                    fill=""
                    className="fill-paragraph dark:fill-white"
                  />
                  <path
                    d="M4 13C4 12.4477 4.44772 12 5 12H21C21.5523 12 22 12.4477 22 13C22 13.5523 21.5523 14 21 14H5C4.44772 14 4 13.5523 4 13Z"
                    fill=""
                    className="fill-paragraph dark:fill-white"
                  />
                </svg>
              </button>
            </li>
          </ul>

          <ul className="flex items-center max-lg:hidden [&>*:not(:last-child)]:me-2.5">
            <li className="">
              <Link href="http://localhost:3001/login" className="btn btn-navbar btn-sm">
                Sign In
              </Link>
            </li>
            <li className="">
              <Link href="http://localhost:3001/register" className="btn btn-navbar btn-sm">
                Sign Up
              </Link>
            </li>
          </ul>

          <div className={`mobile-menu max-lg:overflow-y-auto ${showMobileMenu ? 'open' : ''}`}>
            <button
              className="navbar-toggle-close absolute right-6 top-5 h-10 w-10 rounded-full bg-white outline-none dark:bg-dark-200 "
              onClick={() => setShowMobileMenu(!showMobileMenu)}>
              <FontAwesomeIcon icon={faTimes} />
            </button>
            <ul className="nav-list flex w-full max-w-[500px] flex-col gap-5 landscape:h-full">
              {menuData.menuContent.map((menuItem) => (
                <li className={cn(menuItem.path ? '' : 'group relative')} key={menuItem.id}>
                  {menuItem.path ? (
                    <>
                      <Link
                        href={menuItem.path}
                        className={cn(
                          'flex items-center rounded-large border border-transparent px-5 py-[5px] font-Inter text-base font-medium leading-8 text-paragraph transition-colors duration-500 hover:border-borderColor hover:bg-white hover:duration-500 lg:px-4 xl:px-5 dark:text-white dark:hover:border-borderColor/10 dark:hover:bg-dark-200',
                        )}
                        onClick={() => setShowMobileMenu(!showMobileMenu)}>
                        {menuItem.title}
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        href="#"
                        className="flex items-center rounded-large border border-transparent px-5 py-[5px] font-Inter text-base font-medium leading-8 text-paragraph transition-colors duration-500 hover:border-borderColor hover:bg-white hover:duration-500 lg:px-4 xl:px-5 dark:text-white dark:hover:border-borderColor/10 dark:hover:bg-dark-200">
                        {menuItem.title}
                        <FontAwesomeIcon
                          icon={faAngleDown}
                          className="ml-auto mt-1 text-paragraph duration-500 group-hover:rotate-180 dark:text-white"
                        />
                      </Link>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>
      {showSearch && createPortal(<SearchOption onClose={() => setShowSearch(false)} />, document.body)}
    </>
  )
}

export default PrimaryNavbar
