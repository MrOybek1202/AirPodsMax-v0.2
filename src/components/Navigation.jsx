import { motion, useScroll, useTransform } from 'framer-motion'
import { Menu, ShoppingCart, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from './ui/button'

export default function Navigation() {
	const [isScrolled, setIsScrolled] = useState(false)
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
	const { scrollY } = useScroll()

	const backgroundColor = useTransform(
		scrollY,
		[0, 100],
		['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.8)']
	)

	const backdropBlur = useTransform(
		scrollY,
		[0, 100],
		['blur(0px)', 'blur(20px)']
	)

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 50)
		}

		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	return (
		<motion.nav
			style={{
				backgroundColor,
				backdropFilter: backdropBlur,
				WebkitBackdropFilter: backdropBlur,
			}}
			className='fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300'
		>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex items-center justify-between h-16'>
					{/* Logo */}
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5 }}
						className='flex-shrink-0'
					>
						<h1 className='text-xl sm:text-2xl font-semibold text-foreground'>
							AirPods Max
						</h1>
					</motion.div>

					{/* Desktop Navigation */}
					<div className='hidden md:flex items-center space-x-8'>
						<a
							href='#design'
							className='text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300'
						>
							Design
						</a>
						<a
							href='#audio'
							className='text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300'
						>
							Audio
						</a>
						<a
							href='#features'
							className='text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300'
						>
							Features
						</a>
						<Button
							variant='ghost'
							size='sm'
							className='text-accent hover:text-accent/80 hover:bg-accent-light'
						>
							Buy
						</Button>
						<Button variant='ghost' size='icon' className='hover:bg-muted'>
							<ShoppingCart className='h-5 w-5' />
						</Button>
					</div>

					{/* Mobile menu button */}
					<div className='md:hidden'>
						<Button
							variant='ghost'
							size='icon'
							onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
						>
							{isMobileMenuOpen ? (
								<X className='h-6 w-6' />
							) : (
								<Menu className='h-6 w-6' />
							)}
						</Button>
					</div>
				</div>
			</div>

			{/* Mobile menu */}
			{isMobileMenuOpen && (
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -20 }}
					className='md:hidden bg-background/95 backdrop-blur-lg border-t'
				>
					<div className='px-4 pt-2 pb-3 space-y-1'>
						<a
							href='#design'
							className='block px-3 py-2 text-base font-medium text-muted-foreground hover:text-foreground transition-colors'
							onClick={() => setIsMobileMenuOpen(false)}
						>
							Design
						</a>
						<a
							href='#audio'
							className='block px-3 py-2 text-base font-medium text-muted-foreground hover:text-foreground transition-colors'
							onClick={() => setIsMobileMenuOpen(false)}
						>
							Audio
						</a>
						<a
							href='#features'
							className='block px-3 py-2 text-base font-medium text-muted-foreground hover:text-foreground transition-colors'
							onClick={() => setIsMobileMenuOpen(false)}
						>
							Features
						</a>
						<Button className='w-full mt-2'>Buy Now</Button>
					</div>
				</motion.div>
			)}
		</motion.nav>
	)
}
