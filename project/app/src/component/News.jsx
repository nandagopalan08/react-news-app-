import React, { Component } from "react";
import Newsitem from "./Newsitem";
import PropTypes from "prop-types";
import Spinner from "./Spinner";
export default class News extends Component {
  static defaultProps = {
    country: "in",
    pageSize: 10,
    topic: "world",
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
    let url = `/v1/news?language=en&country=${this.props.country}&topic=${this.props.topic}&offset=${(this.state.page - 1) * this.props.pageSize}&order_by=recent&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    this.setState({
      loading: true,
    });
    let Data = await fetch(url, {
      headers: { "x-api-key": process.env.REACT_APP_NEWS_API_KEY },
    });
    let parsedData = await Data.json();
    console.log(parsedData);
    console.log(parsedData.data && parsedData.data[0]);
    this.setState({
      articles: parsedData.data || [],
      hasMore: parsedData.meta ? parsedData.meta.has_more : false,
      totalResults: parsedData.totalResults,
      loading: false,
    });
  }

  handleNext = async () => {
    this.setState({
      loading: true,
    });
    let url = `/v1/news?language=en&country=${this.props.country}&topic=${this.props.topic}&order_by=recent&offset=${this.state.page * this.props.pageSize}&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;
    let Data = await fetch(url, {
      headers: { "x-api-key": process.env.REACT_APP_NEWS_API_KEY },
    });
    let parsedData = await Data.json();
    console.log(parsedData);
    this.setState({
      page: this.state.page + 1,
      articles: parsedData.data || [],
      hasMore: parsedData.meta ? parsedData.meta.has_more : false,
      loading: false,
    });
  };

  handlePrev = async () => {
    this.setState({
      loading: true,
    });
    let url = `/v1/news?language=en&country=${this.props.country}&topic=${this.props.topic}&order_by=recent&offset=${(this.state.page - 2) * this.props.pageSize}&page=${this.state.page - 1}&pageSize=${this.props.pageSize}`;
    let Data = await fetch(url, {
      headers: { "x-api-key": process.env.REACT_APP_NEWS_API_KEY },
    });
    let parsedData = await Data.json();
    console.log(parsedData);
    this.setState({
      page: this.state.page - 1,
      articles: parsedData.data || [],
      hasMore: parsedData.meta ? parsedData.meta.has_more : false,
      loading: false,
    });
  };

  render() {
    return (
      <>
        <h1 className="text-center text-danger">Live news</h1>
        {this.state.loading && <Spinner />}

        <div className="container m-3">
          <div className="row">
            {this.state.articles.map((element) => {
              return (
                <div className="col-md-3" key={element.uuid}>
                  <Newsitem
                    title={element.title}
                    uuid={element.uuid}
                    description={element.description}
                    url={
                      element.thumbnail || element.image || element.urlToImage
                    }
                    linkurl={element.url || element.link}
                    source={
                      typeof element.publisher === "object"
                        ? element.publisher?.name
                        : element.publisher
                    }
                    author={element.author}
                    date={element.published_at}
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
              disabled={this.state.page <= 1}
            >
              &laquo; Prev
            </button>
            <button
              className="btn btn-danger"
              type="button"
              onClick={this.handleNext}
             disabled={!this.state.hasMore}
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
