// Every ebook and KDP project, in one list, for the home page showcase ring.
import ebooks from './ebooks.json';
import kdpBooks from './kdp-books.json';

export const SHOWCASE = [
    ...ebooks.map((item) => ({ ...item, key: `ebook-${item.id}`, kind: 'Ebook' })),
    ...kdpBooks.map((item) => ({ ...item, key: `kdp-${item.id}`, kind: 'KDP book' })),
];
