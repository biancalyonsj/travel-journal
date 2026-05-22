import Header from './components/Header.jsx'
import Entry from './components/Entry.jsx'
import journalData from './data.js'

function App() {
  const journalEntries = journalData.map(entry => {
    return (
            <Entry
              key={entry.id}
              entry={entry}
            />
          )
  })
  return (
    <>
      <Header />
      <main className='container'>
        {journalEntries}
      </main>
    </>
  )
}

export default App
