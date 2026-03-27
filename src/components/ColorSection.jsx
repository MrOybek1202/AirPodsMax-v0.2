import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

export default function ColorSection() {
	const ref = useRef(null)
	const isInView = useInView(ref, { once: false, amount: 0.3 })
	const [selectedColor, setSelectedColor] = useState(0)

	const colors = [
		{
			name: 'Silver',
			hex: '#E8E8ED',
			image:
				'https://images.unsplash.com/photo-1625245488459-ee9051a7030f?w=800&q=80',
		},
		{
			name: 'Space Gray',
			hex: '#53565A',
			image:
				'https://images.unsplash.com/photo-1628329567705-f8f7150c3cff?w=800&q=80',
		},
		{
			name: 'Sky Blue',
			hex: '#A7C7E7',
			image:
				'https://www.shutterstock.com/image-photo/rostov-russia-april-04-2022-600nw-2336886099.jpg',
		},
		{
			name: 'Green',
			hex: '#4A7C59',
			image:
				'https://cdn.headphonecheck.com/wp-content/uploads/tps_1335_512635_January00104-512635-1920x1080.jpg',
		},
		{
			name: 'Pink',
			hex: '#F5C6D0',
			image: 'https://ir.ozone.ru/s3/multimedia-v/c600/6470407423.jpg',
		},
	]

	return (
		<section ref={ref} className='sec py-24 sm:py-32 bg-background'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
					transition={{ duration: 0.8 }}
					className='text-center mb-16'
				>
					<h2 className='text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight'>
						Five colours. Anything but monotone.
					</h2>
					<p className='text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto'>
						Choose from five stunning finishes to match your style.
					</p>
				</motion.div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
					{/* Product Image */}
					<motion.div
						initial={{ opacity: 0, scale: 0.9 }}
						animate={
							isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
						}
						transition={{ duration: 0.8 }}
						className='relative aspect-square rounded-3xl overflow-hidden bg-surface shadow-2xl'
					>
						<motion.img
							key={selectedColor}
							initial={{ opacity: 0, scale: 1.1 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ duration: 0.5 }}
							src={colors[selectedColor].image}
							alt={colors[selectedColor].name}
							className='w-full h-full object-cover'
						/>
					</motion.div>

					{/* Color Selector */}
					<div className='space-y-8'>
						<motion.h3
							initial={{ opacity: 0, x: 30 }}
							animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
							transition={{ duration: 0.6 }}
							className='text-3xl sm:text-4xl font-semibold text-foreground mb-8'
						>
							{colors[selectedColor].name}
						</motion.h3>

						<div className='grid grid-cols-5 gap-4'>
							{colors.map((color, index) => (
								<motion.button
									key={index}
									initial={{ opacity: 0, y: 20 }}
									animate={
										isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
									}
									transition={{ duration: 0.5, delay: index * 0.1 }}
									whileHover={{ scale: 1.1 }}
									whileTap={{ scale: 0.95 }}
									onClick={() => setSelectedColor(index)}
									className={`relative aspect-square rounded-full border-4 transition-all duration-300 ${
										selectedColor === index
											? 'border-accent shadow-lg scale-110'
											: 'border-border hover:border-muted-foreground'
									}`}
									style={{ backgroundColor: color.hex }}
									aria-label={color.name}
								>
									{selectedColor === index && (
										<motion.div
											layoutId='colorIndicator'
											className='absolute inset-0 rounded-full'
											style={{
												boxShadow: `0 0 0 2px ${color.hex}, 0 0 20px ${color.hex}40`,
											}}
										/>
									)}
								</motion.button>
							))}
						</div>

						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
							transition={{ duration: 0.6, delay: 0.5 }}
							className='pt-8'
						>
							<p className='text-base text-muted-foreground leading-relaxed mb-6'>
								Each finish is beautifully anodized aluminum with a matching
								canopy and ear cushions.
							</p>
							<div className='flex gap-4'>
								<button className='px-6 py-3 bg-accent text-accent-foreground rounded-full font-medium hover:bg-accent/90 transition-all duration-300 shadow-md hover:shadow-xl'>
									Buy Now
								</button>
								<button className='px-6 py-3 border-2 border-border rounded-full font-medium hover:bg-muted transition-all duration-300'>
									Compare
								</button>
							</div>
						</motion.div>
					</div>
				</div>
			</div>
		</section>
	)
}
