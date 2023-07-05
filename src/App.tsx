import React, { useCallback, useState } from 'react';
import { GrammarlyEditorPlugin } from '@grammarly/editor-sdk-react'
import './App.css';

function App() {
  const [wordCount, setWordCount] = useState(0);
  const countWords = useCallback((event: React.FormEvent<HTMLTextAreaElement>) => {
    const textArea = event.target as HTMLTextAreaElement;
    const words =  textArea.value.trim().match(/\S+/g);
    if (words !== null) {
      setWordCount(words.length);
    } else {
      setWordCount(0);
    }
  }, [wordCount]);

  return (
    <div className="App">
      <section className="App-main">
        <GrammarlyEditorPlugin clientId="client_YDPdU83DQ5UEXVwT1itgsG">
          <textarea onInput={countWords} placeholder="Let's write..." />
        </GrammarlyEditorPlugin>
        
        <div className="wordCount">
          { wordCount > 1 && (<p>{wordCount} words</p>)}
        </div>
      </section>
    </div>
  );
}

export default App;
