/**
 * Timeline Page - Interactive Video & Scroll Animations
 * Handles video autoplay/pause and GSAP scroll-triggered animations
 */

(function() {
    'use strict';

    // ============================================
    // Configuration
    // ============================================

    const CONFIG = {
        videoThreshold: 0.5, // 50% of video must be visible to play
        animationDelay: 0.2,
        lazyLoadOffset: '200px', // Start loading videos 200px before viewport
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    };

    // ============================================
    // Video Autoplay/Pause Controller
    // ============================================

    class VideoController {
        constructor() {
            this.videos = document.querySelectorAll('.timeline-video');
            this.observers = new Map();
            this.init();
        }

        init() {
            if (!this.videos.length) return;

            // Set up intersection observer for each video
            this.videos.forEach(video => {
                this.setupVideo(video);
                this.observeVideo(video);
            });

            // Preload first video
            if (this.videos[0]) {
                this.preloadVideo(this.videos[0]);
            }
        }

        setupVideo(video) {
            // Add loading class to container
            const container = video.closest('.video-container');
            if (container) {
                container.classList.add('loading');
            }

            // Remove loading class when video can play
            video.addEventListener('canplay', () => {
                if (container) {
                    container.classList.remove('loading');
                }
            }, { once: true });

            // Error handling
            video.addEventListener('error', (e) => {
                console.warn('Video failed to load:', video.src, e);
                if (container) {
                    container.classList.remove('loading');
                }
            });
        }

        preloadVideo(video) {
            if (video.readyState < 2) { // HAVE_CURRENT_DATA
                video.load();
            }
        }

        observeVideo(video) {
            const options = {
                threshold: CONFIG.videoThreshold,
                rootMargin: CONFIG.lazyLoadOffset
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        // Video is visible - play it
                        this.playVideo(entry.target);

                        // Preload next video
                        const nextVideo = this.getNextVideo(entry.target);
                        if (nextVideo) {
                            this.preloadVideo(nextVideo);
                        }
                    } else {
                        // Video is not visible - pause it
                        this.pauseVideo(entry.target);
                    }
                });
            }, options);

            observer.observe(video);
            this.observers.set(video, observer);
        }

        playVideo(video) {
            const playPromise = video.play();

            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    // Auto-play was prevented (common on mobile)
                    console.log('Video play prevented:', error);
                });
            }
        }

        pauseVideo(video) {
            if (!video.paused) {
                video.pause();
            }
        }

        getNextVideo(currentVideo) {
            const currentIndex = Array.from(this.videos).indexOf(currentVideo);
            return this.videos[currentIndex + 1] || null;
        }

        destroy() {
            this.observers.forEach(observer => observer.disconnect());
            this.observers.clear();
        }
    }

    // ============================================
    // GSAP Scroll Animations
    // ============================================

    class ScrollAnimations {
        constructor() {
            this.sections = document.querySelectorAll('.timeline-section');
            this.init();
        }

        init() {
            if (!this.sections.length || CONFIG.reducedMotion) return;

            // Register GSAP plugins
            gsap.registerPlugin(ScrollTrigger);

            this.animateSections();
            this.animateTimeline();
        }

        animateSections() {
            this.sections.forEach((section, index) => {
                const isMobile = window.innerWidth < 1024;

                if (isMobile) {
                    this.animateMobileSection(section, index);
                } else {
                    this.animateDesktopSection(section, index);
                }
            });
        }

        animateMobileSection(section, index) {
            const videoContainer = section.querySelector('.video-container');
            const dataCard = section.querySelector('.data-card');
            const textContent = section.querySelector('.text-content');

            // Video fade in
            if (videoContainer) {
                gsap.from(videoContainer, {
                    opacity: 0,
                    duration: 0.8,
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 70%',
                        end: 'top 30%',
                        toggleActions: 'play none none reverse'
                    }
                });
            }

            // Data card slide up
            if (dataCard) {
                gsap.from(dataCard, {
                    opacity: 0,
                    y: 30,
                    duration: 0.6,
                    delay: CONFIG.animationDelay,
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 70%',
                        end: 'top 30%',
                        toggleActions: 'play none none reverse'
                    }
                });
            }

            // Text content fade in
            if (textContent) {
                gsap.from(textContent, {
                    opacity: 0,
                    duration: 0.6,
                    delay: CONFIG.animationDelay * 2,
                    scrollTrigger: {
                        trigger: textContent,
                        start: 'top 80%',
                        end: 'top 50%',
                        toggleActions: 'play none none reverse'
                    }
                });
            }

            // Animate data visualizations
            this.animateDataVisualizations(section);
        }

        animateDesktopSection(section, index) {
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: 'top 70%',
                    end: 'top 30%',
                    toggleActions: 'play none none reverse'
                }
            });

            const timelineDot = section.querySelector('.timeline-dot');
            const textContent = section.querySelector('.text-content');
            const mediaContent = section.querySelector('.media-content');
            const dataCard = section.querySelector('.data-card');

            // Timeline dot scale in
            if (timelineDot) {
                timeline.from(timelineDot, {
                    scale: 0,
                    duration: 0.4
                }, 0);
            }

            // Text slides from left
            if (textContent) {
                timeline.from(textContent, {
                    opacity: 0,
                    x: -30,
                    duration: 0.6
                }, CONFIG.animationDelay);
            }

            // Media slides from right
            if (mediaContent) {
                timeline.from(mediaContent, {
                    opacity: 0,
                    x: 30,
                    duration: 0.6
                }, CONFIG.animationDelay);
            }

            // Data card subtle entrance
            if (dataCard) {
                timeline.from(dataCard, {
                    opacity: 0,
                    y: 20,
                    duration: 0.5
                }, CONFIG.animationDelay * 2);
            }

            // Animate data visualizations
            this.animateDataVisualizations(section);
        }

        animateDataVisualizations(section) {
            // Animate circular gauge progress
            const gaugeProgress = section.querySelector('.gauge-progress');
            if (gaugeProgress) {
                const currentOffset = gaugeProgress.getAttribute('stroke-dashoffset');
                gsap.from(gaugeProgress, {
                    strokeDashoffset: 408.41, // Full circle
                    duration: 1.5,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 60%',
                        toggleActions: 'play none none reverse'
                    }
                });
            }

            // Animate progress bars
            const progressFill = section.querySelector('.progress-fill');
            if (progressFill) {
                const targetWidth = progressFill.style.width;
                gsap.from(progressFill, {
                    width: '0%',
                    duration: 1.2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 60%',
                        toggleActions: 'play none none reverse'
                    }
                });
            }

            // Animate sleep stage bars
            const stageBars = section.querySelectorAll('.stage-bar');
            if (stageBars.length) {
                stageBars.forEach((bar, index) => {
                    const targetWidth = bar.style.width;
                    gsap.from(bar, {
                        width: '0%',
                        duration: 1,
                        delay: index * 0.1,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 60%',
                            toggleActions: 'play none none reverse'
                        }
                    });
                });
            }

            // Animate chart line
            const chartLine = section.querySelector('.mini-chart polyline');
            if (chartLine) {
                const length = chartLine.getTotalLength();
                gsap.set(chartLine, {
                    strokeDasharray: length,
                    strokeDashoffset: length
                });
                gsap.to(chartLine, {
                    strokeDashoffset: 0,
                    duration: 1.5,
                    ease: 'power2.inOut',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 60%',
                        toggleActions: 'play none none reverse'
                    }
                });
            }

            // Animate numbers counting up
            const gaugeNumber = section.querySelector('.gauge-number');
            if (gaugeNumber) {
                const targetNumber = parseInt(gaugeNumber.textContent);
                gsap.from({ value: 0 }, {
                    value: targetNumber,
                    duration: 1.5,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 60%',
                        toggleActions: 'play none none reverse'
                    },
                    onUpdate: function() {
                        gaugeNumber.textContent = Math.round(this.targets()[0].value);
                    }
                });
            }
        }

        animateTimeline() {
            const timelineLine = document.querySelector('.timeline-line');
            if (!timelineLine || window.innerWidth < 1024) return;

            // Animate timeline line growing from top to bottom
            gsap.from(timelineLine, {
                scaleY: 0,
                transformOrigin: 'top center',
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.timeline-container',
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            });
        }
    }

    // ============================================
    // Responsive Handler
    // ============================================

    class ResponsiveHandler {
        constructor() {
            this.currentWidth = window.innerWidth;
            this.breakpoint = 1024;
            this.init();
        }

        init() {
            window.addEventListener('resize', this.debounce(() => {
                const newWidth = window.innerWidth;

                // Check if crossed breakpoint
                if ((this.currentWidth < this.breakpoint && newWidth >= this.breakpoint) ||
                    (this.currentWidth >= this.breakpoint && newWidth < this.breakpoint)) {
                    this.handleBreakpointChange();
                }

                this.currentWidth = newWidth;
            }, 250));
        }

        handleBreakpointChange() {
            // Refresh ScrollTrigger on breakpoint change
            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.refresh();
            }
        }

        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        }
    }

    // ============================================
    // Performance Monitor
    // ============================================

    class PerformanceMonitor {
        constructor() {
            this.init();
        }

        init() {
            // Log performance metrics
            if (window.performance && window.performance.timing) {
                window.addEventListener('load', () => {
                    const perfData = window.performance.timing;
                    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                    console.log(`Page Load Time: ${pageLoadTime}ms`);
                });
            }

            // Monitor FPS (for debugging)
            if (process.env.NODE_ENV === 'development') {
                this.monitorFPS();
            }
        }

        monitorFPS() {
            let lastTime = performance.now();
            let frames = 0;

            const measureFPS = () => {
                frames++;
                const currentTime = performance.now();

                if (currentTime >= lastTime + 1000) {
                    const fps = Math.round((frames * 1000) / (currentTime - lastTime));
                    console.log(`FPS: ${fps}`);
                    frames = 0;
                    lastTime = currentTime;
                }

                requestAnimationFrame(measureFPS);
            };

            // measureFPS(); // Uncomment for FPS monitoring
        }
    }

    // ============================================
    // Initialize Everything
    // ============================================

    function init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initializeApp);
        } else {
            initializeApp();
        }
    }

    function initializeApp() {
        // Initialize all controllers
        const videoController = new VideoController();
        const scrollAnimations = new ScrollAnimations();
        const responsiveHandler = new ResponsiveHandler();
        const performanceMonitor = new PerformanceMonitor();

        // Make globally accessible for debugging
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            window.timelineDebug = {
                videoController,
                scrollAnimations,
                responsiveHandler,
                config: CONFIG,
                refreshAnimations: () => {
                    if (typeof ScrollTrigger !== 'undefined') {
                        ScrollTrigger.refresh();
                    }
                }
            };
        }

        // Log initialization
        console.log('Timeline page initialized successfully');
    }

    // Start the app
    init();

})();
