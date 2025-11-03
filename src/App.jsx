import NavBar from './NavBar';
import Feed from './Feed';
import Subreddits from './Subreddits';

function App() {

  return (
    <div className='font-(family-name:Reddit Mono)'>
      <NavBar />
      <div className='flex w-screen'>
        <Feed />
        <Subreddits />
      </div>
    </div>
  )
}

export default App
