const Card = () => {
    return (
        <div>
            <div className='border border-slate-100 rounded-lg shadow-lg py-6 pr-6 flex'>
                <div className='h-full w-20 flex flex-col items-center'>
                    <i className='fa-solid fa-arrow-up'></i>
                    <p className='m-2'>25K</p>
                    <i className='fa-solid fa-arrow-down'></i>
                </div>
                <div className='w-full flex flex-col justify-between'>
                    <h3 className='mb-4 font-bold text-xl'>Article Title</h3>
                    <div className='mb-4 h-100'>Article Content</div>
                    <div className='border-t border-slate-100 text-xs'>
                        <div className='mt-3 flex justify-between '>
                            <h4>Author name</h4>
                            <p>Post date</p>
                            <div className='flex items-center'>
                                <i className='fa-regular fa-comment-dots mx-2'></i>
                                <p>200</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
    )
}

export default Card;