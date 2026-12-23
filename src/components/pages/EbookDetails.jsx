import { useParams } from "react-router-dom"
import projects from '../../assets/data/ebooks.json'
import { resolveImage } from '../../assets/imageMap.js'

const EbookDetails = () => {

    const { id } = useParams();
    const project = projects.find(project => project.id === id);
    if (!project) { return <h1>Project not found</h1> }

    return (
        <>
            <div className="container py-5 my-5">
                <section className="py-5 my-5">
                    <div className="text-center mb-5">
                        <img className="img-fluid w-50" src={resolveImage(project.images?.[0])} alt={project.title} style={{
                            height: '350px',
                            objectFit: 'cover',
                            objectPosition: 'center',
                        }}
                            loading="lazy" />
                    </div>
                    <h1 className="mb-0 text-primary">{project.title}</h1>
                    <p className="text-secondary">{project.language}</p>
                    <p className="mb-4">{project.description}</p>
                    <p className="mb-0"><strong className="text-secondary">Formats:</strong> {project.formats.join(', ')}</p>
                    <p className="mb-0"><strong className="text-secondary">Deliverables:</strong> {project.deliverables}</p>
                    {
                        project.images?.length > 1 &&
                        project.images.slice(1).map((image, index) => (
                            <img className="img-fluid mt-4" key={image} src={resolveImage(image)} alt={`${project.title} image ${index + 2}`} loading="lazy" />
                        ))}

                </section>
            </div>
        </>
    )
}

export default EbookDetails