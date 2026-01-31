import React from "react";
import { motion } from "framer-motion";


const FadeScaleInDiv = (props) => 
{
    const { children, ...otherProps } = props;

    return (
        <motion.div
            initial = {{ opacity:0, scale:0 }}
            whileInView = {{ opacity:1, scale:1 }}
            transition = {{ duration:0.5 }}
            { ...otherProps }
        >
            { children }
        </motion.div>
    )
}

export default FadeScaleInDiv;