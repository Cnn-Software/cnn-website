import { motion } from "framer-motion";

type ImageConfig = {
  src: string;
  alt: string;
  className: string;
  y: any;
  delay: number;
  bordered?: boolean;
};

const ImageBlock = ({
  src,
  alt,
  className,
  y,
  delay,
  bordered,
}: ImageConfig) => {
  return (
    <motion.div
      style={{ y }}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay }}
      className={`absolute ${className} group`}
    >
      <div
        className={`w-full h-full overflow-hidden transition-colors duration-500 ${
          bordered
            ? "border-2 border-[#ff790a]/20 group-hover:border-[#ff790a]/60"
            : "border border-white/10 group-hover:border-[#ff790a]/40"
        }`}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
        />
      </div>
    </motion.div>
  );
};

export default ImageBlock;
