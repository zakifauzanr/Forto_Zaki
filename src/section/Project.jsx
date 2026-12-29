import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import DataProject from '../data/dataProject';
import ProjectCard from '../component/molecul/ProjectCard';
import SectionTitle from '../component/atom/SectionTitle';

export default function Project() {
    return (
        <section id="projects" className="mx-auto mt-16 max-w-[1400px] px-5 lg:mt-24 lg:px-10" data-aos="fade-up">
            <SectionTitle
                ghost="Portfolio"
                label="Selected work"
                title="Recent Projects"
                action={
                    <Link to="/all-project" className="pill-dark">
                        All Projects <ArrowUpRight size={16} />
                    </Link>
                }
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
                {DataProject.slice(-4).reverse().map((item, idx) => (
                    <ProjectCard key={item.id} item={item} eager={idx < 2} />
                ))}
            </div>
        </section>
    );
}
