import React, { Component } from 'react'
import Newsitem from './Newsitem'
import PropTypes from 'prop-types'

export default class News extends Component {

articles=[]

static defaultProps={
 country:"in",
 pageSize:"12",
 topic:"general"
}

static propTypes={
country:PropTypes.string.isRequired,
 pageSize:PropTypes.number.isRequired,
 topic:PropTypes.string.isRequired,
}
constructor(props){
super()
console.log('i am constructor')
this.state={
  articles: this.articles,
  page:1,
  totalResults:0,
}
}

async componentDidMount(){
  let url = `https://api.freenewsapi.io/v1/news?language=en&country=${this.props.country}&topic=${this.props.topic}&order_by=recent&offset=0&page=${this.state.page}&pageSize=${this.props.pageSize}`
    const Data = await fetch(url, {
      headers: { "x-api-key": process.env.REACT_APP_NEWS_API_KEY },
    });
  let parsedData=await Data.json(); 
  console.log(parsedData); 
  this.setState({
     articles: parsedData.articles, 
     
    });
  }

handleNext=async()=>{
  let url = `https://api.freenewsapi.io/v1/news?language=en&country=${this.props.country}&topic=${this.props.topic}&order_by=recent&offset=0&page=${this.state.page}&pageSize=${this.props.pageSize}`
    const Data = await fetch(url, {
      headers: { "x-api-key": process.env.REACT_APP_NEWS_API_KEY },
    });
  let parsedData=await Data.json(); 
  console.log(parsedData); 
  this.setState({ 
    page:this.state.page+1,
    articles: parsedData.articles, 
  });
}


handlePrev=async()=>{
  let url = `https://api.freenewsapi.io/v1/news?language=en&country=${this.props.country}&topic=${this.props.topic}&order_by=recent&offset=0&page=${this.state.page}&pageSize=${this.props.pageSize}`
    const Data = await fetch(url, {
      headers: { "x-api-key": process.env.REACT_APP_NEWS_API_KEY },
    });
  let parsedData=await Data.json(); 
  console.log(parsedData); 
  this.setState({ 
    page:this.state.page-1,
    articles: parsedData.articles, 
  });
}


  render() {
    return (
      <>
      <h1 className="text-centre tect-denger">Live news</h1>
      <div className="container m-3">
      <div className="row">

        {this.state.articles.map((element)=>{
        return(
          <div className="col-md-3" key={element.url}>
            <Newsitem 
            title ={element.title}
            description={element.description}
            url={element.urlToImage}
            linkurl={element.url}            
            author={element.author}
            date={element.publishedAt}
            source={element.source.name}
            />

          </div>
        )
      })}

      </div>


<div classname="d-grid gap-2 d-md-flex justify-content-md-end">
  <button classname="btn btn-danger me-md-2" type="button" onclick={this.handlePrev}>&laquo;prev</button>
  <button classname="btn btn-danger" type="button" onclick={this.handleNext}>Next-&laquo;</button>
</div>

<br /> 


      </div>
      
      </>
    )
  }


