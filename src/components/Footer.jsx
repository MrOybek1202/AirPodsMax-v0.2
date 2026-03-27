import { motion } from 'framer-motion'
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'

export default function Footer() {
	const footerLinks = {
		'Shop and Learn': [
			'Mac',
			'iPad',
			'iPhone',
			'Watch',
			'AirPods',
			'TV & Home',
			'AirTag',
			'Accessories',
			'Gift Cards',
		],
		Services: [
			'Apple Music',
			'Apple TV+',
			'Apple Fitness+',
			'Apple Arcade',
			'Apple News+',
			'Apple One',
			'Apple Card',
			'Apple Books',
			'Apple Podcasts',
		],
		Support: [
			'iPhone Support',
			'Mac Support',
			'iPad Support',
			'Watch Support',
			'AirPods Support',
			'TV Support',
			'Beats Support',
			'Contact Support',
			'Service & Repair',
		],
		'About Apple': [
			'Newsroom',
			'Apple Leadership',
			'Career Opportunities',
			'Investors',
			'Ethics & Compliance',
			'Events',
			'Contact Apple',
			'Environment',
			'Privacy',
		],
	}

	return (
		<footer className='bg-surface border-t border-border'>
			<div className='max-w-7xl h-[91vh] mx-auto px-4 sm:px-6 lg:px-8 py-12'>
				{/* Main Footer Content */}
				<div className='grid grid-cols-2 md:grid-cols-4 gap-8 mb-16'>
					{Object.entries(footerLinks).map(([title, links], index) => (
						<motion.div
							key={title}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
							viewport={{ once: true }}
						>
							<h3 className='text-sm font-semibold text-foreground mb-4'>
								{title}
							</h3>
							<ul className='space-y-2'>
								{links.map(link => (
									<li key={link}>
										<a
											href='#'
											className='text-sm text-muted-foreground hover:text-foreground transition-colors duration-200'
										>
											{link}
										</a>
									</li>
								))}
							</ul>
						</motion.div>
					))}
				</div>

				{/* Social Media Links */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.4 }}
					viewport={{ once: true }}
					className='flex justify-center gap-6 py-8 border-t border-border'
				>
					{[
						{ Icon: Facebook, label: 'Facebook' },
						{ Icon: Twitter, label: 'Twitter' },
						{ Icon: Instagram, label: 'Instagram' },
						{ Icon: Youtube, label: 'YouTube' },
					].map(({ Icon, label }) => (
						<motion.a
							key={label}
							href='#'
							whileHover={{ scale: 1.1 }}
							whileTap={{ scale: 0.95 }}
							className='w-10 h-10 rounded-full bg-muted hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-all duration-300'
							aria-label={label}
						>
							<Icon className='w-5 h-5' />
						</motion.a>
					))}
				</motion.div>

				{/* Bottom Footer */}
				<div className='pt-8 border-t border-border'>
					<div className='flex flex-col md:flex-row justify-between items-center gap-4'>
						<p className='text-sm text-muted-foreground'>
							© 2024 Apple Inc. All rights reserved.
						</p>
						<div className='flex flex-wrap gap-4 text-sm'>
							<a
								href='#'
								className='text-muted-foreground hover:text-foreground transition-colors'
							>
								Privacy Policy
							</a>
							<span className='text-muted-foreground'>|</span>
							<a
								href='#'
								className='text-muted-foreground hover:text-foreground transition-colors'
							>
								Terms of Use
							</a>
							<span className='text-muted-foreground'>|</span>
							<a
								href='#'
								className='text-muted-foreground hover:text-foreground transition-colors'
							>
								Sales Policy
							</a>
							<span className='text-muted-foreground'>|</span>
							<a
								href='#'
								className='text-muted-foreground hover:text-foreground transition-colors'
							>
								Legal
							</a>
							<span className='text-muted-foreground'>|</span>
							<a
								href='#'
								className='text-muted-foreground hover:text-foreground transition-colors'
							>
								Site Map
							</a>
						</div>
					</div>
				</div>
			</div>
		</footer>
	)
}
