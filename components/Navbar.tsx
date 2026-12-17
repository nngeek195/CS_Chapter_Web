'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '../images/logo.png';
import { getResources } from '@/lib/firestore';
import { countOpenCalls } from '@/lib/volunteers';
import Icon from '@/components/ui/Icon';
// === CHRISTMAS SEASON START ===
import { SantaHat } from '@/components/christmas';
// === CHRISTMAS SEASON END ===

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hasResources, setHasResources] = useState(false);
  const [hasOpenCalls, setHasOpenCalls] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Clear any previously stored dark theme
    try {
      document.body.classList.remove('dark');
      localStorage.removeItem('ieeecs-theme');
    } catch (e) {}

    // Scroll listener
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check if any resources exist in Firestore to toggle visibility in user navigation
  useEffect(() => {
    getResources()
      .then((res) => {
        setHasResources(Boolean(res && res.length > 0));
      })
      .catch(() => setHasResources(false));
  }, []);

  // Show the Volunteer link only while at least one call is accepting applications
  useEffect(() => {
    countOpenCalls()
      .then((n) => setHasOpenCalls(n > 0))
      .catch(() => setHasOpenCalls(false));
  }, []);

  // Do not show the public site header on the admin / member dashboards
  // Match whole path segments so "/membership" isn't mistaken for "/member"
  const isUnder = (base: string) =>
    pathname === base || pathname?.startsWith(`${base}/`);
  if (isUnder('/admin') || isUnder('/member')) {
    return null;
  }

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Events', href: '/events' },
    ...(hasOpenCalls ? [{ name: 'Volunteer', href: '/volunteer' }] : []),
    { name: 'Leadership', href: '/leadership' },
    ...(hasResources ? [{ name: 'Resources', href: '/resources' }] : []),
    { name: 'Membership', href: '/membership' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header className={`site-head ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link href="/" className="brand" aria-label="IEEE CS SUSL Chapter Home">
            <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
              {/* === CHRISTMAS SEASON START === */}
              <SantaHat variant="logo" />
              {/* === CHRISTMAS SEASON END === */}
              <img
                src={Logo.src}
                alt="IEEE Computer Society SUSL Logo"
                className="brand-logo"
              />
            </span>
          </Link>

          <nav className="nav-links">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={isActive ? 'active' : ''}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              className="menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
            >
              <Icon name={mobileMenuOpen ? 'x' : 'list'} size={20} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <Link
          href="/"
          className="mobile-brand"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
            {/* === CHRISTMAS SEASON START === */}
            <SantaHat variant="logo" />
            {/* === CHRISTMAS SEASON END === */}
            <img
              src="/images/logo.png"
              alt="IEEE Computer Society SUSL Logo"
              className="brand-logo"
            />
          </span>
          <span className="brand-name">IEEE CS · SUSL</span>
        </Link>
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            className={pathname === link.href ? 'active' : ''}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </>
  );
}
