import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Cpu, Shield, Zap } from 'lucide-react'
import { useRef } from 'react'

export default function ComputationalAudioSection() {
	const ref = useRef(null)
	const isInView = useInView(ref, { once: false, amount: 0.3 })
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ['start end', 'end start'],
	})

	const y = useTransform(scrollYProgress, [0, 1], [50, -50])

	return (
		<section
			id='features'
			ref={ref}
			className='sec py-24 sm:py-32 bg-background'
		>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center'>
					{/* Content */}
					<motion.div
						initial={{ opacity: 0, x: -50 }}
						animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
						transition={{ duration: 0.8 }}
					>
						<h2 className='text-4xl sm:text-5xl font-bold text-foreground mb-6 tracking-tight'>
							Computational audio. Key to performance.
						</h2>
						<p className='text-lg text-muted-foreground mb-8 leading-relaxed'>
							With a powerful Apple‑designed H1 chip in each cup, our custom
							acoustic design and advanced software, AirPods Max use
							computational audio to create a breakthrough listening experience.
						</p>

						<div className='space-y-6'>
							{[
								{
									icon: Cpu,
									title: 'Dual H1 Chips',
									description:
										'Each chip has 10 audio cores for ultra‑low audio processing latency.',
								},
								{
									icon: Zap,
									title: 'Real-time Processing',
									description:
										'Adapts audio to the fit and seal of your ear cushions in real time.',
								},
								{
									icon: Shield,
									title: 'Advanced Algorithms',
									description:
										'Continuously analyses and optimises sound based on your environment.',
								},
							].map((item, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, x: -30 }}
									animate={
										isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }
									}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									className='flex gap-4 items-start p-4 rounded-2xl hover:bg-muted transition-all duration-300'
								>
									<div className='flex-shrink-0'>
										<div className='w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center'>
											<item.icon className='w-6 h-6 text-accent' />
										</div>
									</div>
									<div>
										<h3 className='text-lg font-semibold text-foreground mb-1'>
											{item.title}
										</h3>
										<p className='text-base text-muted-foreground'>
											{item.description}
										</p>
									</div>
								</motion.div>
							))}
						</div>
					</motion.div>

					{/* Visual */}
					<motion.div
						style={{ y }}
						initial={{ opacity: 0, scale: 0.9 }}
						animate={
							isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
						}
						transition={{ duration: 0.8 }}
						className='relative'
					>
						<div className='relative aspect-square rounded-3xl overflow-hidden bg-surface shadow-2xl'>
							<img
								src='https://images.unsplash.com/photo-1616661318204-51ededbdf7a8?w=800&q=80'
								alt='Computational Audio'
								className='w-full h-full object-cover'
							/>

							{/* Animated overlay */}
							<div className='absolute inset-0 bg-gradient-to-tr from-accent/20 via-transparent to-transparent' />

							{/* Floating chip indicators */}
							<motion.div
								animate={{
									y: [0, -10, 0],
									opacity: [0.5, 1, 0.5],
								}}
								transition={{
									duration: 2,
									repeat: Infinity,
									ease: 'easeInOut',
								}}
								className='absolute top-1/4 left-1/4 w-16 h-16 rounded-full bg-accent/30 blur-xl'
							/>
							<motion.div
								animate={{
									y: [0, 10, 0],
									opacity: [0.5, 1, 0.5],
								}}
								transition={{
									duration: 2.5,
									repeat: Infinity,
									ease: 'easeInOut',
									delay: 0.5,
								}}
								className='absolute bottom-1/4 right-1/4 w-20 h-20 rounded-full bg-accent/40 blur-xl'
							/>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	)
}
