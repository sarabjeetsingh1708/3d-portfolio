import { Link } from "react-router-dom";

import { arrow } from "../assets/icons";

const NotFound = () => {
  return (
    <section className='max-container flex flex-col items-center justify-center text-center'>
      <p className='font-poppins font-semibold text-7xl sm:text-8xl blue-gradient_text'>
        404
      </p>
      <h1 className='head-text mt-4'>Page not found</h1>
      <p className='mt-4 text-slate-500 max-w-md'>
        The page you're looking for doesn't exist or has moved.
      </p>
      <div className='mt-8 flex flex-wrap gap-4 justify-center'>
        <Link to='/' className='btn flex items-center justify-center gap-2'>
          Back to home
        </Link>
        <Link
          to='/projects'
          className='flex items-center gap-2 font-semibold text-blue-600 px-4 py-3'
        >
          See my projects
          <img src={arrow} alt='' className='w-4 h-4 object-contain' />
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
