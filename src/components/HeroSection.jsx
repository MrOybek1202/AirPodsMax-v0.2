import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Button } from './ui/button'

export default function HeroSection() {
	const { scrollYProgress } = useScroll()
	const [isMobile, setIsMobile] = useState(false)

	useEffect(() => {
		const checkMobile = () => {
			setIsMobile(window.innerWidth < 768)
		}

		checkMobile()
		window.addEventListener('resize', checkMobile)
		return () => window.removeEventListener('resize', checkMobile)
	}, [])

	// На мобильных отключаем параллакс эффекты
	const scale = useTransform(scrollYProgress, [0, 0.3], [1, isMobile ? 1 : 0.8])
	const opacity = useTransform(scrollYProgress, [0, 0.3], [1, isMobile ? 1 : 0])
	const y = useTransform(scrollYProgress, [0, 0.3], [0, isMobile ? 0 : -100])

	return (
		<section className='relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-surface to-background'>
			{/* Background Image - изменена ширина */}
			<motion.div
				style={{ scale, opacity }}
				className='w-full absolute inset-0 z-0'
			>
				<div className='absolute inset-0 bg-gradient-to-b from-transparent via-transparent/60 to-background z-10' />
				<img
					src='https://multibrandmobile.ru/wp-content/uploads/2024/12/4ce8aeb7c9c9ce20dfa2ccae2cb82297.png'
					alt='AirPods Max'
					className='w-full h-full object-cover'
					loading='eager'
				/>
			</motion.div>

			{/* Content */}
			<motion.div
				style={{ y, opacity }}
				className='relative z-20 text-center px-4 pt-20 pb-16'
			>
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
				>
					<h1 className='text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground mb-4 tracking-tight'>
						AirPods Max
					</h1>
				</motion.div>
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.2 }}
				>
					<p className='text-lg sm:text-xl lg:text-3xl text-muted-foreground mb-8 max-w-3xl mx-auto font-light px-4'>
						A perfect balance of exhilarating high‑fidelity audio and the
						effortless magic of AirPods.
					</p>
				</motion.div>
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.4 }}
					className='flex flex-col sm:flex-row gap-4 justify-center items-center px-4'
				>
					<Button
						size={isMobile ? 'default' : 'lg'}
						className='bg-accent hover:bg-accent/90 text-accent-foreground px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg font-medium rounded-full shadow-xl hover:shadow-2xl transition-all duration-300'
					>
						Buy Now
					</Button>
					<Button
						size={isMobile ? 'default' : 'lg'}
						variant='outline'
						className='border-2 px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg font-medium rounded-full hover:bg-muted transition-all duration-300'
					>
						Learn More
					</Button>
				</motion.div>
			</motion.div>
		</section>
	)
}
