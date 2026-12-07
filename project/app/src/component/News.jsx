import React, { Component } from 'react'
import Newsitem from './Newsitem'
export default class News extends Component {

articles=[]



constructor(props){
super()
console.log('i am constructor')
this.state={
  articles: this.articles,
}
}

async componentDidMount(){
  let url='"https://api.freenewsapi.io/v1/news?language=en&country=us" -H "x-api-key:996c18582dee0f93227939d22b725f05087b1fab9756a1c6f430bb6882decc56"'
  let data=await fetch(url)
  let parsedData=await data.json(); 

  this.setstate=({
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







      </div>
      
      </>
    )
  }
}

