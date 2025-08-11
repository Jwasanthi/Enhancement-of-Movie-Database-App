import {Link, withRouter} from 'react-router-dom'
import SearchMovieQuery from '../../context/SearchMovieQuery'

import './index.css'

const Navbar = props => {
  const renderSearchBar = () => (
    <SearchMovieQuery.Consumer>
      {value => {
        const {
          onTriggerSearchingQuery,
          onChangeSearchInput,
          searchInput,
          apiStatus,
        } = value

        const onChangeHandler = event => onChangeSearchInput(event.target.value)

        const onSearchHandler = event => {
          event.preventDefault()
          const {history} = props
          onTriggerSearchingQuery()
          history.push(`/search`)
        }
        return (
          <div className="d-flex align-items-center">
            <input
              type="text"
              className="search-input"
              onChange={onChangeHandler}
              value={searchInput}
              placeholder="Search"
            />
            <button
              type="button"
              className="btn btn-outline-primary"
              onClick={onSearchHandler}
            >
              Search
            </button>
          </div>
        )
      }}
    </SearchMovieQuery.Consumer>
  )
  return (
    <nav className="navbar-container d-flex align-item-center p-3">
      <div className="logo-container">
        <h1 className="logo-title"> movieDB</h1>
      </div>
      <div className="ms-auto d-flex align-item-center">
        <ul className="nav-items-list order-1 d-flex align-item-center p-0 mb-0 ms-3">
          <li className="nav-items">
            <Link className="nav-link" to="/">
              Popular
            </Link>
          </li>
          <li className="nav-items">
            <Link className="nav-link" to="/top-rated">
              Top Rated
            </Link>
          </li>
          <li className="nav-items">
            <Link className="nav-link" to="/upcoming">
              Upcoming
            </Link>
          </li>
        </ul>
        {renderSearchBar()}
      </div>
    </nav>
  )
}
export default withRouter(Navbar)
