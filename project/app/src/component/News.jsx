import React, { Component } from 'react'

export default class News extends Component {

articles={}


constructor(props){
super()
console.log('i am constructor')
this.state={
  articles=this.articles
}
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
            url={element.utlToImage}
            linkurl={element.url}            
            author={element.author}
            date={element.publisedAt}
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

