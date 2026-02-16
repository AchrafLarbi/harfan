import {
  BookmarkIcon,
  BookOpenIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";
import { useState, useEffect, useRef } from "react";

// Target launch date - April 12, 2026
const TARGET_DATE = new Date("2026-04-12T00:00:00").getTime();

function calculateTimeLeft() {
  const now = Date.now();
  const diff = Math.max(0, TARGET_DATE - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function HeroSection() {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);
  const [prevTimeLeft, setPrevTimeLeft] = useState(calculateTimeLeft);

  // Flip animation states
  const [flipStates, setFlipStates] = useState({
    days: false,
    hours: false,
    minutes: false,
    seconds: false,
  });

  const flipTimeoutRef = useRef(null);

  // Update countdown every second using the real target date
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const updated = calculateTimeLeft();

        // Check for changes and trigger flip animations
        const newFlipStates = {
          days: prev.days !== updated.days,
          hours: prev.hours !== updated.hours,
          minutes: prev.minutes !== updated.minutes,
          seconds: prev.seconds !== updated.seconds,
        };

        if (Object.values(newFlipStates).some(Boolean)) {
          setFlipStates(newFlipStates);
          setPrevTimeLeft(prev);

          // Clear any pending timeout
          if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current);

          // Reset flip states after animation
          flipTimeoutRef.current = setTimeout(() => {
            setFlipStates({
              days: false,
              hours: false,
              minutes: false,
              seconds: false,
            });
          }, 600);
        }

        return updated;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
      if (flipTimeoutRef.current) clearTimeout(flipTimeoutRef.current);
    };
  }, []);

  const statisticsData = [
    {
      id: 1,
      key: "days",
      number: timeLeft.days.toString().padStart(2, "0"),
      prevNumber: prevTimeLeft.days.toString().padStart(2, "0"),
      label: "أيام",
    },
    {
      id: 2,
      key: "hours",
      number: timeLeft.hours.toString().padStart(2, "0"),
      prevNumber: prevTimeLeft.hours.toString().padStart(2, "0"),
      label: "ساعات",
    },
    {
      id: 3,
      key: "minutes",
      number: timeLeft.minutes.toString().padStart(2, "0"),
      prevNumber: prevTimeLeft.minutes.toString().padStart(2, "0"),
      label: "دقائق",
    },
    {
      id: 4,
      key: "seconds",
      number: timeLeft.seconds.toString().padStart(2, "0"),
      prevNumber: prevTimeLeft.seconds.toString().padStart(2, "0"),
      label: "ثواني",
    },
  ];

  return (
    <section id="home" className="py-6 sm:py-10" dir="rtl" data-aos="fade-up">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 p-4 sm:p-10">
        <style jsx>{`
          .flip-card {
            perspective: 400px;
          }

          @keyframes flipUp {
            0% {
              transform: rotateX(0deg);
            }
            50% {
              transform: rotateX(90deg);
            }
            100% {
              transform: rotateX(0deg);
            }
          }

          @keyframes flipTop {
            0% {
              transform: rotateX(0deg);
            }
            50% {
              transform: rotateX(-90deg);
            }
            100% {
              transform: rotateX(0deg);
            }
          }

          .flip-animation {
            animation: flipUp 0.6s ease-in-out;
            transform-origin: bottom;
          }
        `}</style>
        <div className="text-center">
          <div
            className="inline-flex items-center gap-2 bg-[#3D4D9C33] rounded-full px-4 sm:px-6 py-2 sm:py-3 mb-6 sm:mb-12"
            data-aos="fade-down"
          >
            <BookmarkIcon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
            <span className="text-primary font-medium text-xs sm:text-sm">
              منصة تعليمية إسلامية متطورة
            </span>
          </div>

          <div className="mb-6 sm:mb-8" data-aos="fade-up" data-aos-delay="100">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 flex items-end justify-center gap-2 sm:gap-4">
              <span className="text-[#374151] font-bold">منصة</span>
              <div className="flex flex-col items-center text-primary relative">
                <svg
                  className="absolute -top-3 -left-4 sm:-top-4 sm:-left-6 w-5 h-5 sm:w-8 sm:h-7"
                  width="40"
                  height="34"
                  viewBox="0 0 51 43"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M24.8212 21.6974C24.5925 21.506 24.3978 21.363 24.228 21.1953C22.5079 19.507 21.2761 17.5742 20.2323 15.5562C20.1109 15.3194 20.0231 15.0561 20.015 14.8085C20.0102 14.6749 20.1566 14.4873 20.3063 14.4137C20.42 14.3592 20.6791 14.41 20.7888 14.4909C21.0002 14.6423 21.1914 14.8334 21.3354 15.038C22.289 16.3856 23.2338 17.7351 24.1666 19.0909C24.5139 19.5988 24.846 20.1177 25.1813 20.632C25.296 20.8029 25.3987 20.9801 25.487 21.1562C25.5911 21.3529 25.5843 21.568 25.3546 21.6695C25.2025 21.7356 25.0663 21.8223 24.8212 21.6974Z"
                    fill="#333333"
                  />
                  <path
                    d="M37.6756 19.4055C37.4764 19.6037 37.2627 19.8445 37.0219 20.059C36.0685 20.9033 35.1152 21.7475 34.1539 22.5815C33.9445 22.7621 33.6937 22.9153 33.4391 23.0416C33.1004 23.2124 32.8109 23.1835 32.5892 23.0144C32.3676 22.8452 32.3275 22.6 32.5249 22.3072C32.6578 22.1064 32.8115 21.8975 32.9993 21.7371C34.2444 20.6919 35.5007 19.6523 36.7593 18.6201C36.9005 18.5047 37.0783 18.4017 37.2638 18.3526C37.7235 18.2247 38.0944 18.5261 37.9619 18.9207C37.9075 19.0741 37.7845 19.2174 37.6756 19.4055Z"
                    fill="#333333"
                  />
                  <path
                    d="M13.6923 24.7312C13.4434 24.5794 13.2138 24.4 12.9962 24.2142C12.8033 24.0472 12.7319 23.836 12.8546 23.6175C12.9602 23.434 13.304 23.3531 13.6018 23.4674C14.0007 23.6208 14.402 23.7816 14.7656 23.9855C15.8617 24.6003 16.9505 25.2363 18.0306 25.8741C18.3877 26.0873 18.7319 26.3189 19.0696 26.5597C19.1848 26.6434 19.2928 26.7483 19.3512 26.8593C19.5225 27.1651 19.2941 27.4484 18.9072 27.4074C18.6895 27.3838 18.4585 27.3036 18.2691 27.2071C17.6292 26.9122 14.575 25.2622 13.6923 24.7312Z"
                    fill="#333333"
                  />
                </svg>
                <span className="font-bold underline decoration-secondary decoration-4 sm:decoration-6 underline-offset-4 sm:underline-offset-5 relative">
                  حرفان
                </span>
              </div>
            </h1>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl text-[#374151] font-bold">
              لتعلم العربية و القرآن الكريم
            </h2>
          </div>

          <p
            className="text-base sm:text-lg md:text-xl text-gray-500 max-w-3xl mx-auto mb-8 sm:mb-12 leading-relaxed px-2"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            تعليم مبسط وتفاعلي، أنشطة حية ومحفزة، تواصل مباشر مع المعلمين، وتطور
            مستمر
            <br />
            في بيئة إسلامية آمنة.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-12 sm:mb-20 px-4 sm:px-0"
            data-aos="zoom-in"
            data-aos-delay="300"
          >
            <button className="w-full sm:w-auto bg-primary text-white font-medium px-6 py-3 rounded-full flex items-center justify-center gap-2 text-sm sm:text-base">
              <BookOpenIcon className="w-5 h-5" />
              ابدأ رحلتك التعليمية
            </button>
            <button className="w-full sm:w-auto border-2 border-primary text-primary font-medium px-6 py-3 rounded-full flex items-center justify-center gap-2 text-sm sm:text-base">
              <Bars3Icon className="w-5 h-5" />
              تصفح الخطط و الاسعار
            </button>
          </div>

          {/* Countdown Section */}
          <div className="mb-6 sm:mb-8">
            <p className="text-gray-600 mb-4 sm:mb-6 text-base sm:text-xl md:text-2xl">
              رحلتك نحو العلم تبدأ قريباً...
            </p>
            <div className="flex justify-center items-center gap-3 sm:gap-5 md:gap-8 max-w-3xl mx-auto mb-4">
              {statisticsData.map((stat, i) => (
                <div
                  key={stat.id}
                  className="text-center"
                  data-aos="fade-up"
                  data-aos-delay={400 + i * 100}
                >
                  {/* Flip Card Container */}
                  <div className="relative">
                    {/* Main Card */}
                    <div className="relative w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32">
                      {/* Card Background with Notches */}
                      <div
                        className="absolute inset-0 bg-primary shadow-xl"
                        style={{
                          borderRadius: "10px",
                        }}
                      ></div>

                      {/* Left Notch */}
                      <div className="absolute left-0 top-1/2 w-2 h-4 sm:w-3 sm:h-6 bg-white transform -translate-y-1/2 -translate-x-1 sm:-translate-x-1.5 rounded-3xl"></div>

                      {/* Right Notch */}
                      <div className="absolute right-0 top-1/2 w-2 h-4 sm:w-3 sm:h-6 bg-white transform -translate-y-1/2 translate-x-1 sm:translate-x-1.5 rounded-3xl"></div>

                      {/* Content Container */}
                      <div
                        className="relative w-full h-full text-white flex flex-col overflow-hidden"
                        style={{
                          borderRadius: "10px",
                        }}
                      >
                        {/* Top Half with Flip Animation */}
                        <div className="relative h-full overflow-hidden">
                          <div
                            className={`absolute inset-0 bg-primary flex items-center justify-center ${
                              flipStates[stat.key] ? "flip-animation" : ""
                            }`}
                            style={{
                              borderRadius: "10px",
                            }}
                          >
                            <div className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-bold">
                              {flipStates[stat.key]
                                ? stat.prevNumber
                                : stat.number}
                            </div>
                          </div>

                          {/* Middle Line */}
                          <div className="absolute top-1/2 left-1 right-1 sm:left-2 sm:right-2 h-0.5 sm:h-1 transform -translate-y-1/2 z-10 bg-[#2B3C8E]"></div>

                          {/* Flipping number overlay */}
                          {flipStates[stat.key] && (
                            <div
                              className="absolute inset-0 bg-primary flex items-center justify-center"
                              style={{
                                borderRadius: "10px",
                                animation: "flipTop 0.6s ease-in-out",
                                animationDelay: "0.3s",
                                animationFillMode: "forwards",
                              }}
                            >
                              <div className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-bold">
                                {stat.number}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Label */}
                  <div className="text-gray-600 font-light text-sm sm:text-lg md:text-xl lg:text-2xl mt-2 sm:mt-4">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-gray-500 text-sm sm:text-lg md:text-xl lg:text-2xl font-medium">
              نعدّ الثواني لانطلاق منصّتنا التعليمية!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

