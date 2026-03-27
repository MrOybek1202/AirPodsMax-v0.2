import { motion, useInView } from 'framer-motion'
import { Headphones, Pause, Play, Smartphone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function SpatialAudioSection() {
	const ref = useRef(null)
	const isInView = useInView(ref, { once: false, amount: 0.3 })
	const [isPlaying, setIsPlaying] = useState(false)
	const [isHovered, setIsHovered] = useState(false)
	const audioRef = useRef(null)

	useEffect(() => {
		audioRef.current = new Audio('/audio/willy-william-ego.mp3')
		audioRef.current.loop = true

		return () => {
			if (audioRef.current) {
				audioRef.current.pause()
				audioRef.current = null
			}
		}
	}, [])

	useEffect(() => {
		if (!isInView && audioRef.current && isPlaying) {
			audioRef.current.pause()
			setIsPlaying(false)
		}
	}, [isInView, isPlaying])

	const handlePlayPause = () => {
		if (audioRef.current) {
			if (isPlaying) {
				audioRef.current.pause()
				setIsPlaying(false)
			} else {
				audioRef.current.play().catch(error => {
					console.error('Audio playback failed:', error)
				})
				setIsPlaying(true)
			}
		}
	}

	// Массив волн с разными параметрами
	const soundWaves = [
		{ duration: 1.8, delay: 0, size: 100 },
		{ duration: 2.2, delay: 0.2, size: 120 },
		{ duration: 1.6, delay: 0.4, size: 90 },
		{ duration: 2.4, delay: 0.3, size: 110 },
		{ duration: 2.0, delay: 0.1, size: 95 },
		{ duration: 1.9, delay: 0.5, size: 105 },
		{ duration: 2.1, delay: 0.6, size: 115 },
		{ duration: 1.7, delay: 0.7, size: 85 },
	]

	return (
		<section
			ref={ref}
			className='py-24 sm:py-32 bg-gray-50 relative overflow-hidden'
		>
			{/* Animated background elements */}
			<div className='absolute inset-0 overflow-hidden'>
				<motion.div
					animate={{
						scale: [1, 1.2, 1],
						rotate: [0, 90, 0],
					}}
					transition={{
						duration: 20,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-blue-500/5 to-transparent rounded-full blur-3xl'
				/>
				<motion.div
					animate={{
						scale: [1.2, 1, 1.2],
						rotate: [90, 0, 90],
					}}
					transition={{
						duration: 25,
						repeat: Infinity,
						ease: 'linear',
					}}
					className='absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-blue-500/5 to-transparent rounded-full blur-3xl'
				/>
			</div>

			<div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
					transition={{ duration: 0.8 }}
					className='text-center mb-20'
				>
					<h2 className='text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight'>
						Spatial audio with dynamic head tracking
					</h2>
					<p className='text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto'>
						Delivers a cinema-like experience for movies and shows, with sound
						that surrounds you.
					</p>
				</motion.div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20'>
					{/* Interactive Demo */}
					<motion.div
						initial={{ opacity: 0, scale: 0.9 }}
						animate={
							isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
						}
						transition={{ duration: 0.8 }}
						className='relative'
						onMouseEnter={() => setIsHovered(true)}
						onMouseLeave={() => setIsHovered(false)}
					>
						<div className='relative aspect-square rounded-3xl overflow-hidden bg-white shadow-2xl'>
							<img
								src='https://images.unsplash.com/photo-1625245488600-f03fef636a3c?w=800&q=80'
								alt='Spatial Audio'
								className='w-full h-full object-cover'
							/>

							{/* Play button overlay */}
							<motion.div
								initial={{ opacity: 0 }}
								animate={{ opacity: isHovered ? 1 : 0 }}
								transition={{ duration: 0.3 }}
								className='absolute inset-0 flex items-center justify-center bg-black/40'
							>
								<motion.button
									whileHover={{ scale: 1.1 }}
									whileTap={{ scale: 0.95 }}
									onClick={handlePlayPause}
									className='w-20 h-20 rounded-full bg-blue-600/90 backdrop-blur-sm flex items-center justify-center shadow-2xl hover:bg-blue-600 transition-all duration-300'
								>
									{isPlaying ? (
										<Pause className='w-8 h-8 text-white' />
									) : (
										<Play
											className='w-8 h-8 text-white ml-1'
											fill='currentColor'
										/>
									)}
								</motion.button>
							</motion.div>

							{/* Animated sound waves when playing */}
							{isPlaying &&
								soundWaves.map((wave, i) => (
									<motion.div
										key={i}
										initial={{
											scale: 1,
											opacity: 0.7,
											width: `${wave.size}px`,
											height: `${wave.size}px`,
											borderWidth: '2px',
										}}
										animate={{
											scale: [1, 3, 5],
											opacity: [0.7, 0.4, 0],
											width: [
												`${wave.size}px`,
												`${wave.size * 2.5}px`,
												`${wave.size * 5}px`,
											],
											height: [
												`${wave.size}px`,
												`${wave.size * 2.5}px`,
												`${wave.size * 5}px`,
											],
											borderWidth: ['2px', '3px', '1px'],
										}}
										transition={{
											duration: wave.duration,
											repeat: Infinity,
											delay: wave.delay,
											ease: 'easeOut',
										}}
										className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-blue-500 rounded-full pointer-events-none'
									/>
								))}
						</div>
					</motion.div>

					{/* Features */}
					<div className='space-y-8'>
						{[
							{
								icon: Headphones,
								title: 'Gyroscopes and Accelerometers',
								description:
									'Track the motion of your head, anchoring sounds to your device for an immersive experience.',
							},
							{
								icon: Smartphone,
								title: 'Works with iPhone and iPad',
								description:
									'Seamlessly integrates with your Apple devices for the ultimate entertainment experience.',
							},
						].map((feature, index) => (
							<motion.div
								key={index}
								initial={{ opacity: 0, x: 30 }}
								animate={
									isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }
								}
								transition={{ duration: 0.6, delay: index * 0.1 }}
								className='flex gap-4 items-start p-6 rounded-2xl bg-white hover:shadow-lg transition-all duration-300'
							>
								<div className='flex-shrink-0'>
									<div className='w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center'>
										<feature.icon className='w-6 h-6 text-blue-600' />
									</div>
								</div>
								<div>
									<h3 className='text-xl font-semibold text-gray-900 mb-2'>
										{feature.title}
									</h3>
									<p className='text-base text-gray-600 leading-relaxed'>
										{feature.description}
									</p>
								</div>
							</motion.div>
						))}
					</div>
				</div>

				{/* Additional info */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
					transition={{ duration: 0.8, delay: 0.4 }}
					className='text-center p-8 rounded-3xl bg-white/50 backdrop-blur-sm border border-gray-200'
				>
					<p className='text-lg text-gray-600 max-w-3xl mx-auto'>
						Using built-in gyroscopes and accelerometers, AirPods Max and your
						iPhone or iPad track the subtle motion of your head, anchoring
						sounds to your device. So it feels like you're inside a theatre or
						stadium.
					</p>
				</motion.div>
			</div>
		</section>
	)
}
