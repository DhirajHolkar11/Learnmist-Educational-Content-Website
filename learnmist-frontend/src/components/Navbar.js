


'use client';
import Link from 'next/link';
import '../styles/Navbar.css';
import { useState, useEffect, useRef } from 'react';
import { sanityClient } from '@/lib/sanityClient';

export default function Navbar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const searchRef = useRef(null);
  const debounceRef = useRef(null);

  // Search sanity when query changes
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    // Debounce — wait 300ms after user stops typing
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await sanityClient.fetch(
          `*[_type == "lesson" && (
            title match $query ||
            pt::text(content) match $query
          ) && !(_id in path("drafts.**"))]
          | order(_score desc)
          [0...6]{
            _id,
            title,
            "slug": slug.current,
            "topic": topic->slug.current,
            "subject": topic->subject->slug.current
          }`,
          { query: `*${query.trim()}*` }
        );
        setResults(data);
        setShowDropdown(true);
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleResultClick = () => {
    setShowDropdown(false);
    setQuery('');
  };

  return (
    <nav className="navbar">

      <div className="navbar-left">


        <div className="navbar-logo navbar-item">
          <Link href="/">
            <img src="/learnmist-logo.png" alt="" className="navbar-large-logo" />
            <img src="/icon.png" alt="" className="navbar-icon" />
          </Link>
        </div>

        <div className="navbar-links">

          {/* <Link href="/everydaytech" className='everydaytech-link navbar-link'>
            Everyday Tech
          </Link> */}
        
        </div>

      </div>


      {/* Search bar */}
      <div className="search-wrapper" ref={searchRef}>
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search lessons..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => results.length > 0 && setShowDropdown(true)}
          />
          {query && (
            <button
              className="search-clear"
              onClick={() => { setQuery(''); setResults([]); setShowDropdown(false); }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Dropdown */}
        {showDropdown && (
          <div className="search-dropdown">
            {loading && (
              <div className="search-status">Searching</div>
            )}
            {!loading && results.length === 0 && (
              <div className="search-status">No results found for "{query}"</div>
            )}
            {!loading && results.map((result) => (
              <Link
                key={result._id}
                href={`/${result.subject}/${result.topic}/${result.slug}`}
                className="search-result-item"
                onClick={handleResultClick}
              >
                <span className="result-title">{result.title}</span>
                {/* <span className="result-topic">{result.topic}</span> */}
              </Link>
            ))}
          </div>
        )}
      </div>

    </nav>
  );
}
