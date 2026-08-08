const Footer = () => {
  return (
    <footer className="bg-slate-800 border-t border-gray-700 p-1.5">
      <p className="text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} MyApp. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
