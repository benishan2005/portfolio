// Skill Card Animation
document.querySelectorAll('.skill-card').forEach(card => {
  const percent = card.getAttribute('data-percentage');
  const color = card.getAttribute('data-color');
  const progressCircle = card.querySelector('.progress');
  const numberDisplay = card.querySelector('.number h2');

  const radius = 60;
  const circumference = 2 * Math.PI * radius;

  progressCircle.style.stroke = color;
  progressCircle.style.strokeDasharray = circumference;
  progressCircle.style.strokeDashoffset = circumference;

  let current = 0;
  const speed = 20;

  function animate() {
    if (current <= percent) {
      numberDisplay.innerHTML = `${current}<span>%</span>`;
      const progressOffset = circumference - (current / 100) * circumference;
      progressCircle.style.strokeDashoffset = progressOffset;
      current++;
      setTimeout(animate, speed);
    }
  }

  animate();
});

// Mobile Navigation Toggle
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x'); // Change icon to 'X' on click
    navbar.classList.toggle('active'); // Toggle 'active' class on navbar
});

// Scroll sections active link
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150; // Adjusted offset for section active state
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    // Sticky header
    let header = document.querySelector('.header');
    header.classList.toggle('sticky', window.scrollY > 100);

    // Remove toggle icon and navbar when click navbar link (scroll)
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};


// Contact Form Submission and Custom Message Modal
const form = document.querySelector(".contact-form");
const nameInput = form.querySelector("input[placeholder='Full Name']");
const emailInput = form.querySelector("input[placeholder='Email Address']");
const messageInput = form.querySelector("textarea");
const modal = document.getElementById("messageModal");
const modalMessage = document.getElementById("modalMessage");
const closeButton = document.querySelector(".close-button");

// Function to show custom message modal
function showMessageModal(message) {
    modalMessage.textContent = message;
    modal.style.display = "flex"; // Use flex to center the modal content
}

// Function to close custom message modal
closeButton.addEventListener('click', () => {
    modal.style.display = "none";
});

// Close modal when clicking outside of it
window.addEventListener('click', (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Basic validation
    const name = nameInput.value.trim();
    const email = email.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
      showMessageModal("Please fill out all required fields (Name, Email, and Message).");
      return;
    }

    // Email pattern check
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      showMessageModal("Please enter a valid email address.");
      return;
    }

    // Show success message
    showMessageModal(`Thank you, ${name}! Your message has been sent.`);

    // Clear the form
    form.reset();
});

  function showSidebar() {
      const sidebar = document.querySelector('.sidebar');
      sidebar.classList.add('show');
    }

    function hideSidebar() {
      const sidebar = document.querySelector('.sidebar');
      sidebar.classList.remove('show');
    }


    // --- Inspection Blocking Code ---

    // Function to show the "Action Disabled" popup
    function showPopup() {
      const popup = document.getElementById("popup");
      if (popup) {
        popup.classList.add("show");

        // Hide the popup after 3 seconds
        setTimeout(() => {
          popup.classList.remove("show");
        }, 3000);
      }
    }

    // Listener for keyboard shortcuts
    document.addEventListener("keydown", function (event) {
      const key = event.key;

      if (
        (event.keyCode >= 112 && event.keyCode <= 123) || // F1-F12
        (event.ctrlKey && event.shiftKey && ['I', 'J', 'C'].includes(key.toUpperCase())) || // DevTools (Ctrl+Shift+I/J/C)
        (event.ctrlKey && key.toUpperCase() === 'U') // View Source (Ctrl+U)
      ) {
        event.preventDefault(); // Prevent the default action (like opening dev tools)
        showPopup(); // Show the warning
      }
    });

    // Listener for mouse wheel zoom
    document.addEventListener("wheel", function (event) {
      if (event.ctrlKey) {
        event.preventDefault();
        showPopup();
      }
    }, { passive: false });

    // Listener for right-click (context menu)
    document.addEventListener("contextmenu", function (event) {
      event.preventDefault();
      showPopup();
    });
    const canvas = document.getElementById("spiderWebCanvas");
 const ctx = canvas.getContext("2d");

 // Set the canvas size to match the window
 canvas.width = window.innerWidth;
 canvas.height = window.innerHeight;

 let mouse = {
   x: undefined,
   y: undefined,
   active: false,
 };

 const particles = [];
 let animationFrameId; // To store the ID for canceling the animation loop
 const repulseDistance = 150; // The distance at which particles will be repulsed

 // Constants for the animation
 const particleCount = 80;
 const maxRadius = 5;
 const minRadius = 1;
 const connectionDistance = 100;

 // The web now has a default color as requested
 const defaultParticleColor = "#00ffee";
 let particleColor = defaultParticleColor;
 const hoverColor = "#ffffff";

 // Listen for mouse movement to update the mouse object
 window.addEventListener("mousemove", (event) => {
   mouse.x = event.clientX;
   mouse.y = event.clientY;
   mouse.active = true;
 });

 // Listen for mouse entering the canvas to change color to white
 canvas.addEventListener("mouseenter", () => {
   particleColor = hoverColor;
 });

 // Listen for mouse leaving the window to deactivate the mouse and revert color to green
 canvas.addEventListener("mouseleave", () => {
   mouse.active = false;
   particleColor = defaultParticleColor;
 });

 // Add a touchstart event listener for mobile devices to change color to white
 canvas.addEventListener("touchstart", (event) => {
   if (event.touches.length > 0) {
     mouse.x = event.touches[0].clientX;
     mouse.y = event.touches[0].clientY;
     mouse.active = true;
     particleColor = hoverColor;
   }
 });

 // Add a touchmove event listener for mobile devices
 canvas.addEventListener("touchmove", (event) => {
   if (event.touches.length > 0) {
     mouse.x = event.touches[0].clientX;
     mouse.y = event.touches[0].clientY;
     mouse.active = true;
   }
 });

 // Add a touchend event listener to deactivate the mouse after touching and revert color to green
 canvas.addEventListener("touchend", () => {
   mouse.active = false;
   particleColor = defaultParticleColor;
 });

 // Handle window resizing
 window.addEventListener("resize", () => {
   canvas.width = window.innerWidth;
   canvas.height = window.innerHeight;
   // Re-initialize particles to fit the new dimensions
   init();
 });

 // The Particle class
 class Particle {
   constructor(x, y, dx, dy, radius, color) {
     this.x = x;
     this.y = y;
     this.dx = dx;
     this.dy = dy;
     this.radius = radius;
     this.minRadius = radius;
     this.color = color;
     this.lastInteractionTime = Date.now();
   }

   // Method to draw the particle
   draw() {
     ctx.beginPath();
     ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
     ctx.fillStyle = this.color;
     ctx.fill();
   }

   // Method to update the particle's position and handle interaction
   update() {
     // Bounce off walls
     if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
       this.dx = -this.dx;
     }
     if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
       this.dy = -this.dy;
     }

     this.x += this.dx;
     this.y += this.dy;

     // Repulse particles from the mouse/touch
     if (mouse.active) {
       const distanceX = mouse.x - this.x;
       const distanceY = mouse.y - this.y;
       const distance = Math.sqrt(
         distanceX * distanceX + distanceY * distanceY
       );

       if (distance < repulseDistance) {
         const angle = Math.atan2(distanceY, distanceX);
         const force = (repulseDistance - distance) / repulseDistance;
         this.x -= Math.cos(angle) * force * 5;
         this.y -= Math.sin(angle) * force * 5;

         // Grow the particle as it is being repulsed
         if (this.radius < maxRadius) {
           this.radius += 0.5;
           this.lastInteractionTime = Date.now();
         }
       } else if (this.radius > this.minRadius) {
         // Shrink the particle back after a delay
         const timeElapsed = Date.now() - this.lastInteractionTime;
         const shrinkDelay = 2000; // 2 seconds

         if (timeElapsed > shrinkDelay) {
           this.radius -= 0.1;
         }
       }
     } else if (this.radius > this.minRadius) {
       // Shrink the particle back after a delay
       const timeElapsed = Date.now() - this.lastInteractionTime;
       const shrinkDelay = 2000; // 2 seconds

       if (timeElapsed > shrinkDelay) {
         this.radius -= 0.1;
       }
     }

     this.draw();
   }
 }

 // Function to connect nearby particles with lines
 function connect() {
   for (let a = 0; a < particles.length; a++) {
     for (let b = a; b < particles.length; b++) {
       const dx = particles[a].x - particles[b].x;
       const dy = particles[a].y - particles[b].y;
       const distance = Math.sqrt(dx * dx + dy * dy);

       // Draw a line if particles are within the connection distance
       if (distance < connectionDistance) {
         ctx.beginPath();
         ctx.moveTo(particles[a].x, particles[a].y);
         ctx.lineTo(particles[b].x, particles[b].y);
         // The line opacity fades with distance and uses the current particle color
         ctx.strokeStyle = `rgba(${parseInt(
           particleColor.substring(1, 3),
           16
         )}, ${parseInt(particleColor.substring(3, 5), 16)}, ${parseInt(
           particleColor.substring(5, 7),
           16
         )}, ${1 - distance / connectionDistance})`;
         ctx.lineWidth = 1;
         ctx.stroke();
       }
     }
   }
 }

 // Initialize the particles
 function init() {
   particles.length = 0; // Clear the array
   for (let i = 0; i < particleCount; i++) {
     const radius = Math.random() * 2 + minRadius;
     const x = Math.random() * (canvas.width - radius * 2) + radius;
     const y = Math.random() * (canvas.height - radius * 2) + radius;
     const dx = (Math.random() - 0.5) * 0.2; // Adjusted for slower movement
     const dy = (Math.random() - 0.5) * 0.2; // Adjusted for slower movement
     particles.push(new Particle(x, y, dx, dy, radius, particleColor));
   }
 }

 // Main animation loop
 function animate() {
   ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas
   connect(); // Draw the lines first
   for (let i = 0; i < particles.length; i++) {
     particles[i].color = particleColor; // Update particle color in the loop
     particles[i].update(); // Update and draw the particles
   }

   // Continue the animation loop
   animationFrameId = requestAnimationFrame(animate);
 }

 // Start the animation
 init();
 animate();
 

