import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
	{ label: "Projects", href: "#projects" },
	{ label: "Skills", href: "#skills" },
	{ label: "Contact", href: "#contact" },
];

const Header = () => {
	const [scrolled, setScrolled] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 20);
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const handleNavClick = (
		e: React.MouseEvent<HTMLAnchorElement>,
		href: string,
	) => {
		e.preventDefault();
		setMobileOpen(false);
		const target = document.querySelector(href);
		if (!target) return;
		const headerOffset = 64;
		const top =
			target.getBoundingClientRect().top + window.scrollY - headerOffset;
		window.scrollTo({ top, behavior: "smooth" });
	};

	return (
		<header
			className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl transition-all duration-200 ${
				scrolled
					? "bg-background/95 border-border shadow-lg shadow-black/10"
					: "bg-background/75 border-border/60"
			}`}
		>
			<div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
				<a
					href="#"
					className="font-semibold text-lg text-heading tracking-tight"
				>
					AC<span className="text-primary">.</span>
				</a>

				<nav className="hidden md:flex items-center gap-8">
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							onClick={(e) => handleNavClick(e, link.href)}
							className="text-sm font-medium text-text-muted hover:text-primary transition-colors duration-200"
						>
							{link.label}
						</a>
					))}
				</nav>

				<button
					className="md:hidden text-text-body hover:text-primary transition-colors"
					onClick={() => setMobileOpen(!mobileOpen)}
					aria-label="Toggle menu"
				>
					{mobileOpen ? <X size={24} /> : <Menu size={24} />}
				</button>
			</div>

			{mobileOpen && (
				<div className="md:hidden bg-card border-b border-border px-6 pb-4">
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							onClick={(e) => handleNavClick(e, link.href)}
							className="block py-2 text-sm font-medium text-text-muted hover:text-primary transition-colors"
						>
							{link.label}
						</a>
					))}
				</div>
			)}
		</header>
	);
};

export default Header;
