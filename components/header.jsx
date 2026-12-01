import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs'
import Link from 'next/link';
import Image from 'next/image';
import React from 'react'
import { Button } from './ui/button';
import { ChevronDown, FileText, GraduationCap, Layout, LayoutDashboard, PenBox, StarIcon } from 'lucide-react';
import { DropdownMenu } from './ui/dropdown-menu';
import { DropdownMenuContent } from './ui/dropdown-menu';
import { DropdownMenuItem } from './ui/dropdown-menu';
import { DropdownMenuTrigger } from './ui/dropdown-menu';
import { checkUser } from '@/lib/checkUser';

const Header = async () => {
  await checkUser();
  return (
    <div>
        <header className = "fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 supports-backdrop-filter:bg-background/60">
            <nav className='container mx-auto h-16 flex items-center justify-between px-5'>
                <Link href="/">
                    {/* <Image
                      src="/logo.png"
                      alt="MentorMate Logo"
                      width={120}
                      height={40}
                      className="h-10 w-auto object-contain"
                    /> */}
                    <h1 className='text-2xl font-bold'>Mentor<span className='text-[#ff4554]'>Mate</span></h1>
                </Link>
            
                <div className='flex items-center space-x-2 md:space-x-4'>
                    <SignedIn>
                        <Link href={'/dashboard'}>
                            <Button variant="outline">
                                <LayoutDashboard className='h-4 w-4' />
                                <span className='hidden md:block'>Industry Insights</span>
                            </Button>
                        </Link>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button className='bg-[#ff4554] hover:bg-[#de4649]'>
                                <StarIcon className='h-4 w-4' />
                                <span className='hidden md:block'>Growth Tools</span>
                                <ChevronDown className='h-4 w-4' />
                              </Button>
                            </DropdownMenuTrigger>
                                                
                            <DropdownMenuContent>
                              <DropdownMenuItem>
                                <Link href="/resume" className="flex items-center gap-2">
                                  <FileText className='h-4 w-4' />
                                  <span>Build resume</span>
                                </Link>
                              </DropdownMenuItem>
                                                
                              <DropdownMenuItem>
                                <Link href="/ai-cover-letter" className="flex items-center gap-2">
                                  <PenBox className='h-4 w-4' />
                                  <span>Cover Letter</span>
                                </Link>
                              </DropdownMenuItem>
                                                
                              <DropdownMenuItem>
                                <Link href="/interview" className="flex items-center gap-2">
                                  <GraduationCap className='h-4 w-4' />
                                  <span>Interview Prep</span>
                                </Link>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                    </SignedIn>

                    <SignedOut>
                        <SignInButton>
                            <Button variant="outline">Sign In</Button>
                        </SignInButton>
                    </SignedOut>
                    
                    <SignedIn>
                        <UserButton 
                            appearance={{
                                elements:{
                                    avatarBox: "!w-10 !h-10",
                                    userButtonPopoverCard: "shadow-xl",
                                    userPreviewMainIdentifier: "font-semibold",
                                },
                            }}
                            afterSignOutUrl='/'
                        />
                    </SignedIn>
                </div>
            </nav>
        </header>
    </div>
  )
}

export default Header