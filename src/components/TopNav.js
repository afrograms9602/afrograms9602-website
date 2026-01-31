"use client"

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Logo from "@/public/images/logos/logo.png";


const TopNav = () => 
{
    const currentPath = usePathname();


    return (
        <>
            <div className = "md:hidden">
                <nav className = "flex flex-row px-2.5 items-center md:px-12">
                    <div className = "grow flex justify-center">
                        <Image 
                            src = { Logo }
                            alt = "Afrograms 9602 Logo"
                            width = { 70 }
                            height = { 70 }
                            style = {{
                                padding: "5px 0 0 5px"
                            }}
                        />
                    </div>
                </nav>
            </div>
            <div className = "hidden md:block">
                <nav className = "flex flex-row px-2.5 items-center md:px-12">
                    <div className = "shrink-0">
                        <Image 
                            src = { Logo }
                            alt = "Afrograms 9602 Logo"
                            width = { 70 }
                            height = { 70 }
                            style = {{
                                paddingTop:"5px"
                            }}
                        />
                    </div>
                    <div className = "grow top-nav justify-center flex">
                        <ul>
                            <li className = { currentPath == "/" ? "active" : "" }><Link href = "/#home">Home</Link></li>
                            <li><Link href = "/#aboutus">About Us</Link></li>
                            <li><Link href = "/#projects">Projects &amp; Activities</Link></li>
                            <li><Link href = "/#excos">Excos</Link></li>
                            <li><Link href = "/#contact">Contact</Link></li>
                        </ul>
                    </div>
                </nav>
            </div>
        </>
    );
}

export default TopNav;