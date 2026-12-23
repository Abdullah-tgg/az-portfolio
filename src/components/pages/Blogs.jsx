import { useState, useEffect } from 'react';


import Hero from '../Hero.jsx';

const Blogs = () => {
    const heroContent = {
        title: 'Blogs',
        subtitle: 'Explore the Latest Insights and Stories',
    }

    const mediumArticle = "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@abeerazafar786";
    const [articles, setArticles] = useState([]);
    const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'error'

    useEffect(() => {
        const controller = new AbortController();
        const getArticles = async () => {
            try {
                const response = await fetch(mediumArticle, { signal: controller.signal });
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const data = await response.json();
                setArticles(Array.isArray(data.items) ? data.items : []);
                setStatus('ready');
            } catch (error) {
                if (error.name !== 'AbortError') setStatus('error');
            }
        };
        getArticles();
        return () => controller.abort();
    }, []);

    // Medium posts carry their cover in the description HTML; some have none.
    const coverOf = (article) =>
        article.thumbnail || String(article.description ?? '').match(/<img[^>]+src="([^">]+)"/)?.[1];

    return (
        <>
            <Hero content={heroContent} />
            <section id='blogs' className='my-5'>
                <div className="container">
                    {status === 'loading' && (
                        <p className="text-center text-muted my-5" role="status">Loading articles…</p>
                    )}
                    {status === 'error' && (
                        <p className="text-center my-5" role="alert">
                            Couldn't load the articles right now.{' '}
                            <a href="https://medium.com/@abeerazafar786" target="_blank" rel="noopener noreferrer">Read them on Medium</a>.
                        </p>
                    )}
                    {status === 'ready' && articles.length === 0 && (
                        <p className="text-center text-muted my-5">No articles yet.</p>
                    )}
                    <div className="row">
                        {
                            articles.map((article, index) => {
                                return (
                                    <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={article.guid ?? index}>
                                        <a href={article.link} target='_blank' rel='noopener noreferrer' className='text-decoration-none'>
                                            <div className="card h-100">
                                                {coverOf(article) && <img src={coverOf(article)} className="card-img-top" alt={article.title} loading="lazy" style={{
                                                    height: '170px',
                                                    objectFit: 'cover'

                                                }} />}
                                                <div className="card-body">
                                                    <h5 className="card-title text-truncate">{article.title}</h5>
                                                </div>
                                            </div>
                                        </a>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </section>
        </>
    )
}

export default Blogs;
