"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface PictureProps {
  src: string,
  alt: string,
  caption?: string | null,
  allowPopup?: boolean,
  width?: number,
  height?: number,
  style?: string,
}

function Picture({ src, alt, caption = null, allowPopup = true, width = 1333, height = 2000, style = "h-102" }: PictureProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="cursor-pointer relative"
    >
      <div className="overflow-hidden rounded-lg">
        <motion.div
          className="bg-card-500 rounded-lg transition-shadow cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 25,
          }}
          onClick={allowPopup ? () => setIsOpen(true) : () => { }}
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className={`${style} w-full object-cover rounded-md opacity-80 -z-10 hover:opacity-100 hover:z-10`}
            loading="eager"
          />
        </motion.div>

        {caption && (
          <p className="bg-[#050a0f72] absolute bottom-0 w-full p-2 text-xl text-center font-kumbh font-bold pointer-events-none">{caption}</p>
        )}

        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="fixed inset-0 bg-gray-950/70 flex items-center justify-center m-0 z-100 cursor-pointer"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.img
                src={src}
                alt={alt}
                layoutId="popup-image"
                className="max-w-[80%] max-h-[80%] rounded-xl"
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default Picture;