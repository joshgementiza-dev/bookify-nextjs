'use client'

import { cn } from '@/lib/utils'
import { Link2 } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import { SignInButton, SignUpButton, UserButton, Show } from '@clerk/nextjs';

const Navbar = () => {

    const pathname = usePathname();

    const navItems = [
        {
            name: 'Library',
            href: '/library'
        },
        {
            name:'Add New Book',
            href: '/add-book'
        }
    ]
   return (
     <header className=' bg-white text-black shadow-md flex items-center justify-between'>
       <Link href="/" className='flex items-center gap-2 px-4 py-3'>
         <Link2 />
         <span className='font-bold text-xl'>Bookify</span>
       </Link>

         <nav className='flex gap-4 px-4 py-3 items-center'>
            {navItems.map((item) => {

                const isActive = pathname === item.href;

                return (
                    <Link key={item.name} href={item.href} className={cn('text-gray-600 hover:text-gray-900', isActive && 'text-black font-bold border-b-2 border-black')}>
                        {item.name}
                    </Link>
                );
            })}
            <Show when="signed-out">
              <SignInButton mode="modal" />
              <SignUpButton mode="modal" />
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
         </nav>
     </header>
   )
 }

 export default Navbar
