import { motion } from "framer-motion";

function AICore() {
  return (
    <motion.div
      animate={{
        scale: [1, 1.08, 1],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        width: "130px",
        height: "130px",
        borderRadius: "50%",
        background:
          "radial-gradient(circle, #66d9ff 0%, #2196f3 40%, #0b1028 100%)",
        boxShadow:
          "0 0 40px rgba(102,217,255,0.9), 0 0 90px rgba(33,150,243,0.5)",
      }}
    />
  );
}

export default AICore;