import React from 'react'
import Layout from '../components/Layout'

export default function Contact() {

  return (
    <Layout>
      <div className="bg-gray-100 py-10 flex justify-center items-center">
        <div className="bg-white p-10 rounded-lg w-full max-w-2xl mx-4">
            <h1 className="text-center text-3xl text-gray-700 mb-8 capitalize">
                Contact Me
            </h1>
            <div className="flex justify-center">
                <form action="https://api.web3forms.com/submit" method="POST" className="w-full">
                    <input type="hidden" name="access_key" value={import.meta.env.VITE_WEB3FORM}/>
                    <input type="hidden" name="subject" value="Contact From Blogify"/>
                    <input type="hidden" name="redirect" value="https://react-blog-localstorage.vercel.app/sucess" />
                    
                    <div className="space-y-4">
                        <div className="flex flex-col">
                            <label className="text-gray-700 mb-1">Name</label>
                            <input 
                                type="text" 
                                name='name' 
                                className="border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500" 
                                required 
                                aria-required
                            />
                        </div>
                        
                        <div className="flex flex-col">
                            <label className="text-gray-700 mb-1">Email</label>
                            <input 
                                type="email" 
                                name='email' 
                                className="border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500" 
                                required 
                                aria-required
                            />
                        </div>
                        
                        <div className="flex flex-col">
                            <label className="text-gray-700 mb-1">Message</label>
                            <textarea 
                                name="message" 
                                rows="5" 
                                className="border border-gray-300 px-4 py-2 rounded resize-none focus:outline-none focus:ring-2 focus:ring-green-500" 
                                required 
                                aria-required
                            ></textarea>
                        </div>
                        
                        <div className="flex justify-center">
                            <button 
                                type="submit"
                                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg capitalize transition-colors duration-200"
                            >
                                Send Message
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
      </div>  
    </Layout>
    
  )
}
