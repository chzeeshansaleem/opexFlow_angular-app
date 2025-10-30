export const TAGS = [
    { name: 'AA', count: 2 },
    { name: 'AR', count: 0 },
    { name: 'Asset SOP’s', count: 0 },
    { name: 'Autonomous Maintenance', count: 0 },
    { name: 'Bri', count: 0 },
    { name: 'CC', count: 0 },
    { name: 'CIL', count: 1 },
    { name: 'Centerlines', count: 0 },
    { name: 'D', count: 0 },
    { name: 'Defect Handling', count: 0 },
    { name: 'Demo-centerline-defect', count: 0 },
    { name: 'FORMING AND ROLLING CRUMB', count: 0 },
    { name: 'GM', count: 0 },
    { name: 'Gemba', count: 0 },
    { name: 'IC', count: 0 },
    { name: 'Library', count: 0 },
    { name: 'Line Status', count: 0 },
    { name: 'MB', count: 0 },
    { name: 'Material', count: 0 },
    { name: 'Maximo', count: 0 },
    { name: 'Quality', count: 0 },
    { name: 'Quiz', count: 0 },
    { name: 'SJ', count: 0 },
    { name: 'Safety', count: 0 },
    { name: 'Sandbox', count: 0 },
    { name: 'Training', count: 0 },
    { name: 'Winery', count: 0 },
    { name: 'Work Request', count: 0 },
    { name: 'ZAP-U', count: 0 },
    { name: 'annie', count: 0 },
    { name: 'test', count: 0 },
];

export const PROCEDURE = [
    {
        title: 'Health & Safety Process',
        lastUpdated: '12/3/2024',
        tags: ['AA', 'Safety'],
    },
    {
        title: 'CIL',
        lastUpdated: '12/3/2024',
        tags: ['CIL'],
    },
    {
        title: 'Test Survey 2',
        lastUpdated: '12/3/2024',
        tags: ['test'],
    },
    {
        title: 'CIL',
        lastUpdated: '12/3/2024',
        tags: ['CIL'],
    },
    {
        title: 'Test Survey 2',
        lastUpdated: '12/3/2024',
        tags: ['test'],
    },
    {
        title: 'CIL',
        lastUpdated: '12/3/2024',
        tags: ['CIL'],
    },
    {
        title: 'Test Survey 2',
        lastUpdated: '12/3/2024',
        tags: ['test'],
    },
    {
        title: 'CIL',
        lastUpdated: '12/3/2024',
        tags: ['CIL'],
    },
    {
        title: 'Test Survey 2',
        lastUpdated: '12/3/2024',
        tags: ['test'],
    },
];

export const MEMBERS = [
    { initials: 'M', color: 'bg-purple-700' },
    { initials: 'C', color: 'bg-green-600' },
    { initials: 'Z', color: 'bg-pink-600' },
    { initials: 'L', color: 'bg-yellow-600' },
    { initials: 'A', color: 'bg-indigo-600' },
];

export const PERCENTAGE_COLUMNS = [
    {
        key: 'completion',
        label: 'Completion',
        selected: 10,
        options: [10, 20, 30],
    },
    {
        key: 'fireSafety',
        label: 'Fire Safety',
        selected: 30,
        options: [10, 20, 30],
    },
    {
        key: 'plantInspection',
        label: 'Plant Inspection',
        selected: 10,
        options: [10, 20],
    },
    {
        key: 'hygieneRoutine',
        label: 'Hygiene Routine',
        selected: 20,
        options: [10, 20, 30],
    },
];

export const ORIGINAL_TASK_ROWS = [
    {
        name: 'Manu Lakha',
        email: 'manu.lakha@lean6.com',
        completion: 0,
        fireSafety: 'cancelled',
        plantInspection: 'cancelled',
        environment: 'cancelled',
        hygieneRoutine: 'cancelled',
    },
    {
        name: 'Tanja Ehrhardt',
        email: 'ehrhardt7tanja@lean6.com',
        completion: 100,
        fireSafety: 'complete',
        plantInspection: 'complete',
        environment: 'pending',
        hygieneRoutine: 'complete',
    },
    {
        name: 'Andreea Anca',
        email: 'andreea.anca@lean6.com',
        completion: 50,
        fireSafety: 'complete',
        plantInspection: 'cancelled',
        environment: 'pending',
        hygieneRoutine: 'pending',
    },
    {
        name: 'Alexandru Oprea',
        email: 'alexandru.oprea@lean6.com',
        completion: 70,
        fireSafety: 'pending',
        plantInspection: 'cancelled',
        environment: 'complete',
        hygieneRoutine: 'complete',
    },
];

export const TASK_CARDS = [
    {
        id: 1,
        title: 'Health & Safety Process (Plant Belgium)',
        status: 'In draft',
        lastUpdated: '12/3/2024',
    },
    {
        id: 2,
        title: 'Health & Safety Process (Plant Poland)',
        status: 'Pending Approval',
        lastUpdated: '12/3/2024',
    },
    {
        id: 3,
        title: 'Health & Safety Process (Plant Austria)',
        status: 'Paused',
        lastUpdated: '12/3/2024',
    },
    {
        id: 4,
        title: 'Health & Safety Process (Plant Moldova)',
        status: 'Live',
        lastUpdated: '12/3/2024',
    },
];

export const TASK_ROWS = [
    {
        id: 4373,
        title: 'Very greasy',
        submittedBy: {
            name: 'Tablet Hovis',
            initials: 'TH',
            color: 'bg-blue-600',
        },
        time: '28/02/2024 9:50 AM',
        actions: '0/1',
        subject: 'Depaletizer (Line 1)',
        status: 'Complete',
    },
    {
        id: 3961,
        title: 'This is a defect',
        submittedBy: {
            name: 'Tanja Ehrhardt',
            initials: 'TE',
            color: 'bg-red-600',
        },
        time: '28/02/2024 9:50 AM',
        actions: '0/1',
        subject: 'Labeller (Line 1)',
        status: 'Complete',
    },
    {
        id: 3960,
        title: 'Access Defect-related to safety',
        submittedBy: {
            name: 'Andreea Anca',
            initials: 'AA',
            color: 'bg-green-600',
        },
        time: '28/02/2024 9:50 AM',
        actions: '0/1',
        subject: 'Labeller (Line 1)',
        status: 'Complete',
    },
];

export const EXTRA_COUNT = 8;

export const MENU_OPTIONS = ['Edit', 'Resume', 'Duplicate', 'Move', 'Delete'];

export const GUIDE = [
    {
        title: 'Employee Safety Manual',
        subtitle: 'Workplace Health & Safety',
        date: '1 February 2024',
    },
    {
        title: 'Remote Work Guidelines',
        subtitle: 'Productivity & Communication',
        date: '12 March 2024',
    },
    {
        title: 'Onboarding Handbook',
        subtitle: 'Company Introduction & Policies',
        date: '25 April 2024',
    },
    {
        title: 'Cybersecurity Best Practices',
        subtitle: 'IT & Data Protection',
        date: '7 May 2024',
    },
    {
        title: 'Leave Policy Document',
        subtitle: 'HR and Benefits',
        date: '19 May 2024',
    },
    {
        title: 'Diversity and Inclusion',
        subtitle: 'Work Culture & Training',
        date: '4 June 2024',
    },
    {
        title: 'Travel Expense Guide',
        subtitle: 'Finance and Reimbursement',
        date: '15 June 2024',
    },
    {
        title: 'Performance Review Process',
        subtitle: 'Employee Evaluation',
        date: '1 July 2024',
    },
];
