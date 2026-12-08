import React, { Component } from "react";
import Newsitem from "./Newsitem";
import PropTypes from "prop-types";
import Spinner from "./spinner";
export default class News extends Component {
  static defaultProps = {
    country: "in",
    pageSize: 12,
    topic: "general",
  };

  static propTypes = {
    country: PropTypes.string.isRequired,
    pageSize: PropTypes.number.isRequired,
    topic: PropTypes.string.isRequired,
  };
  constructor(props) {
    super();
    console.log("i am constructor");
    this.state = {
      articles: [],
      page: 1,
      loading: false,
      totalResults: 0,
    };
  }

  async componentDidMount() {
    let url = `https://api.freenewsapi.io/v1/news?language=en&country=${this.props.country}&topic=${this.props.topic}&order_by=recent&offset=0&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    this.setState({
      loading: true,
    });
    let Data = await fetch(url, {
      headers: { "x-api-key": process.env.REACT_APP_NEWS_API_KEY },
    });
    let parsedData = await Data.json();
    console.log(parsedData);
    this.setState({
      articles: parsedData.articles || [],
      totalResults:parsedData.totalResults,
      loading: false,
    });
  }

  handleNext = async () => {
    this.setState({
      loading: true,
    });
    let url = `https://api.freenewsapi.io/v1/news?language=en&country=${this.props.country}&topic=${this.props.topic}&order_by=recent&offset=0&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;
    let Data = await fetch(url, {
      headers: { "x-api-key": process.env.REACT_APP_NEWS_API_KEY },
    });
    let parsedData = await Data.json();
    let num =console.log(parsedData);
    this.setState({
      page: this.state.page + 1,
      articles: parsedData.articles || [],
      loading: false,
    });
  };

  handlePrev = async () => {
    {
      this.setState({
        loading:true,
      })
      }
    let url = `https://api.freenewsapi.io/v1/news?language=en&country=${this.props.country}&topic=${this.props.topic}&order_by=recent&offset=0&page=${this.state.page - 1}&pageSize=${this.props.pageSize}`;
    let Data = await fetch(url, {
      headers: { "x-api-key": process.env.REACT_APP_NEWS_API_KEY },
    });
    let parsedData = await Data.json();
    console.log(parsedData);
    this.setState({
      page: this.state.page - 1,
      articles: parsedData.articles || [],
      loading: false,
      });
    }

  render() {
    return (
      <>
        <h1 className="text-center text-danger">Live news</h1>
        <h1 className="text-center text-danger">num</h1>
        {this.state.loading && <Spinner />}

        <div className="container m-3">
          <div className="row">
            {this.state.articles.map((element) => {
              return (
                <div className="col-md-3" key={element.url}>
                  <Newsitem
                    title={element.title}
                    description={element.description}
                    url={element.urlToImage}
                    linkurl={element.url}
                    author={element.author}
                    date={element.publishedAt}
                    source={element.source.name}
                  />
                </div>
              );
            })}
          </div>
          <div className="d-grid gap-2 d-md-flex justify-content-md-end">
            <button
              className="btn btn-danger me-md-2"
              type="button"
              onClick={this.handlePrev}
              d
              disabled={this.state.page <= 1}
            >
              &laquo; Prev
            </button>
            <button
              className="btn btn-danger"
              type="button"
              onClick={this.handleNext}
            >
              Next &raquo;
            </button>
          </div>
          <br />
        </div>
      </>
    );
  }
}
