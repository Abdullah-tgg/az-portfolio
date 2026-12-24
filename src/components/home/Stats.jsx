import Counter from '../../motion/Counter';
import apps from '../../assets/data/mobile-apps.json';
import testimonials from '../../assets/data/testimonials.json';

// Figures come from the studio bio (lead magnets, businesses) and from the
// site's own data (apps, reviews), so they stay true as the data grows.
const STATS = [
    { value: 200, suffix: '+', label: 'Lead magnets designed' },
    { value: 50, suffix: '+', label: 'Businesses served' },
    { value: apps.length, suffix: '', label: 'Mobile apps built' },
    { value: testimonials.length, suffix: '', label: 'Client reviews' },
];

const Stats = () => (
    <section className="stats" aria-label="Nexmax in numbers">
        <div className="container stats__grid reveal reveal-stagger">
            {STATS.map((stat) => (
                <div className="stat" key={stat.label}>
                    <p className="stat__value"><Counter value={stat.value} suffix={stat.suffix} /></p>
                    <p className="stat__label">{stat.label}</p>
                </div>
            ))}
        </div>
    </section>
);

export default Stats;
