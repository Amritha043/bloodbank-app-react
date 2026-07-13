import React from 'react'
import { Link } from 'react-router-dom'

const NavigationBar = () => {
  return (
    <div>
        <nav className="navbar navbar-expand-lg">

<div className="container-fluid">

<Link className="navbar-brand text-white fw-bold" to="/">
Blood Bank portal
</Link>

<button
className="navbar-toggler"
type="button"
data-bs-toggle="collapse"
data-bs-target="#navbarNav"
>
<span className="navbar-toggler-icon"></span>
</button>

<div className="collapse navbar-collapse" id="navbarNav">

<ul className="navbar-nav ms-auto">

<li className="nav-item">
<Link className="nav-link" to="/home">
Home
</Link>
</li>

<li className="nav-item">
<Link className="nav-link" to="/add">
 Add Donor
</Link>
</li>
<li className="nav-item">
<Link className="nav-link" to="/view">
View Donors
</Link>
</li>

</ul>

</div>

</div>

</nav> 
    </div>
  )
}

export default NavigationBar