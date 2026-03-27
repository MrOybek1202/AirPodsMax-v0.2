import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Mic, Speaker, Volume2 } from 'lucide-react'
import { useRef } from 'react'

export default function AudioSection() {
	const ref = useRef(null)
	const isInView = useInView(ref, { once: false, amount: 0.3 })
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ['start end', 'end start'],
	})

	const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])
	const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

	return (
		<section
			id='audio'
			ref={ref}
			className='sec py-24 sm:py-32 bg-surface-dark text-primary-foreground relative overflow-hidden'
		>
			{/* Background gradient effect */}
			<div className='absolute inset-0 bg-gradient-to-br from-surface-dark via-primary to-surface-dark opacity-50' />

			<div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<motion.div style={{ opacity }} className='text-center mb-20'>
					<motion.h2
						initial={{ opacity: 0, y: 30 }}
						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
						transition={{ duration: 0.8 }}
						className='text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight'
					>
						Sounds like an epiphany
					</motion.h2>
					<motion.p
						initial={{ opacity: 0, y: 30 }}
						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
						transition={{ duration: 0.8, delay: 0.2 }}
						className='text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto'
					>
						Hear every detail. The Apple‑designed dynamic driver produces a wide
						frequency range that uncovers the rich details of every sound.
					</motion.p>
				</motion.div>

				<motion.div style={{ scale }} className='mb-20'>
					<div className='relative aspect-video rounded-3xl overflow-hidden bg-background/10 backdrop-blur-sm border border-primary-foreground/10 shadow-2xl'>
						<motion.img
							initial={{ opacity: 0, scale: 1.2 }}
							animate={
								isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.2 }
							}
							transition={{ duration: 1 }}
							src='https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=1400&q=80'
							alt='AirPods Max Audio'
							className='w-full h-full object-cover'
						/>

						{/* Animated waveform overlay */}
						<div className='absolute inset-0 flex items-center justify-center'>
							<motion.div
								animate={{
									scale: [1, 1.2, 1],
									opacity: [0.3, 0.6, 0.3],
								}}
								transition={{
									duration: 2,
									repeat: Infinity,
									ease: 'easeInOut',
								}}
								className='w-32 h-32 rounded-full bg-accent/30 blur-3xl'
							/>
						</div>
					</div>
				</motion.div>

				<div className='grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12'>
					{[
						{
							icon: Speaker,
							title: 'Wide Frequency Range',
							description:
								"From deep, rich bass to accurate mids and crisp, clean highs, you'll hear every detail.",
						},
						{
							icon: Volume2,
							title: 'Distortionless Playback',
							description:
								'The dual‑neodymium ring magnet motor minimises total harmonic distortion across the entire audible range.',
						},
						{
							icon: Mic,
							title: 'Active Noise Cancellation',
							description:
								'Computational audio combines with a unique acoustic design to deliver breakthrough listening.',
						},
					].map((feature, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 30 }}
							animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
							transition={{ duration: 0.6, delay: index * 0.1 }}
							className='text-center'
						>
							<motion.div
								whileHover={{ scale: 1.1, rotate: 5 }}
								className='inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-6'
							>
								<feature.icon className='w-8 h-8 text-accent' />
							</motion.div>
							<h3 className='text-xl font-semibold mb-3'>{feature.title}</h3>
							<p className='text-base text-muted-foreground leading-relaxed'>
								{feature.description}
							</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	)
}
