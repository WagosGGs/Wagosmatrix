// Matrix Background - Holographic Particle Network
// Optimized for performance across all devices

(function() {
    const canvas = document.getElementById('matrix-bg');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    
    // Configuration
    const config = {
        particleColor: '#00e5ff',
        particleOpacity: 0.8,
        lineOpacity: 0.6,
        connectionDistance: 150,
        desktopParticleCount: 50,
        mobileParticleCount: 25,
        maxParticleRadius: 2,
        minParticleRadius: 1,
        maxVelocity: 0.5,
        minVelocity: 0.2
    };
    
    // Responsive particle count
    function getParticleCount() {
        return window.innerWidth < 768 ? config.mobileParticleCount : config.desktopParticleCount;
    }
    
    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    // Create single particle
    function createParticle() {
        const velocityRange = config.maxVelocity - config.minVelocity;
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * velocityRange + config.minVelocity,
            vy: (Math.random() - 0.5) * velocityRange + config.minVelocity,
            radius: Math.random() * (config.maxParticleRadius - config.minParticleRadius) + config.minParticleRadius
        };
    }
    
    // Initialize particles
    function initParticles() {
        particles = [];
        const count = getParticleCount();
        for (let i = 0; i < count; i++) {
            particles.push(createParticle());
        }
    }
    
    // Update particle position
    function updateParticle(particle) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) {
            particle.vx *= -1;
            particle.x = Math.max(0, Math.min(canvas.width, particle.x));
        }
        if (particle.y < 0 || particle.y > canvas.height) {
            particle.vy *= -1;
            particle.y = Math.max(0, Math.min(canvas.height, particle.y));
        }
    }
    
    // Draw single particle
    function drawParticle(particle) {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = config.particleColor;
        ctx.globalAlpha = config.particleOpacity;
        ctx.fill();
    }
    
    // Draw connection line between particles
    function drawConnection(particle1, particle2, distance) {
        const opacity = config.lineOpacity * (1 - distance / config.connectionDistance);
        if (opacity <= 0) return;
        
        ctx.beginPath();
        ctx.moveTo(particle1.x, particle1.y);
        ctx.lineTo(particle2.x, particle2.y);
        ctx.strokeStyle = config.particleColor;
        ctx.globalAlpha = opacity;
        ctx.lineWidth = 0.5;
        ctx.stroke();
    }
    
    // Calculate distance between particles
    function getDistance(p1, p2) {
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        return Math.sqrt(dx * dx + dy * dy);
    }
    
    // Main animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw particles
        for (let i = 0; i < particles.length; i++) {
            const particle = particles[i];
            updateParticle(particle);
            drawParticle(particle);
            
            // Draw connections
            for (let j = i + 1; j < particles.length; j++) {
                const otherParticle = particles[j];
                const distance = getDistance(particle, otherParticle);
                
                if (distance < config.connectionDistance) {
                    drawConnection(particle, otherParticle, distance);
                }
            }
        }
        
        ctx.globalAlpha = 1;
        animationId = requestAnimationFrame(animate);
    }
    
    // Handle window resize
    function handleResize() {
        resizeCanvas();
        
        // Adjust particle count if needed
        const targetCount = getParticleCount();
        if (particles.length !== targetCount) {
            if (particles.length < targetCount) {
                // Add particles
                while (particles.length < targetCount) {
                    particles.push(createParticle());
                }
            } else {
                // Remove particles
                particles.splice(targetCount);
            }
        }
    }
    
    // Initialize
    function init() {
        resizeCanvas();
        initParticles();
        animate();
        
        // Event listeners
        window.addEventListener('resize', handleResize);
        
        // Pause animation when tab is not visible (performance)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                cancelAnimationFrame(animationId);
            } else {
                animate();
            }
        });
    }
    
    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Cleanup function (optional, for SPA navigation)
    window.matrixBgCleanup = function() {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('visibilitychange', animate);
    };
})();