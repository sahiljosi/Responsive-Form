 import React from 'react'

const Form = () => {
  return (
    <div className='mt-28'>
      <div className='bg-gray-200 shadow-lg rounded 
      w-full md:w-1/2 mx-auto px-4 py-8'>

        <form className='flex flex-col gap-2'>
          <label>Name</label>
          <input type="text" className='w-full px-2 py-2 rounded' />

          <label>Email</label>
          <input type="email" className='w-full px-2 py-2 rounded' />

          <label>Password</label>
          <input type="password" className='w-full px-2 py-2 rounded' />

          <button className='bg-purple-400 mt-3 px-4 py-2 
          text-white rounded'>
            Submit
          </button>
        </form>

      </div>
    </div>
  )
}

export default Form
