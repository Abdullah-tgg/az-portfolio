import useDocumentMeta from '../../hooks/useDocumentMeta';
import Button from '../ui/Button';

const NotFound = () => {
    useDocumentMeta('Page not found');
    return (
    <section className="not-found">
        <div className="container">
            <p className="not-found__code" aria-hidden="true">404</p>
            <h1 className="not-found__title">This page took a wrong turn.</h1>
            <p className="not-found__text">It doesn&apos;t exist or has moved.</p>
            <Button to="/">Back to home</Button>
        </div>
    </section>
);
};

export default NotFound;
