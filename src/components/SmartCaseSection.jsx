import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Battery, Shield, Zap } from 'lucide-react'
import { useRef } from 'react'

export default function SmartCaseSection() {
	const ref = useRef(null)
	const isInView = useInView(ref, { once: false, amount: 0.3 })
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ['start end', 'end start'],
	})

	const y = useTransform(scrollYProgress, [0, 1], [100, -100])

	return (
		<section ref={ref} className='sec py-24 sm:py-32 bg-background'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
					transition={{ duration: 0.8 }}
					className='text-center mb-20'
				>
					<h2 className='text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight'>
						Smart Case & Battery
					</h2>
					<p className='text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto'>
						When stored in their soft, slim Smart Case, AirPods Max enter an
						ultra‑low‑power state that preserves charge.
					</p>
				</motion.div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center'>
					{/* Image */}
					<motion.div
						style={{ y }}
						initial={{ opacity: 0, scale: 0.9 }}
						animate={
							isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
						}
						transition={{ duration: 0.8 }}
						className='order-2 lg:order-1'
					>
						<div className='relative aspect-square rounded-3xl overflow-hidden bg-surface shadow-2xl'>
							<img
								src='https://images.unsplash.com/photo-1628329567705-f8f7150c3cff?w=800&q=80'
								alt='Smart Case'
								className='w-full h-full object-cover'
							/>
						</div>
					</motion.div>

					{/* Content */}
					<div className='order-1 lg:order-2 space-y-8'>
						{[
							{
								icon: Battery,
								title: '20 Hours of Listening',
								description:
									'Up to 20 hours of listening, movie watching, or talk time with Active Noise Cancellation and spatial audio enabled.',
							},
							{
								icon: Zap,
								title: 'Quick Charge',
								description:
									'Just 5 minutes of charging provides around 1.5 hours of listening time via the Lightning connector.',
							},
							{
								icon: Shield,
								title: 'Ultra-Low Power Mode',
								description:
									'The Smart Case puts AirPods Max in an ultra-low-power state to preserve battery charge.',
							},
						].map((feature, index) => (
							<motion.div
								key={index}
								initial={{ opacity: 0, x: 30 }}
								animate={
									isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }
								}
								transition={{ duration: 0.6, delay: index * 0.1 }}
								className='flex gap-4 items-start p-6 rounded-2xl hover:bg-muted transition-all duration-300'
							>
								<div className='flex-shrink-0'>
									<div className='w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center'>
										<feature.icon className='w-6 h-6 text-accent' />
									</div>
								</div>
								<div>
									<h3 className='text-xl font-semibold text-foreground mb-2'>
										{feature.title}
									</h3>
									<p className='text-base text-muted-foreground leading-relaxed'>
										{feature.description}
									</p>
								</div>
							</motion.div>
						))}

						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
							transition={{ duration: 0.6, delay: 0.4 }}
							className='pt-4'
						>
							<button className='px-8 py-4 bg-accent text-accent-foreground rounded-full font-semibold text-lg hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-xl'>
								Buy AirPods Max
							</button>
						</motion.div>
					</div>
				</div>

				{/* Additional specs */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
					transition={{ duration: 0.8, delay: 0.5 }}
					className='mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'
				>
					{[
						{ label: 'Listening Time', value: '20 hrs' },
						{ label: 'Talk Time', value: '20 hrs' },
						{ label: 'Charging', value: 'Lightning' },
						{ label: 'Weight', value: '384.8g' },
					].map((spec, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 20 }}
							animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
							transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
							className='text-center p-6 rounded-2xl bg-surface border border-border'
						>
							<div className='text-3xl font-bold text-foreground mb-2'>
								{spec.value}
							</div>
							<div className='text-sm text-muted-foreground'>{spec.label}</div>
						</motion.div>
					))}
				</motion.div>
			</div>
		</section>
	)
}
