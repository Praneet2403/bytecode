import React from 'react'
import Link from 'next/link'
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react'

const BlogFooter = () => {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="border-t border-gray-300/70 dark:border-white/20 bg-white/50 dark:bg-gray-900/50 backdrop-blur-lg">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand and description */}
          <div className="space-y-4">
            <Link href="/">
              <span className="text-xl font-bold">
                <span className="bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent">
                  Byte
                </span>
                <span className="text-foreground">
                  Code
                </span>
              </span>
            </Link>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Insights and perspectives on web development, programming, and technology trends.
            </p>
          </div>
          
          {/* Quick links */}
          <div>
            <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><Link href="/" className="hover:underline">Home</Link></li>
              <li><Link href="/articles" className="hover:underline">Articles</Link></li>
              <li><Link href="/categories" className="hover:underline">Categories</Link></li>
              <li><Link href="/about" className="hover:underline">About</Link></li>
            </ul>
          </div>
          
          {/* Categories */}
          <div>
            <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">Categories</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><Link href="/category/web-development" className="hover:underline">Web Development</Link></li>
              <li><Link href="/category/frontend" className="hover:underline">Frontend</Link></li>
              <li><Link href="/category/backend" className="hover:underline">Backend</Link></li>
              <li><Link href="/category/devops" className="hover:underline">DevOps</Link></li>
            </ul>
          </div>
          
          {/* Connect */}
          <div>
            <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">Connect</h3>
            <div className="flex space-x-4">
              <Link href="https://github.com" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                <Github size={20} />
              </Link>
              <Link href="https://twitter.com" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                <Twitter size={20} />
              </Link>
              <Link href="https://linkedin.com" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                <Linkedin size={20} />
              </Link>
              <Link href="https://instagram.com" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                <Instagram size={20} />
              </Link>
            </div>
            <div className="mt-4">
              <Link href="/contact" className="text-sm text-gray-600 dark:text-gray-300 hover:underline">Contact Us</Link>
            </div>
          </div>
        </div>
        
        <div className="mt-8 border-t border-gray-200/50 dark:border-white/10 pt-8 text-center text-sm text-gray-600 dark:text-gray-300">
          <p>© {currentYear} ByteCode. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default BlogFooter