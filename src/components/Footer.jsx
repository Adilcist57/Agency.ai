import React from 'react'
import assets from '../assets/assets'

const Footer = ({ theme }) => {

  return (
    <div className='bg-slate-200 dark:bg-gray-900 pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40 overflow-x-hidden'>

      {/* Footer Top */}
      <div className='flex flex-col lg:flex-row justify-between lg:items-center gap-10'>

        {/* Left Section */}
        <div className='space-y-5 text-sm text-gray-700 dark:text-gray-400'>

          <img
            src={theme === 'dark' ? assets.logo_dark: assets.logo}
            className='w-24 sm:w-44'
            alt=''
          />

          <p className='max-w-md leading-6'>
            From strategy to execution, we craft digital solutions
            that move your business forward.
          </p>

          <ul className='flex flex-wrap gap-6'>

            <li>
              <a className='hover:text-primary transition' href='#hero'>
                Home
              </a>
            </li>

            <li>
              <a className='hover:text-primary transition' href='#services'>
                Service
              </a>
            </li>

            <li>
              <a className='hover:text-primary transition' href='#our-work'>
                Our work
              </a>
            </li>

            <li>
              <a className='hover:text-primary transition' href='#contact-us'>
                Contact us
              </a>
            </li>

          </ul>
        </div>

        {/* Newsletter Section */}
        <div className='w-full lg:max-w-md text-gray-600 dark:text-gray-400'>

          <h3 className='font-semibold text-lg'>
            Subscribe to our newsletter
          </h3>

          <p className='text-sm mt-2 mb-6 leading-6'>
            Get the latest news, articles, and resources
            sent directly to your inbox weekly.
          </p>

          <div className='flex flex-col sm:flex-row gap-3 text-sm'>

            <input
              type='email'
              placeholder='Enter your email'
              className='w-full px-4 py-3 text-sm sm:text-base rounded-lg bg-transparent border border-gray-300 dark:border-gray-500 dark:text-gray-200 outline-none focus:border-blue-500 transition'
            />

            <button
              type='submit'
              className='bg-primary text-white rounded-lg px-6 py-3 whitespace-nowrap hover:opacity-90 transition'
            >
              Subscribe
            </button>

          </div>
        </div>

      </div>

      <hr className='border-gray-300 dark:border-gray-700 my-8' />

      {/* Footer Bottom */}
      <div className='pb-6 text-sm text-gray-500 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4'>

        <p>
          Copyright 2026 @Agency.ai - Md Adil
        </p>

        <div className='flex items-center gap-4'>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={assets.twitter_icon}
              alt='twitter'
              className='hover:scale-110 transition'
            />
          </a>

          <a
            href="https://www.instagram.com/mohammad_adil_1020"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={assets.instagram_icon}
              alt='instagram'
              className='hover:scale-110 transition'
            />
          </a>

          <a
            href="https://www.linkedin.com/in/md-adil-05b685290"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={assets.linkedIn_icon}
              alt='linkedin'
              className='hover:scale-110 transition'
            />
          </a>

        </div>
      </div>

    </div>
  )
}

export default Footer