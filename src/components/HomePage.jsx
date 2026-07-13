import React from 'react'
import NavigationBar from './NavigationBar'
import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div>
      <NavigationBar/>
        <div className="container-fluid home-bg">
      <div className="row justify-content-center align-items-center vh-100">

        <div className="col-lg-8 text-center">

          <div className="card shadow-lg border-0 p-5 home-card">

            <h5 className="text-dark fw-bold mb-3">
              Welcome To
            </h5>

            <h1 className="display-3 fw-bold text-danger">
              BLOOD BANK PORTAL
            </h1>

            <p className="lead text-secondary mt-4">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Veritatis sunt architecto cupiditate vitae id modi odio omnis est aut accusamus quia beatae perspiciatis provident consequatur quasi ipsum, dolorum deleniti atque.
            </p>

            <div className="mt-4">
              <Link to="/add"><button className="btn btn-danger btn-lg me-3">
                Get Started
              </button></Link>

              <button className="btn btn-outline-danger btn-lg">
                Learn More
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
    </div>
  )
}

export default HomePage