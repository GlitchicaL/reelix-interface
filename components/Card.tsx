import Link from "next/link";
import Image from "next/image";
import * as motion from "motion/react-client"

interface CardProps {
  href: string,
  src: string,
  alt: string,
  title: string,
  width?: number,
  height?: number,
  font?: string,
  style?: string,
}

function Card({
  href,
  src,
  alt,
  title,
  width = 1920,
  height = 1080,
  font = "text-xl",
  style = "h-60",
}: CardProps) {
  return (
    <motion.div
      className="group"
      initial="rest"
      whileHover="hover"
    >
      <Link href={href} className="block">
        <div className="overflow-hidden">
          <motion.div
            className="relative rounded-lg"
            variants={{
              rest: { scale: 1 },
              hover: { scale: 1.01 },
            }}
            whileTap={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 25,
            }}
            style={{ zIndex: 0 }}
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              className={`${style} w-full object-cover rounded-md`}
            />

            <motion.div
              className="absolute inset-0 bg-black rounded-md pointer-events-none"
              variants={{
                rest: { opacity: 0.4 },
                hover: { opacity: 0.1 },
              }}
              transition={{ duration: 0.2 }}
            />
          </motion.div>
        </div>

        <p
          className={`${font} pt-3 font-kumbh`}
        >
          {title}
        </p>
      </Link>
    </motion.div>
  );
}

export default Card;