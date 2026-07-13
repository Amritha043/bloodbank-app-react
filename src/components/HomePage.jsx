import React from 'react'

const HomePage = () => {
  return (
    <div>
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
              Manage student registrations, search records, update
              information, and streamline placement activities
              through a simple and user-friendly interface.
            </p>

            <div className="mt-4">
              <button className="btn btn-danger btn-lg me-3">
                Get Started
              </button>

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