import type { Content } from './types';
import { Linkedin, Instagram, Youtube } from 'lucide-react';
import { BehanceIcon } from './components/icons/BehanceIcon';
import { ArtStationIcon } from './components/icons/ArtStationIcon';

const MIYSIS = { name: "Miysis", url: "https://www.miysis.be/fr/" };

export const content: Content = {
    name: "Copine Jonathan",
    profession: "CGI Artist",
    tagline: "Crafting digital realities that breathe.",
    about: "I am a junior CGI artist passionate about 3D and high-end product visualization. Highly self-taught and detail-oriented, I constantly challenge myself to improve and refine my work. I specialize in premium product renders, with a strong focus on lighting, materials, and visual quality. Curious and persistent, I actively explore new tools and workflows, including AI-driven technologies, which I see as an essential part of modern CGI production.",
    photoUrl: "/Portrait_2.png",
    socials: [
        { name: "Instagram", url: "https://www.instagram.com/jonathan_copin3/", icon: Instagram },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/jonathan-copine-aa4626351/", icon: Linkedin },
        { name: "Behance", url: "https://www.behance.net/jonathancopine1", icon: BehanceIcon },
        { name: "YouTube", url: "https://www.youtube.com/@JonathanCopine", icon: Youtube },
        { name: "ArtStation", url: "https://www.artstation.com/jonathan_copin3", icon: ArtStationIcon },
    ],
    skills: [
        { name: "AI", level: 80 },
        { name: "Blender", level: 70 },
        { name: "After Effects", level: 70 },
        { name: "3ds Max", level: 60 },
        { name: "Photoshop", level: 60 },
        { name: "Substance Painter", level: 50 },
        { name: "Unity", level: 50 },
        { name: "Houdini", level: 30 }
    ],
    projects: [
        {
            id: "arduenna-aperitivo",
            title: "Arduenna Aperitivo No Alcohol",
            description: "3D packshot and spritz visual for the launch of Arduenna's non-alcoholic aperitivo.",
            longDescription: `Produced at Miysis for Arduenna Spirits.

Creation of a realistic 3D packshot of the Arduenna Aperitivo No Alcohol bottle, along with a spritz visual, for the launch of the brand's non-alcoholic Belgian aperitivo. The packshot is used on Arduenna's official product page.

Software used:
- 3ds Max
- V-Ray`,
            tags: ["3ds Max", "V-Ray"],
            creationDate: "November 2026",
            thumbnailUrl: "/Images_Projets/Arduenna/Arduenna_Aperitivo_NA_hero.jpg",
            gallery: [
                "/Images_Projets/Arduenna/Arduenna_Aperitivo_NA_amber.jpg",
                "/Images_Projets/Arduenna/Arduenna_Aperitivo_NA_cream.jpg"
            ],
            galleryAspect: "4/5",
            category: "Design",
            client: { name: "Arduenna Spirits", website: "https://arduenna-spirits.com", instagram: "arduenna.spirits" },
            studio: MIYSIS,
            featuredIn: [
                { label: "Official product page", url: "https://arduenna-spirits.com/produit/arduenna-aperitivo-no-alcohol/" }
            ]
        },
        {
            id: "fn-herstal",
            title: "FN Herstal",
            description: "CGI film and visuals for FN M3M ENDURANCE®, FN SEA DEFNDER® and Land Day.",
            longDescription: `Produced at Miysis for FN Herstal.

CGI production for three FN Herstal projects:
- FN® M3M ENDURANCE – launch film of the next-generation .50 calibre machine gun
- FN SEA DEFNDER® – remote weapon station visuals, shown on FN's trade-show stand and featured in FN Herstal's official Instagram story
- Land Day

Shots were blocked out in 3D, brought to photorealism with AI video tools, then upscaled and composited.

Software used:
- 3ds Max (3D blocking)
- Kling / Seedance
- Magnific
- After Effects`,
            tags: ["3ds Max", "Kling", "Seedance", "Magnific", "After Effects"],
            creationDate: "October 2026",
            thumbnailUrl: "/Images_Projets/FN_Herstal/FN_M3M_Endurance_thumbnail.jpg",
            // YouTube thumbnail: whole on desktop (large card), framed on the weapon on phones
            thumbnailObjectPositionMobile: "100% 50%",
            cardTitlePosition: "bottom-right",
            heroUrl: "/Images_Projets/FN_Herstal/FN_SEA_DEFNDER_hero.jpg",
            videoUrl: "https://www.youtube.com/watch?v=nLKmEuYEiFc",
            mediaOrder: "video-first",
            gallery: [
                "/Images_Projets/FN_Herstal/FN_SEA_DEFNDER_Stand.jpg",
                "/Images_Projets/FN_Herstal/FN_SEA_DEFNDER_Booth.jpg"
            ],
            galleryAspect: "828/980",
            category: "Animation / CGI",
            client: { name: "FN Herstal", website: "https://fnherstal.com", instagram: "fn_herstal_official" },
            studio: MIYSIS,
            featuredIn: [
                { label: "FN Herstal Instagram story", url: "https://www.instagram.com/fn_herstal_official/" }
            ],
            links: [
                { label: "FN® M3M ENDURANCE film", url: "https://www.youtube.com/watch?v=nLKmEuYEiFc" }
            ]
        },
        {
            id: "nomad-leather-case",
            title: "Nomad Leather Phone Case",
            description: "Premium 3D renders of Nomad's leather phone cases, published in the brand's Instagram story.",
            longDescription: `Produced at Miysis for Nomad.

Creation of realistic 3D renders of Nomad's leather phone cases: a floating hero shot for the "New Phone, New Case" launch and a desk scene highlighting the built-in magnets and wireless charging. Both visuals were published in Nomad's official Instagram story.

Software used:
- 3ds Max
- V-Ray`,
            tags: ["3ds Max", "V-Ray"],
            creationDate: "2026",
            thumbnailUrl: "/Images_Projets/Nomad_Case/Nomad_Case_hero.jpg",
            gallery: [],
            story: {
                account: "nomad",
                avatar: "/Images_Projets/Nomad_Case/nomad_avatar.png",
                verified: true,
                timeAgo: "5h",
                caption: "Both renders ran in Nomad's official Instagram story: the \"New Phone, New Case\" launch visual and the magnetic charging desk scene. Shown here in full, exactly as they were published.",
                frames: [
                    "/Images_Projets/Nomad_Case/Nomad_Story_1.jpg",
                    "/Images_Projets/Nomad_Case/Nomad_Story_2.jpg"
                ]
            },
            category: "Design",
            client: { name: "Nomad", website: "https://nomadgoods.com", instagram: "nomad" },
            studio: MIYSIS,
            featuredIn: [
                { label: "Nomad Instagram story", url: "https://www.instagram.com/nomad/" }
            ]
        },
        {
            id: "tfe-liminal",
            title: "TFE - Liminal",
            description: "Graduation project (TFE) exploring liminal spaces and atmospheric renders.",
            longDescription: `Graduation project (TFE) - Liminal.
A 3D study exploring the atmospheric quality and emotional impact of liminal spaces, utilizing contrast, light, and composition.

Software used:
- Blender
- After Effects
- DaVinci
- Houdini
- Reaper`,
            tags: ["Blender", "After Effects", "DaVinci", "Houdini", "Reaper"],
            creationDate: "June 2026",
            thumbnailUrl: "/Images_Projets/TFE/Photos/magnific_pocLioXehw.jpg",
            heroUrl: "/Images_Projets/TFE/Photos/magnific_pocLioXehw.jpg",
            videoUrl: [
                "https://www.youtube.com/watch?v=YGxlCEHRFa8",
                "https://www.youtube.com/watch?v=2tWuplo4tPA"
            ],
            mediaOrder: "video-first",
            gallery: [
                "/Images_Projets/TFE/Photos/Liminalbjdkq_1.1.1.png",
                "/Images_Projets/TFE/Photos/Still 2026-06-09 163931F_1.1.1S.png",
                "/Images_Projets/TFE/Photos/V_finale_compo_1.6.6.jpg",
                "/Images_Projets/TFE/S_compo_finale_1.4.16.jpg",
                "/Images_Projets/TFE/Photos/M_bras_finale_comp_1.3.11.jpg",
                "/Images_Projets/TFE/Photos/A_finale_comp__details_1.10.3.jpg",
                "/Images_Projets/TFE/Photos/Compteurs_1.11.2.jpg",
                "/Images_Projets/TFE/Photos/Tableau de bort_1.15.1.jpg",
                "/Images_Projets/TFE/Photos/RenderPONTVUTOP_1.3.1.jpg",
                "/Images_Projets/TFE/Photos/Plan_cailloux_1.3.14.jpg",
                "/Images_Projets/TFE/Photos/rocher_2.2.1.jpg",
                "/Images_Projets/TFE/B3A1_Liminal_Image_02.jpg",
                "/Images_Projets/TFE/A_finale_comp_1.10.5.jpg"
            ],
            category: "TFE / CGI",
            mediaAspect: "16/9",
            galleryLayout: "landscape",
            beforeAfters: [
                { before: "/Images_Projets/TFE/Photos/V_clay.jpg", after: "/Images_Projets/TFE/Photos/V_finale_compo_1.6.6.jpg", title: "Clay vs Composite" },
                { before: "/Images_Projets/TFE/Photos/A_clay.jpg", after: "/Images_Projets/TFE/Photos/A_finale_comp_1.10.5.jpg", title: "Clay vs Composite" },
                { before: "/Images_Projets/TFE/Photos/S_clay.jpg", after: "/Images_Projets/TFE/Photos/S_compo_finale_1.4.16.jpg", title: "Clay vs Composite" }
            ],
            flipbooks: [
                {
                    title: "TFE Flyers",
                    images: [
                        "/Images_Projets/TFE/Flyers_FINALE_1.jpg",
                        "/Images_Projets/TFE/Flyers_FINALE_2.png"
                    ],
                    aspectRatio: "A4"
                },
                {
                    title: "TFE Artbook",
                    images: [
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0001.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0002.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0003.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0004.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0005.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0006.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0007.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0008.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0009.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0010.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0011.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0012.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0013.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0014.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0015.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0016.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0017.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0018.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0019.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0020.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0021.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0022.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0023.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0024.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0025.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0026.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0027.jpg",
                        "/Images_Projets/TFE/ARTBOOK/B3A1_Liminal_Artbook_page-0028.jpg"
                    ],
                    aspectRatio: "A4"
                }
            ]
        },
        {
            id: "premium-window-frame",
            title: "Premium window frame",
            description: "Creation of a realistic premium window frame visualization.",
            longDescription: `Creation of a realistic premium window frame visualization.

Software used:
- 3ds Max 2025
- NanoBanana Pro
- After Effects
- Figma`,
            tags: ["3ds Max", "NanoBanana Pro", "ArchViz"],
            creationDate: "January 2026",
            thumbnailUrl: "/projects/premium-window-frame/chassis_fenetre_sections_L_exploded_studio.jpg",
            gallery: [
                "/projects/premium-window-frame/chassis_fenetre_aluminium_coupe_angle_studio_dark_comp.jpg",
                "/projects/premium-window-frame/chassis_fenetre_aluminium_coupe_angle_studio_drak_comp.jpg",
                "/projects/premium-window-frame/chassis_fenetre_aluminium_coupe_angle_studio.jpg",
                "/projects/premium-window-frame/chassis_fenetre_aluminium_detail_coupe_verre_dark_comp_1.jpg",
                "/projects/premium-window-frame/chassis_fenetre_aluminium_detail_coupe_verre.jpg",
                "/projects/premium-window-frame/chassis_fenetre_sections_L_exploded_studio.jpg",
                "/projects/premium-window-frame/chassis_fenetre_comparatif_pvc_aluminium_angle_dark_comp.jpg",
                "/projects/premium-window-frame/chassis_fenetre_comparatif_pvc_aluminium_angle.jpg"
            ],
            category: "Design"
        },
        {
            id: "nomad-apple-watch",
            title: "Nomad Apple Watch Strap",
            description: "Creation of a realistic 3D animation of an Apple Watch strap.",
            longDescription: `Creation of a realistic 3D animation of an Apple Watch strap.

Software used:
- 3ds Max 2025
- V-Ray 7
- After Effects`,
            tags: ["3ds Max 2025", "V-Ray 7", "After Effects"],
            creationDate: "December 2025",
            thumbnailUrl: "/Images_Projets/Nomad/Comp - carre (00338).jpg",
            videoUrl: "https://youtube.com/shorts/31aSaPl9fog",
            protected: true,
            gallery: [],
            category: "Design / Animation",
            mediaAspect: "square"
        },
        {
            id: "truck-simulator",
            title: "Truck Simulator",
            description: "Creation of a cinematic and realistic image of a truck simulator.",
            longDescription: `Creation of a cinematic and realistic image of a truck simulator.

Software used:
- 3ds Max 2025
- NanoBanana Pro`,
            tags: ["3ds Max 2025", "NanoBanana Pro"],
            creationDate: "December 2025",
            thumbnailUrl: "/Images_Projets/John_Cokerill/Rendu_finale_uspcale_finale.jpg",
            gallery: [
                "/Images_Projets/John_Cokerill/Rendu_finale_uspcale_finale.jpg"
            ],
            category: "Design",
            mediaAspect: "16/9",
            galleryLayout: "landscape"
        },
        {
            id: "sand-simulation",
            title: "Sand Simulation",
            description: "Creation of a visual experiment showcasing a luxury logo sculpted procedurally in sand.",
            longDescription: `Creation of a visual experiment showcasing a luxury logo sculpted procedurally in sand.

Software used:
– Houdini
– Redshift
– After Effects`,
            tags: ["Houdini", "Redshift", "After Effects"],
            creationDate: "December 2025",
            thumbnailUrl: "/Images_Projets/Particles_Houdini_Colandmacarthur/IMG_2801.jpeg",
            videoUrl: "https://youtube.com/shorts/d2lZHC32Jyw",
            gallery: [
                "/Images_Projets/Particles_Houdini_Colandmacarthur/IMG_2801.jpeg",
                "/Images_Projets/Particles_Houdini_Colandmacarthur/IMG_2802.jpeg",
                "/Images_Projets/Particles_Houdini_Colandmacarthur/IMG_2803.jpeg",
                "/Images_Projets/Particles_Houdini_Colandmacarthur/IMG_2804.jpeg"
            ],
            category: "Design",
            mediaAspect: "9/16"
        },
        {
            id: "wilo-component-modeling",
            title: "Technical Project: Component Modeling",
            description: "Detailed technical modeling and rendering of complex circulator pump components.",
            longDescription: `Creation of a realistic 3D packshot of a technical product :

Software used:

- 3ds Max 2025
- V-Ray 7
- Nano Banana Pro by Gemini 3`,
            tags: ["3ds Max 2025", "V-Ray 7", "Nano Banana Pro"],
            creationDate: "November 2025",
            thumbnailUrl: "/Images_Projets/Wilo/Wilo_boite_final.jpg",
            gallery: [
                "/Images_Projets/Wilo/Gemini_Generated_Image_tm9rbmtm9rbmtm9r.jpg",
                "/Images_Projets/Wilo/Gemini_Generated_Image_2b6om52b6om52b6o.jpg",
                "/Images_Projets/Wilo/Element_2.RGB_color.0000.jpg",
                "/Images_Projets/Wilo/Element_2.RGB_color.00001.jpg",
                "/Images_Projets/Wilo/Gemini_Generated_Image_2lqkws2lqkws2lqk.png",
                "/Images_Projets/Wilo/Gemini_Generated_Image_d03hved03hved03h.png",
                "/Images_Projets/Wilo/Gemini_Generated_Image_t82g6kt82g6kt82g.jpg",
                "/Images_Projets/Wilo/Gemini_Generated_Image_7tz7ek7tz7ek7tz7.jpg",
                "/Images_Projets/Wilo/Gemini_Generated_Image_igf50gigf50gigf5.jpg",
                "/Images_Projets/Wilo/Gemini_Generated_Image_u5md3hu5md3hu5md.jpg",
                "/Images_Projets/Wilo/Gemini_Generated_Image_5cs5ho5cs5ho5cs5.jpg",
                "/Images_Projets/Wilo/Gemini_Generated_Image_o6gp5io6gp5io6gp.jpg",
                "/Images_Projets/Wilo/Gemini_Generated_Image_dmi2hvdmi2hvdmi2.png",
                "/Images_Projets/Wilo/Gemini_Generated_Image_lpyfx1lpyfx1lpyf.jpg",
                "/Images_Projets/Wilo/1_1.jpg",
                "/Images_Projets/Wilo/2_1.jpg",
                "/Images_Projets/Wilo/3_1.jpg",
                "/Images_Projets/Wilo/4_1.jpg"
            ],
            category: "Design"
        },
        {
            id: "devialet-mania",
            title: "Devialet Mania",
            description: "Creation of a realistic 3D packshot of a technical product.",
            longDescription: `Creation of a realistic 3D packshot of a technical product

Software used:

- 3ds Max 2026
- V-Ray 7`,
            tags: ["3ds Max 2026", "V-Ray 7"],
            creationDate: "September 2025",
            thumbnailUrl: "/Images_Projets/Devialet/Rendu_Devialet_Mania_1.jpeg",
            gallery: [
                "/Images_Projets/Devialet/Rendu_Devialet_Mania_1.jpeg",
                "/Images_Projets/Devialet/Rendu_Devialet_Mania_2.jpeg",
                "/Images_Projets/Devialet/Rendu_Devialet_Mania_3.jpeg",
                "/Images_Projets/Devialet/Rendu_Devialet_Mania_4.jpeg"
            ],
            category: "Design"
        },
        {
            id: "premium-microphone",
            title: "Premium Microphone",
            description: "Creation of a realistic 3D packshot of a technical product.",
            longDescription: `Creation of a realistic 3D packshot of a technical product :

Software used:

- 3ds Max 2025
- V-Ray 7
- Post-production : After Effect

Comparison : Post-Production render vs Raw render`,
            tags: ["3ds Max 2025", "V-Ray 7", "After Effects"],
            creationDate: "September 2025",
            thumbnailUrl: "/Images_Projets/Mic/Mike_v1__02 (0-00-01-11).jpg",
            gallery: [
                "/Images_Projets/Mic/Mike_v1__02 (0-00-01-11).jpg",
                "/Images_Projets/Mic/Mike_v2__03_argent.jpg",
                "/Images_Projets/Mic/Mike_close_up_argent_1.jpg",
                "/Images_Projets/Mic/Mike_close_up.jpg"
            ],
            category: "Design"
        },
        {
            id: "ikea-lockers",
            title: "IKEA Lockers",
            description: "Creation of a realistic 3D packshot of a technical product.",
            longDescription: `Creation of a realistic 3D packshot of a technical product :

Software used:

- 3ds Max 2026
- V-Ray 7`,
            tags: ["3ds Max 2026", "V-Ray 7"],
            creationDate: "July 2025",
            thumbnailUrl: "/Images_Projets/IKEA/camera1.jpg",
            thumbnailObjectPosition: "40% center",
            heroUrl: "/Images_Projets/IKEA/all.jpg",
            videoUrl: "https://youtu.be/vno5Iq12l7E",
            galleryLayout: "mixed",
            photoGrid: [
                "/Images_Projets/IKEA/all.jpg",
                "/Images_Projets/IKEA/Flag1.jpg",
                "/Images_Projets/IKEA/lockers.jpg",
                "/Images_Projets/IKEA/camionette.jpg",
                "/Images_Projets/IKEA/roulette.jpg",
                "/Images_Projets/IKEA/screen.jpg",
                "/Images_Projets/IKEA/lock.jpg",
                "/Images_Projets/IKEA/lockers1.jpg",
                "/Images_Projets/IKEA/camera.jpg",
                "/Images_Projets/IKEA/Flag2.jpg"
            ],
            gallery: [],
            category: "Design"
        },
        {
            id: "passage-between-worlds",
            title: "Passage between worlds",
            description: "Creation of Two Environments + Portal.",
            longDescription: `Creation of Two Environments + Portal
            
Software used:

- Unity (environment + lights, real-time)
- Bridge, Megascan (Import)
- Blender (Modeling)
- Substance Painter (Textures)`,
            tags: ["Unity", "Blender", "Substance Painter"],
            creationDate: "June 2025",
            thumbnailUrl: "/Images_Projets/Visu_Champs/IMG_2169.jpg",
            videoUrl: "https://youtu.be/Iw1NlIPODSU",
            galleryLayout: "landscape",
            gallery: [
                "/Images_Projets/Visu_Champs/IMG_2169.jpg"
            ],
            category: "Environment"
        },
        {
            id: "pixar-lamp",
            title: "Pixar Lamp",
            description: "Pixar Lamp Integration.",
            longDescription: `Pixar Lamp Integration

Software Used:

- After Effects (Motion Tracking, FX)
- Blender (Rigging, Animation, Rendering)`,
            tags: ["Blender", "After Effects"],
            creationDate: "June 2025",
            thumbnailUrl: "/Images_Projets/Lamp_PIX/Lampe_image.png",
            videoUrl: "https://youtu.be/OyZ-2446xy8",
            galleryLayout: "landscape",
            gallery: [
                "/Images_Projets/Lamp_PIX/Lampe_image.png"
            ],
            category: "Animation / VFX"
        },
        {
            id: "the-big-robots",
            title: "The big robots",
            description: "Giant Robot Integration.",
            longDescription: `Giant Robot Integration

Software used:

- After Effects (Motion Tracking, FX)
- Blender (Rigging, Animation, Rendering)
- Reapper (SFX, Sound Design)`,
            tags: ["Blender", "After Effects", "Reaper"],
            creationDate: "June 2025",
            thumbnailUrl: "/Images_Projets/Mecha_VFX/B2A2_Copine_J_Mecha.jpg",
            thumbnailObjectPosition: "center top",
            heroObjectPosition: "center top",
            videoUrl: [
                "https://youtu.be/osA_DOZgpCc",
                "https://youtu.be/5Mjzo-s9jwY"
            ],
            moreVideos: {
                title: "Rig / Modeling",
                videos: [
                    "https://youtu.be/eERS8d7Y2ac",
                    "https://youtu.be/iNzPuvzwZOo"
                ]
            },
            gallery: [
                "/Images_Projets/Mecha_VFX/B2A2_Copine_J_Mecha.jpg"
            ],
            category: "Animation / VFX"
        },
        {
            id: "architecture",
            title: "Architecture",
            description: "3D rendering of Ballarat Community Health Primary Facility.",
            longDescription: `3D rendering of Ballarat Community Health Primary Facility

Software used:

- Blender (Modeling)
- Substance Painter (Textures)`,
            tags: ["Blender", "Substance Painter"],
            creationDate: "December 2024",
            thumbnailUrl: "/Images_Projets/Archi/rendu_archi_final1.jpg",
            galleryLayout: "architecture",
            gallery: [
                "/Images_Projets/Archi/B2-A2_Copine_J_Archi_2024.jpg",
                "/Images_Projets/Archi/B2-A2_Copine_J_Archi_Clay_Wire_2024.jpg",
                "/Images_Projets/Archi/B2-A2_Copine_J_Archi_Comparatif_2024.jpg"
            ],
            category: "ArchViz"
        },
        {
            id: "vfx-animation",
            title: "VFX Animation",
            description: "3D VFX Animation. Animation of a car in the Back to the Future theme.",
            longDescription: `3D VFX Animation. Animation of a car in the Back to the Future theme.

Software used:

- Blender (Modeling + Car Animation)
- After Effect (Composition)`,
            tags: ["Blender", "After Effects"],
            creationDate: "December 2024",
            thumbnailUrl: "/Images_Projets/Retour_vers_le_futur/Ai Ehance.jpg",
            videoUrl: [
                "https://youtu.be/smwLxu6IsNE",
                "https://youtu.be/SR6lfI_yM84"
            ],
            gallery: [
                "/Images_Projets/Retour_vers_le_futur/Ai Ehance.jpg"
            ],
            category: "Animation / VFX"
        },
        {
            id: "environment-cabane",
            title: "Environment",
            description: "Creation of a 3D environment.",
            longDescription: `Creation of a 3D environment

Software used:

- Unity (environment + lights)
- Bridge, Megascan (Import)`,
            tags: ["Unity", "Megascan"],
            creationDate: "December 2024",
            thumbnailUrl: "/Images_Projets/Enviro_Cabane/B2A2_Copine_J_Envi.jpg",
            galleryLayout: "landscape",
            gallery: [
                "/Images_Projets/Enviro_Cabane/B2A2_Copine_J_Envi.jpg"
            ],
            category: "Environment"
        }
    ],
    experience: [
        {
            role: "INTERNSHIP",
            company: "Miysis – Juprelle, Belgium",
            period: "November 2025 – February 2026",
            description: [
                "Design Department"
            ],
            companyUrl: "https://www.miysis.be/fr/"
        },
        {
            role: "BACHELOR'S DEGREE",
            company: "Haute École Albert Jacquard – Computer Graphics Campus",
            period: "2023 – 2026",
            description: [
                "Specialization: Visual Effects (VFX)",
                "Graduated with High Honors (Grande Distinction) in June 2026"
            ]
        },
        {
            role: "STUDENT EMPLOYMENT",
            company: "Gamma, Carrefour & Delhaize (Bastogne & Pommerloch)",
            period: "2019 – 2025",
            description: [
                "Cashier",
                "Shelf Stocker / Shelf Replenishment Assistant"
            ]
        },
        {
            role: "SECONDARY EDUCATION",
            company: "Notre-Dame Seminary of Bastogne",
            period: "2017 – 2023",
            description: [
                "Focus: Economics, English (First Language), and Technology"
            ]
        }
    ],
    contact: {
        email: "jonathan.copin3@gmail.com",
        phone: "+3247403103",
        emailJsServiceId: "service_hy3ses8",
        emailJsTemplateId: "template_mode1yp",
        emailJsPublicKey: "ePyPbzLi4Z2nxxaPK"
    }
}
