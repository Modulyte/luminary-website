/**
 * scroll.js — GSAP ScrollTrigger camera flight path + section reveals
 * Imports sceneState from scene.js and animates camera through 6 keyframes
 * mapped to the full page scroll length.
 */

import { sceneState } from './scene.js';

const gsap          = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
gsap.registerPlugin( ScrollTrigger );

// ── Camera flight path keyframes ─────────────────────────────────────────────
// pos: [x, y, z]   look: [x, y, z]
// Non-linear cinematic path: starts close, rises left over a ridge,
// dives into a valley, banks right through a pass, then sweeps left
// into the deep fog. lookAt always leads ahead to sell the turn.
const KEYFRAMES = [
  // 0%  Hero — close, clearly above terrain, looking ahead into the haze
  { pos: [   0, 1400, -1600 ], look: [    0,  700,    0 ] },
  // 20% About — drift left & rise over the ridge
  { pos: [-420, 1650,  -800 ], look: [ -100,  600,  400 ] },
  // 40% Services — banking left, diving toward valley but still above peaks
  { pos: [-280,  950,   100 ], look: [  200,  500,  800 ] },
  // 60% Process — hard bank right, low pass through the terrain
  { pos: [ 380,  800,   900 ], look: [  300,  480, 1700 ] },
  // 80% Testimonials — settling back toward centre, descending into fog
  { pos: [ 100,  650,  1800 ], look: [  -80,  420, 2700 ] },
  // 100% Contact — final left sweep, fog-wrapped, low approach
  { pos: [-180,  500,  2700 ], look: [ -120,  360, 3800 ] },
];

// ── Build the GSAP scrub timeline ────────────────────────────────────────────
function setupCameraPath() {
  const cam = sceneState.camera;
  const lt  = sceneState.lookAt;
  if ( !cam ) return;

  // Set camera to first keyframe explicitly
  const k0 = KEYFRAMES[ 0 ];
  cam.position.set( ...k0.pos );
  lt.set( ...k0.look );

  const tl = gsap.timeline({
    scrollTrigger: {
      start:  'top top',
      end:    'bottom bottom',
      scrub:  2.5,   // lag behind scroll for cinematic smoothness
    },
  });

  // Animate through each subsequent keyframe
  for ( let i = 1; i < KEYFRAMES.length; i++ ) {
    const kf = KEYFRAMES[ i ];
    tl.to( cam.position, { x: kf.pos[0], y: kf.pos[1], z: kf.pos[2], ease: 'none', duration: 1 }, i - 1 );
    tl.to( lt,           { x: kf.look[0], y: kf.look[1], z: kf.look[2], ease: 'none', duration: 1 }, i - 1 );
  }
}

// ── Navbar scroll state ───────────────────────────────────────────────────────
function setupNavbar() {
  const nav = document.getElementById( 'navbar' );
  ScrollTrigger.create({
    start:    'top -80',
    onUpdate: ( self ) => nav.classList.toggle( 'scrolled', self.scroll() > 80 ),
  });
}

// ── Hero parallax ─────────────────────────────────────────────────────────────
function setupHeroParallax() {
  gsap.to( '.hero-inner', {
    yPercent: -18,
    opacity:  0.25,
    ease:     'none',
    scrollTrigger: {
      trigger: '#hero',
      start:   'top top',
      end:     'bottom top',
      scrub:   1.2,
    },
  });
}

// ── Reveal items on scroll ────────────────────────────────────────────────────
function setupRevealItems() {
  const io = new IntersectionObserver(
    ( entries ) => {
      entries.forEach( ( entry ) => {
        if ( !entry.isIntersecting ) return;
        const el    = entry.target;
        const delay = parseInt( el.dataset.delay || '0', 10 );
        setTimeout( () => el.classList.add( 'visible' ), delay );
        io.unobserve( el );
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll( '.reveal-item' ).forEach( ( el ) => io.observe( el ) );
}

// ── Hamburger ─────────────────────────────────────────────────────────────────
function setupHamburger() {
  const btn   = document.getElementById( 'hamburger' );
  const links = document.getElementById( 'nav-links' );
  if ( !btn ) return;
  btn.addEventListener( 'click', () => links.classList.toggle( 'open' ) );
  links.querySelectorAll( 'a' ).forEach( ( a ) => {
    a.addEventListener( 'click', () => links.classList.remove( 'open' ) );
  });
}

// ── Smooth scroll ─────────────────────────────────────────────────────────────
function setupSmoothScroll() {
  document.querySelectorAll( 'a[href^="#"]' ).forEach( ( anchor ) => {
    anchor.addEventListener( 'click', ( e ) => {
      const target = document.querySelector( anchor.getAttribute( 'href' ) );
      if ( !target ) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

// ── Boot ──────────────────────────────────────────────────────────────────────
window.addEventListener( 'DOMContentLoaded', () => {
  setupCameraPath();
  setupNavbar();
  setupHeroParallax();
  setupRevealItems();
  setupHamburger();
  setupSmoothScroll();
});
