import useDocumentMeta from '../../hooks/useDocumentMeta';
import { useState, useEffect } from 'react';
import { FaArrowRight } from 'react-icons/fa6';
import PageHero from '../ui/PageHero';

const FEED = 'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@abeerazafar786';
const MEDIUM_PROFILE = 'https://medium.com/@abeerazafar786';

// Medium posts carry their cover in the description HTML; some have none.
const coverOf = (article) =>
    article.thumbnail || String(article.description ?? '').match(/<img[^>]+src="([^">]+)"/)?.[1];

const dateOf = (article) => {
    const date = new Date(String(article.pubDate ?? '').replace(' ', 'T'));
    return Number.isNaN(date.getTime())
        ? ''
        : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

const Blogs = () => {
    useDocumentMeta('Blog', 'Notes on design, lead magnets and publishing from the Nexmax studio.');
    const [articles, setArticles] = useState([]);
    const [status, setStatus] = useState('loading'); // loading | ready | error

    useEffect(() => {
        const controller = new AbortController();
        (async () => {
            try {
                const response = await fetch(FEED, { signal: controller.signal });
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const data = await response.json();
                setArticles(Array.isArray(data.items) ? data.items : []);
                setStatus('ready');
            } catch (error) {
                if (error.name !== 'AbortError') setStatus('error');
            }
        })();
        return () => controller.abort();
    }, []);

    return (
        <>
            <PageHero eyebrow="Blog" title="Notes & insights" subtitle="Writing on design, lead magnets and publishing, from our Medium." />

            <section className="section section--tight">
                <div className="container">
                    {status === 'loading' && (
                        <ul className="blog-grid" aria-busy="true" aria-label="Loading articles">
                            {Array.from({ length: 6 }, (_, i) => <li key={i} className="blog-card blog-card--skeleton" />)}
                        </ul>
                    )}
                    {status === 'error' && (
                        <p className="notice" role="alert">
                            Couldn&apos;t load the articles right now.{' '}
                            <a href={MEDIUM_PROFILE} target="_blank" rel="noopener noreferrer">Read them on Medium</a>.
                        </p>
                    )}
                    {status === 'ready' && articles.length === 0 && <p className="notice">No articles yet.</p>}

                    {status === 'ready' && articles.length > 0 && (
                        <ul className="blog-grid reveal reveal-stagger">
                            {articles.map((article, index) => {
                                const cover = coverOf(article);
                                return (
                                    <li key={article.guid ?? index}>
                                        <a href={article.link} target="_blank" rel="noopener noreferrer" className="blog-card" data-cursor="Read">
                                            <span className="blog-card__media">
                                                {cover && <img src={cover} alt="" loading="lazy" />}
                                            </span>
                                            <span className="blog-card__body">
                                                <span className="blog-card__date">{dateOf(article)}</span>
                                                <span className="blog-card__title">{article.title}</span>
                                                <span className="blog-card__more">Read on Medium <FaArrowRight aria-hidden="true" /></span>
                                            </span>
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
            </section>
        </>
    );
};

export default Blogs;
