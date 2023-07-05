import React, { useCallback, useEffect, useState } from 'react';
import { GrammarlyEditorPlugin } from '@grammarly/editor-sdk-react'
import './App.css';

function App() {
  const [wordCount, setWordCount] = useState(0);
  const [content, setContent] = useState("");

  useEffect(() => {
    const storageContent = localStorage.getItem('content');
    if (storageContent !== null) setContent(storageContent);
  }, []);

  const onChange = useCallback((event: React.FormEvent<HTMLTextAreaElement>) => {
    const textArea = event.target as HTMLTextAreaElement;
    setContent(textArea.value);
    localStorage.setItem('content', textArea.value);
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
          <textarea onChange={onChange} value={content} placeholder="Let's write..." />
        </GrammarlyEditorPlugin>

        <div className="wordCount">
          { wordCount > 1 && (<p>{wordCount} words</p>)}
        </div>
      </section>
    </div>
  );
}

export default App;
