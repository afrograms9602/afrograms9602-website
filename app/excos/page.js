"use client";

import React from "react";
import { josefin_sans } from '@/src/fonts';
import Link from "next/link";
import Image from "next/image";
import FadeScaleInDiv from "@/src/components/FadeScaleInDiv";
import PastExecTaiwo from "@/public/images/pexec_2020_2022_taiwo.jpg";
import PastExecPeju from "@/public/images/pexec_2020_2022_peju.jpg";
import PastExecJibola from "@/public/images/pexec_2020_2022_jibola.jpg";
import PastExecSogeke from "@/public/images/pexec_2020_2022_sogeke.jpg";
import PastExecAbayomi from "@/public/images/pexec_2020_2022_abayomi.jpg";
import PastExecDaramola from '@/public/images/pexec_2020_2022_daramola.jpg';
import PastExecSikemi from "@/public/images/pexec_2020_2022_sikemi.jpg";
import PastExecKenny from "@/public/images/pexec_2020_2022_kenny.jpg";
import PastExecJamiu from "@/public/images/pexec_2020_2022_jamiu.jpg";
import ExecFunke from "@/public/images/exec_funke.jpg";
import ExecSamsideen from "@/public/images/exec_samsideen.jpg";
import PastExecHammed from "@/public/images/f_exec_hammed.png";
import PastExecBiodun from "@/public/images/pexec_2020_2022_biodun.jpg";




const PastExcos = () =>
{
    return (
        <div className = "about-us-box flex flex-col">
            <a name = "past_excos"></a>
            <div className = "sticky top-0 flex flex-col md:flex-row gap-4 items-center px-4 md:px-12 py-4" style = {{ background:"#faf216" }}>
                <div><h1 className = { `${josefin_sans.className} font-bold text-3xl` }>Past Excos</h1></div>
                <div className = "flex grow justify-end">
                    <Link 
                        href = "#" 
                        className = "px-6 py-2 rounded-lg yellow-box"
                    >2020 - 2022 TENURE</Link>
                </div>
            </div>

            <div className = "my-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm px-4 md:px-12">
                <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                    <div className = "shrink-0">
                        <Image 
                            src = { PastExecTaiwo }
                            alt = "Taiwo's picture"
                            width = { 313 }
                            height = { 360 }
                            style = {{ width:"100%", height:"auto" }}
                        />
                    </div>
                    <div className = "p-3">
                        <h4 className = "font-bold">Surv. Taiye Taiwo</h4>
                        <p>PRESIDENT</p>
                        <p className = "my-4">TAIYE TAIWO is a Surveyor, Town planner, GIS expert, Environmentalist, and a politician.He hails from Ijebu East L.G.A. He is an executive member of Nigerian Institution of Surveyors, Ogun state branch. He is also an executive member of Geoinformation Society of Nigeria, Ogun state chapter. He is a public speaker with numerous awards.</p>
                    </div>
                </FadeScaleInDiv>
                <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                    <div className = "shrink-0">
                        <Image 
                            src = { PastExecPeju }
                            alt = "Peju's picture"
                            width = { 313 }
                            height = { 360 }
                            style = {{ width:"100%", height:"auto" }}
                        />
                    </div>
                    <div className = "p-3">
                        <h4 className = "font-bold">Ayanpeju Ayo-Egunleti nee Ayanwale</h4>
                        <p>VICE PRESIDENT</p>
                        <p className = "my-4">Ayanpeju is from Ijebu Igbo in Ijebu North Local government of Ogun State. She currently works with a financial organisation in Newcastle,  United Kingdom.  Married to Ayorinde Egunleti and blessed with lovely kids.</p>
                    </div>
                </FadeScaleInDiv>
                <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                    <div className = "shrink-0">
                        <Image 
                            src = { PastExecDaramola }
                            alt = "Daramola's picture"
                            width = { 313 }
                            height = { 360 }
                            style = {{ width:"100%", height:"auto" }}
                        />
                    </div>
                    <div className = "p-3">
                        <h4 className = "font-bold">Daramola Ademola Luqman</h4>
                        <p>GENERAL SECRETARY</p>
                        <p className = "my-4">Daramola originates from Epe Local Government in Lagos State. Currently residing in England, he serves as the ICQA Proxy Team Lead at NCL1 Amazon, where he demonstrates unwavering dedication and expertise in overseeing inventory accuracy and ensuring top-notch quality assurance. His valuable skills contribute significantly to the dynamic atmosphere of one of the globe's premier e-commerce enterprises.</p>
                    </div>
                </FadeScaleInDiv>
                <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                    <div className = "shrink-0">
                        <Image 
                            src = { PastExecSogeke }
                            alt = "Sogeke's picture"
                            width = { 313 }
                            height = { 360 }
                            style = {{ width:"100%", height:"auto" }}
                        />
                    </div>
                    <div className = "p-3">
                        <h4 className = "font-bold">Samuel Olusegun Sogeke</h4>
                        <p>ASST. GENERAL SECRETARY</p>
                        <p className = "my-4">Segun is from Ijemo, Abeokuta South Local Government of Ogun State. Presently working with the Ogun State Government as an Education Officer.</p>
                    </div>
                </FadeScaleInDiv>
                <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                    <div className = "shrink-0">
                        <Image 
                            src = { PastExecBiodun }
                            alt = "Abayomi's picture"
                            width = { 313 }
                            height = { 360 }
                            style = {{ width:"100%", height:"auto" }}
                        />
                    </div>
                    <div className = "p-3">
                        <h4 className = "font-bold">Abiodun Adekunjo</h4>
                        <p>FINANCIAL SECRETARY</p>
                        <p className = "my-4">Abiodun is from Abeokuta South Local Government, married to one husband, and blessed with two amazing children. She currently lives in British Columbia, Canada with her family, where she also works as a Customer Success Manager. Biodun is dedicated to developing and maintaining product expertise, including Product Marketing, Competitive Intelligence, Market Intelligence, Customer Success, Product Management, and Marketing. If She's not working, you'll catch her spending time with family.</p>
                    </div>
                </FadeScaleInDiv>
                <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                    <div className = "shrink-0">
                        <Image 
                            src = { PastExecAbayomi }
                            alt = "Abayomi's picture"
                            width = { 313 }
                            height = { 360 }
                            style = {{ width:"100%", height:"auto" }}
                        />
                    </div>
                    <div className = "p-3">
                        <h4 className = "font-bold">Babatunde Kazeem Abayomi</h4>
                        <p>TREASURER</p>
                        <p className = "my-4">Kazeem is from Ijaye, Abeokuta North Local Government of Ogun State. Presently working with Gateway Mortgage Bank Limited as the Head of Finance</p>
                    </div>
                </FadeScaleInDiv>
                <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                    <div className = "shrink-0">
                        <Image 
                            src = { PastExecKenny }
                            alt = "Kenny's picture"
                            width = { 313 }
                            height = { 360 }
                            style = {{ width:"100%", height:"auto" }}
                        />
                    </div>
                    <div className = "p-3">
                        <h4 className = "font-bold">Barr. Kehinde Taiwo A. FICMC, ANICarb, AICMC</h4>
                        <p>LEGAL OFFICER</p>
                        <p className = "my-4">Barr. Kenny from Igan - meji, Ijebu East local government of Ogun State. A private legal practitioner, Social Engineer, Arbitrator, Conciliator and Mediator. Kenny is married with kids.</p>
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
                        <p>WELFARE DIRECTOR</p>
                        <p className = "my-4">Funke is a native of Ogun state and a passionate entrepreneur.</p>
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
                        <p>SOCIAL DIRECTOR</p>
                        <p className = "my-4">Tayo is from Gbagura, Abeokuta North Local Government of Ogun State. Presently working with the Ogun State Government as an Administrative Officer.</p>
                    </div>
                </FadeScaleInDiv>
                <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                    <div className = "shrink-0">
                        <Image 
                            src = { PastExecJamiu }
                            alt = "Jamiu's picture"
                            width = { 313 }
                            height = { 360 }
                            style = {{ width:"100%", height:"auto" }}
                        />
                    </div>
                    <div className = "p-3">
                        <h4 className = "font-bold">Dr. Olakunle Agboola</h4>
                        <p>PUBLIC RELATIONS OFFICER</p>
                        <p className = "my-4">A man who is willing and ready to devote his time and resources for the progress of the association and its members. He works at the Nigeria High Commission, London.</p>
                    </div>
                </FadeScaleInDiv>
                <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                    <div className = "shrink-0">
                        <Image 
                            src = { PastExecSikemi }
                            alt = "Sikemi's picture"
                            width = { 313 }
                            height = { 360 }
                            style = {{ width:"100%", height:"auto" }}
                        />
                    </div>
                    <div className = "p-3">
                        <h4 className = "font-bold">Sikemi Adesina</h4>
                        <p>CHIEF WHIP</p>
                        <p className = "my-4">Sikemi Adesina is from Abeokuta North Local Government of Ogun State. She currently works as a Secondary School Teacher in Bedford, United Kingdom.</p>
                    </div>
                </FadeScaleInDiv>
                <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                    <div className = "shrink-0">
                        <Image 
                            src = { PastExecJibola }
                            alt = "Jibola's picture"
                            width = { 313 }
                            height = { 360 }
                            style = {{ width:"100%", height:"auto" }}
                        />
                    </div>
                    <div className = "p-3">
                        <h4 className = "font-bold">Ajibola Akinsanya</h4>
                        <p>EX-OFFICIO I</p>
                        <p className = "my-4">Ajibola Akinsanya is from Owu, Abeokuta North Local Government of Ogun State. Presently working with Ascot Care as a Senior Support Worker.</p>
                    </div>
                </FadeScaleInDiv>
                <FadeScaleInDiv className = "flex flex-col border-t-8 border-b-2 p-3">
                    <div className = "shrink-0">
                        <Image 
                            src = { PastExecHammed }
                            alt = "Hammed's picture"
                            width = { 313 }
                            height = { 360 }
                            style = {{ width:"100%", height:"auto" }}
                        />
                    </div>
                    <div className = "p-3">
                        <h4 className = "font-bold">Adebowale Hammed (LATE)</h4>
                        <p>EX-OFFICIO II</p>
                        <p className = "my-4"></p>
                    </div>
                </FadeScaleInDiv>
            </div>
        </div>
    );
}

export default PastExcos;