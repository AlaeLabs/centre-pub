// TODO: Scroll-Reveal on Illustrations
// Sections fade/slide in as they enter viewport. No animation library
// installed; this can be done with native IntersectionObserver API
// plus CSS transitions, no new dependency required.
// Keep it subtle — opacity + 8px translateY, 300ms, nothing flashy.
// Create a custom hook: useScrollReveal(ref) that returns { isVisible }
// Apply to each section wrapper in the section components.
// Add CSS class: .scroll-reveal { opacity: 0; transform: translateY(8px); transition: opacity 0.3s, transform 0.3s; }
// .scroll-reveal.visible { opacity: 1; transform: translateY(0); }
