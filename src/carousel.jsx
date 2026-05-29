import "./carousel.css";
function Carousel() {
  return (
    <>
      <div className="carousel-part">
        <h1>Features</h1>
        <p>The components you need, together on one tool</p>
        <br />
        <div className="last-last">
          <div className="up-and-down">
            <div className="up"></div>
            <p className="down"> Web & Mobile</p>
          </div>
          <div className="up-and-down">
            <div className="up"></div>
            <p className="down"> Automated Workflows</p>
          </div>
          <div className="up-and-down">
            <div className="up"></div>
            <p className="down"> Data Visualization</p>
          </div>
          <div className="up-and-down">
            <div className="up"></div>
            <p className="down"> Social Collaboration</p>
          </div>
        </div>
        <div className="thebuttons">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="#000000"
          >
            <path d="m560-240-56-58 142-142H160v-80h486L504-662l56-58 240 240-240 240Z" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="#000000"
          >
            <path d="m560-240-56-58 142-142H160v-80h486L504-662l56-58 240 240-240 240Z" />
          </svg>
        </div>
      </div>
    </>
  );
}
export default Carousel;

// // Main App component
// function Carousel() {
//     return(
//         <>

//         </>
//     )
//   // Array of 10 sentences, each with 5 words
//   const allSentences = [
//     "The quick brown fox jumps.",
//     "Lazy dogs often rest quietly.",
//     "Bright stars twinkle above us daily.",
//     "Green grass grows after rain.",
//     "Small birds sing sweet songs.",
//     "Warm sun shines on flowers.",
//     "Blue skies stretch forevermore above.",
//     "Tall trees sway in wind.",
//     "Happy children play all day.",
//     "Sweet dreams fill night skies."
//   ];

//   const sentencesPerPage = 5; // Number of sentences to display per slide

//   // State to manage the starting index of the current set of sentences
//   const [startIndex, setStartIndex] = useState(0);

//   // State to control the CSS animation class
//   // 'initial', 'slide-in-right', 'slide-in-left', 'slide-out-right', 'slide-out-left'
//   const [animationState, setAnimationState] = useState('initial');

//   // State to temporarily hold the sentences exiting the screen during animation
//   const [outgoingSentences, setOutgoingSentences] = useState([]);

//   // Ref to track if component has mounted to prevent initial animation
//   const isMounted = useRef(false);

//   // Get the sentences to display for the current slide
//   const getCurrentSentences = () => {
//     // Slice the array to get the 5 sentences for the current view
//     return allSentences.slice(startIndex, startIndex + sentencesPerPage);
//   };

//   // Effect for initial load and managing animation phases
//   useEffect(() => {
//     // Only set the initial sentences once when the component mounts
//     if (!isMounted.current) {
//       setOutgoingSentences(getCurrentSentences()); // Set initial sentences as 'outgoing' to appear
//       isMounted.current = true;
//       return;
//     }

//     // This useEffect handles the second phase of the animation (slide-in)
//     // after the content has been updated.
//     if (animationState === 'slide-out-left-finished' || animationState === 'slide-out-right-finished') {
//       // After the outgoing animation completes and content is updated,
//       // trigger the incoming animation based on the previous direction
//       const newAnimation = animationState === 'slide-out-left-finished' ? 'slide-in-right' : 'slide-in-left';
//       setAnimationState(newAnimation);

//       // Clean up animation state after incoming animation
//       const animationTimer = setTimeout(() => {
//         setAnimationState(''); // Reset animation state
//         setOutgoingSentences([]); // Clear outgoing sentences
//       }, 500); // Matches Tailwind's duration-500

//       return () => clearTimeout(animationTimer);
//     }
//   }, [animationState, startIndex]); // Depend on animationState and startIndex to trigger phases

//   // Function to handle clicking the "Next" button (Arrow Front)
//   const handleNext = () => {
//     if (animationState.includes('slide')) return; // Prevent multiple clicks during animation

//     setOutgoingSentences(getCurrentSentences()); // Store current sentences for outgoing animation
//     setAnimationState('slide-out-left'); // Trigger slide-out-left animation

//     // After the slide-out animation, update the content and trigger slide-in
//     const animationDelay = setTimeout(() => {
//       // Calculate the next starting index, looping back to the beginning if at the end
//       const newIndex = (startIndex + sentencesPerPage) % allSentences.length;
//       setStartIndex(newIndex);
//       setAnimationState('slide-out-left-finished'); // Indicate phase 1 is done
//     }, 500); // Matches Tailwind's duration-500

//     return () => clearTimeout(animationDelay);
//   };

//   // Function to handle clicking the "Previous" button (Arrow Back)
//   const handlePrev = () => {
//     if (animationState.includes('slide')) return; // Prevent multiple clicks during animation

//     setOutgoingSentences(getCurrentSentences()); // Store current sentences for outgoing animation
//     setAnimationState('slide-out-right'); // Trigger slide-out-right animation

//     // After the slide-out animation, update the content and trigger slide-in
//     const animationDelay = setTimeout(() => {
//       // Calculate the previous starting index, looping to the end if at the beginning
//       const newIndex = (startIndex - sentencesPerPage + allSentences.length) % allSentences.length;
//       setStartIndex(newIndex);
//       setAnimationState('slide-out-right-finished'); // Indicate phase 1 is done
//     }, 500); // Matches Tailwind's duration-500

//     return () => clearTimeout(animationDelay);
//   };

//   // Determine the CSS class for the content container based on animation state
//   const contentAnimationClass = (isOutgoing) => {
//     if (isOutgoing) {
//       if (animationState === 'slide-out-left') return 'animate-slide-out-left';
//       if (animationState === 'slide-out-right') return 'animate-slide-out-right';
//       return ''; // No animation for outgoing if not in specific slide-out state
//     } else {
//       if (animationState === 'initial' && !isMounted.current) return ''; // No animation on initial render
//       if (animationState === 'slide-in-right') return 'animate-slide-in-right';
//       if (animationState === 'slide-in-left') return 'animate-slide-in-left';
//       return ''; // No animation for incoming if not in specific slide-in state
//     }
//   };

//   return (
//     // Outer container for centering and styling
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 p-4 font-sans">
//       <style>
//         {`
//         /* Define custom keyframe animations */
//         @keyframes slideInRight {
//           from { transform: translateX(100%); opacity: 0; }
//           to { transform: translateX(0); opacity: 1; }
//         }
//         @keyframes slideInLeft {
//           from { transform: translateX(-100%); opacity: 0; }
//           to { transform: translateX(0); opacity: 1; }
//         }
//         @keyframes slideOutLeft {
//           from { transform: translateX(0); opacity: 1; }
//           to { transform: translateX(-100%); opacity: 0; }
//         }
//         @keyframes slideOutRight {
//           from { transform: translateX(0); opacity: 1; }
//           to { transform: translateX(100%); opacity: 0; }
//         }

//         /* Apply keyframe animations via Tailwind classes */
//         .animate-slide-in-right { animation: slideInRight 0.5s ease-out forwards; }
//         .animate-slide-in-left { animation: slideInLeft 0.5s ease-out forwards; }
//         .animate-slide-out-left { animation: slideOutLeft 0.5s ease-in forwards; }
//         .animate-slide-out-right { animation: slideOutRight 0.5s ease-in forwards; }
//         `}
//       </style>

//       {/* Main carousel card */}
//       <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-2xl text-center relative overflow-hidden">
//         {/* Sentence display area */}
//         <div className="relative h-40 flex flex-col justify-center items-center overflow-hidden">
//           {/* Outgoing sentences (if any) */}
//           {outgoingSentences.length > 0 && (
//             <div
//               key={`outgoing-${startIndex}`} // Unique key to re-trigger animation
//               className={`absolute w-full h-full flex flex-col justify-center items-center
//                           ${contentAnimationClass(true)}`}
//             >
//               {outgoingSentences.map((sentence, index) => (
//                 <p key={`outgoing-sentence-${index}`} className="text-lg md:text-xl text-gray-700 my-1 font-medium">
//                   "{sentence}"
//                 </p>
//               ))}
//             </div>
//           )}

//           {/* Incoming/Current sentences */}
//           <div
//             key={`current-${startIndex}`} // Unique key to re-trigger animation
//             className={`absolute w-full h-full flex flex-col justify-center items-center
//                         ${(animationState === 'initial' && !isMounted.current) ? '' : contentAnimationClass(false)}`}
//             style={{
//               // Hide incoming sentences initially if animating, show current if not animating
//               opacity: (animationState.includes('slide-out') && isMounted.current) ? 0 : 1,
//             }}
//           >
//             {getCurrentSentences().map((sentence, index) => (
//               <p key={`current-sentence-${index}`} className="text-lg md:text-xl text-gray-800 my-1 font-bold">
//                 "{sentence}"
//               </p>
//             ))}
//           </div>
//         </div>

//         {/* Navigation buttons */}
//         <div className="flex justify-between items-center mt-6">
//           <button
//             onClick={handlePrev}
//             disabled={animationState.includes('slide')} // Disable during animation
//             className="p-3 bg-purple-500 hover:bg-purple-700 text-white rounded-full
//                        shadow-lg hover:shadow-xl transition-all duration-300
//                        disabled:opacity-50 disabled:cursor-not-allowed"
//             aria-label="Previous Sentences"
//           >
//             {/* Left arrow icon */}
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-6 w-6"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               strokeWidth="2"
//             >
//               <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
//             </svg>
//           </button>

//           <button
//             onClick={handleNext}
//             disabled={animationState.includes('slide')} // Disable during animation
//             className="p-3 bg-purple-500 hover:bg-purple-700 text-white rounded-full
//                        shadow-lg hover:shadow-xl transition-all duration-300
//                        disabled:opacity-50 disabled:cursor-not-allowed"
//             aria-label="Next Sentences"
//           >
//             {/* Right arrow icon */}
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-6 w-6"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               strokeWidth="2"
//             >
//               <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
//             </svg>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Carousel
