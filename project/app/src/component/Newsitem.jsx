import React, { Component } from "react";

export default class Newsitem extends Component {
  handleReadMore = async () => {
    const res = await fetch(`/v1/details?uuid=${this.props.uuid}`, {
      headers: { "x-api-key": process.env.REACT_APP_NEWS_API_KEY },
    });
    const data = await res.json();
    console.log("details:", data);
  };
  render() {
    let { title, description, url, linkurl, author, date, source } = this.props;
    return (
      <div className="container mt-4">
        <div className="card">
          <img
            src={url || "https://picsum.photos/seed/news/600/360"}
            alt="not found"
            className="card-img-top"
          />
          <div className="card-body">
            <span
              className="badge rounded-pill bg-danger text-light"
              style={{
                display: "flex",
                position: "absolute",
                top: "0px",
                right: "0px",
                justifyContent: "flex-end",
              }}
            >
              {source}{" "}
            </span>
            <h5 className="card-title text-success">
              {title ? title.slice(0, 50) : ""}...
            </h5>
            <p className="card-text">
              {description ? description.slice(0, 200) : "no description"}
            </p>
            <p>By: {author ? author : "anonymous"}</p>
            <hr />
            <p>Published At :{date}</p>
            <button
              type="button"
              className="btn btn-danger"
              onClick={this.handleReadMore}
            >
              Read more
            </button>
          </div>
        </div>
      </div>
    );
  }
}
