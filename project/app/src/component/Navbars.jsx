import React, { Component } from "react";

const topics = ["world", "business", "technology", "sports", "science", "health", "entertainment"];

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
      <nav className="navbar bg-dark p-3" data-bs-theme="dark">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1 text-white">
            Live News
          </span>

          <div className="d-flex flex-wrap gap-2">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                className={`btn btn-sm ${
                  topic === t
                    ? "btn-light text-dark"
                    : "btn-outline-light"
                }`}
                onClick={() => setTopic(t)}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          <select
            className="form-select form-select-sm w-auto bg-secondary text-white border-secondary"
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