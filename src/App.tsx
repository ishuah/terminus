import React from 'react';
import { GrammarlyEditorPlugin } from '@grammarly/editor-sdk-react'
import './App.css';

function App() {
  return (
    <div className="App">
      <section className="App-main">
        <GrammarlyEditorPlugin clientId="client_YDPdU83DQ5UEXVwT1itgsG">
          <textarea placeholder="Let's write..." />
        </GrammarlyEditorPlugin>
      </section>
    </div>
  );
}

export default App;
