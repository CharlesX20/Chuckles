import React, { useState, useEffect } from 'react';

const IntroAnimation = ({ onComplete }) => {
    const [displayText, setDisplayText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const fullText = 'Chuckles';

    useEffect(() => {
        // Start typing after a brief pause to show logo
        const startTimer = setTimeout(() => {
            setIsTyping(true);
        }, 600);

        return () => clearTimeout(startTimer);
    }, []);

    useEffect(() => {
        if (!isTyping) return;

        let currentIndex = 0;
        const typingSpeed = 200; // Smooth typing speed

        const typeWriter = () => {
            if (currentIndex < fullText.length) {
                setDisplayText(fullText.slice(0, currentIndex + 1));
                currentIndex++;
                setTimeout(typeWriter, typingSpeed);
            } else {
                // Wait a moment after typing completes, then proceed
                setTimeout(() => {
                    onComplete();
                }, 3000);
            }
        };

        typeWriter();
    }, [isTyping, onComplete]);

    return (
        <div className="intro-container">
            <div className="intro-content">
                {/* Logo */}
                <div className="intro-logo">
                    <img src="./intro-logo.jpeg" alt="Chuckles Logo" />
                </div>
                
                {/* Typing text below logo */}
                <div className="typing-container">
                    <span className="gradient-text-intro">{displayText}</span>
                </div>
            </div>
        </div>
    );
};

export default IntroAnimation;