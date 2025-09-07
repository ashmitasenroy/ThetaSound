import React, { useState } from "react";
import { motion } from "framer-motion";
import CircularAudioWave from "./CircularAudioWave";

const Hero = () => {
  const [isInteracted, setIsInteracted] = useState(false);

  const taglineBefore =
    "Creating an extension of you - Say it once. Consider it done.";
  const taglineAfter = "Theta is listening...";

  const handleInteraction = () => {
    if (!isInteracted) {
      setIsInteracted(true);
    }
  };

  return (
    <section
      className={`hero-section-container ${isInteracted ? "interacted" : ""}`}
      onClick={handleInteraction}
      aria-label="Hero Section"
    >
      <div className="hero-visuals">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="hero-video-bg initial-bg"
        >
          <source src="/waves.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* --- Before Interaction Content --- */}
        {!isInteracted && (
          <>
            <div className="grid-final"></div>
            <p className="hero-tagline">{taglineBefore}</p>
            <div className="interactive-content show-before">
              <h2 className="interactive-headline">Experience Theta</h2>
              <div className="button-group">
                <button className="cta-button-glow primary-glow">
                  Know More
                </button>
                <button className="cta-button-glow secondary-glow">
                  Try Theta
                </button>
              </div>
            </div>
          </>
        )}

        {/* --- After Interaction Content --- */}
        {isInteracted && (
          <motion.div
            className="assistant-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <CircularAudioWave />

            <motion.p
              className="assistant-tagline"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              {taglineAfter}
            </motion.p>

            <motion.div
              className="button-group"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <button className="cta-button-glow primary-glow">
                Ask Theta
              </button>
              <button className="cta-button-glow secondary-glow">
                Stop Listening
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Hero;
