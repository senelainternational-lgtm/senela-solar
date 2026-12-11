const ourServiceLinks = [
	{ label: 'Website Development', to: '/services/web-development' },
	{ label: 'Software Development', to: '/services/software-development' },
	{ label: 'Ecommerce Development', to: '/services/ecommerce-development' },
	{ label: 'CRM Management', to: '/services/crm-management' },
	{ label: 'Digital Marketing', to: '/services/digital-marketing-agency' },
	{ label: 'AI Video Creation', to: '/services/ai-video-generation' },
	{ label: 'WhatsApp Lead Management', to: '/services/whatsapp-api-integration' },
	{ label: 'AI Calling', to: '/services/ai-calling' },
	{ label: 'AI Chatbot', to: '/services/ai-chatbot' },
];

export const navLinks = [
	{ label: 'Home', to: '/' },
	{ label: 'About Us', to: '/about' },
	{
		label: 'Our Services',
		children: ourServiceLinks,
	},
	{ label: 'Testimonials', to: '/testimonials' },
	{ label: 'Contact', to: '/contact' },
];
