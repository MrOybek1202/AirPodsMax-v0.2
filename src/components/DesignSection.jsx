import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function DesignSection() {
	const ref = useRef(null)
	const isInView = useInView(ref, { once: false, amount: 0.1 })
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ['start end', 'end start'],
	})

	const y = useTransform(scrollYProgress, [0, 1], [100, -100])
	const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

	const features = [
		{
			title: 'Breathable Knit Mesh Canopy',
			description:
				'The canopy spanning the headband is made from a breathable knitted mesh, distributing weight to reduce on‑head pressure.',
			image:
				'https://images.unsplash.com/photo-1612116454817-2b0841e30eaf?w=800&q=80',
		},
		{
			title: 'Stainless Steel Frame',
			description:
				'The stainless steel frame is wrapped with a soft-to-the-touch material for a remarkable combination of strength, flexibility, and comfort.',
			image:
				'https://images.unsplash.com/photo-1616661318204-51ededbdf7a8?w=800&q=80',
		},
		{
			title: 'Telescoping Arms',
			description:
				'Telescoping arms smoothly extend and stay where you set them, for a consistent fit and seal.',
			image:
				'https://images.unsplash.com/photo-1628329567705-f8f7150c3cff?w=800&q=80',
		},
		{
			title: 'Memory Foam Ear Cushions',
			description:
				'Crafted with acoustically engineered memory foam, the ear cushions gently create an immersive seal that is the foundation of incredible sound.',
			image:
				'https://images.unsplash.com/photo-1625245488600-f03fef636a3c?w=800&q=80',
		},
	]

	return (
		<section
			id='design'
			ref={ref}
			className='sec py-12 sm:py-20 lg:py-24 xl:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50'
		>
			<div className='max-w-7xl mx-auto'>
				<div className='text-center mb-12 sm:mb-16 lg:mb-20'>
					<motion.h2
						initial={{ opacity: 0, y: 30 }}
						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
						transition={{ duration: 0.8 }}
						className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 tracking-tight leading-tight'
					>
						A radically original composition
					</motion.h2>
					<motion.p
						initial={{ opacity: 0, y: 30 }}
						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
						transition={{ duration: 0.8, delay: 0.2 }}
						className='text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0 leading-relaxed'
					>
						The over‑ear headphone has been completely reimagined. From cushion
						to canopy, AirPods Max are designed for an uncompromising fit.
					</motion.p>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 xl:gap-12'>
					{features.map((feature, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 50 }}
							animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
							transition={{ duration: 0.6, delay: index * 0.1 }}
							className='group'
						>
							<div className='relative overflow-hidden rounded-2xl sm:rounded-3xl mb-4 sm:mb-6 aspect-square sm:aspect-[4/3] bg-white shadow-md sm:shadow-lg'>
								<motion.img
									whileHover={{ scale: 1.05 }}
									transition={{ duration: 0.4 }}
									src={feature.image}
									alt={feature.title}
									className='w-full h-full object-cover'
								/>
							</div>
							<h3 className='text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-2 sm:mb-3 line-clamp-2'>
								{feature.title}
							</h3>
							<p className='text-sm sm:text-base text-gray-600 leading-relaxed line-clamp-3 sm:line-clamp-none'>
								{feature.description}
							</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	)
}
