export interface Project {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    tags: string[];
    creationDate: string;
    thumbnailUrl: string;
    gallery: string[];
    category: string;
    videoUrl?: string | string[];
    heroUrl?: string;
    liveUrl?: string;
    protected?: boolean;
    thumbnailObjectPosition?: string;
    /** Card framing on phones (single column), when it must differ from desktop */
    thumbnailObjectPositionMobile?: string;
    /** For thumbnails that carry their own typography (e.g. a YouTube thumbnail): card title goes bottom-right */
    cardTitlePosition?: 'bottom-right';
    heroObjectPosition?: string;
    galleryLayout?: 'mixed' | 'landscape' | 'architecture' | string;
    mediaAspect?: 'square' | '9/16' | string;
    mediaOrder?: 'video-first' | string;
    moreVideos?: {
        title: string;
        videos: string[];
    };
    flipbooks?: {
        title: string;
        images: string[];
        aspectRatio?: string;
    }[];
    photoGrid?: string[];
    beforeAfter?: {
        before: string;
        after: string;
        title?: string;
    };
    beforeAfters?: {
        before: string;
        after: string;
        title?: string;
    }[];
    /** Brand the work was made for (shown with its website and Instagram) */
    client?: {
        name: string;
        website?: string;
        instagram?: string; // handle, without @
    };
    /** Studio where the work was produced */
    studio?: {
        name: string;
        url?: string;
    };
    /** Where the visuals were published (e.g. the brand's Instagram story) */
    featuredIn?: {
        label: string;
        url?: string;
    }[];
    /** Extra links (product page, film...) */
    links?: {
        label: string;
        url: string;
    }[];
    /** Uniform aspect ratio for gallery cells, e.g. "1/1" or "4/5" */
    galleryAspect?: string;
    /** Visuals as they ran in the brand's Instagram story (shown in a story viewer, uncropped 9:16) */
    story?: ProjectStory;
}

export interface ProjectStory {
    /** Instagram handle, without @ */
    account: string;
    /** Brand profile picture */
    avatar: string;
    verified?: boolean;
    /** Shown next to the handle, e.g. "5h" */
    timeAgo?: string;
    caption?: string;
    /** 9:16 frames, in order */
    frames: string[];
    /** Time per frame in ms (default 6000) */
    duration?: number;
}

export interface Content {
    name: string;
    profession: string;
    tagline: string;
    about: string;
    photoUrl: string;
    socials: {
        name: string;
        url: string;
        icon: any;
    }[];
    skills: {
        name: string;
        level: number;
    }[];
    projects: Project[];
    experience: {
        role: string;
        company: string;
        period: string;
        description: string[];
        companyUrl?: string;
    }[];
    contact: {
        email: string;
        phone: string;
        emailJsServiceId: string;
        emailJsTemplateId: string;
        emailJsPublicKey: string;
    };
}
