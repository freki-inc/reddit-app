const NavBar = () => {
    return (
        <div className='border border-slate-100 shadow-lg w-screen h-15 md:h-20 flex justify-center items-center relative'>
            <i className='fa-brands fa-reddit text-xl lg:text-3xl absolute left-5 text-[#FF4500]'> <span className='hidden md:inline'>REDDIT</span><span className='hidden md:inline text-[rgb(47,79,79)]'>READER</span></i>
            <input className='bg-slate-100 rounded-l-full rounded-r-full px-2 py-1 md:px-4 md:py-2 w-48 lg:w-sm text-sm md:text-md lg:text-lg' placeholder='Search' />
            <button type='submit'><i className='fa-solid fa-magnifying-glass text-slate-500 text-xl ml-2 cursor-pointer'></i></button>
        </div>
    )
}

export default NavBar;
