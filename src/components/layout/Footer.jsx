/**
 * Footer Component
 * Clean editorial footer using solid Graphite, Cloud, and Sunshine palette
 */

import { memo } from 'react';
import { Film, ExternalLink } from 'lucide-react';
import Container from './Container';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-graphite-50/60 bg-graphite-300">
      <Container>
        <div className="py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-cloud-400 text-sm">
            <span className="w-6 h-6 rounded-lg bg-sunshine-400 text-graphite-400 inline-flex items-center justify-center">
              <Film size={13} />
            </span>
            <span className="font-semibold text-cloud-200">CineSearch</span>
            <span className="text-cloud-400/50">·</span>
            <span className="text-xs font-mono-meta text-cloud-400/75">{currentYear}</span>
          </div>

          <div className="flex items-center gap-5 text-xs sm:text-sm text-cloud-400">
            <a
              href="https://www.omdbapi.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sunshine-400 transition-colors inline-flex items-center gap-1.5"
            >
              <span>OMDb API</span>
              <ExternalLink size={13} />
            </a>
            <span className="text-graphite-50">|</span>
            <span className="text-cloud-400/75">Press / to search</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default memo(Footer);
