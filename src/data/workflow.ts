// ============================================================================
//  WORKFLOW PAGE CONTENT  ->  /workflow
//  Every text and image of the Workflow page lives in this file.
//  Edit a text, save, and the page updates. Guide: docs/workflow-page.md
// ============================================================================

export type StepId = 'base' | 'generate' | 'integrate' | 'finish';

export interface WorkflowStep {
    id: StepId;
    number: string;
    title: string;
    text: string;
    /** The step put forward on the page */
    highlight?: boolean;
}

export interface ToolCategory {
    id: string;
    label: string;
}

export interface Tool {
    id: string;
    name: string;
    /** 1 to 3 letters drawn in the tool's white icon */
    monogram: string;
    /** id of a TOOL_CATEGORIES entry */
    category: string;
    /** One line, always visible on the card */
    role: string;
    /** Shown when the card opens (hover on desktop, tap on mobile) */
    detail: string;
    /** Steps where the tool is used: it lights up when one of them is selected */
    steps: StepId[];
    /** Flagship tool: gets a "Core" badge */
    core?: boolean;
    /** Optional example image shown in the open card, e.g. "/Images_Projets/Workflow/photoshop_example.jpg" */
    example?: string;
}

// ---------------------------------------------------------------- HERO
export const WORKFLOW_HERO = {
    eyebrow: 'My Workflow',
    lines: ['3D.', 'AI.', 'Retouch.'],
    intro: "Photoreal product visuals made with AI, around the client's exact product.",
    sub: 'A complete, controlled pipeline: 3D base, AI generation, Photoshop integration, finishing.',
    background: '/Images_Projets/FN_Herstal/FN_SEA_DEFNDER_hero.jpg',
    backgroundCredit: { label: 'FN SEA DEFNDER · produced at Miysis', href: '/project/fn-herstal' },
};

// ---------------------------------------------------------------- PROCESS (4 steps)
export const WORKFLOW_STEPS: WorkflowStep[] = [
    {
        id: 'base',
        number: '01',
        title: '3D base',
        text: "Blocking, modeling and framing in 3D. The product's shape, proportions and camera are set here.",
    },
    {
        id: 'generate',
        number: '02',
        title: 'AI generation',
        text: 'The environment is generated around the 3D base, from precise references. The product itself is not regenerated.',
    },
    {
        id: 'integrate',
        number: '03',
        title: 'Integration & retouch',
        text: 'In Photoshop: the product is integrated, light and reflections matched, shadows rebuilt, AI artifacts removed, colors graded.',
        highlight: true,
    },
    {
        id: 'finish',
        number: '04',
        title: 'Finishing',
        text: 'Upscale, detail and relighting in Magnific. Compositing, motion and grading in After Effects, editing in DaVinci Resolve.',
    },
];

// ---------------------------------------------------------------- TOOLS
// Categories are shown in this order.
export const TOOL_CATEGORIES: ToolCategory[] = [
    { id: '3d', label: '3D' },
    { id: 'ai-image', label: 'AI · Image' },
    { id: 'ai-video', label: 'AI · Video' },
    { id: 'post', label: 'Adobe & post-production' },
    { id: 'design', label: 'Design' },
    { id: 'dev', label: 'Dev & automation' },
];

// Tools are shown in this order inside their category.
export const TOOLS: Tool[] = [
    // 3D
    {
        id: 'blender', name: 'Blender', monogram: 'Bl', category: '3d', core: true,
        role: '3D blocking and base render',
        detail: '3D blocking, modeling, framing and base render of the product.',
        steps: ['base'],
    },
    {
        id: '3dsmax', name: '3ds Max + V-Ray', monogram: '3ds', category: '3d',
        role: 'Studio production pipeline',
        detail: 'Modeling and V-Ray rendering in a studio production pipeline.',
        steps: ['base'],
    },

    // AI · Image
    {
        id: 'nano-banana-pro', name: 'Nano Banana Pro', monogram: 'Nb', category: 'ai-image', core: true,
        role: 'Reference-based image generation',
        detail: 'Generates and edits images from precise references, without touching the product.',
        steps: ['generate'],
    },
    {
        id: 'magnific', name: 'Magnific', monogram: 'Mg', category: 'ai-image',
        role: 'Upscale and final realism',
        detail: 'Upscaling, added detail, relighting and final realism.',
        steps: ['finish'],
    },

    // AI · Video
    {
        id: 'higgsfield', name: 'Higgsfield', monogram: 'Hf', category: 'ai-video',
        role: 'Cinematic camera moves',
        detail: 'Image and video generation with cinematic camera movements.',
        steps: ['generate'],
    },
    {
        id: 'google-flow', name: 'Google Flow', monogram: 'Gf', category: 'ai-video',
        role: 'Consistent characters and shots',
        detail: 'Video generation that keeps characters and shots consistent.',
        steps: ['generate'],
    },
    {
        id: 'seedance', name: 'Seedance', monogram: 'Sd', category: 'ai-video',
        role: 'Short, dynamic shots',
        detail: 'Video generation for short, dynamic shots.',
        steps: ['generate'],
    },
    {
        id: 'kling', name: 'Kling', monogram: 'Kl', category: 'ai-video',
        role: 'Image-to-video',
        detail: 'Turns an approved still into a realistic video shot.',
        steps: ['generate'],
    },

    // Adobe & post-production
    {
        id: 'photoshop', name: 'Photoshop', monogram: 'Ps', category: 'post', core: true,
        role: 'Integration and retouch, the central tool',
        detail: 'Product integration, light and reflection matching, shadows, removal of AI artifacts, color grading. The central tool of the workflow.',
        steps: ['integrate'],
    },
    {
        id: 'after-effects', name: 'After Effects', monogram: 'Ae', category: 'post',
        role: 'Compositing and motion',
        detail: 'Video compositing, motion design and color grading.',
        steps: ['finish'],
    },
    {
        id: 'davinci', name: 'DaVinci Resolve', monogram: 'Dv', category: 'post',
        role: 'Editing and grading',
        detail: 'Video editing and final color grading.',
        steps: ['finish'],
    },

    // Design
    {
        id: 'figma', name: 'Figma', monogram: 'Fg', category: 'design',
        role: 'Layouts and presentation',
        detail: 'Mockups, layouts and project presentation.',
        steps: [],
    },

    // Dev & automation
    {
        id: 'claude', name: 'Claude', monogram: 'Cl', category: 'dev',
        role: 'Prompt structuring',
        detail: 'Structures the prompts used for image and video generation.',
        steps: ['generate'],
    },
    {
        id: 'chatgpt', name: 'ChatGPT', monogram: 'Gpt', category: 'dev',
        role: 'Prompt structuring',
        detail: 'Structures the prompts used for image and video generation.',
        steps: ['generate'],
    },
    {
        id: 'antigravity', name: 'Antigravity', monogram: 'Ag', category: 'dev',
        role: 'Websites and automations',
        detail: 'Builds websites and automations, including this portfolio.',
        steps: [],
    },
];

// ---------------------------------------------------------------- PROOF
// Drop the images in public/Images_Projets/Workflow/ with these exact names:
// the section appears on the live site by itself once they exist (after `npm run build`).
// Until then it is only visible on localhost, as named placeholders.
export const WORKFLOW_PROOF = {
    title: 'Breakdown.',
    project: { label: 'FN SEA DEFNDER · produced at Miysis', href: '/project/fn-herstal' },
    caption: 'Original product kept · AI-generated environment · integration and retouch in Photoshop',
    beforeAfter: {
        before: { label: 'Raw AI generation', src: '/Images_Projets/Workflow/FN_SEA_2_raw_generation.jpg' },
        after: { label: 'Final', src: '/Images_Projets/FN_Herstal/FN_SEA_DEFNDER_hero.jpg' },
    },
    breakdown: [
        { label: '3D blocking', src: '/Images_Projets/Workflow/FN_SEA_1_blocking.jpg' },
        { label: 'Raw generation', src: '/Images_Projets/Workflow/FN_SEA_2_raw_generation.jpg' },
        { label: 'Photoshop layers', src: '/Images_Projets/Workflow/FN_SEA_3_photoshop_layers.jpg' },
        { label: 'Final', src: '/Images_Projets/FN_Herstal/FN_SEA_DEFNDER_hero.jpg' },
    ],
};

// ---------------------------------------------------------------- END OF PAGE
export const WORKFLOW_CTA = {
    title: 'See it in practice.',
    text: 'Explore the projects, or tell me about yours.',
};
