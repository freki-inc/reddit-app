import NavBar from './NavBar';
import Feed from './Feed';
import Subreddits from './Subreddits';

function App() {

  return (
    <div>
      <NavBar />
      <div className='flex flex-col w-screen md:flex lg:relative'>
        <div className='md:w-3/4'>
          <Feed />
        </div>
        <div className='lg:w-1/4 lg:absolute lg:right-0'>
          <Subreddits />
        </div>
      </div>
    </div>
  )
}

export default App
