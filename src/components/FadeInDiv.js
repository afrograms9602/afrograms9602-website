import React from "react";
import { motion } from "framer-motion";


const FadeInDiv = (props) => 
{
    const { children, ...otherProps } = props;

    return (
        <motion.div
            initial = {{ opacity:0 }}
            whileInView = {{ opacity:1 }}
            transition = {{ duration:0.5 }}
            { ...otherProps }
        >
            { children }
        </motion.div>
    )
}

export default FadeInDiv;