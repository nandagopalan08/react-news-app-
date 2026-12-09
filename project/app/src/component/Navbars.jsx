import React, { Component } from "react";

const topics = ["general", "business", "technology", "sports", "science", "health", "entertainment"];
const countries = [
  { code: "in", name: "India" },
  { code: "us", name: "USA" },
  { code: "gb", name: "UK" },
  { code: "au", name: "Australia" },
];

export default class Navbars extends Component {
  render() {
    const { topic, country, setTopic, setCountry } = this.props;
    return (
      <nav className="navbar bg-body-tertiary bg-dark p-3" data-bs-theme="dark">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">Live News</span>

          <div className="d-flex flex-wrap gap-2">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                className={`btn btn-sm ${topic === t ? "btn-dark" : "btn-outline-dark"}`}
                onClick={() => setTopic(t)}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          <select
            className="form-select form-select-sm w-auto"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </nav>
    );
  }
}