import type { Project } from '@/types/project';
import Featured from '@assets/featured/armature-featured.png';
/**
 * Project metadata for: Armature, design data infrastructure
 * Used in the Course Details table and other structured components.
 */
const ProjectArmature: Project = {
    id: 'armature',
    link: 'design-data-infrastructure',
    order: '0b',
    featuredImagePath: 'armature-featured.png',
    featuredImage: Featured,
    title: 'Armature: Design Data Infrastructure',
    owner: {
        content: 'Open-source project',
        url: 'https://github.com/mossglenn/armature',
    },
    releaseDate: 'November 2026',
    relatedProjects: ['coqui'],

    display: {
        headlineHTML: 'Keeping the Why Behind Course Design',
        subheadingHTML:
            'An open schema and API that record instructional design as data: the artifacts, the relationships between them, and the reason for every change.',
        hookHTML: 'Why is this objective here, and what breaks if it changes?',
        leaderHTML:
            "<span class='italic'>Why is this objective here, and what breaks if it changes?</span> Design tools record what was built, not why. Armature stores objectives, assessment items, activities and modules as a graph, makes each relationship a record with its own rationale, and keeps the full history of who changed what and why, so tools can check coverage and alignment and trace a result back to the evidence behind it.",
        audience:
            'Learning engineers, instructional designers and researchers who study the design process, and the developers who build tools for them',
        myRole: 'Author, designer and developer',
        summaryHTML:
            'Wrote the position paper that names design data as the missing record in learning engineering, then designed and built the schema, the version-controlled API, the design-intelligence reads, the Design Graph viewer and a desktop app, with a set of client tools built against them.',
    },
    metadata: {
        category: ['research'],
        subject: ['learning-sciences'],
        roles: ['instructional-designer', 'developer'],
    },
};
export default ProjectArmature;
