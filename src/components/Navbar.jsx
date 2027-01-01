import { ThemeToggle } from "./ThemeToggle";

export const Navbar = () => (
    <header className="portfolio-header">
        <a href="#hero" className="portfolio-mark" aria-label="Dmitry Nazarov, home">DN</a>
        <ThemeToggle />
    </header>
);
