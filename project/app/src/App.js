import React, { Component } from "react";
import Navbars from "./component/Navbars";
import News from "./component/News";

export default class App extends Component {
  state = { topic: "general", country: "in" };

  setTopic = (topic) => this.setState({ topic });
  setCountry = (country) => this.setState({ country });

  render() {
    const { topic, country } = this.state;
    return (
      <>
        <Navbars
          topic={topic}
          country={country}
          setTopic={this.setTopic}
          setCountry={this.setCountry}
        />
        {/* a new key makes News start fresh: page 1, new fetch */}
        <News key={`${country}-${topic}`} country={country} topic={topic} />
      </>
    );
  }
}