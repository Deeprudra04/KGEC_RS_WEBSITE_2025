import { useRef, useEffect, useState } from 'react'

// Component to split text into individual letters for animation
const AnimatedText = ({ text, className }: { text: string; className: string }) => {
	return (
		<span className={`button-letters ${className}`}>
			{text.split('').map((letter, index) => (
				<span key={index}>{letter === ' ' ? '\u00A0' : letter}</span>
			))}
		</span>
	)
}

// Simplified mouse effects - only binary code and inner dot
const MouseEffects = () => {
	const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
	const [binaryParticles, setBinaryParticles] = useState<Array<{ 
		id: number; 
		x: number; 
		y: number; 
		content: string;
	}>>([])

	useEffect(() => {
		const handleMouseMove = (e: MouseEvent) => {
			setMousePosition({ x: e.clientX, y: e.clientY })
			
			// Create binary code particles (0s and 1s)
			if (Math.random() < 0.6) {
				const binaryContent = Math.random() < 0.5 ? '0' : '1'
				const newParticle = {
					id: Date.now() + Math.random(),
					x: e.clientX + (Math.random() - 0.5) * 40,
					y: e.clientY + (Math.random() - 0.5) * 40,
					content: binaryContent
				}
				setBinaryParticles(prev => [...prev.slice(-20), newParticle])
			}
		}

		window.addEventListener('mousemove', handleMouseMove)
		return () => window.removeEventListener('mousemove', handleMouseMove)
	}, [])

	useEffect(() => {
		const timer = setInterval(() => {
			setBinaryParticles(prev => prev.slice(1))
		}, 2000)
		return () => clearInterval(timer)
	}, [])

	return (
		<>
			{/* Main cursor - only inner dot */}
			<div 
				className="tech-cursor"
				style={{ left: mousePosition.x, top: mousePosition.y }}
			>
				<div className="cursor-core"></div>
			</div>

			{/* Binary code particles */}
			{binaryParticles.map(particle => (
				<div
					key={particle.id}
					className="binary-particle"
					style={{ left: particle.x, top: particle.y }}
				>
					{particle.content}
				</div>
			))}
		</>
	)
}

const sampleEvents = [
	{ title: 'Robotics Hackathon 2024', type: 'Hackathon', date: '2024-03-15', status: 'upcoming' },
	{ title: 'AI Workshop Series', type: 'Workshop', date: '2024-01-20', status: 'completed' },
	{ title: 'Robotics Competition', type: 'Competition', date: '2024-05-10', status: 'upcoming' },
	{ title: 'Tech Expo', type: 'Competition', date: '2024-08-25', status: 'upcoming' },
	{ title: 'Innovation Summit', type: 'Other', date: '2024-10-05', status: 'upcoming' },
	{ title: 'Annual Meet', type: 'Other', date: '2024-12-15', status: 'upcoming' },
	{ title: 'Drone Challenge', type: 'Competition', date: '2024-06-15', status: 'upcoming' },
	{ title: 'Automation Workshop', type: 'Workshop', date: '2024-04-22', status: 'upcoming' },
]

export default function Home() {
	const sliderRef = useRef<HTMLDivElement>(null)
	const autoScrollRef = useRef<number | null>(null)

	const scrollLeft = () => {
		if (sliderRef.current) {
			sliderRef.current.scrollBy({ left: -320, behavior: 'smooth' })
		}
	}

	const scrollRight = () => {
		if (sliderRef.current) {
			sliderRef.current.scrollBy({ left: 320, behavior: 'smooth' })
		}
	}

	// Auto scroll functionality
	useEffect(() => {
		const startAutoScroll = () => {
			autoScrollRef.current = window.setInterval(() => {
				if (sliderRef.current) {
					const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current
					const maxScroll = scrollWidth - clientWidth

					if (scrollLeft >= maxScroll) {
						// Reset to beginning
						sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' })
					} else {
						// Scroll right
						sliderRef.current.scrollBy({ left: 320, behavior: 'smooth' })
					}
				}
			}, 3000)
		}

		const stopAutoScroll = () => {
			if (autoScrollRef.current) {
				clearInterval(autoScrollRef.current)
				autoScrollRef.current = null
			}
		}

		startAutoScroll()

		const slider = sliderRef.current
		if (slider) {
			slider.addEventListener('mouseenter', stopAutoScroll)
			slider.addEventListener('mouseleave', startAutoScroll)
		}

		return () => {
			stopAutoScroll()
			if (slider) {
				slider.removeEventListener('mouseenter', stopAutoScroll)
				slider.removeEventListener('mouseleave', startAutoScroll)
			}
		}
	}, [])

	return (
		<div className="relative min-h-screen">
			<MouseEffects />
			{/* White Background */}
			<div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50 to-blue-50" />
			

			{/* Hero Section */}
			<section className="relative min-h-screen flex items-start">
				{/* Top decorative wave */}
				<div className="absolute inset-x-0 top-0 hero-waves pointer-events-none select-none" aria-hidden>
					<svg viewBox="0 0 1440 220" preserveAspectRatio="none">
						<path fill="url(#g1)" fillOpacity="0.7" d="M0,64L60,64C120,64,240,64,360,96C480,128,600,192,720,186.7C840,181,960,107,1080,80C1200,53,1320,75,1380,85.3L1440,96L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z" />
						<defs>
							<linearGradient id="g1" x1="0" x2="1" y1="0" y2="0">
								<stop offset="0%" stopColor="#ede9fe" />
								<stop offset="50%" stopColor="#dbeafe" />
								<stop offset="100%" stopColor="#dcfce7" />
							</linearGradient>
						</defs>
					</svg>
				</div>

				{/* Soft radial accent behind content */}
				<div className="absolute inset-0 hero-accent" aria-hidden />
				<div className="max-w-7xl mx-auto px-4 pt-8 pb-14 w-full">
					{/* Main Hero Content */}
					<div className="text-center relative">
						{/* College Name ABOVE Title */}
						<div className="mb-3">
							<p className="text-slate-600 text-xs sm:text-sm md:text-base title-font tracking-wide">
								KALYANI GOVERNMENT ENGINEERING COLLEGE
							</p>
						</div>

						{/* Main Title - Single Line with Dynamic Color Animation */}
						<div className="mb-3">
							<h1 className="robotics-font leading-tight whitespace-nowrap text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
								<span className="animated-title">ROBOTICS SOCIETY</span>
							</h1>
						</div>

						{/* 3D Moving Object */}
						<div className="mb-8 flex justify-center">
							<div className="relative w-40 h-40 md:w-56 md:h-56">
								{/* Replace src with your robot image asset when available */}
								<img src="/robot-placeholder.png" alt="3D Robot" className="w-full h-full object-contain drop-shadow-2xl" />
							</div>
						</div>

						{/* Action Buttons - Left and Right of 3D Logo */}
						<div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
							<a href="/projects" className="px-6 py-3 sm:px-8 sm:py-4 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 text-white robotics-font text-base sm:text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
								<AnimatedText text="EXPLORE PROJECTS" className="text-white" />
							</a>
							<button onClick={() => document.getElementById('about-us')?.scrollIntoView({ behavior: 'smooth' })} className="px-6 py-3 sm:px-8 sm:py-4 rounded-xl border-2 border-purple-600 hover:border-green-600 text-slate-700 hover:text-green-700 robotics-font text-base sm:text-lg transition-all duration-300 hover:scale-105 bg-white/80 backdrop-blur-md">
								<AnimatedText text="CONTACT US" className="text-slate-700 hover:text-green-700" />
							</button>
						</div>
					</div>
				</div>
			</section>

			{/* Upcoming Events Section */}
			<section className="relative py-16 section-bg-1">
				<div className="max-w-7xl mx-auto px-4">
					<div>
						<div className="text-center mb-12">
							<h2 className="robotics-font text-3xl md:text-4xl text-slate-800 mb-4">
								<span className="gradient-text">UPCOMING</span> EVENTS
							</h2>
							<div className="w-32 h-1 bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 mx-auto rounded-full"></div>
						</div>

						<div className="relative">
							{/* Manual Slider Controls */}
							<button onClick={scrollLeft} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white border-2 border-purple-300 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center group">
								<svg className="w-6 h-6 text-purple-600 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
								</svg>
							</button>
							<button onClick={scrollRight} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white border-2 border-green-300 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center group">
								<svg className="w-6 h-6 text-green-600 group-hover:text-purple-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
								</svg>
							</button>

							<div ref={sliderRef} className="flex gap-6 overflow-x-auto slider-container pb-4 scroll-smooth" style={{ scrollbarWidth: 'thin' }}>
								{sampleEvents.map((event, i) => (
									<div
										key={event.title}
										className="shrink-0 w-80 bg-white/90 backdrop-blur-md border-2 border-purple-200 rounded-xl shadow-lg overflow-hidden hover:border-green-400 transition-all duration-300 hover-lift glass-enhanced"
									>
										<div className={`h-48 bg-gradient-to-br ${i % 3 === 0 ? 'from-purple-100 to-purple-200' : i % 3 === 1 ? 'from-blue-100 to-blue-200' : 'from-green-100 to-green-200'} flex items-center justify-center`}>
											<div className="text-center">
												<div className="w-16 h-16 bg-white/80 border-2 border-current rounded-full mx-auto mb-2 flex items-center justify-center shadow-lg">
													<svg className="w-8 h-8 text-current" fill="currentColor" viewBox="0 0 24 24">
														<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
													</svg>
												</div>
												<div className="text-xs moto-font text-current opacity-80">{event.type}</div>
											</div>
										</div>
										<div className="p-4">
											<div className="font-semibold text-slate-900 title-font">{event.title}</div>
											<div className="text-sm text-slate-600 mt-1 robotics-font">{event.date}</div>
											<div className={`inline-block px-3 py-1 text-xs rounded-full mt-3 robotics-font ${event.status === 'upcoming' ? 'bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 border-2 border-purple-200' : 'bg-gradient-to-r from-green-100 to-blue-100 text-green-700 border-2 border-green-200'}`}>
												{event.status.toUpperCase()}
											</div>
											<button className="mt-4 w-full text-sm py-2 px-4 bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 robotics-font">
												REGISTER NOW
											</button>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Motto Section */}
			<section className="relative py-16 section-bg-2">
				<div className="max-w-7xl mx-auto px-4">
					<div className="text-center">
						<div className="inline-block bg-white/90 backdrop-blur-md border-2 border-purple-300 rounded-2xl px-12 py-8 shadow-xl hover-lift">
							<h2 className="robotics-font text-2xl md:text-3xl bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 bg-clip-text text-transparent mb-4">
								OUR MOTTO
							</h2>
							<p className="moto-font text-2xl md:text-4xl text-slate-800 tracking-wider">
								THINK, BUILD, RENOVATE.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Video Section */}
			<section className="relative py-16 section-bg-3">
				<div className="max-w-7xl mx-auto px-4">
					<div className="relative">
						<div className="relative w-full h-[300px] md:h-[500px] bg-gradient-to-br from-purple-100 via-blue-100 to-green-100 border-2 border-purple-200 rounded-xl shadow-xl overflow-hidden hover-lift">
							<div className="absolute inset-0 flex items-center justify-center">
								<div className="text-center">
									<div className="w-24 h-24 bg-white/90 border-2 border-purple-300 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
										<svg className="w-12 h-12 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
											<path d="M8 5v14l11-7z" />
										</svg>
									</div>
									<p className="robotics-font text-slate-700 text-xl">VIDEO WILL BE PLACED HERE</p>
									<p className="text-slate-500 text-sm mt-2 title-font">Insert your robotics showcase video</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Our Domains Section */}
			<section className="relative py-16 section-bg-4">
				<div className="max-w-7xl mx-auto px-4">
					<div className="text-center">
						<h2 className="robotics-font text-3xl text-slate-900 mb-8"><span className="gradient-text">OUR DOMAINS</span></h2>
						<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
							{[
								{ title: 'AI, ML and CV', desc: 'The ML and OpenCV specialists make sure their models make extremely precise predictions and detect extensive arenas.' },
								{ title: 'Content Writing', desc: 'The Content Team is responsible for All documentations and Content required.' },
								{ title: 'Graphics Designing and\nVideo Editing', desc: 'The posters that we release regularly are the hard work of our Graphics Team.' },
								{ title: 'Electronics and IoT', desc: 'The Electronics and IoT team take care of all the connections and Communications a Robot might need to work efficiently.' },
								{ title: 'Mechatronics and Robot', desc: 'The Mechatronics and the Robot Design Team are the ones who make sure that our robots have been designed with utmost precision and upgradability.' },
								{ title: 'Web Development and\nCloud Computing', desc: 'This very website has been put together by our web team and they will keep updating and upgrading it.' },
							].map((d) => (
								<div
									key={d.title}
									className="relative bg-white/90 backdrop-blur-md border-2 border-purple-200 rounded-2xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover-lift glass-enhanced"
									style={{ boxShadow: '0 0 0 0 rgba(139,92,246,0.0)' }}
									onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 0 3px rgba(139,92,246,0.25), 0 0 25px rgba(59,130,246,0.3), 0 0 35px rgba(16,185,129,0.25)')}
									onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 0 0 0 rgba(139,92,246,0.0)')}
								>
									<h3 className="robotics-font text-xl text-slate-800 whitespace-pre-line">{d.title}</h3>
									<p className="mt-3 text-slate-600 title-font whitespace-pre-line">{d.desc}</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* About Us Section */}
			<section id="about-us" className="relative py-16 section-bg-1">
				<div className="max-w-7xl mx-auto px-4">
					<div className="grid lg:grid-cols-2 gap-12">
						{/* Left Side */}
						<div>
							<h2 className="robotics-font text-3xl text-slate-800 mb-6">
								ABOUT OUR <span className="gradient-text">SOCIETY</span>
							</h2>
							<div className="space-y-6">
								<div className="bg-white/90 backdrop-blur-md border-2 border-purple-200 rounded-xl p-6 shadow-lg hover-lift glass-enhanced">
									<h3 className="robotics-font text-xl text-purple-700 mb-3">KGEC - ROBOTICS SOCIETY</h3>
									<p className="title-font text-slate-600 leading-relaxed">A club of profound technical opportunities and guidance in the field of Robotics.</p>
								</div>
								<div className="bg-white/90 backdrop-blur-md border-2 border-blue-200 rounded-xl p-6 shadow-lg hover-lift glass-enhanced">
									<h3 className="robotics-font text-xl text-blue-700 mb-3">KALYANI GOVERNMENT ENGINEERING COLLEGE</h3>
									<p className="title-font text-slate-600 leading-relaxed">Kalyani, Nadia, West Bengal, Pin - 741235</p>
								 </div>
								<div className="space-y-4">
									<p className="title-font text-slate-600 leading-relaxed">The KGEC Robotics Society is dedicated to fostering innovation, creativity, and technical excellence in the field of robotics and automation.</p>
									<p className="title-font text-slate-600 leading-relaxed">We provide hands-on learning experiences through workshops, competitions, and collaborative projects that challenge conventional thinking and push the boundaries of what's possible.</p>
								</div>
							</div>
						</div>

						{/* Right Side */}
						<div className="space-y-8">
							<div className="bg-white/90 backdrop-blur-md border-2 border-green-200 rounded-xl p-6 shadow-lg hover-lift glass-enhanced">
								<h3 className="robotics-font text-xl text-green-700 mb-4">CONTACT US</h3>
								<div className="space-y-2 title-font text-slate-700 text-sm">
									<div>+91 9851021801</div>
									<div>+91 9749166978</div>
									<div>kgec.robotics.club@kgec.edu.in</div>
								</div>
							</div>
							<div className="bg-white/90 backdrop-blur-md border-2 border-purple-200 rounded-xl p-6 shadow-lg hover-lift glass-enhanced">
								<h3 className="robotics-font text-xl text-purple-700 mb-4">QUICK LINKS</h3>
								<div className="grid grid-cols-2 gap-3">
									<a href="/events" className="py-2 px-3 bg-gradient-to-r from-purple-100 to-blue-100 border border-purple-200 rounded-lg robotics-font text-sm text-purple-700 text-center">HACKATHON</a>
									<a href="/events" className="py-2 px-3 bg-gradient-to-r from-blue-100 to-green-100 border border-blue-200 rounded-lg robotics-font text-sm text-blue-700 text-center">TECHFEST</a>
									<a href="/team" className="py-2 px-3 bg-gradient-to-r from-green-100 to-purple-100 border border-green-200 rounded-lg robotics-font text-sm text-green-700 text-center">FACULTY</a>
									<a href="/team" className="py-2 px-3 bg-gradient-to-r from-purple-100 to-green-100 border border-purple-200 rounded-lg robotics-font text-sm text-purple-700 text-center">OUR TEAM</a>
									<a href="/projects" className="col-span-2 py-2 px-3 bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-200 rounded-lg robotics-font text-sm text-blue-700 text-center">OUR PROJECTS</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}