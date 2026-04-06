import React, { useMemo, useRef, useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Helmet } from 'react-helmet-async'

import { API_BASE_URL } from '../config';
import FullPageLoader from '../components/FullPageLoader';

function isRequestAborted(err) {
  return err?.code === 'ERR_CANCELED' || err?.name === 'CanceledError';
}

const PublicPage = () => {
  const { slug = "home" } = useParams();
  const navigate = useNavigate();

  const [page, setPage] = useState(null);
  const [commonHeader, setCommonHeader] = useState('');
  const [commonFooter, setCommonFooter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const commonLoadedRef = useRef(false);

  // Load common header/footer once per app session.
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const loadCommon = async () => {
      if (commonLoadedRef.current) return;
      try {
        const componentsResponse = await axios.get(`${API_BASE_URL}/components/common`, { signal });
        const commonComponents = componentsResponse.data;
        const header = commonComponents.find((c) => c.type === 'header');
        const footer = commonComponents.find((c) => c.type === 'footer');
        setCommonHeader(header ? header.content : '<!-- Common Header Not Found -->');
        setCommonFooter(footer ? footer.content : '<!-- Common Footer Not Found -->');
        commonLoadedRef.current = true;
      } catch (err) {
        if (isRequestAborted(err)) return;
        // If common components fail, we still want to try to render the page content.
        console.error('Error fetching common components:', err);
      }
    };

    loadCommon();
    return () => controller.abort();
  }, []);

  // Slug-change fetch; keep current page visible while loading next slug.
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const loadPage = async () => {
      setLoading(true);
      setError(null);

      try {
        const pageResponse = await axios.get(`${API_BASE_URL}/pages/slug/${slug}`, { signal });

        if (pageResponse.data && pageResponse.data.status === 'published') {
          setPage(pageResponse.data);
        } else {
          throw new Error('Page not found or is not published.');
        }
      } catch (err) {
        if (isRequestAborted(err)) return;
        console.error('Error fetching page data:', err);
        setError(err.message || 'Error loading page data.');
      } finally {
        setLoading(false);
      }
    };

    loadPage();
    return () => controller.abort();
  }, [slug]);

  // Listen for messages from iframe for navigation
  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data?.type === 'navigate' && event.data.slug) {
        navigate(`/${event.data.slug}`);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [navigate]);

  // Generate iframe HTML
  const htmlContent = useMemo(() => {
    if (!page) return '';

    const pageContent = page.content || '';
    const interactiveScript = `
      <script>
        document.addEventListener('DOMContentLoaded', function () {
          const header = document.getElementById('header');
          if (header) {
            window.addEventListener('scroll', () => {
              header.classList.toggle('bg-white', window.scrollY > 50);
              header.classList.toggle('shadow-md', window.scrollY > 50);
            });
          }

          const menuBtn = document.getElementById('menuBtn');
          const mobileSheet = document.getElementById('mobileSheet');
          if (menuBtn && mobileSheet) {
            menuBtn.addEventListener('click', () => mobileSheet.classList.add('sheet-open'));
            const closeBtn = mobileSheet.querySelector('#closeSheet');
            if (closeBtn) {
              closeBtn.addEventListener('click', () => mobileSheet.classList.remove('sheet-open'));
            }
          }

          if (window.lucide) window.lucide.createIcons();

          // Intercept navigation
          document.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', e => {
              const href = link.getAttribute('href');
              if (!href) return;

              // Internal links: handled by parent navigation
              if (href.startsWith('/')) {
                e.preventDefault();
                window.parent.postMessage({ type: 'navigate', slug: href.replace(/^\\//, '') }, '*');
                return;
              }

              // External links: open in a new tab
              if (href.startsWith('http')) {
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
              }
            });
          });

        });
      <\/script>
    `;

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>${page.seo_title || page.title}</title>
          <meta name="description" content="${page.seo_description || ''}">
          <script src="https://cdn.tailwindcss.com"><\/script>
          <script src="https://unpkg.com/lucide@latest"><\/script>
      </head>
      <body>
          <header>${commonHeader}</header>
          <main class="flex-grow">
            ${page.featured_image_url ? `<img src="${page.featured_image_url}" alt="${page.title}" class="w-full max-h-[400px] object-cover" />` : ''}
            ${pageContent}
          </main>
          <footer>${commonFooter}</footer>
          ${interactiveScript}
      </body>
      </html>
    `;
  }, [page, commonHeader, commonFooter]);

  // Only show a loader on the very first load (when we have nothing to render yet).
  if (loading && !page) {
    return <FullPageLoader text="Loading page…" />;
  }

  if (error) {
    return (
      <div className="text-center p-12">
        <h1 className="text-4xl font-bold">404 - Not Found</h1>
        <p className="mt-4">{error}</p>
        <Link to="/" className="text-blue-600 hover:underline mt-6 inline-block">Go back to Home</Link>
      </div>
    );
  }

  if (!page) return null;

  return (
    <>
      {/* ✅ Dynamic SEO visible to crawlers */}
      <Helmet>
        <title>{page.seo_title || page.title}</title>
        <meta name="description" content={page.seo_description || ''} />
        <meta property="og:title" content={page.seo_title || page.title} />
        <meta property="og:description" content={page.seo_description || ''} />
        {page.featured_image_url && <meta property="og:image" content={page.featured_image_url} />}
      </Helmet>

      {/* Page Content in iframe */}
      <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0, overflow: 'hidden' }}>
        <iframe
          srcDoc={htmlContent}
          style={{ width: '100%', height: '100%', border: 'none' }}
          title={page.title || 'Page Preview'}
          sandbox="allow-scripts allow-same-origin allow-popups allow-top-navigation-by-user-activation allow-popups-to-escape-sandbox"
        />
      </div>
    </>
  );
};

export default PublicPage;
