import React, { useState } from 'react'

const Navbar = ({setSearch}) => {
     const[searchInput,setSearchInput] = useState("")
    const inputHandler = (e)=>{
        setSearchInput(e.target.value)
    }
    const SubmitHandler = (e)=>{
        e.preventDefault();
        setSearch(searchInput)
        
        
    }
    return (
        <div>
            <nav className="navbar bg-body-tertiary">
                <div className="container-fluid">
                    <a className="navbar-brand">Navbar</a>
                    <form className="d-flex" role="search" onSubmit={SubmitHandler}>
                        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" onChange={inputHandler} />
                        <button className="btn btn-outline-success" type="submit">Search</button>
                    </form>
                </div>
            </nav>
        </div>
    )
}

export default Navbar