import './globals.css';
import { Inter } from 'next/font/google';
import { josefin_sans } from '@/src/fonts';
import Image from 'next/image';
import Link from 'next/link';
import PicGrid1 from "@/public/images/pic-grid/PicGrid1.jpg";
import PicGrid2 from "@/public/images/pic-grid/PicGrid2.jpg";
import PicGrid3 from "@/public/images/pic-grid/PicGrid3.jpg";
import PicGrid4 from "@/public/images/pic-grid/PicGrid4.jpg";
import PicGrid5 from "@/public/images/pic-grid/PicGrid5.jpg";
import PicGrid6 from "@/public/images/pic-grid/PicGrid6.jpg";
import PicGrid7 from "@/public/images/pic-grid/PicGrid7.jpg";
import PicGrid8 from "@/public/images/pic-grid/PicGrid8.jpg";
import PicGrid9 from "@/public/images/pic-grid/PicGrid9.jpg";
import PicGrid10 from "@/public/images/pic-grid/PicGrid10.jpg";
import PicGrid11 from "@/public/images/pic-grid/PicGrid11.jpg";
import PicGrid12 from "@/public/images/pic-grid/PicGrid12.jpg";
import PicGrid13 from "@/public/images/pic-grid/PicGrid13.jpg";
import PicGrid14 from "@/public/images/pic-grid/PicGrid14.jpg";
import PicGrid15 from "@/public/images/pic-grid/PicGrid15.jpg";
import PicGrid16 from "@/public/images/pic-grid/PicGrid16.jpg";
import PicGrid17 from "@/public/images/pic-grid/PicGrid17.jpg";
import PicGrid18 from "@/public/images/pic-grid/PicGrid18.jpg";
import PicGrid19 from "@/public/images/pic-grid/PicGrid19.jpg";
import PicGrid20 from "@/public/images/pic-grid/PicGrid20.jpg";
import PicGrid21 from "@/public/images/pic-grid/PicGrid21.jpg";
import PicGrid22 from "@/public/images/pic-grid/PicGrid22.jpg";
import PicGrid23 from "@/public/images/pic-grid/PicGrid23.jpg";
import PicGrid24 from "@/public/images/pic-grid/PicGrid24.jpg";
import TopNav from '@/src/components/TopNav';
import Star from "@/public/images/backgrounds/star.png";
import Logo from "@/public/images/logos/logo.png";
import Facebook from "@/public/images/logos/fb-48-48.png";
import Instagram from "@/public/images/logos/instagram-48-48.png";
import WhatsApp from '@/public/images/logos/whatsapp-48-48.png';

import { Phone, Mails } from 'lucide-react';



const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Afrograms 9602 Alumni Club Set',
  description: 'Afrograms 9602 Alumni Club Set',
}

export default function RootLayout(
  { children }
) 
{
    return (
        <html lang = "en">
            <body className = { inter.className }>
                <a name = "home"></a>
                <main className="flex min-h-screen flex-col">
                    <div className = "flex flex-col">
                        <div className = "banner" style = {{ position:"relative" }}>
                            <Image 
                                src = { Star }
                                alt = "Star picture"
                                style = {{
                                    position: "absolute",
                                    top: 168,
                                    left: 170, 
                                    zIndex: 1000
                                }}
                                className = "animate-pulse hidden md:inline"
                            />
                            <Image 
                                src = { Star }
                                alt = "Star picture"
                                style = {{
                                    position: "absolute",
                                    top: 85,
                                    left: 1156, 
                                    zIndex: 1000
                                }}
                                className = "animate-pulse hidden md:inline"
                            />
                            <Image 
                                src = { Star }
                                alt = "Star picture"
                                style = {{
                                    position: "absolute",
                                    top: 575,
                                    left: 92, 
                                    zIndex: 1000,
                                    width: 34,
                                    height: 37
                                }}
                                className = "animate-ping hidden md:inline"
                            />
                            <Image 
                                src = { Star }
                                alt = "Star picture"
                                style = {{
                                    position: "absolute",
                                    top: 186,
                                    left: 3, 
                                    zIndex: 1000
                                }}
                                className = "animate-pulse md:hidden"
                            />
                            <Image 
                                src = { Star }
                                alt = "Star picture"
                                style = {{
                                    position: "absolute",
                                    top: 383,
                                    left: 247, 
                                    zIndex: 1000, 
                                    width: 34,
                                    height: 37
                                }}
                                className = "animate-ping md:hidden"
                            />
                            <Image 
                                src = { Star }
                                alt = "Star picture"
                                style = {{
                                    position: "absolute",
                                    top: 644,
                                    left: 16, 
                                    zIndex: 1000,
                                    width: 34,
                                    height: 37
                                }}
                                className = "animate-ping md:hidden"
                            />
                            <TopNav />
                            <div className = "flex flex-col md:flex-row px-0 md:pr-0 md:pl-12">
                                <div className = "hero md:w-2/5 mt-[50px] md:mt-60">
                                    <h1 className = { `${josefin_sans.className} text-5xl break-all font-bold text-left hidden md:block` }>AFROGRAMS 9602</h1>
                                    <h1 className = { `${josefin_sans.className} text-4xl break-all font-bold text-center block md:hidden` }>AFROGRAMS<br />9602</h1>
                                    <p className = "text-center text-2xl md:text-left md:text-3xl mt-4 px-4 md:px-0">We are a group of friends who continue to play together, even after 20 years.</p>
                                </div>
                                <div className = "md:w-3/5 glass md:pl-7 py-4 md:py-7 mt-12 md:mt-32">
                                    <div className = "flex flex-row">
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid1 }
                                                alt = "Pic grid picture 1"
                                                className = "pic-grid-image-left-edge"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid2 }
                                                alt = "Pic grid picture 2"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid3 }
                                                alt = "Pic grid picture 3"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid4 }
                                                alt = "Pic grid picture 4"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid5 }
                                                alt = "Pic grid picture 5"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid6 }
                                                alt = "Pic grid picture 6"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid7 }
                                                alt = "Pic grid picture 7"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink hidden md:block">
                                            <Image 
                                                src = { PicGrid8 }
                                                alt = "Pic grid picture 8"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink block md:hidden">
                                            <Image 
                                                src = { PicGrid8 }
                                                alt = "Pic grid picture 8"
                                                className = "pic-grid-image-right-edge"
                                            />
                                        </div>
                                    </div>
                                    <div className = "flex flex-row">
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid9 }
                                                alt = "Pic grid picture 9"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid10 }
                                                alt = "Pic grid picture 10"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid11 }
                                                alt = "Pic grid picture 11"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid12 }
                                                alt = "Pic grid picture 12"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid13 }
                                                alt = "Pic grid picture 13"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid14 }
                                                alt = "Pic grid picture 14"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid15 }
                                                alt = "Pic grid picture 15"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid16 }
                                                alt = "Pic grid picture 16"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                    </div>
                                    <div className = "flex flex-row">
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid17 }
                                                alt = "Pic grid picture 17"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid18 }
                                                alt = "Pic grid picture 18"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid19}
                                                alt = "Pic grid picture 19"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid20 }
                                                alt = "Pic grid picture 20"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid21 }
                                                alt = "Pic grid picture 21"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid22 }
                                                alt = "Pic grid picture 22"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid23 }
                                                alt = "Pic grid picture 23"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                        <div className = "grow shrink">
                                            <Image 
                                                src = { PicGrid24 }
                                                alt = "Pic grid picture 24"
                                                className = "pic-grid-image"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        { children }
                        
                        <div className = "footer_back mt-24 flex flex-col md:flex-row justify-center items-start gap-16 px-4 md:px-52 pt-12 pb-8 border-t shadow">
                            <div className = "w-full md:w-1/3 text-center md:text-left">
                                <h4 className = { `${josefin_sans.className} font-bold` }>AFROGRAMS 9602</h4>
                                <p className = "my-2 text-sm">Secretariat: Alumni Office, Alumni Building, African Church Grammar School, Ita-Iyalode, Abeokuta. Ogun State. Nigeria.</p>
                                <p className = "my-4">
                                    <Mails size = {15} className = "inline-block" />&nbsp;&nbsp;admin@afrograms9602.net
                                </p>
                                <p className = "my-4">
                                    <Phone size = {15} className = "inline-block" />&nbsp;&nbsp;+234 810 111 9602
                                </p>
                                
                                <div className = "mt-4 flex flex-row gap-x-4 items-center justify-center md:justify-start">
                                    <div>
                                        <Link 
                                            href = "https://web.facebook.com/afrograms.ninetysixzerotwoset"
                                            target = "_blank"
                                        >
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"35px", height:"35px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link 
                                            href = "https://www.instagram.com/afrogramsabeokuta_9602set/"
                                            target = "_blank"
                                        >
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"35px", height:"35px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link 
                                            href = "#"
                                            target = "_blank"
                                        >
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"28px", height:"28px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className = "w-full md:w-1/3 text-center">
                                <ul>
                                   <li className = "my-2"><Link href = "/#aboutus" className = "footer-a">About Us</Link></li> 
                                   <li className = "my-2"><Link href = "/#projects" className = "footer-a">Projects</Link></li>
                                   <li className = "my-2"><Link href = "/#projects" className = "footer-a">Activities</Link></li>
                                   <li className = "my-2"><Link href = "/#excos" className = "footer-a">Excos</Link></li>
                                </ul>
                            </div>
                            <div className = "w-full md:w-1/3 flex flex-col gap-4 justify-center">
                                <div className = "flex justify-center">
                                    <Image 
                                        src = { Logo }
                                        alt = "Afrograms 9602 Logo"
                                        style = {{
                                            width:"100px",
                                            height:"auto"
                                        }}
                                    />
                                </div>
                                <div className = "text-sm text-center">&copy; Afrograms 9602. <br />All rights reserved.</div>
                            </div>
                        </div>
                    </div>
                </main>
            </body>
        </html>
    );
}
