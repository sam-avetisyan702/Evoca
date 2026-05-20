import React, { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import useGetDB from "../hooks/useGetDB";

interface ReviewItem {
  id: string;
  author: string;
  role?: string;
  date: string;
  platform: string;
  text: string;
  image?: string;
}

const StarRating: React.FC<{ count?: number }> = ({ count = 5 }) => (
  <div className="flex items-center gap-1">
    {Array.from({ length: count }).map((_, i) => (
      <motion.svg
        key={i}
        className="w-5 h-5"
        viewBox="0 0 20 20"
        fill="#F5A623"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: i * 0.15,
          ease: "easeInOut",
        }}
      >
        <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.27l-4.77 2.51.91-5.33L2.27 6.62l5.34-.78z" />
      </motion.svg>
    ))}
  </div>
);

const QuoteIcon: React.FC<{ color?: string; size?: number }> = ({
  color = "#6C2FD9",
  size = 60,
}) => (
  <motion.svg
    width={size}
    height={size * 0.7}
    viewBox="0 0 60 42"
    fill="none"
    animate={{ y: [0, -5, 0], opacity: [0.8, 1, 0.8] }}
    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
  >
    <path
      d="M0 42V25.2C0 18.48 1.8 12.84 5.4 8.28C9 3.72 14.04 1.08 20.52 0.359999L22.32 4.2C18.84 5.16 16.08 7.02 14.04 9.78C12 12.54 10.98 15.6 10.98 18.96H21.6V42H0ZM38.4 42V25.2C38.4 18.48 40.2 12.84 43.8 8.28C47.4 3.72 52.44 1.08 58.92 0.359999L60.72 4.2C57.24 5.16 54.48 7.02 52.44 9.78C50.4 12.54 49.38 15.6 49.38 18.96H60V42H38.4Z"
      fill={color}
    />
  </motion.svg>
);

const AnimatedTrianglePink: React.FC<{ className?: string }> = ({
  className,
}) => (
  <motion.svg
    className={className}
    viewBox="0 0 80 80"
    fill="none"
    animate={{ rotate: [0, 360], scale: [1, 1.15, 1] }}
    transition={{
      rotate: { duration: 6, repeat: Infinity, ease: "linear" },
      scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
    }}
  >
    <path d="M40 5L75 70H5L40 5Z" fill="#E91E8C" fillOpacity="0.85" />
    <path d="M40 20L65 65H15L40 20Z" fill="#F472B6" fillOpacity="0.5" />
  </motion.svg>
);

const AnimatedTrianglePurple: React.FC<{ className?: string }> = ({
  className,
}) => (
  <motion.svg
    className={className}
    viewBox="0 0 70 70"
    fill="none"
    animate={{ rotate: [0, -360], y: [0, -8, 0] }}
    transition={{
      rotate: { duration: 7, repeat: Infinity, ease: "linear" },
      y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
    }}
  >
    <path d="M35 5L65 62H5L35 5Z" fill="#7C3AED" fillOpacity="0.7" />
    <path d="M35 18L55 58H15L35 18Z" fill="#A78BFA" fillOpacity="0.4" />
  </motion.svg>
);

const AnimatedTriangleYellow: React.FC<{ className?: string }> = ({
  className,
}) => (
  <motion.svg
    className={className}
    viewBox="0 0 60 60"
    fill="none"
    animate={{ rotate: [0, 360], scale: [1, 1.2, 0.9, 1] }}
    transition={{
      rotate: { duration: 5, repeat: Infinity, ease: "linear" },
      scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
    }}
  >
    <path d="M30 5L58 55H2L30 5Z" fill="#F5A623" />
    <path d="M30 18L48 50H12L30 18Z" fill="#FCD34D" fillOpacity="0.6" />
  </motion.svg>
);

const AnimatedDots: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 80 80" fill="none">
    {Array.from({ length: 5 }).map((_, row) =>
      Array.from({ length: 5 }).map((_, col) => (
        <motion.circle
          key={`${row}-${col}`}
          cx={8 + col * 16}
          cy={8 + row * 16}
          r={3}
          fill="#6C2FD9"
          fillOpacity="0.3"
          animate={{ scale: [1, 1.6, 1], fillOpacity: [0.2, 0.6, 0.2] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: (row + col) * 0.12,
            ease: "easeInOut",
          }}
        />
      )),
    )}
  </svg>
);

const AnimatedLinesYellow: React.FC<{ className?: string }> = ({
  className,
}) => (
  <svg className={className} viewBox="0 0 60 60" fill="none">
    {Array.from({ length: 6 }).map((_, i) => (
      <motion.line
        key={i}
        x1={0}
        y1={i * 12}
        x2={60}
        y2={i * 12 + 60}
        stroke="#F5A623"
        strokeWidth="3"
        strokeLinecap="round"
        animate={{ x1: [0, 8, 0], x2: [60, 52, 60] }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          delay: i * 0.1,
          ease: "easeInOut",
        }}
      />
    ))}
  </svg>
);

const AnimatedLinesCyan: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 60 80" fill="none">
    {Array.from({ length: 7 }).map((_, i) => (
      <motion.line
        key={i}
        x1={0}
        y1={i * 13}
        x2={60}
        y2={i * 13 + 60}
        stroke="#06B6D4"
        strokeWidth="2.5"
        strokeLinecap="round"
        animate={{ x1: [0, -8, 0], x2: [60, 68, 60] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: i * 0.1,
          ease: "easeInOut",
        }}
      />
    ))}
  </svg>
);

const AnimatedSquigglePink: React.FC<{ className?: string }> = ({
  className,
}) => (
  <motion.svg
    className={className}
    viewBox="0 0 60 30"
    fill="none"
    animate={{ x: [0, 6, -6, 0], y: [0, -4, 4, 0] }}
    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
  >
    <path
      d="M2 15 Q8 5 14 15 Q20 25 26 15 Q32 5 38 15 Q44 25 50 15 Q56 5 62 15"
      stroke="#E91E8C"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
  </motion.svg>
);

const AnimatedSquiggleGreen: React.FC<{ className?: string }> = ({
  className,
}) => (
  <motion.svg
    className={className}
    viewBox="0 0 50 50"
    fill="none"
    animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.2, 1] }}
    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
  >
    <path
      d="M10 40 Q15 10 25 25 Q35 40 40 10"
      stroke="#22C55E"
      strokeWidth="3.5"
      strokeLinecap="round"
      fill="none"
    />
  </motion.svg>
);

const AnimatedSquigglePurple: React.FC<{ className?: string }> = ({
  className,
}) => (
  <motion.svg
    className={className}
    viewBox="0 0 40 60"
    fill="none"
    animate={{ x: [0, 8, -8, 0], scaleY: [1, 1.15, 1] }}
    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
  >
    <path
      d="M20 5 Q30 15 20 25 Q10 35 20 45 Q30 55 20 60"
      stroke="#6C2FD9"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
  </motion.svg>
);

const AuthorCard: React.FC<{
  author: string;
  role?: string;
  image?: string;
  side: "left" | "right";
  shapeType: "pink" | "purple" | "cyan";
}> = ({ author, role, image, side, shapeType }) => {
  const shapeColors = {
    pink: { bg: "from-pink-50 to-purple-50", border: "border-pink-100" },
    purple: { bg: "from-purple-50 to-indigo-50", border: "border-purple-100" },
    cyan: { bg: "from-cyan-50 to-blue-50", border: "border-cyan-100" },
  };
  const colors = shapeColors[shapeType];

  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className="relative flex flex-col items-center justify-center"
    >
      <div
        className={`relative bg-gradient-to-br ${colors.bg} border ${colors.border} rounded-[28px] px-8 py-10 flex flex-col items-center gap-3 shadow-sm min-w-[220px]`}
        style={{
          borderRadius:
            side === "left" ? "28px 28px 28px 8px" : "28px 28px 8px 28px",
        }}
      >
        {image ? (
          <img
            src={image}
            alt={author}
            className="w-16 h-16 rounded-full object-cover"
          />
        ) : (
          <motion.div
            className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-200 to-purple-400 flex items-center justify-center text-white text-2xl font-bold"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            {author.charAt(0)}
          </motion.div>
        )}
        <div className="text-center">
          <p className="text-gray-800 font-bold text-[16px] leading-snug">
            {author}
          </p>
          {role && (
            <p className="text-gray-500 text-[13px] mt-0.5 leading-tight">
              {role}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const ReviewCard: React.FC<{ review: ReviewItem; index: number }> = ({
  review,
  index,
}) => {
  const isEven = index % 2 === 0;

  type DecoKey =
    | "triangle-pink"
    | "triangle-purple"
    | "triangle-yellow"
    | "dots"
    | "lines-yellow"
    | "lines-cyan"
    | "squiggle-pink"
    | "squiggle-green"
    | "squiggle-purple";

  const configs: {
    handSrc: string;
    shapeDeco: DecoKey;
    shapeDeco2: DecoKey;
    squiggle: DecoKey;
    authorShape: "pink" | "purple" | "cyan";
    bg: string;
  }[] = [
    {
      handSrc: "/like.png",
      shapeDeco: "triangle-pink",
      shapeDeco2: "dots",
      squiggle: "squiggle-pink",
      authorShape: "purple",
      bg: "bg-gradient-to-br from-[#F8F4FF] to-[#FDF0F8]",
    },
    {
      handSrc: "/ok.png",
      shapeDeco: "triangle-purple",
      shapeDeco2: "lines-yellow",
      squiggle: "squiggle-green",
      authorShape: "pink",
      bg: "bg-gradient-to-br from-[#F4F0FF] to-[#F0F8FF]",
    },
    {
      handSrc: "/like.png",
      shapeDeco: "triangle-yellow",
      shapeDeco2: "lines-cyan",
      squiggle: "squiggle-purple",
      authorShape: "cyan",
      bg: "bg-gradient-to-br from-[#F0FBFF] to-[#F4F0FF]",
    },
  ];

  const cfg = configs[index % configs.length];

  const decoMap: Record<DecoKey, React.FC<{ className?: string }>> = {
    "triangle-pink": AnimatedTrianglePink,
    "triangle-purple": AnimatedTrianglePurple,
    "triangle-yellow": AnimatedTriangleYellow,
    dots: AnimatedDots,
    "lines-yellow": AnimatedLinesYellow,
    "lines-cyan": AnimatedLinesCyan,
    "squiggle-pink": AnimatedSquigglePink,
    "squiggle-green": AnimatedSquiggleGreen,
    "squiggle-purple": AnimatedSquigglePurple,
  };

  const Deco1 = decoMap[cfg.shapeDeco];
  const Deco2 = decoMap[cfg.shapeDeco2];
  const Squiggle = decoMap[cfg.squiggle];

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 60 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20,
        delay: index * 0.1,
      },
    },
  };

  const handAnimation = {
    animate: { y: [0, -16, 0], rotate: [0, -8, 8, 0] },
    transition: { duration: 1.8, repeat: Infinity, ease: "easeInOut" as const },
  };

  const sharedLayout = (flipRow: boolean) => (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={`${cfg.bg} rounded-3xl px-6 md:px-16 py-12 flex flex-col ${flipRow ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-10 relative overflow-hidden`}
    >
      <div
        className={`absolute top-4 ${flipRow ? "right-4" : "left-4"} opacity-70`}
      >
        <Deco1 className="w-16 h-16" />
      </div>
      <div
        className={`absolute bottom-6 ${flipRow ? "left-6" : "right-6"} opacity-60`}
      >
        <Deco2 className="w-14 h-14" />
      </div>

      <div className="flex-1 flex flex-col gap-5 relative z-10">
        <QuoteIcon color="#6C2FD9" size={52} />
        <StarRating />
        <p className="text-gray-700 text-[16px] leading-relaxed font-medium max-w-lg">
          {review.text}
        </p>
      </div>

      <div className="flex items-center gap-6 relative z-10">
        {!flipRow && (
          <motion.img
            src={cfg.handSrc}
            alt="hand"
            className="w-[90px] h-auto object-contain drop-shadow-lg"
            {...handAnimation}
          />
        )}
        <AuthorCard
          author={review.author}
          role={review.role}
          image={review.image}
          side={flipRow ? "left" : "right"}
          shapeType={cfg.authorShape}
        />
        {flipRow && (
          <motion.img
            src={cfg.handSrc}
            alt="hand"
            className="w-[85px] h-auto object-contain drop-shadow-lg"
            {...handAnimation}
          />
        )}
        <Squiggle className="w-12 h-12 absolute -bottom-2 left-1/2 -translate-x-1/2" />
      </div>
    </motion.div>
  );

  return sharedLayout(!isEven);
};

const Reviews: React.FC = () => {
  const { data, loading } = useGetDB<ReviewItem>("reviews");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 4;

  if (loading) {
    return (
      <div className="w-full min-h-[500px] flex items-center justify-center bg-white">
        <div className="w-10 h-10 border-4 border-[#6C2FD9] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const allReviews: ReviewItem[] = Array.isArray(data) ? data : [];
  const totalPages = Math.ceil(allReviews.length / itemsPerPage);
  const currentItems = allReviews.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full min-h-screen bg-white px-4 md:px-10 lg:px-[80px] py-16 flex flex-col gap-16">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col gap-8"
        >
          {allReviews.length === 0 ? (
            <p className="text-gray-400 text-[16px]">Կարծիքներ չեն գտնվել։</p>
          ) : (
            currentItems.map((review, i) => (
              <ReviewCard key={review.id || i} review={review} index={i} />
            ))
          )}
        </motion.div>
      </AnimatePresence>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              currentPage === 1
                ? "text-gray-300 cursor-not-allowed"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-bold transition-all relative"
            >
              {currentPage === page && (
                <motion.div
                  layoutId="activePage"
                  className="absolute inset-0 bg-[#6C2FD9] rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span
                className={
                  currentPage === page
                    ? "text-white"
                    : "text-gray-600 hover:text-gray-900"
                }
              >
                {page}
              </span>
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
              currentPage === totalPages
                ? "text-gray-300 cursor-not-allowed"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default Reviews;
