export interface ServiceSubcategory {
    id: string;
    title: string;
    description: string;
    benefits: string[];
}

export interface ServiceCategory {
    id: string;
    title: string;
    slug: string;
    description: string;
    icon: string;
    subcategories: ServiceSubcategory[];
}

export const services: ServiceCategory[] = [
    {
        id: 'healthcare-management',
        title: 'Healthcare Management',
        slug: 'healthcare-management',
        description: 'Comprehensive healthcare management solutions to optimize your facility operations and improve patient outcomes.',
        icon: 'hospital',
        subcategories: [
            {
                id: 'hospital-operations',
                title: 'Hospital Operations Optimization',
                description: 'Streamline hospital workflows, reduce costs, and improve operational efficiency across all departments.',
                benefits: ['Reduced operational costs by up to 30%', 'Improved staff productivity', 'Enhanced resource utilization', 'Streamlined workflows']
            },
            {
                id: 'clinical-workflow',
                title: 'Clinical Workflow Design',
                description: 'Design and implement efficient clinical workflows that enhance patient care and staff satisfaction.',
                benefits: ['Reduced patient wait times', 'Improved care coordination', 'Enhanced documentation accuracy', 'Better staff allocation']
            },
            {
                id: 'revenue-cycle',
                title: 'Revenue Cycle Management',
                description: 'Maximize revenue capture and minimize claim denials with our comprehensive revenue cycle solutions.',
                benefits: ['Increased revenue capture', 'Reduced claim denials', 'Faster payment cycles', 'Improved cash flow']
            },
            {
                id: 'patient-experience',
                title: 'Patient Experience Improvement',
                description: 'Transform the patient journey from admission to discharge for better satisfaction scores.',
                benefits: ['Higher patient satisfaction scores', 'Improved patient loyalty', 'Better online reviews', 'Increased referrals']
            },
            {
                id: 'digital-health',
                title: 'Digital Health Transformation',
                description: 'Embrace digital technologies to modernize your healthcare delivery and operations.',
                benefits: ['Telemedicine integration', 'EHR optimization', 'Digital patient engagement', 'Data-driven decisions']
            }
        ]
    },
    {
        id: 'facility-management',
        title: 'Facility Management',
        slug: 'facility-management',
        description: 'Expert facility management services to ensure your healthcare environment is safe, efficient, and compliant.',
        icon: 'building',
        subcategories: [
            {
                id: 'facility-planning',
                title: 'Healthcare Facility Planning',
                description: 'Strategic planning for new facilities or renovations that maximize efficiency and patient care.',
                benefits: ['Optimized space utilization', 'Future-proof designs', 'Regulatory compliance', 'Cost-effective layouts']
            },
            {
                id: 'equipment-lifecycle',
                title: 'Equipment Lifecycle Management',
                description: 'Manage your medical equipment from acquisition to disposal for maximum ROI.',
                benefits: ['Extended equipment lifespan', 'Reduced downtime', 'Better capital planning', 'Compliance maintenance']
            },
            {
                id: 'biomedical-engineering',
                title: 'Biomedical Engineering Support',
                description: 'Technical support and maintenance for all your biomedical equipment needs.',
                benefits: ['Expert technical support', 'Preventive maintenance', 'Calibration services', 'Staff training']
            },
            {
                id: 'safety-audits',
                title: 'Safety & Infection Control Audits',
                description: 'Comprehensive audits to ensure your facility meets all safety and infection control standards.',
                benefits: ['Regulatory compliance', 'Risk reduction', 'Staff safety', 'Patient protection']
            },
            {
                id: 'maintenance-strategy',
                title: 'Maintenance Strategy Consulting',
                description: 'Develop proactive maintenance strategies to minimize downtime and extend asset life.',
                benefits: ['Reduced maintenance costs', 'Predictive maintenance', 'Asset optimization', 'Minimal disruptions']
            }
        ]
    },
    {
        id: 'medical-management',
        title: 'Medical Management',
        slug: 'medical-management',
        description: 'Strategic medical management solutions to enhance clinical quality and physician performance.',
        icon: 'stethoscope',
        subcategories: [
            {
                id: 'staffing-optimization',
                title: 'Medical Staffing Optimization',
                description: 'Optimize your medical staff allocation and scheduling for better care delivery.',
                benefits: ['Optimized staff ratios', 'Reduced overtime costs', 'Improved work-life balance', 'Better patient coverage']
            },
            {
                id: 'clinical-governance',
                title: 'Clinical Governance Models',
                description: 'Implement robust clinical governance frameworks for quality assurance and accountability.',
                benefits: ['Quality assurance', 'Risk management', 'Performance monitoring', 'Continuous improvement']
            },
            {
                id: 'credentialing',
                title: 'Credentialing & Privileging',
                description: 'Streamlined credentialing processes to ensure qualified medical staff.',
                benefits: ['Streamlined processes', 'Compliance assurance', 'Faster onboarding', 'Quality verification']
            },
            {
                id: 'policy-development',
                title: 'Medical Policy Development',
                description: 'Develop comprehensive medical policies aligned with best practices and regulations.',
                benefits: ['Evidence-based policies', 'Regulatory alignment', 'Standardized care', 'Risk mitigation']
            },
            {
                id: 'quality-safety',
                title: 'Quality & Patient Safety Programs',
                description: 'Implement programs that prioritize patient safety and clinical quality.',
                benefits: ['Reduced adverse events', 'Quality metrics improvement', 'Culture of safety', 'Accreditation readiness']
            }
        ]
    },
    {
        id: 'governance',
        title: 'Governance',
        slug: 'governance',
        description: 'Healthcare governance solutions to ensure compliance, manage risks, and guide strategic decisions.',
        icon: 'shield',
        subcategories: [
            {
                id: 'healthcare-compliance',
                title: 'Healthcare Compliance (JCI, NABH, ISO)',
                description: 'Navigate complex regulatory requirements and achieve prestigious healthcare accreditations.',
                benefits: ['Accreditation achievement', 'Regulatory compliance', 'Quality benchmarking', 'Market differentiation']
            },
            {
                id: 'risk-management',
                title: 'Risk Management',
                description: 'Identify, assess, and mitigate risks across your healthcare organization.',
                benefits: ['Risk identification', 'Mitigation strategies', 'Insurance optimization', 'Crisis preparedness']
            },
            {
                id: 'legal-advisory',
                title: 'Healthcare Legal Advisory',
                description: 'Expert legal guidance on healthcare regulations, contracts, and liability.',
                benefits: ['Legal compliance', 'Contract review', 'Liability protection', 'Regulatory guidance']
            },
            {
                id: 'ethical-framework',
                title: 'Ethical Framework Development',
                description: 'Establish ethical guidelines and frameworks for clinical and business decisions.',
                benefits: ['Ethical guidelines', 'Decision frameworks', 'Stakeholder trust', 'Cultural integrity']
            },
            {
                id: 'board-advisory',
                title: 'Board & Executive Advisory',
                description: 'Strategic advisory services for healthcare boards and executive leadership.',
                benefits: ['Strategic guidance', 'Performance oversight', 'Governance best practices', 'Leadership development']
            }
        ]
    },
    {
        id: 'project-management',
        title: 'Project Management',
        slug: 'project-management',
        description: 'End-to-end healthcare project management for successful outcomes on time and within budget.',
        icon: 'clipboard',
        subcategories: [
            {
                id: 'hospital-construction',
                title: 'Hospital Construction Projects',
                description: 'Manage complex hospital construction projects from planning to completion.',
                benefits: ['On-time delivery', 'Budget control', 'Quality assurance', 'Stakeholder coordination']
            },
            {
                id: 'equipment-procurement',
                title: 'Medical Equipment Procurement',
                description: 'Strategic procurement of medical equipment with optimal pricing and specifications.',
                benefits: ['Cost optimization', 'Quality assurance', 'Vendor management', 'Lifecycle planning']
            },
            {
                id: 'turnkey-projects',
                title: 'Turnkey Healthcare Projects',
                description: 'Complete turnkey solutions for new healthcare facilities and expansions.',
                benefits: ['Single point of contact', 'Integrated solutions', 'Faster time-to-market', 'Reduced complexity']
            },
            {
                id: 'health-it',
                title: 'Health IT Implementation',
                description: 'Successful implementation of health information technology systems.',
                benefits: ['Smooth transitions', 'User adoption', 'System integration', 'Data migration']
            },
            {
                id: 'timeline-cost',
                title: 'Timeline & Cost Control',
                description: 'Rigorous project control methodologies to keep projects on track.',
                benefits: ['Real-time monitoring', 'Early issue detection', 'Resource optimization', 'Stakeholder reporting']
            }
        ]
    }
];

export const organizationTypes = [
    { value: 'hospital', label: 'Hospital' },
    { value: 'clinic', label: 'Clinic' },
    { value: 'investor', label: 'Healthcare Investor' },
    { value: 'government', label: 'Government Body' },
    { value: 'other', label: 'Other' }
];

export const budgetRanges = [
    { value: 'under-50k', label: 'Under $50,000' },
    { value: '50k-100k', label: '$50,000 - $100,000' },
    { value: '100k-500k', label: '$100,000 - $500,000' },
    { value: '500k-1m', label: '$500,000 - $1,000,000' },
    { value: 'over-1m', label: 'Over $1,000,000' }
];

export const contactMethods = [
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone Call' },
    { value: 'video', label: 'Video Call' }
];
