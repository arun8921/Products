import { Link } from "react-router-dom";



const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white dark:bg-slate-900 dark:border-slate-700">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-8 sm:flex-row sm:justify-between">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          &copy; {currentYear} ShopEase. All rights reserved.
        </p>

       
      </div>
    </footer>
  );
};

export default Footer;
