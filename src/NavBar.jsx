const NavBar = () => {
    return (
        <div className='border border-slate-100 shadow-lg w-screen h-20 flex justify-center items-center relative'>
            <i className='fa-brands fa-reddit text-4xl absolute left-5 text-[#FF4500]'> <span>REDDIT</span><span className='text-[rgb(47,79,79)]'>READER</span></i>
            <input className='bg-slate-100 rounded-l-full rounded-r-full px-4 py-2 w-lg' placeholder='Search' />
            <button type='submit'><i className='fa-solid fa-magnifying-glass text-slate-500 text-xl ml-2 cursor-pointer'></i></button>
        </div>
    )
}

export default NavBar;
