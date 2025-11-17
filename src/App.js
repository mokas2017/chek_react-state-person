import React, { Component } from 'react';
import './App.css';

/**
 * Class-based component per checkpoint requirements.
 * - Holds a `person` object in state
 * - Holds a `shows` boolean to toggle visibility
 * - Tracks `timeSinceMount` (seconds) since component mounted using setInterval
 */
class App extends Component {
  constructor(props) {
    super(props);
    // Initial component state
    this.state = {
      person: {
        fullName: 'Jane Doe',
        bio: 'Passionate front-end developer who loves clean UI and accessible web apps.',
        imgSrc: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80&auto=format&fit=crop',
        profession: 'Frontend Engineer'
      },
      shows: false, // controls profile visibility
      timeSinceMount: 0 // seconds elapsed since component was mounted
    };

    // Bind handlers (classic class-component pattern)
    this.toggleShow = this.toggleShow.bind(this);
  }

  componentDidMount() {
    // Use setInterval to update elapsed time every second
    this._timerId = setInterval(() => {
      this.setState(prev => ({ timeSinceMount: prev.timeSinceMount + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    // Always clear intervals to avoid memory leaks
    if (this._timerId) clearInterval(this._timerId);
  }

  toggleShow() {
    this.setState(prev => ({ shows: !prev.shows }));
  }

  renderProfile() {
    const { person } = this.state;
    return (
      <div className="card" aria-live="polite">
        <div className="header">
          {/* Person image */}
          <img className="avatar" src={person.imgSrc} alt={`${person.fullName}'s avatar`} />
          <div>
            {/* Person name and profession */}
            <h2 className="title">{person.fullName}</h2>
            <div className="meta">{person.profession}</div>
          </div>
        </div>
        {/* Person bio */}
        <p className="bio">{person.bio}</p>
      </div>
    );
  }

  render() {
    const { shows, timeSinceMount } = this.state;

    return (
      <div className="app">
        <div style={{ width: '100%', maxWidth: 720 }}>
          {/* Toggle button to show/hide the person's profile */}
          <div className="actions">
            <button className="toggle" onClick={this.toggleShow}>
              {shows ? 'Hide profile' : 'Show profile'}
            </button>
            {/* Display time since mount (component lifecycle + setInterval) */}
            <span className="timer" title="Time since component mounted">
              ⏱ Mounted: {timeSinceMount}s ago
            </span>
          </div>

          {/* Conditionally render the profile if `shows` is true */}
          {shows && this.renderProfile()}
        </div>
      </div>
    );
  }
}

export default App;
