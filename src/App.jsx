import React, { Suspense, lazy } from 'react'
import './App.css'
import Navigation from './components/Navigation'
import HeroSection from './components/HeroSection'

const DesignSection = lazy(() => import('./components/DesignSection'))
const ColorSection = lazy(() => import('./components/ColorSection'))
const AudioSection = lazy(() => import('./components/AudioSection'))
const ComputationalAudioSection = lazy(() => import('./components/ComputationalAudioSection'))
const SpatialAudioSection = lazy(() => import('./components/SpatialAudioSection'))
const SmartCaseSection = lazy(() => import('./components/SmartCaseSection'))
const Footer = lazy(() => import('./components/Footer'))

export default function App() {
	return (
		<div className='App'>
			<Navigation />
			<HeroSection />
			<Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
				<DesignSection />
				<ColorSection />
				<AudioSection />
				<ComputationalAudioSection />
				<SpatialAudioSection />
				<SmartCaseSection />
				<Footer />
			</Suspense>
		</div>
	)
}
