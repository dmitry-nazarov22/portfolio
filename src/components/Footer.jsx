export const Footer = () => (
    <footer className="container mx-auto max-w-6xl">
        <div className="border-t border-border py-6 flex flex-wrap justify-between gap-4 text-xs opacity-75">
            <p>&copy; {new Date().getFullYear()} Dmitry Nazarov</p>
            <a href="#hero">Back to top ↑</a>
        </div>
    </footer>
);
