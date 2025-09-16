import React, { useState } from 'react'

function Githubs() {
     const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    if (!username.trim()) {
      setError("Please enter a username.");
      setUserData(null);
      return;
    }

    setLoading(true);
    setError("");
    setUserData(null);

    try {
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) throw new Error("User not found");
      const data = await res.json();
      console.log(data)
      setUserData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
     <div className="container py-5">
      {/* Title */}
      <div className="row">
        <div className="col text-center">
          <h1 className="mb-4">GitHub User Search</h1>
        </div>
      </div>

      {/* Input + Button */}
      <div className="row justify-content-center mb-4">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
          <div className="input-group">
            <input
              type="text"
              placeholder="Enter GitHub username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-control"
            />
            <button className="btn btn-primary" onClick={fetchUser}>
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="row justify-content-center mb-3">
          <div className="col-12 col-md-6">
            <div className="alert alert-info text-center">Loading...</div>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="row justify-content-center mb-3">
          <div className="col-12 col-md-6">
            <div className="alert alert-danger text-center">{error}</div>
          </div>
        </div>
      )}

      {/* User Card */}
      {userData && (
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6">
            <div className="card shadow-lg text-center">
              <div className="card-body">
                <img
                  src={userData.avatar_url}
                  alt="avatar"
                  className="rounded-circle mb-3"
                  style={{ width: "120px", height: "120px", objectFit: "cover" }}
                />
                <h5 className="card-title">
                  {userData.name || userData.login}
                </h5>
                <p className="card-text">
                  {userData.bio || "No bio available"}
                </p>
                <p className="text-muted">
                   {userData.location || "Unknown"}
                </p>
                <div className="d-flex justify-content-around flex-wrap mt-3">
                  <span className="badge bg-success mb-2">
                     Followers: {userData.followers}
                  </span>
                  <span className="badge bg-info text-dark mb-2">
                     Repos: {userData.public_repos}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  )
}

export default Githubs