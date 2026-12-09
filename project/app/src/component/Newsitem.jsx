import React, { Component } from 'react'

export default class Newsitem extends Component {
  render() {
    let {title,description,url,linkurl,author,date,source}=this.props;
    return (
      <div className="container mt-4">
          <div className="card">
            <img src={url || "https://picsum.photos/seed/news/600/360"} alt="not found" className="card-img-top" />
            <div className="card-body">
              <span
                   className='badge rounded-pill bg-danger text-light'
                    style={{
                      display:"flex",
                      position:"absolute",
                      top:"0px",
                      right:"0px",
                      justifyContent:"flex-end",
              }}>{source} </span>
              <h5 className="card-title text-success">{title ? title.slice(0, 50) : ""}...</h5>
              <p className="card-text">{description?description.slice(0, 200):"no description"}</p>
              <p>By: {author?author:"anonymous"}</p>
              <hr />
              <p>Published At :{date}</p>
              <a href={linkurl} className="btn btn-danger"> read more</a>
            </div>

          </div>


      </div>
    )
  }
}
