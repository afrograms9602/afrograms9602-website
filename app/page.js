"use client"

import React, { useState } from "react";
import { josefin_sans } from '@/src/fonts';
import Image from 'next/image';
import CoreValues from "@/public/images/core_values.jpg";
import PaCareerTalkFeb2024 from "@/public/images/p_a_careertalk_feb_2024.jpg";
import PaClassroomCommissioning2024 from "@/public/images/p_a_classroom_commissioning_2024.jpg";
import PaPadProject2024 from "@/public/images/p_a_padproject_2024.jpg";
import PaReunion2023 from "@/public/images/p_a_reunion_2023.jpg";
import PaReunion2022 from "@/public/images/p_a_reunion_2022.png";
import PaReunion2021 from "@/public/images/p_a_reunion_2021.png";
import PaReunion2020 from "@/public/images/p_a_reunion_2020.png";
import PaProject2020 from "@/public/images/p_a_project_2020.png";
import PaProject2022 from "@/public/images/p_a_project_2022.png";
import PaReunion2019 from "@/public/images/p_a_reunion_2019.png";
import PaReunion2018 from "@/public/images/p_a_reunion_2018.png";
import OurObjectives from "@/public/images/our_objectives.jpg";
import FExecAdesinaTunde from "@/public/images/f_exec_adesina_tunde.png";
import FExecPeju from "@/public/images/f_exec_peju.png";
import FExecJibola from "@/public/images/f_exec_jibola.png";
import FExecSobiye from "@/public/images/f_exec_sobiye.png";
import FExecHammed from "@/public/images/f_exec_hammed.png";
import FExecAlabiYemi from "@/public/images/f_exec_alabi_yemi.png";
import FExecAbayomiKazeem from "@/public/images/f_exec_abayomi_kazeem.png";
import FExecSayo from "@/public/images/f_exec_sayo.png";
import FExecDoyin from "@/public/images/f_exec_doyin.png";
import FExecSakirat from "@/public/images/f_exec_sakirat.png";
import FExecKenny from "@/public/images/f_exec_kenny.png";
import ExecJamiu from "@/public/images/exec_jamiu.jpg";
import ExecYemi from "@/public/images/exec_yemi.jpg";
import ExecGbemileke from "@/public/images/exec_gbemileke.jpg";
import ExecSoile from "@/public/images/exec_soile.jpg";
import ExecTijani from "@/public/images/exec_tijani.jpg";
import ExecPaul from "@/public/images/exec_paul.jpg";
import ExecSamsideen from "@/public/images/exec_samsideen.jpg";
import ExecFunke from "@/public/images/exec_funke.jpg";
import ExecSaburi from "@/public/images/exec_saburi.jpg";
import ExecBisola from "@/public/images/exec_bisola.jpg";
import ExecOlabode from "@/public/images/exec_olabode.jpg";
import ExecFunmbi from "@/public/images/exec_funmbi.jpg";
import { usePathname } from "next/navigation";
import Round from '@/src/components/Round';
import Link from 'next/link';
import ProjectPhotos from "@/src/components/ProjectPhotos";

import { motion } from "framer-motion";
import FadeInDiv from "@/src/components/FadeScaleInDiv";
import FadeScaleInDiv from "@/src/components/FadeScaleInDiv";

import Facebook from "@/public/images/logos/fb-48-48.png";
import Instagram from "@/public/images/logos/instagram-48-48.png";
import WhatsApp from '@/public/images/logos/whatsapp-48-48.png';


export default function Home() {

    const [ showProjectPhotos, setShowProjectPhotos ] = useState(false);
    const [ showAllProjects, setShowAllProjects ] = useState(false);
    const [ title, setTitle ] = useState("");
    const [ total, setTotal ] = useState(0);
    const [ prefix, setPrefix ] = useState("");

    const currentPath = usePathname();

    return (
        <>
            {
                showProjectPhotos ? 
                    <ProjectPhotos 
                        setShowProjectPhotos = { setShowProjectPhotos }
                        title = { title }
                        total = { total }
                        prefix = { prefix }
                    />
                :
                    null
            }

            <div className = "mt-12 px-4 md:px-12 about-us-box">
                <a name = "aboutus"></a>
                <div className = "grid grid-cols-1 gap-12 md:grid-cols-3">
                    <div>
                        <div className = "yellow-box p-5 hover:shadow">
                            <h1 className = { `${josefin_sans.className} text-center md:text-left text-3xl font-bold my-4` }>ABOUT US</h1>
                            <p className = "my-2">We are the members of AFRICAN CHURCH GRAMMAR SCHOOL OLD STUDENTS&rsquo; ASSOCIATION of 1996 – 2002 Set.</p>
                            <p className = "my-2">We are a group of ever young, vibrant, friendly, dedicated and compassionate individuals working together to continuously improve our lives, our society and our alma mater.</p>
                        </div>
                    </div>
                    <FadeScaleInDiv className = "rounded-lg hover:shadow">
                        <div>
                            <Image 
                                src = { CoreValues }
                                alt = "Core values"
                                style = {{
                                    width: "100%", 
                                    height: "auto"
                                }}
                                className = "rounded-t-lg"
                            />
                        </div>
                        <div className = "p-5">
                            <h4 className = "font-bold my-4">Our Core Values</h4>
                            <p className = "my-2">Friendship. At the core of everything we do is that very strong thread of friendship which bounds us together.</p>
                            <p className = "my-2">Family, Faith, Integrity and Country are values we hold dear and live up to.</p>
                        </div>
                    </FadeScaleInDiv>
                    <FadeScaleInDiv className = "rounded-lg hover:shadow">
                        <div>
                            <Image 
                                src = { OurObjectives }
                                alt = "Our objectives"
                                style = {{
                                    width: "100%", 
                                    height: "auto"
                                }}
                                className = "rounded-t-lg"
                            />
                        </div>
                        <div className = "p-5">
                            <h4 className = "font-bold my-4">Our Objectives</h4>
                            <p className = "my-2">We are determined to carry out activities and projects which contribute to the educational, social, environmental, structural and economic development of members of the Association and ultimately AFROGRAMMS.</p>
                        </div>
                    </FadeScaleInDiv>
                </div>
            </div>

            <div className = "mt-24 px-4 md:px-12">
                <div><h1 className = { `${josefin_sans.className} text-left font-bold text-3xl mb-4` }>How It All Started</h1></div>
                <div className = "grid grid-cols-1 gap-24 md:grid-cols-3">
                    <div className = "text-sm" style = {{position:"relative"}}>
                        <div 
                            style = {{
                                position:"absolute",
                                top:"0",
                                left:"4px",
                                zIndex:500,
                                borderLeft: "1.5px solid lightgray"
                            }}
                            className = "h-full md:h-[85%]"
                        >
                        </div>
                        <div className = "my-8" style = {{zIndex: 1000}}>
                            <div className = "flex flex-row gap-6 items-center">
                                <div>
                                    <Round />
                                </div>
                                <div><p className = "font-bold">The year was 2017.</p></div>
                            </div>
                        </div>
                        <div>
                            <div className = "flex flex-row gap-6 items-center">
                                <div>
                                    <Round />
                                </div>
                                <div><p className = "my-2">AFRICAN CHURCH GRAMMAR SCHOOL OLD STUDENTS’ ASSOCIATION SET 9602 came into existence by the direct initiative of Tayo Sorunke (Mrs. Adebambo).</p></div>
                            </div>
                        </div>
                        <div>
                            <div className = "flex flex-row gap-6 items-center">
                                <div>
                                    <Round />
                                </div>
                                <div><p className = "my-2">Tayo Sorunke, who was the Senior Prefect Girl in 2002, created the WhatsApp group for the association and invited the first set of members.</p></div>
                            </div>
                        </div>
                        <div>
                            <div className = "flex flex-row gap-6 items-center">
                                <div>
                                    <Round />
                                </div>
                                <div><p className = "my-2">An Admin team was thereafter constituted, the team was charged with several responsibilities which included increasing the group’s population by reaching out to former class mates, and ensuring the transitioning of the group into a formal, legally registered association led by an elected team of executives.</p></div>
                            </div>
                        </div>
                        <div>
                            <div className = "flex flex-row gap-6 items-center">
                                <div>
                                    <Round />
                                </div>
                                <div><p className = "my-2">The Admin team was very successful at its tasks. The population grew and the first set of executives were sworn in.</p></div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4 className = "font-bold text-center md:text-left mb-8">Founding Admin Team</h4>
                        <div className = "text-sm">
                            <FadeInDiv className = "my-1 rounded-t-lg bg-slate-50 px-4 py-2 hover:bg-slate-100 flex items-center">
                                <div>Tayo Sorunke</div>
                                <div className = "flex flex-row gap-2 items-center justify-end grow">
                                    <div className = "">
                                        <Link href = "#">
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"18px", height:"18px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "my-1 bg-slate-50 px-4 py-2 hover:bg-slate-100 flex items-center">
                                <div>Adenmosun Olumide</div>
                                <div className = "flex flex-row gap-2 items-center justify-end grow">
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"18px", height:"18px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "my-1 bg-slate-50 px-4 py-2 hover:bg-slate-100 flex items-center">
                                <div>Taye Taiwo</div>
                                <div className = "flex flex-row gap-2 items-center justify-end grow">
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"18px", height:"18px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "my-1 bg-slate-50 px-4 py-2 hover:bg-slate-100 flex items-center">
                                <div>Tunde Adesina</div>
                                <div className = "flex flex-row gap-2 items-center justify-end grow">
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"18px", height:"18px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "my-1 bg-slate-50 px-4 py-2 hover:bg-slate-100 flex items-center">
                                <div>Ibrahim Adenekan</div>
                                <div className = "flex flex-row gap-2 items-center justify-end grow">
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"18px", height:"18px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "my-1 bg-slate-50 px-4 py-2 hover:bg-slate-100 flex items-center">
                                <div>Abayomi Kazeem</div>
                                <div className = "flex flex-row gap-2 items-center justify-end grow">
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"18px", height:"18px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "my-1 bg-slate-50 px-4 py-2 hover:bg-slate-100 flex items-center">
                                <div>Kehinde Taiwo</div>
                                <div className = "flex flex-row gap-2 items-center justify-end grow">
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"18px", height:"18px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>    
                            </FadeInDiv>
                            <FadeInDiv className = "my-1 bg-slate-50 px-4 py-2 hover:bg-slate-100 flex items-center">
                                <div>Abel Kumayon</div>
                                <div className = "flex flex-row gap-2 items-center justify-end grow">
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"18px", height:"18px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>    
                            </FadeInDiv>
                            <FadeInDiv className = "my-1 bg-slate-50 px-4 py-2 hover:bg-slate-100 flex items-center">
                                <div>Daniel Adeboye</div>
                                <div className = "flex flex-row gap-2 items-center justify-end grow">
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"18px", height:"18px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>    
                            </FadeInDiv>
                            <FadeInDiv className = "my-1 bg-slate-50 px-4 py-2 hover:bg-slate-100 flex items-center">
                                <div>Doyin Adams</div>
                                <div className = "flex flex-row gap-2 items-center justify-end grow">
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"18px", height:"18px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "my-1 bg-slate-50 px-4 py-2 hover:bg-slate-100 flex items-center">
                                <div>Kunle Odufuye</div>
                                <div className = "flex flex-row gap-2 items-center justify-end grow">
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"18px", height:"18px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>    
                            </FadeInDiv>
                            <FadeInDiv className = "my-1 bg-slate-50 px-4 py-2 hover:bg-slate-100 flex items-center">
                                <div>Akinsanya Muyiwa</div>
                                <div className = "flex flex-row gap-2 items-center justify-end grow">
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"18px", height:"18px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "my-1 rounded-b-lg bg-slate-50 px-4 py-2 hover:bg-slate-100 flex items-center">
                                <div>Sakirat Akinpelu</div>
                                <div className = "flex flex-row gap-2 items-center justify-end grow">
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Facebook }
                                                alt = "Facebook icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { Instagram }
                                                alt = "Instagram icon"
                                                style = {{ width:"22px", height:"22px" }}
                                            />
                                        </Link>
                                    </div>
                                    <div>
                                        <Link href = "#">
                                            <Image 
                                                src = { WhatsApp }
                                                alt = "WhatsApp icon"
                                                style = {{ width:"18px", height:"18px" }}
                                            />
                                        </Link>
                                    </div>
                                </div>    
                            </FadeInDiv>
                        </div>                        
                    </div>
                    <div>
                        <h4 className = "font-bold text-center md:text-left mb-8">First Set of Executives</h4>
                        <div className = "text-xs">
                            <FadeInDiv className = "flex flex-row py-1 gap-x-4 items-center hover:bg-slate-50 rounded">
                                <Image 
                                    src = { FExecAdesinaTunde }
                                    alt = "Olatunde Adesina's picture"
                                    className = "border rounded-full" style = {{ width:"40px", height:"40px" }}
                                />
                                <div>
                                    <p className = "font-bold">Adesina Olatunde</p>
                                    <p>PRESIDENT</p>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "flex flex-row py-1 gap-x-4 items-center hover:bg-slate-50 rounded">
                                <Image 
                                    src = { FExecPeju }
                                    alt = "Peju's picture"
                                    className = "border rounded-full" style = {{ width:"40px", height:"40px" }}
                                />
                                <div>
                                    <p className = "font-bold">Ayanwale Ayanpeju</p>
                                    <p>VICE PRESIDENT</p>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "flex flex-row py-1 gap-x-4 items-center hover:bg-slate-50 rounded">
                                <Image 
                                    src = { FExecJibola }
                                    alt = "Jibola's picture"
                                    className = "border rounded-full" style = {{ width:"40px", height:"40px" }}
                                />
                                <div>
                                    <p className = "font-bold">Akinsanya Ajibola</p>
                                    <p>GENERAL SECRETARY</p>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "flex flex-row py-1 gap-x-4 items-center hover:bg-slate-50 rounded">
                                <Image 
                                    src = { FExecSobiye }
                                    alt = "Sobiye's picture"
                                    className = "border rounded-full" style = {{ width:"40px", height:"40px" }}
                                />
                                <div>
                                    <p className = "font-bold">SOBIYE AFEEZ</p>
                                    <p>ASSISTANT GENERAL SECRETARY</p>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "flex flex-row py-1 gap-x-4 items-center hover:bg-slate-50 rounded">
                                <Image 
                                    src = { FExecHammed }
                                    alt = "Hammed's picture"
                                    className = "border rounded-full" style = {{ width:"40px", height:"40px" }}
                                />
                                <div>
                                    <p className = "font-bold">Adebowale Hammed (LATE)</p>
                                    <p>TREASURER</p>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "flex flex-row py-1 gap-x-4 items-center hover:bg-slate-50 rounded">
                                <Image 
                                    src = { FExecAbayomiKazeem }
                                    alt = "Abayomi's picture"
                                    className = "border rounded-full" style = {{ width:"40px", height:"40px" }}
                                />
                                <div>
                                    <p className = "font-bold">Abayomi Kazeem</p>
                                    <p>FINANCIAL SECRETARY</p>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "flex flex-row py-1 gap-x-4 items-center hover:bg-slate-50 rounded">
                                <Image 
                                    src = { FExecAlabiYemi }
                                    alt = "Alabi Yemi's picture"
                                    className = "border rounded-full" 
                                    style = {{ width:"40px", height:"40px" }}
                                />
                                <div>
                                    <p className = "font-bold">Alabi Olayemi</p>
                                    <p>SOCIAL SECRETARY</p>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "flex flex-row py-1 gap-x-4 items-center hover:bg-slate-50 rounded">
                                <Image 
                                    src = { FExecSayo }
                                    alt = "Sayo's picture"
                                    className = "border rounded-full" style = {{ width:"40px", height:"40px" }}
                                />
                                <div>
                                    <p className = "font-bold">Aluko Sayo</p>
                                    <p>PUBLIC RELATIONS OFFICER</p>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "flex flex-row py-1 gap-x-4 items-center hover:bg-slate-50 rounded">
                                <Image 
                                    src = { FExecDoyin }
                                    alt = "Doyin's picture"
                                    className = "border rounded-full" style = {{ width:"40px", height:"40px" }}
                                />
                                <div>
                                    <p className = "font-bold">Adams Doyin</p>
                                    <p>WELFARE OFFICER</p>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "flex flex-row py-1 gap-x-4 items-center hover:bg-slate-50 rounded">
                                <Image 
                                    src = { FExecSakirat }
                                    alt = "Sakirat's picture"
                                    className = "border rounded-full" style = {{ width:"40px", height:"40px" }}
                                />
                                <div>
                                    <p className = "font-bold">Akinpelu Sakirat</p>
                                    <p>CHIEF WHIP</p>
                                </div>
                            </FadeInDiv>
                            <FadeInDiv className = "flex flex-row py-1 gap-x-4 items-center hover:bg-slate-50 rounded">
                                <Image 
                                    src = { FExecKenny }
                                    alt = "Kenny's picture"
                                    className = "border rounded-full" style = {{ width:"40px", height:"40px" }}
                                />
                                <div>
                                    <p className = "font-bold">Taiwo Kehinde</p>
                                    <p>LEGAL OFFICER</p>
                                </div>
                            </FadeInDiv>
                        </div>
                    </div>
                </div>
            </div>

            <div className = "mt-24">
                <a name = "projects"></a>
                <div>
                    <h1 className = { `${josefin_sans.className} text-center font-bold text-3xl` }>Projects &amp; Activities</h1>
                </div>
                <div className = "my-12 grid grid-cols-1 gap-1 md:grid-cols-3">
                    <FadeScaleInDiv>
                        <Link 
                            href = "/#projects" 
                            className = "hover:opacity-90"
                            onClick = {
                                (e) => 
                                {
                                    e.preventDefault();
                                    setShowProjectPhotos(true);
                                    setTitle("FEB 1, 2024 CAREER TALK");
                                    setTotal(27);
                                    setPrefix("Feb2024CareerTalk");
                                }
                            }
                        >
                            <div className = "border" style = {{position:"relative"}}>
                                <Image 
                                    src = { PaCareerTalkFeb2024 }
                                    alt = "Feb 1, 2024 Career Talk"
                                    style = {{ width: "100%", height: "100%"}}
                                />
                                <div className = "bg-black p-4 w-full text-white opacity-70" style = {{ position:"absolute", bottom:"0", left:"0" }}>
                                    <h4 className = "font-bold text-white">FEB 1, 2024 CAREER TALK</h4>
                                    <p className = "text-sm"></p>
                                </div>
                            </div>
                        </Link>
                    </FadeScaleInDiv>
                    <FadeScaleInDiv>
                        <Link 
                            href = "/#projects" 
                            className = "hover:opacity-90"
                            onClick = {
                                (e) => 
                                {
                                    e.preventDefault();
                                    setShowProjectPhotos(true);
                                    setTitle("CLASSROOM COMMISSIONING 2024");
                                    setTotal(27);
                                    setPrefix("ClassroomCommissioning2024");
                                }
                            }
                        >
                            <div className = "border" style = {{position:"relative"}}>
                                <Image 
                                    src = { PaClassroomCommissioning2024 }
                                    alt = "Classroom Commissioning 2024"
                                    style = {{ width: "100%", height: "100%"}}
                                />
                                <div className = "bg-black p-4 w-full text-white opacity-70" style = {{ position:"absolute", bottom:"0", left:"0" }}>
                                    <h4 className = "font-bold text-white">CLASSROOM COMMISSIONING 2024</h4>
                                    <p className = "text-sm"></p>
                                </div>
                            </div>
                        </Link>
                    </FadeScaleInDiv>
                    <FadeScaleInDiv>
                        <Link 
                            href = "/#projects" 
                            className = "hover:opacity-90"
                            onClick = {
                                (e) => 
                                {
                                    e.preventDefault();
                                    setShowProjectPhotos(true);
                                    setTitle("PAD PROJECT 2024");
                                    setTotal(27);
                                    setPrefix("PadProject2024");
                                }
                            }
                        >
                            <div className = "border" style = {{position:"relative"}}>
                                <Image 
                                    src = { PaPadProject2024 }
                                    alt = "Pad Project 2024"
                                    style = {{ width: "100%", height: "100%"}}
                                />
                                <div className = "bg-black p-4 w-full text-white opacity-70" style = {{ position:"absolute", bottom:"0", left:"0" }}>
                                    <h4 className = "font-bold text-white">PAD PROJECT 2024</h4>
                                    <p className = "text-sm"></p>
                                </div>
                            </div>
                        </Link>
                    </FadeScaleInDiv>
                    <FadeScaleInDiv>
                        <Link 
                            href = "/#projects" 
                            className = "hover:opacity-90"
                            onClick = {
                                (e) => 
                                {
                                    e.preventDefault();
                                    setShowProjectPhotos(true);
                                    setTitle("YEAR 2023 AGM & REUNION PARTY");
                                    setTotal(27);
                                    setPrefix("Reunion2023");
                                }
                            }
                        >
                            <div className = "border" style = {{position:"relative"}}>
                                <Image 
                                    src = { PaReunion2023 }
                                    alt = "AGM & Reunion 2023"
                                    style = {{ width: "100%", height: "100%"}}
                                />
                                <div className = "bg-black p-4 w-full text-white opacity-70" style = {{ position:"absolute", bottom:"0", left:"0" }}>
                                    <h4 className = "font-bold text-white">YEAR 2023 AGM & REUNION PARTY</h4>
                                    <p className = "text-sm"></p>
                                </div>
                            </div>
                        </Link>
                    </FadeScaleInDiv>
                    <FadeScaleInDiv>
                        <Link 
                            href = "/#projects" 
                            className = "hover:opacity-90"
                            onClick = {
                                (e) => 
                                {
                                    e.preventDefault();
                                    setShowProjectPhotos(true);
                                    setTitle("YEAR 2022 PROJECT");
                                    setTotal(19);
                                    setPrefix("Project2022");
                                }
                            }
                        >
                            <div className = "border" style = {{position:"relative"}}>
                                <Image 
                                    src = { PaProject2022 }
                                    alt = "Project 2022"
                                    style = {{ width: "100%", height: "100%"}}
                                />
                                <div className = "bg-black p-4 w-full text-white opacity-70" style = {{ position:"absolute", bottom:"0", left:"0" }}>
                                    <h4 className = "font-bold text-white">YEAR 2022 PROJECT</h4>
                                    <p className = "text-sm"></p>
                                </div>
                            </div>
                        </Link>
                    </FadeScaleInDiv>
                    <FadeScaleInDiv>
                        <Link 
                            href = "/#projects" 
                            className = "hover:opacity-90"
                            onClick = {
                                (e) => 
                                {
                                    e.preventDefault();
                                    setShowProjectPhotos(true);
                                    setTitle("YEAR 2022 REUNION PARTY");
                                    setTotal(27);
                                    setPrefix("Reunion2022");
                                }
                            }
                        >
                            <div className = "border" style = {{position:"relative"}}>
                                <Image 
                                    src = { PaReunion2022 }
                                    alt = "Reunion 2022"
                                    style = {{ width: "100%", height: "100%"}}
                                />
                                <div className = "bg-black p-4 w-full text-white opacity-70" style = {{ position:"absolute", bottom:"0", left:"0" }}>
                                    <h4 className = "font-bold text-white">YEAR 2022 REUNION PARTY</h4>
                                    <p className = "text-sm"></p>
                                </div>
                            </div>
                        </Link>
                    </FadeScaleInDiv>
                    <FadeScaleInDiv>
                        <Link 
                            href = "/#projects" 
                            className = "hover:opacity-90"
                            onClick = {
                                (e) => 
                                {
                                    e.preventDefault();
                                    setShowProjectPhotos(true);
                                    setTitle("YEAR 2021 REUNION PARTY");
                                    setTotal(13);
                                    setPrefix("Reunion2021");
                                }
                            }
                        >
                            <div className = "border" style = {{position:"relative"}}>
                                <Image 
                                    src = { PaReunion2021 }
                                    alt = "Reunion 2021"
                                    style = {{ width: "100%", height: "100%"}}
                                />
                                <div className = "bg-black p-4 w-full text-white opacity-70" style = {{ position:"absolute", bottom:"0", left:"0" }}>
                                    <h4 className = "font-bold text-white">YEAR 2021 REUNION PARTY</h4>
                                    <p className = "text-sm"></p>
                                </div>
                            </div>
                        </Link>
                    </FadeScaleInDiv>
                    <FadeScaleInDiv>
                        <Link 
                            href = "/#projects" 
                            className = "hover:opacity-90"
                            onClick = {
                                (e) => 
                                {
                                    e.preventDefault();
                                    setShowProjectPhotos(true);
                                    setTitle("YEAR 2020 REUNION PARTY");
                                    setTotal(16);
                                    setPrefix("Reunion2020");
                                }
                            }
                        >
                            <div className = "border" style = {{position:"relative"}}>
                                <Image 
                                    src = { PaReunion2020 }
                                    alt = "Reunion 2020"
                                    style = {{ width: "100%", height: "100%"}}
                                />
                                <div className = "bg-black p-4 w-full text-white opacity-70" style = {{ position:"absolute", bottom:"0", left:"0" }}>
                                    <h4 className = "font-bold text-white">YEAR 2020 REUNION PARTY</h4>
                                    <p className = "text-sm"></p>
                                </div>
                            </div>
                        </Link>
                    </FadeScaleInDiv>
                    <FadeScaleInDiv>
                        <Link 
                            href = "/#projects" 
                            className = "hover:opacity-90"
                            onClick = {
                                (e) => 
                                {
                                    e.preventDefault();
                                    setShowProjectPhotos(true);
                                    setTitle("YEAR 2020 PROJECT");
                                    setTotal(17);
                                    setPrefix("Project2020");
                                }
                            }
                        >
                            <div className = "border" style = {{position:"relative"}}>
                                <Image 
                                    src = { PaProject2020 }
                                    alt = "Project 2020"
                                    style = {{ width: "100%", height: "100%"}}
                                />
                                <div className = "bg-black p-4 w-full text-white opacity-70" style = {{ position:"absolute", bottom:"0", left:"0" }}>
                                    <h4 className = "font-bold text-white">YEAR 2020 PROJECT</h4>
                                    <p className = "text-sm"></p>
                                </div>
                            </div>
                        </Link>
                    </FadeScaleInDiv>
                    {
                        showAllProjects ? 
                            <>
                                <FadeScaleInDiv>
                                    <Link 
                                        href = "/#projects" 
                                        className = "hover:opacity-90" 
                                        onClick = {
                                            (e) => 
                                            {
                                                e.preventDefault();
                                                setShowProjectPhotos(true);
                                                setTitle("YEAR 2019 REUNION PARTY");
                                                setTotal(16);
                                                setPrefix("Reunion2019");
                                            }
                                        }
                                    >
                                        <div className = "border" style = {{position:"relative"}}>
                                            <Image 
                                                src = { PaReunion2019 }
                                                alt = "Reunion 2019"
                                                style = {{ width: "100%", height: "100%"}}
                                            />
                                            <div className = "bg-black p-4 w-full text-white opacity-70" style = {{ position:"absolute", bottom:"0", left:"0" }}>
                                                <h4 className = "font-bold text-white">YEAR 2019 REUNION PARTY</h4>
                                                <p className = "text-sm"></p>
                                            </div>
                                        </div>
                                    </Link>
                                </FadeScaleInDiv>
                                <FadeScaleInDiv>
                                    <Link 
                                        href = "/#projects" 
                                        className = "hover:opacity-90"
                                        onClick = {
                                            (e) => 
                                            {
                                                e.preventDefault();
                                                setShowProjectPhotos(true);
                                                setTitle("YEAR 2018 REUNION PARTY");
                                                setTotal(15);
                                                setPrefix("Reunion2018");
                                            }
                                        }
                                    >
                                        <div className = "border" style = {{position:"relative"}}>
                                            <Image 
                                                src = { PaReunion2018 }
                                                alt = "Reunion 2018"
                                                style = {{ width: "100%", height: "100%"}}
                                            />
                                            <div className = "bg-black p-4 w-full text-white opacity-70" style = {{ position:"absolute", bottom:"0", left:"0" }}>
                                                <h4 className = "font-bold text-white">YEAR 2018 REUNION PARTY</h4>
                                                <p className = "text-sm"></p>
                                            </div>
                                        </div>
                                    </Link>
                                </FadeScaleInDiv>
                            </>
                        :
                            null
                    }
                </div>

                {
                    !showAllProjects ?
                        <div className = "text-center mt-14">
                            <Link 
                                href = "/#projects" 
                                className = "rounded-full border px-4 py-2 purple-btn"
                                onClick = {
                                    (e) => 
                                    {
                                        e.preventDefault();
                                        setShowAllProjects(true);
                                    }
                                }
                            >More Projects & Activities</Link>
                        </div>
                    :
                        null
                }
            </div>

            <div className = "mt-24 px-4 md:px-12">
                <a name = "excos"></a>
                <div>
                    <h1 className = { `${josefin_sans.className} text-center font-bold text-3xl` }>Excos</h1>
                    <div className = "flex justify-center">
                        <p className = "md:w-1/2 text-center text-xs md:text-sm">The Clubset is currently led by a team of excellent young men and women who have distinguished themselves in their various fields as top-notch leaders.</p>
                    </div>
                </div>
                    
                <div className = "my-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm md:px-12">
                    <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                        <div className = "shrink-0">
                            <Image 
                                src = { ExecJamiu }
                                alt = "Jamiu's picture"
                                width = { 313 }
                                height = { 360 }
                                style = {{ width:"100%", height:"auto" }}
                            />
                        </div>
                        <div className = "p-3">
                            <h4 className = "font-bold">Dr. Olakunle Agboola</h4>
                            <p>PRESIDENT</p>
                            <p className = "my-4">Dr. Agboola is gladly engaged with the wheels of the running train moving towards a great destination. He currently works at the Nigeria high commission London. He loves to impact and inspire people around him and more importantly the younger generation.</p>
                        </div>
                    </FadeScaleInDiv>

                    <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                        <div className = "shrink-0">
                            <Image 
                                src = { ExecYemi }
                                alt = "Yemi's picture"
                                width = { 313 }
                                height = { 360 }
                                style = {{ width:"100%", height:"auto" }}
                            />
                        </div>
                        <div className = "p-3">
                            <h4 className = "font-bold">Mutiu Olayemi Alabi</h4>
                            <p>VICE PRESIDENT</p>
                            <p className = "my-4">A Father, Husband, Caterer, Farmer and your ever-loving friend.</p>
                        </div>
                    </FadeScaleInDiv>

                    <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                        <div className = "shrink-0">
                            <Image 
                                src = { ExecGbemileke }
                                alt = "Gbemileke's picture"
                                width = { 313 }
                                height = { 360 }
                                style = {{ width:"100%", height:"auto" }}
                            />
                        </div>
                        <div className = "p-3">
                            <h4 className = "font-bold">Adekoya Gbemileke</h4>
                            <p>GENERAL SECRETARY</p>
                            <p className = "my-4">Gbemmy was a member of JSS 1b in 1996 set of Afrograms. He is an agropreneur and a real estate developer. He is an ardent supporter of Chelsea FC in London. Gbemmy is happily married and a father of one.</p>
                        </div>
                    </FadeScaleInDiv>

                    <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                        <div className = "shrink-0">
                            <Image 
                                src = { ExecSoile }
                                alt = "Soile's picture"
                                width = { 313 }
                                height = { 360 }
                                style = {{ width:"100%", height:"auto" }}
                            />
                        </div>
                        <div className = "p-3">
                            <h4 className = "font-bold">Oluwaseun Soile Lapite</h4>
                            <p>ASSISTANT GENERAL SECRETARY</p>
                            <p className = "my-4">&quot;Seun is a passionate public health nurse and entrepreneur. Married with kids, she runs several businesses alongside her 9 to 5 job as the center manager of the Spring Centre (S.A.R.C).</p>
                        </div>
                    </FadeScaleInDiv>

                    <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                        <div className = "shrink-0">
                            <Image 
                                src = { ExecOlabode }
                                alt = "Olabode's picture"
                                width = { 313 }
                                height = { 360 }
                                style = {{ width:"100%", height:"auto" }}
                            />
                        </div>
                        <div className = "p-3">
                            <h4 className = "font-bold">Shakirat Bakare (nee Olabode)</h4>
                            <p>FINANCIAL SECRETARY</p>
                            <p className = "my-4">Shakirat is a Chartered Accountant and Public Servant. She is happily married.</p>
                        </div>
                    </FadeScaleInDiv>

                    <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                        <div className = "shrink-0">
                            <Image 
                                src = { ExecTijani }
                                alt = "Tijani's picture"
                                width = { 313 }
                                height = { 360 }
                                style = {{ width:"100%", height:"auto" }}
                            />
                        </div>
                        <div className = "p-3">
                            <h4 className = "font-bold">Oluwasegun Abidemi Tijani</h4>
                            <p>TREASURER</p>
                            <p className = "my-4">Finance Director. Best Premium Cycle Ltd. Married with 3 kids.</p>
                        </div>
                    </FadeScaleInDiv>
                    
                    <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                        <div className = "shrink-0">
                            <Image 
                                src = { ExecPaul }
                                alt = "Paul's picture"
                                width = { 313 }
                                height = { 360 }
                                style = {{ width:"100%", height:"auto" }}
                            />
                        </div>
                        <div className = "p-3">
                            <h4 className = "font-bold">Paul Adeleye</h4>
                            <p>PUBLIC RELATIONS OFFICER</p>
                            <p className = "my-4">A hardworking individual with skills and experience in marketing, a microbiologist (not as a profession though) 😁 an entrepreneur and the Director of Peace Petroleum Product (sales and distributor) and dealer in all kinds of engine lubricants.</p>
                        </div>
                    </FadeScaleInDiv>

                    <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                        <div className = "shrink-0">
                            <Image 
                                src = { ExecSaburi }
                                alt = "Saburi's picture"
                                width = { 313 }
                                height = { 360 }
                                style = {{ width:"100%", height:"auto" }}
                            />
                        </div>
                        <div className = "p-3">
                            <h4 className = "font-bold">Afuape Kehinde Saburi</h4>
                            <p>SOCIAL SECRETARY</p>
                            <p className = "my-4">Sabur is a native of Abeokuta Ogun state. He is an enthusiast with keen interest in business development. He is a devoted Muslim and a lover of football.</p>
                        </div>
                    </FadeScaleInDiv>

                    <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                        <div className = "shrink-0">
                            <Image 
                                src = { ExecBisola }
                                alt = "Bisola's picture"
                                width = { 313 }
                                height = { 360 }
                                style = {{ width:"100%", height:"auto" }}
                            />
                        </div>
                        <div className = "p-3">
                            <h4 className = "font-bold">Bisola A. Akindele</h4>
                            <p>WELFARE DIRECTOR</p>
                            <p className = "my-4">Bisola is in the job of saving lives, she is a Nephrology nurse. She is from Abeokuta Ogun state.</p>
                        </div>
                    </FadeScaleInDiv>

                    <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                        <div className = "shrink-0">
                            <Image 
                                src = { ExecFunmbi }
                                alt = "Funmbi's picture"
                                width = { 313 }
                                height = { 360 }
                                style = {{ width:"100%", height:"auto" }}
                            />
                        </div>
                        <div className = "p-3">
                            <h4 className = "font-bold">Oluwafunmbi Oyenike Adebayo</h4>
                            <p>CHIEF WHIP</p>
                            <p className = "my-4">Funmbi brings ideas to life one project at a time through FUNMIBI ADEBAYO CONSULTING which she manages. She enjoys combining creativity and management to create impactful content and brands.</p>
                        </div>
                    </FadeScaleInDiv>

                    <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                        <div className = "shrink-0">
                            <Image 
                                src = { ExecSamsideen }
                                alt = "Samsideen's picture"
                                width = { 313 }
                                height = { 360 }
                                style = {{ width:"100%", height:"auto" }}
                            />
                        </div>
                        <div className = "p-3">
                            <h4 className = "font-bold">Tayo Samsideen Ayodele</h4>
                            <p>EX-OFFICIO I</p>
                            <p className = "my-4">Tayo is from Gbagura, Abeokuta North Local Government of Ogun State. Presently working with the Ogun State Government as an Administrative Officer.</p>
                        </div>
                    </FadeScaleInDiv>

                    <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                        <div className = "shrink-0">
                            <Image 
                                src = { ExecFunke }
                                alt = "Funke's picture"
                                width = { 313 }
                                height = { 360 }
                                style = {{ width:"100%", height:"auto" }}
                            />
                        </div>
                        <div className = "p-3">
                            <h4 className = "font-bold">Afinsulu Olufunke</h4>
                            <p>EX-OFFICIO II</p>
                            <p className = "my-4">Funke is a native of Ogun state and a passionate entrepreneur.</p>
                        </div>
                    </FadeScaleInDiv>
                        
                </div>

                <div className = "text-center mt-14">
                    <Link href = "/excos#past_excos" className = "rounded-full border px-4 py-2 purple-btn">See Past Excos</Link>
                </div>
            </div>

            <div className = "mt-24 px-4 md:px-12">
                    
            </div>
        </>
    )
}
