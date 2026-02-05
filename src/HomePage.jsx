import React from "react";
import Card from "./Card";
import styled from 'styled-components';
import Footer from "./Footer";
import { motion } from "framer-motion";

// StyledButton component
const StyledButton = styled(motion.button)`
  border: none;
  width: 12em;
  height: 3.5em;
  border-radius: 3em;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  background: #1C1A1C;
  cursor: pointer;
  transition: all 450ms ease-in-out;
  margin-bottom: 2rem;

  .sparkle {
    fill: #AAAAAA;
    transition: all 800ms ease;
  }

  .text {
    font-weight: 600;
    color: white;
    font-size: medium;
  }

  &:hover {
    background: linear-gradient(0deg, #61DAFB, #3a8a9e);
    box-shadow: inset 0px 1px 0px 0px rgba(255, 255, 255, 0.4),
      inset 0px -4px 0px 0px rgba(0, 0, 0, 0.2),
      0px 0px 0px 4px rgba(255, 255, 255, 0.2),
      0px 0px 180px 0px rgba(97, 218, 251, 0.4);
    transform: translateY(-2px);
  }

  &:hover .text {
    color: white;
  }

  &:hover .sparkle {
    fill: white;
    transform: scale(1.2);
  }
`;

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Background grid */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-black bg-[linear-gradient(to_right,#333333_1px,transparent_1px),linear-gradient(to_bottom,#333333_1px,transparent_1px)] bg-[size:6rem_4rem]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#61DAFB,transparent)]"></div>
      </div>

      {/* Main content */}
      <div className="flex-grow flex flex-col items-center justify-center px-4 py-20 text-center">
        <div className="max-w-5xl mx-auto">

          {/* Hero heading */}
          <motion.h1
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Secure Query Resolution <br />
            <span className="text-[#61DAFB]">with Privacy First</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="text-xl md:text-2xl max-w-3xl mx-auto mb-12 text-white"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Submit your questions anonymously, receive expert solutions securely.
            Your privacy protected at every step of the resolution process.
          </motion.p>

          {/* Search box and cards */}
          <motion.div
            className="flex flex-col items-center max-w-full mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
          >
            <StyledButton
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1 }}
              onClick={() => (window.location.href = "/Ai")}
            >
              <svg height={20} width={20} fill="#FFFFFF" viewBox="0 0 24 24" className="sparkle">
                <path d="M10,21.236,6.755,14.745.264,11.5,6.755,8.255,10,1.764l3.245,6.491L19.736,11.5l-6.491,3.245ZM18,21l1.5,3L21,21l3-1.5L21,18l-1.5-3L18,18l-3,1.5ZM19.333,4.667,20.5,7l1.167-2.333L24,3.5,21.667,2.333,20.5,0,19.333,2.333,17,3.5Z" />
              </svg>
              <span className="text">Generate</span>
            </StyledButton>

            {/* Cards with animations */}
            <motion.div
              className="flex flex-col md:flex-row gap-6 w-full justify-center pt-10"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.3,
                  },
                },
              }}
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.8 }}
                >
                  {i === 0 && (
                    <Card
                      number="01"
                      title="PseudoAnonymisation"
                      description="We've implemented advanced techniques to ensure the AI cannot read your document contents directly, protecting your sensitive information."
                    />
                  )}
                  {i === 1 && (
                    <Card
                      number="02"
                      title="Query Resolution"
                      description="Get your queries resolved on any document you upload while maintaining complete privacy and security throughout the process."
                    />
                  )}
                  {i === 2 && (
                    <Card
                      number="03"
                      title="Intuitive Interface"
                      description="Our clean, modern UI makes the entire experience seamless, allowing you to focus on getting the answers you need without complexity."
                    />
                  )}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;

