import zaki from '../assets/zaki2.jpg';
import zaki2 from '../assets/zaki.jpg';
import zaki4 from '../assets/zaki4.jpeg';
import SectionTitle from '../component/atom/SectionTitle';

const cards = [
    {
        image: zaki4,
        title: 'Organization',
        items: [
            'Information System Association',
            'East Kalimantan Village Teaching Movement',
            'Student Executive Board, Faculty of Engineering',
        ],
    },
    {
        image: zaki,
        title: 'Volunteer',
        items: [
            'East Kalimantan Village Teaching Movement',
            'Earth Hour Balikpapan',
        ],
    },
    {
        image: zaki2,
        title: 'International Conference',
        items: [
            'Delegates of Istanbul Youth Summit 2021',
            'Delegates of International Wonderful Education 2021',
        ],
    },
];

export default function Know() {
    return (
        <section className="mx-auto mt-16 max-w-[1400px] px-5 lg:mt-24 lg:px-10" data-aos="fade-up">
            <SectionTitle ghost="Other" label="Beyond code" title="Other Experience" />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
                {cards.map((card) => (
                    <article key={card.title} className="card overflow-hidden">
                        <img className="h-52 w-full object-cover" src={card.image} alt="" />
                        <div className="p-5 lg:p-6">
                            <h3 className="font-display text-2xl uppercase leading-none">{card.title}</h3>
                            <ul className="mt-4 space-y-2">
                                {card.items.map((item) => (
                                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/65">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
