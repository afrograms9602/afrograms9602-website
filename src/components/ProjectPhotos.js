import React, { useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";

import Project2022_1 from "@/public/images/project2022/image_1.jpeg";
import Project2022_2 from "@/public/images/project2022/image_2.jpeg";
import Project2022_3 from "@/public/images/project2022/image_3.jpeg";
import Project2022_4 from "@/public/images/project2022/image_4.jpeg";
import Project2022_5 from "@/public/images/project2022/image_5.jpeg";
import Project2022_6 from "@/public/images/project2022/image_6.jpeg";
import Project2022_7 from "@/public/images/project2022/image_7.jpeg";
import Project2022_8 from "@/public/images/project2022/image_8.jpeg";
import Project2022_9 from "@/public/images/project2022/image_9.jpeg";
import Project2022_10 from "@/public/images/project2022/image_10.jpeg";
import Project2022_11 from "@/public/images/project2022/image_11.jpeg";
import Project2022_12 from "@/public/images/project2022/image_12.jpeg";
import Project2022_13 from "@/public/images/project2022/image_13.jpeg";
import Project2022_14 from "@/public/images/project2022/image_14.jpeg";
import Project2022_15 from "@/public/images/project2022/image_15.jpeg";
import Project2022_16 from "@/public/images/project2022/image_16.jpeg";
import Project2022_17 from "@/public/images/project2022/image_17.jpeg";
import Project2022_18 from "@/public/images/project2022/image_18.jpeg";
import Project2022_19 from "@/public/images/project2022/image_19.jpeg";

import Reunion2022_1 from "@/public/images/reunion2022/image_1.jpeg";
import Reunion2022_2 from "@/public/images/reunion2022/image_2.jpeg";
import Reunion2022_3 from "@/public/images/reunion2022/image_3.jpeg";
import Reunion2022_4 from "@/public/images/reunion2022/image_4.jpeg";
import Reunion2022_5 from "@/public/images/reunion2022/image_5.jpeg";
import Reunion2022_6 from "@/public/images/reunion2022/image_6.jpeg";
import Reunion2022_7 from "@/public/images/reunion2022/image_7.jpeg";
import Reunion2022_8 from "@/public/images/reunion2022/image_8.jpeg";
import Reunion2022_9 from "@/public/images/reunion2022/image_9.jpeg";
import Reunion2022_10 from "@/public/images/reunion2022/image_10.jpeg";
import Reunion2022_11 from "@/public/images/reunion2022/image_11.jpeg";
import Reunion2022_12 from "@/public/images/reunion2022/image_12.jpeg";
import Reunion2022_13 from "@/public/images/reunion2022/image_13.jpeg";
import Reunion2022_14 from "@/public/images/reunion2022/image_14.jpeg";
import Reunion2022_15 from "@/public/images/reunion2022/image_15.jpeg";
import Reunion2022_16 from "@/public/images/reunion2022/image_16.jpeg";
import Reunion2022_17 from "@/public/images/reunion2022/image_17.jpeg";
import Reunion2022_18 from "@/public/images/reunion2022/image_18.jpeg";
import Reunion2022_19 from "@/public/images/reunion2022/image_19.jpeg";
import Reunion2022_20 from "@/public/images/reunion2022/image_20.jpeg";
import Reunion2022_21 from "@/public/images/reunion2022/image_21.jpeg";
import Reunion2022_22 from "@/public/images/reunion2022/image_22.jpeg";
import Reunion2022_23 from "@/public/images/reunion2022/image_23.jpeg";
import Reunion2022_24 from "@/public/images/reunion2022/image_24.jpeg";
import Reunion2022_25 from "@/public/images/reunion2022/image_25.jpeg";
import Reunion2022_26 from "@/public/images/reunion2022/image_26.jpeg";
import Reunion2022_27 from "@/public/images/reunion2022/image_27.jpeg";

import Reunion2021_1 from "@/public/images/reunion2021/image_1.jpeg";
import Reunion2021_2 from "@/public/images/reunion2021/image_2.jpeg";
import Reunion2021_3 from "@/public/images/reunion2021/image_3.jpeg";
import Reunion2021_4 from "@/public/images/reunion2021/image_4.jpeg";
import Reunion2021_5 from "@/public/images/reunion2021/image_5.jpeg";
import Reunion2021_6 from "@/public/images/reunion2021/image_6.jpeg";
import Reunion2021_7 from "@/public/images/reunion2021/image_7.jpeg";
import Reunion2021_8 from "@/public/images/reunion2021/image_8.jpeg";
import Reunion2021_9 from "@/public/images/reunion2021/image_9.jpeg";
import Reunion2021_10 from "@/public/images/reunion2021/image_10.jpeg";
import Reunion2021_11 from "@/public/images/reunion2021/image_11.jpeg";
import Reunion2021_12 from "@/public/images/reunion2021/image_12.jpeg";
import Reunion2021_13 from "@/public/images/reunion2021/image_13.jpeg";

import Reunion2020_1 from "@/public/images/reunion2020/image_1.jpeg";
import Reunion2020_2 from "@/public/images/reunion2020/image_2.jpeg";
import Reunion2020_3 from "@/public/images/reunion2020/image_3.jpeg";
import Reunion2020_4 from "@/public/images/reunion2020/image_4.jpeg";
import Reunion2020_5 from "@/public/images/reunion2020/image_5.jpeg";
import Reunion2020_6 from "@/public/images/reunion2020/image_6.jpeg";
import Reunion2020_7 from "@/public/images/reunion2020/image_7.jpeg";
import Reunion2020_8 from "@/public/images/reunion2020/image_8.jpeg";
import Reunion2020_9 from "@/public/images/reunion2020/image_9.jpeg";
import Reunion2020_10 from "@/public/images/reunion2020/image_10.jpeg";
import Reunion2020_11 from "@/public/images/reunion2020/image_11.jpeg";
import Reunion2020_12 from "@/public/images/reunion2020/image_12.jpeg";
import Reunion2020_13 from "@/public/images/reunion2020/image_13.jpeg";
import Reunion2020_14 from "@/public/images/reunion2020/image_14.jpeg";
import Reunion2020_15 from "@/public/images/reunion2020/image_15.jpeg";
import Reunion2020_16 from "@/public/images/reunion2020/image_16.jpeg";

import Project2020_1 from "@/public/images/project2020/image_1.jpeg";
import Project2020_2 from "@/public/images/project2020/image_2.jpeg";
import Project2020_3 from "@/public/images/project2020/image_3.jpeg";
import Project2020_4 from "@/public/images/project2020/image_4.jpeg";
import Project2020_5 from "@/public/images/project2020/image_5.jpeg";
import Project2020_6 from "@/public/images/project2020/image_6.jpeg";
import Project2020_7 from "@/public/images/project2020/image_7.jpeg";
import Project2020_8 from "@/public/images/project2020/image_8.jpeg";
import Project2020_9 from "@/public/images/project2020/image_9.jpeg";
import Project2020_10 from "@/public/images/project2020/image_10.jpeg";
import Project2020_11 from "@/public/images/project2020/image_11.jpeg";
import Project2020_12 from "@/public/images/project2020/image_12.jpeg";
import Project2020_13 from "@/public/images/project2020/image_13.jpeg";
import Project2020_14 from "@/public/images/project2020/image_14.jpeg";
import Project2020_15 from "@/public/images/project2020/image_15.jpeg";
import Project2020_16 from "@/public/images/project2020/image_16.jpeg";
import Project2020_17 from "@/public/images/project2020/image_17.jpeg";

import Reunion2019_1 from "@/public/images/reunion2019/image_1.jpeg";
import Reunion2019_2 from "@/public/images/reunion2019/image_2.jpeg";
import Reunion2019_3 from "@/public/images/reunion2019/image_3.jpeg";
import Reunion2019_4 from "@/public/images/reunion2019/image_4.jpeg";
import Reunion2019_5 from "@/public/images/reunion2019/image_5.jpeg";
import Reunion2019_6 from "@/public/images/reunion2019/image_6.jpeg";
import Reunion2019_7 from "@/public/images/reunion2019/image_7.jpeg";
import Reunion2019_8 from "@/public/images/reunion2019/image_8.jpeg";
import Reunion2019_9 from "@/public/images/reunion2019/image_9.jpeg";
import Reunion2019_10 from "@/public/images/reunion2019/image_10.jpeg";
import Reunion2019_11 from "@/public/images/reunion2019/image_11.jpeg";
import Reunion2019_12 from "@/public/images/reunion2019/image_12.jpeg";
import Reunion2019_13 from "@/public/images/reunion2019/image_13.jpeg";
import Reunion2019_14 from "@/public/images/reunion2019/image_14.jpeg";
import Reunion2019_15 from "@/public/images/reunion2019/image_15.jpeg";
import Reunion2019_16 from "@/public/images/reunion2019/image_16.jpeg";

import Reunion2018_1 from "@/public/images/reunion2018/image_1.jpeg";
import Reunion2018_2 from "@/public/images/reunion2018/image_2.jpeg";
import Reunion2018_3 from "@/public/images/reunion2018/image_3.jpeg";
import Reunion2018_4 from "@/public/images/reunion2018/image_4.jpeg";
import Reunion2018_5 from "@/public/images/reunion2018/image_5.jpeg";
import Reunion2018_6 from "@/public/images/reunion2018/image_6.jpeg";
import Reunion2018_7 from "@/public/images/reunion2018/image_7.jpeg";
import Reunion2018_8 from "@/public/images/reunion2018/image_8.jpeg";
import Reunion2018_9 from "@/public/images/reunion2018/image_9.jpeg";
import Reunion2018_10 from "@/public/images/reunion2018/image_10.jpeg";
import Reunion2018_11 from "@/public/images/reunion2018/image_11.jpeg";
import Reunion2018_12 from "@/public/images/reunion2018/image_12.jpeg";
import Reunion2018_13 from "@/public/images/reunion2018/image_13.jpeg";
import Reunion2018_14 from "@/public/images/reunion2018/image_14.jpeg";
import Reunion2018_15 from "@/public/images/reunion2018/image_15.jpeg";

import { motion } from "framer-motion";
import { ArrowLeftCircle, ArrowRightCircle } from "lucide-react";



const ProjectPhotos = (
    {
        setShowProjectPhotos, 
        title, 
        total, 
        prefix
    }
) => 
{
    const [ index, setIndex ] = useState(1);

    const next = () => 
    {
        if (total > index)
        {
            setIndex(i => (i + 1));
        }
    }

    const previous = () => 
    {
        if (index > 1) 
        {
            setIndex(i => (i - 1));
        }
    }

    const pickImage = (prefix, i) => 
    {
        if (prefix == "Reunion2022")
        {
            switch (i)
            {
                case 1: return Reunion2022_1;
                case 2: return Reunion2022_2;
                case 3: return Reunion2022_3;
                case 4: return Reunion2022_4;
                case 5: return Reunion2022_5;
                case 6: return Reunion2022_6;
                case 7: return Reunion2022_7;
                case 8: return Reunion2022_8;
                case 9: return Reunion2022_9;
                case 10: return Reunion2022_10;
                case 11: return Reunion2022_11;
                case 12: return Reunion2022_12;
                case 13: return Reunion2022_13;
                case 14: return Reunion2022_14;
                case 15: return Reunion2022_15;
                case 16: return Reunion2022_16;
                case 17: return Reunion2022_17;
                case 18: return Reunion2022_18;
                case 19: return Reunion2022_19;
                case 20: return Reunion2022_20;
                case 21: return Reunion2022_21;
                case 22: return Reunion2022_22;
                case 23: return Reunion2022_23;
                case 24: return Reunion2022_24;
                case 25: return Reunion2022_25;
                case 26: return Reunion2022_26;
                case 27: return Reunion2022_27;

                default: return Reunion2022_1;
            }
        } else if (prefix == "Project2022")
        {
            switch (i)
            {
                case 1: return Project2022_1;
                case 2: return Project2022_2;
                case 3: return Project2022_3;
                case 4: return Project2022_4;
                case 5: return Project2022_5;
                case 6: return Project2022_6;
                case 7: return Project2022_7;
                case 8: return Project2022_8;
                case 9: return Project2022_9;
                case 10: return Project2022_10;
                case 11: return Project2022_11;
                case 12: return Project2022_12;
                case 13: return Project2022_13;
                case 14: return Project2022_14;
                case 15: return Project2022_15;
                case 16: return Project2022_16;
                case 17: return Project2022_17;
                case 18: return Project2022_18;
                case 19: return Project2022_19;

                default: return Project2022_1;
            }
        } else if (prefix == "Reunion2021")
        {
            switch (i)
            {
                case 1: return Reunion2021_1;
                case 2: return Reunion2021_2;
                case 3: return Reunion2021_3;
                case 4: return Reunion2021_4;
                case 5: return Reunion2021_5;
                case 6: return Reunion2021_6;
                case 7: return Reunion2021_7;
                case 8: return Reunion2021_8;
                case 9: return Reunion2021_9;
                case 10: return Reunion2021_10;
                case 11: return Reunion2021_11;
                case 12: return Reunion2021_12;
                case 13: return Reunion2021_13;

                default: return Reunion2021_1;
            }
        } else if (prefix == "Reunion2020")
        {
            switch (i)
            {
                case 1: return Reunion2020_1;
                case 2: return Reunion2020_2;
                case 3: return Reunion2020_3;
                case 4: return Reunion2020_4;
                case 5: return Reunion2020_5;
                case 6: return Reunion2020_6;
                case 7: return Reunion2020_7;
                case 8: return Reunion2020_8;
                case 9: return Reunion2020_9;
                case 10: return Reunion2020_10;
                case 11: return Reunion2020_11;
                case 12: return Reunion2020_12;
                case 13: return Reunion2020_13;
                case 14: return Reunion2020_14;
                case 15: return Reunion2020_15;
                case 16: return Reunion2020_16;

                default: return Reunion2020_1;
            }
        } else if (prefix == "Project2020")
        {
            switch (i)
            {
                case 1: return Project2020_1;
                case 2: return Project2020_2;
                case 3: return Project2020_3;
                case 4: return Project2020_4;
                case 5: return Project2020_5;
                case 6: return Project2020_6;
                case 7: return Project2020_7;
                case 8: return Project2020_8;
                case 9: return Project2020_9;
                case 10: return Project2020_10;
                case 11: return Project2020_11;
                case 12: return Project2020_12;
                case 13: return Project2020_13;
                case 14: return Project2020_14;
                case 15: return Project2020_15;
                case 16: return Project2020_16;
                case 17: return Project2020_17;

                default: return Project2020_1;
            }
        } else if (prefix == "Reunion2019")
        {
            switch (i)
            {
                case 1: return Reunion2019_1;
                case 2: return Reunion2019_2;
                case 3: return Reunion2019_3;
                case 4: return Reunion2019_4;
                case 5: return Reunion2019_5;
                case 6: return Reunion2019_6;
                case 7: return Reunion2019_7;
                case 8: return Reunion2019_8;
                case 9: return Reunion2019_9;
                case 10: return Reunion2019_10;
                case 11: return Reunion2019_11;
                case 12: return Reunion2019_12;
                case 13: return Reunion2019_13;
                case 14: return Reunion2019_14;
                case 15: return Reunion2019_15;
                case 16: return Reunion2019_16;

                default: return Reunion2019_1;
            }
        } else if (prefix == "Reunion2018")
        {
            switch (i)
            {
                case 1: return Reunion2018_1;
                case 2: return Reunion2018_2;
                case 3: return Reunion2018_3;
                case 4: return Reunion2018_4;
                case 5: return Reunion2018_5;
                case 6: return Reunion2018_6;
                case 7: return Reunion2018_7;
                case 8: return Reunion2018_8;
                case 9: return Reunion2018_9;
                case 10: return Reunion2018_10;
                case 11: return Reunion2018_11;
                case 12: return Reunion2018_12;
                case 13: return Reunion2018_13;
                case 14: return Reunion2018_14;
                case 15: return Reunion2018_15;

                default: return Reunion2018_1;
            }
        }
    }


    return (
        <motion.div
            style = {{ 
                position: "fixed", 
                top: "0",
                left: "0", 
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0, 0, 0, 0.85)", 
                zIndex: 10000
            }}
            initial = {{ opacity:0, scale:0 }}
            animate = {{ opacity:1, scale:1 }}
            transition = {{ duration: 0.5 }}
        >
            <div className = "flex flex-row gap-4 p-4 items-center">
                <div>
                    <h4 className = "text-white font-bold">{ title }</h4>
                </div>
                <div className = "grow flex justify-end">
                    <Link 
                        href = "/#projects" 
                        scroll = {false}
                        className = "border rounded-full text-center text-white inline-block hover:bg-red-500" style = {{ width:"30px", height:"30px" }}
                        onClick = {
                            (e) => 
                            {
                                e.preventDefault();
                                setShowProjectPhotos(false);
                            }
                        }
                    >x</Link>
                </div>
            </div>

            <div className = "my-12">
                <div className = "flex flex-col items-center justify-center">
                    <div className = "flex justify-center w-full md:w-1/2">
                        <Suspense fallback = { () => (<p className = "text-white">Loading...</p>) }>
                            <Image 
                                src = { pickImage(prefix, index) }
                                alt = "Picture"
                                className = "border rounded-lg shadow"
                            />
                        </Suspense>
                    </div>
                    <div className = "mt-4 flex flex-row gap-8 items-center justify-center text-white">
                        <div>
                            <Link 
                                href = "/#projects"
                                onClick = { 
                                    (e) => 
                                    {
                                        e.preventDefault();
                                        previous();
                                    }
                                }
                            >
                                <ArrowLeftCircle size = {30} color = "purple" />
                            </Link>
                        </div>
                        <div>{ `${index} of ${total}` }</div>
                        <div>
                            <Link 
                                href = "/#projects"
                                onClick = { 
                                    (e) => 
                                    {
                                        e.preventDefault();
                                        next(); 
                                    }
                                }
                            >
                                <ArrowRightCircle size = {30} color = "purple" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

        </motion.div>
    )
}

export default ProjectPhotos;