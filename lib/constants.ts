import { Project, Service } from '@/types';

export const PROJECTS: Project[] = [
    {
        id: 'void-house',
        title: 'THE VOID HOUSE',
        location: 'Kyoto, Japan',
        year: '2023',
        category: 'Residential',
        description: 'A minimal concrete residence focused on negative space and light manipulation. Designed for meditation and silence.',
        imageUrl: 'https://images.unsplash.com/photo-1756706718604-ef4af3970e33?q=80&w=2000',
        outcome: 'Seamless integration of indoor-outdoor flow via negative-space courtyards.',
        brief: 'The client requested a sanctuary removed from the urban density of Kyoto, utilizing raw materials.',
        solution: 'A series of cast-in-place concrete volumes arranged around three internal voids.',
        size: '220 sqm',
        stage: 'Completed',
        constraints: 'Dense urban site, strict local height regulations, seismic requirements.',
        approach: 'Brutalist minimalism, biophilic courtyards, thermal mass optimization.'
    },
    {
        id: 'moss-bunker',
        title: 'MOSS BUNKER',
        location: 'Berlin, Germany',
        year: '2024',
        category: 'Interiors',
        description: 'Adaptive reuse of a WWII bunker into a sustainable vertical farm and living space.',
        imageUrl: 'https://images.unsplash.com/photo-1754660000137-e083fc364565?q=80&w=2000',
        outcome: 'Breathed life into 2m thick concrete walls with biophilic interventions.',
        brief: 'Conversion of a historical military structure into a carbon-neutral mixed-use facility.',
        solution: 'Hydroponic walls served as natural insulators while maintaining structural integrity.',
        size: '1200 sqm',
        stage: 'Completed',
        constraints: 'Grade II listed structure, no external window alterations allowed, poor ventilation.',
        approach: 'Internal vertical voids, hydroponic air filtration, adaptive lighting systems.'
    },
    {
        id: 'sky-cliff',
        title: 'SKY CLIFF',
        location: 'Reykjavic, Iceland',
        year: '2024',
        category: 'Commercial',
        description: 'A glass and steel structure cantilevered over the volcanic landscape, blending danger with luxury.',
        imageUrl: 'https://images.unsplash.com/photo-1758727667351-bf372faa35b2?q=80&w=2000',
        outcome: 'A 20m cantilever that defies gravity and provides 270° views of the coast.',
        brief: 'Create a landmark observatory and spa at the edge of the Snaefellsnes peninsula.',
        solution: 'Steel skeleton anchored deep into basalt bedrock, wrapped in smart-tinting glass.',
        size: '450 sqm',
        stage: 'In Planning',
        constraints: 'Extreme wind loads, volcanic soil instability, remote logistics.',
        approach: 'Deep-bore steel piles, aerodynamic glass envelope, geothermal heating.'
    },
    {
        id: 'glass-pavilion',
        title: 'GLASS PAVILION',
        location: 'Milan, Italy',
        year: '2023',
        category: 'Commercial',
        description: 'A transparent multi-use space that disappears into the surrounding parkland, using revolutionary structural glass.',
        imageUrl: 'https://images.unsplash.com/photo-1763420250988-9085a8bc5053?q=80&w=2000',
        outcome: 'Achieved 95% transparency while maintaining high thermal efficiency.',
        brief: 'The client wanted a showroom that wouldn\'t obstruct views of the historical Sempione Park.',
        solution: 'Self-supporting glass fins and triple-layered low-E glass panels.',
        size: '180 sqm',
        stage: 'Completed',
        constraints: 'Historical zoning, bird-strike prevention requirements, maximum transparency goals.',
        approach: 'Minimalist transparency, structural glass engineering, low-visibility structural nodes.'
    },
    {
        id: 'the-monolith',
        title: 'THE MONOLITH',
        location: 'Oslo, Norway',
        year: '2024',
        category: 'Residential',
        description: 'A single-family residence carved from dark granite and light timber, overlooking the fjords.',
        imageUrl: 'https://images.unsplash.com/photo-1760067537293-6b30141d6a52?q=80&w=2000',
        outcome: 'A structure that feels like an extension of the natural rock formations.',
        brief: 'A private retreat for an artist, requiring both vast views and secluded work spaces.',
        solution: 'Split-level design following the natural topography, with a cantilevered workshop.',
        size: '310 sqm',
        stage: 'Under Construction',
        constraints: 'Steep granite terrain, sub-zero winter construction, strict environmental impact regulations.',
        approach: 'Contextual brutalism, timber-lined interiors, topographical integration.'
    },
    {
        id: 'urban-forest',
        title: 'URBAN FOREST',
        location: 'Singapore',
        year: '2023',
        category: 'Mixed-Use',
        description: 'A vertical garden tower that integrates 4,000 square meters of greenery into a high-density urban core.',
        imageUrl: 'https://images.unsplash.com/photo-1755124130062-891f856c8a66?q=80&w=2000',
        outcome: 'Reduced local ambient temperature by 2°C through evapotranspiration.',
        brief: 'Design a sustainable retail and office hub that meets Singapore\'s Green Mark Platinum standards.',
        solution: 'Automated irrigation systems integrated into external terracing.',
        size: '12500 sqm',
        stage: 'Completed',
        constraints: 'Tropical humidity, pest management in vertical gardens, high structural loads from soil.',
        approach: 'Biophilic urbanism, sustainable water management, vertical agriculture.'
    },
    {
        id: 'basalt-studio',
        title: 'BASALT STUDIO',
        location: 'Vancouver, Canada',
        year: '2024',
        category: 'Interiors',
        description: 'A transformation of an industrial warehouse into a high-performance design laboratory using raw stone and steel.',
        imageUrl: 'https://images.unsplash.com/photo-1761948467556-b308a6b01f3b?q=80&w=2000',
        outcome: 'A versatile workspace that inspires creativity through material honesty.',
        brief: 'Create a headquarters for a tech startup that avoids the typical corporate office aesthetic.',
        solution: 'Exposed structural steel paired with raw basalt flooring and local cedar accents.',
        size: '850 sqm',
        stage: 'Completed',
        constraints: 'Acoustic control in an open-plan warehouse, seismic retrofitting, limited natural light.',
        approach: 'Industrial chic, acoustic timber baffling, dynamic lighting zones.'
    }
];

export const SERVICES: Service[] = [
    {
        id: 'arch',
        title: 'Full Architecture',
        description: 'Comprehensive design from conceptualization to final site handover. Ideal for new builds.',
        deliverables: ['Feasibility Studies', '3D Visualization', 'Planning Applications', 'Construction Drawings'],
        timeline: '12-24 months'
    },
    {
        id: 'interior',
        title: 'Interior Design',
        description: 'Curation of materials, lighting, and bespoke furniture to complete the space.',
        deliverables: ['Material Palettes', 'Furniture Selection', 'Custom Joinery', 'Lighting Plans'],
        timeline: '4-8 months'
    },
    {
        id: 'planning',
        title: 'Planning & Drawings',
        description: 'Detailed technical documentation for complex site approvals and permits.',
        deliverables: ['Site Surveys', 'Technical Details', 'Regulation Compliance', 'Consultant Coordination'],
        timeline: '3-6 months'
    }
];

export const TESTIMONIALS = [
    {
        quote: "TERRAFORM transformed our vision into a structural masterpiece that feels alive.",
        author: "Elena Vance",
        project: "The Void House"
    },
    {
        quote: "Their mastery of light and concrete is unparalleled in modern architecture.",
        author: "Dr. Aris Thorne",
        project: "Sky Cliff"
    },
    {
        quote: "Adaptive reuse at its finest. They turned a cold bunker into a warm, biophilic home.",
        author: "Marcus Solis",
        project: "Moss Bunker"
    },
    {
        quote: "Every detail feels intentional. The space doesn't just look good; it breathes and moves.",
        author: "Sarah Jenkins",
        project: "The Monolith"
    }
];

export const FAQS = [
    {
        q: "What is your typical budget range?",
        a: "We specialize in high-end residential and commercial projects typically starting at $750k USD."
    },
    {
        q: "Do you handle planning permissions?",
        a: "Yes, we handle all local authority negotiations and technical submissions."
    },
    {
        q: "How long does a typical project take?",
        a: "Timelines vary, but expect 6 months for design/planning and 12+ months for construction."
    },
    {
        q: "Do you offer international services?",
        a: "TERRAFORM operates globally. We have active project sites across Europe, Asia, and North America, utilizing local partners for site supervision."
    },
    {
        q: "How do you integrate sustainability?",
        a: "Sustainability is at the core of our philosophy. We prioritize passive solar design, geothermal heating, and low-carbon materials like hempcrete and recycled timber."
    },
    {
        q: "Can I customize the material palette?",
        a: "Absolutely. We work closely with clients to curate a material palette that reflects their vision while maintaining our standard of structural integrity and aesthetic harmony."
    }
];
