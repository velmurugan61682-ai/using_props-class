
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
  <>
  <div className="bg-amber-700  text-white p-3 flex justifiy-between">
    <div className="bg-gray-700 p-2 font-bold rounded-2xl">
    Logo
    </div>
    <div className="flex gap-15 ml-200 ">
      <Link to='./' className="bg-gray-700 p-2 font-bold rounded-2xl">HOME</Link>
      <Link to='/Aptitude' className="bg-gray-700 p-2 font-bold rounded-2xl">Aptitude</Link>
      <Link to='/Communication' className="bg-gray-700 p-2 font-bold rounded-2xl">Communication</Link>
      <Link to='/Technical' className="bg-gray-700 p-2 font-bold rounded-2xl">Technical</Link>
     
    </div>
  </div>
  
  </>
  )
}

export default Nav