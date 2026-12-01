import type { Project } from '@/types/project';
import Featured from '@assets/featured/coqui-featured.png';
/**
 * Project metadata for: CoQui, structured assessment review
 * Used in the Course Details table and other structured components.
 */
const ProjectCoqui: Project = {
    id: 'coqui',
    link: 'structured-assessment-review',
    order: '0a',
    featuredImagePath: 'coqui-featured.png',
    featuredImage: Featured,
    title: 'CoQui: Structured Assessment Review',
    owner: {
        content: 'Independent project',
        url: 'https://coqui.amosglenn.com',
    },
    releaseDate: 'October 2026',
    relatedProjects: ['armature'],

    display: {
        headlineHTML: 'Quiz Review That Asks Better Questions',
        subheadingHTML:
            'A review workspace that asks subject experts one specific question about each part of a quiz item, and keeps every answer.',
        hookHTML:
            'What does a subject expert actually agree to when they say a quiz question "looks OK"?',
        leaderHTML:
            "<span class='italic'>What does a subject expert agree to when they say a quiz question &ldquo;looks OK&rdquo;?</span> CoQui breaks each item into its parts, asks the reviewer to affirm or decline one stated claim about each, hides the answer key until the reviewer has answered as a learner would, and records every decision with the reviewer's name on it.",
        audience:
            'Subject-matter experts, instructional designers and the facilitators who revise assessment items between review rounds',
        myRole: 'Designer and product owner',
        summaryHTML:
            'Designed a review model in which each part of an assessment item carries one claim a reviewer affirms or declines, with a blind-first step and a record of every decision. Built as a working demo and as a study deployment for an experiment comparing blind-first and show-everything review.',
    },
    metadata: {
        category: ['research'],
        subject: ['learning-sciences'],
        roles: ['instructional-designer', 'developer'],
    },
};
export default ProjectCoqui;
