// ============================================================
// script.js — All JavaScript for Impa Michelle's Portfolio
// ============================================================


// ============================================================
// 1. MOBILE HAMBURGER MENU
//    Opens and closes the nav links on small screens
// ============================================================

const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

// Toggle the menu open/closed when hamburger is clicked
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close the menu automatically when any nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});


// ============================================================
// 2. SCROLL REVEAL ANIMATION
//    Elements with class "reveal" fade in when you scroll to them
// ============================================================

const reveals = document.querySelectorAll('.reveal');

// IntersectionObserver watches when elements enter the viewport
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {

      // Small stagger delay so cards animate one after the other
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);

      // Stop watching the element once it has been revealed
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1  // Trigger when 10% of the element is visible
});

// Start observing every .reveal element on the page
reveals.forEach(el => observer.observe(el));


// ============================================================
// 3. CONTACT SEND BUTTON
//    Sends form data to the backend endpoint
// ============================================================

const sendBtn = document.getElementById('sendBtn');
const nameInput = document.getElementById('contactName');
const emailInput = document.getElementById('contactEmail');
const messageInput = document.getElementById('contactMessage');

sendBtn.addEventListener('click', async function () {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  if (!name || !email || !message) {
    alert('Please enter your name, email, and message before sending.');
    return;
  }

  this.textContent = 'Sending...';
  this.disabled = true;

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, message })
    });

    if (!response.ok) {
      throw new Error('Failed to send message');
    }

    const data = await response.json();
    if (data.success) {
      alert('Message sent successfully! Thank you.');
      nameInput.value = '';
      emailInput.value = '';
      messageInput.value = '';
    } else {
      throw new Error(data.error || 'Unable to send message');
    }
  } catch (error) {
    alert(`Error: ${error.message}`);
  } finally {
    this.textContent = 'Send Message';
    this.disabled = false;
  }
});


// ============================================================
// 4. SMOOTH ACTIVE NAV LINK HIGHLIGHT
//    Highlights the nav link for the section currently on screen
// ============================================================

const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navAnchors.forEach(a => {
    a.style.color = '';  // reset all to default
    if (a.getAttribute('href') === `#${currentSection}`) {
      a.style.color = 'var(--gold)';  // highlight active link
    }
  });
});