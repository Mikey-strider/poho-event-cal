import { useState, useEffect } from 'react';
import * as eventService from '.services/eventService';

const App = () => {
  const [eventList, setEventList] = useState([]);

  return <h1>Hello world!</h1>;
};

export default App;
