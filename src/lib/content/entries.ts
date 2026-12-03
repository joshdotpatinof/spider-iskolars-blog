import entry01 from '../../entries/entry-01-project-plan.md?raw';
import entry02 from '../../entries/entry-02-project-plan-v2.md?raw';
import entry03 from '../../entries/entry-03-system-requirements.md?raw';
import entry04 from '../../entries/entry-04-project-release-1.md?raw';
import entry05 from '../../entries/entry-05-software-test-report-template.md?raw';
import entry06 from '../../entries/entry-06-software-test-report.md?raw';
import entry07 from '../../entries/entry-07-course-agreement-signed.md?raw';

export interface Entry {
	id: string;
	slug: string;
	file: string;
	title: string;
	date: string;
	description: string;
	body: string;
	url?: string;
	urlLabel?: string;
}

export const entries: Entry[] = [
	{
		id: 'entry-01',
		slug: 'entry-01-project-plan',
		file: 'entry-01-project-plan.md',
		title: 'Project Plan',
		date: '2026-09-11',
		description:
			'Initial project plan and scope for the Spider-Iskolars software engineering project (CS 191).',
		body: entry01,
		url: '../../project-plan.pdf',
		urlLabel: 'View Project Plan →'
	},
	{
		id: 'entry-02',
		slug: 'entry-02-project-plan-v2',
		file: 'entry-02-project-plan-v2.md',
		title: 'Project Plan v2',
		date: '2026-10-09',
		description:
			'Updated project plan with the Spider-Iskolars Gantt chart and bi-weekly sprint schedule.',
		body: entry02,
		url: '../../project-plan-v2.pdf',
		urlLabel: 'View Project Plan v2 →'
	},
	{
		id: 'entry-03',
		slug: 'entry-03-system-requirements',
		file: 'entry-03-system-requirements.md',
		title: 'System Requirements Document',
		date: '2026-10-16',
		description:
			'Our SAKUNA.PH system requirements document: statement of requirements, key features, plan of work, and project risks.',
		body: entry03,
		url: 'https://docs.google.com/document/d/1BL0pBfiaeCWs1jGxk-Ss_8VxaPAoN6vho3zUtWxLdWk/edit?usp=sharing',
		urlLabel: 'View System Requirements Document →'
	},
	{
		id: 'entry-04',
		slug: 'entry-04-project-release-1',
		file: 'entry-04-project-release-1.md',
		title: 'Project Release 1',
		date: '2026-11-11',
		description: 'This is project release 1 for Sakuna PH.',
		body: entry04,
		url: 'https://drive.google.com/drive/folders/1lIVl4MocHbARDQD8nQTeYVqFnxPtkzXB?usp=sharing',
		urlLabel: 'Watch the video demo →'
	},
	{
		id: 'entry-05',
		slug: 'entry-05-software-test-report-template',
		file: 'entry-05-software-test-report-template.md',
		title: 'Software Test Report Template',
		date: '2026-11-25',
		description: 'Simply a guide/template for the software test report.',
		body: entry05,
		url: '../../spider-iskolars-software-test-report-template.pdf',
		urlLabel: 'View Software Test Report Template →'
	},
	{
		id: 'entry-06',
		slug: 'entry-06-software-test-report',
		file: 'entry-06-software-test-report.md',
		title: 'Team-Plastics Software Test Report',
		date: '2026-11-30',
		description: 'Software test report for the Team-Plastics project.',
		body: entry06,
		url: '../../team-plastics-software-test-report.pdf',
		urlLabel: 'View Software Test Report →'
	},
	{
		id: 'entry-07',
		slug: 'entry-07-course-agreement-signed',
		file: 'entry-07-course-agreement-signed.md',
		title: 'Signed Course Agreement',
		date: '2026-11-30',
		description: 'Signed course agreement for the Spider-Iskolars project.',
		body: entry07,
		url: '../../course-agreement-signed.pdf',
		urlLabel: 'View Signed Course Agreement →'
	}
];