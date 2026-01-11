// Video Slider Functionality
document.addEventListener('DOMContentLoaded', function() {
    const sliderContainer = document.querySelector('.slider-container');
    const sliderVideos = document.querySelectorAll('.slider-video');
    const prevBtn = document.querySelector('.slider-arrow.prev');
    const nextBtn = document.querySelector('.slider-arrow.next');
    
    if (!sliderContainer || !sliderVideos.length) return;
    
    let currentSlide = 0;
    const totalSlides = sliderVideos.length;
    let autoplayInterval;
    
    // Initialize the slider
    function initSlider() {
        // Show first video and hide others
        sliderVideos.forEach((video, index) => {
            if (index === 0) {
                video.classList.add('active');
                playVideo(video);
            } else {
                video.classList.remove('active');
                pauseVideo(video);
            }
        });
        
        // Start autoplay
        startAutoplay();
        
        // Add event listeners for manual navigation
        if (prevBtn) {
            prevBtn.addEventListener('click', goToPrevSlide);
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', goToNextSlide);
        }
        
        // Pause autoplay when hovering over slider
        sliderContainer.addEventListener('mouseenter', pauseAutoplay);
        sliderContainer.addEventListener('mouseleave', startAutoplay);
        
        // Handle touch events for mobile
        let touchStartX = 0;
        let touchEndX = 0;
        
        sliderContainer.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
            pauseAutoplay();
        }, { passive: true });
        
        sliderContainer.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
            startAutoplay();
        }, { passive: true });
        
        // Handle keyboard navigation
        document.addEventListener('keydown', handleKeyDown);
    }
    
    // Handle swipe gestures
    function handleSwipe() {
        const swipeThreshold = 50; // Minimum distance to consider it a swipe
        const difference = touchStartX - touchEndX;
        
        if (Math.abs(difference) > swipeThreshold) {
            if (difference > 0) {
                // Swipe left - go to next slide
                goToNextSlide();
            } else {
                // Swipe right - go to previous slide
                goToPrevSlide();
            }
        }
    }
    
    // Handle keyboard navigation
    function handleKeyDown(e) {
        if (e.key === 'ArrowLeft') {
            goToPrevSlide();
        } else if (e.key === 'ArrowRight') {
            goToNextSlide();
        } else if (e.key === ' ') {
            // Toggle play/pause with spacebar
            const currentVideo = sliderVideos[currentSlide];
            if (currentVideo.paused) {
                playVideo(currentVideo);
            } else {
                pauseVideo(currentVideo);
            }
        }
    }
    
    // Go to a specific slide
    function goToSlide(index) {
        // Wrap around if we go past the last slide or before the first
        if (index >= totalSlides) {
            index = 0;
        } else if (index < 0) {
            index = totalSlides - 1;
        }
        
        // Update current slide
        currentSlide = index;
        
        // Update active class on videos
        sliderVideos.forEach((video, i) => {
            if (i === currentSlide) {
                video.classList.add('active');
                playVideo(video);
            } else {
                video.classList.remove('active');
                pauseVideo(video);
            }
        });
        
        // Reset autoplay timer
        resetAutoplay();
    }
    
    // Go to next slide
    function goToNextSlide() {
        goToSlide(currentSlide + 1);
    }
    
    // Go to previous slide
    function goToPrevSlide() {
        goToSlide(currentSlide - 1);
    }
    
    // Play video with error handling
    function playVideo(video) {
        if (!video) return;
        
        const playPromise = video.play();
        
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.error('Error playing video:', error);
                // If autoplay was prevented, show play button
                video.controls = true;
            });
        }
    }
    
    // Pause video
    function pauseVideo(video) {
        if (!video) return;
        
        video.pause();
        video.controls = false;
    }
    
    // Start autoplay
    function startAutoplay() {
        if (autoplayInterval) return;
        
        autoplayInterval = setInterval(() => {
            goToNextSlide();
        }, 8000); // Change slide every 8 seconds
    }
    
    // Pause autoplay
    function pauseAutoplay() {
        if (autoplayInterval) {
            clearInterval(autoplayInterval);
            autoplayInterval = null;
        }
    }
    
    // Reset autoplay timer
    function resetAutoplay() {
        pauseAutoplay();
        startAutoplay();
    }
    
    // Handle video end event
    sliderVideos.forEach(video => {
        video.addEventListener('ended', () => {
            // When a video ends, go to the next slide
            goToNextSlide();
        });
        
        // Preload videos for better performance
        video.preload = 'auto';
    });
    
    // Initialize the slider
    initSlider();
    
    // Handle browser tab visibility changes
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            pauseAutoplay();
            const currentVideo = sliderVideos[currentSlide];
            if (currentVideo) {
                pauseVideo(currentVideo);
            }
        } else {
            const currentVideo = sliderVideos[currentSlide];
            if (currentVideo) {
                playVideo(currentVideo);
            }
            startAutoplay();
        }
    });
});
