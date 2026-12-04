import Header from './components/Header.jsx';
import VisitTable from './components/VisitTable.jsx';
import { useState, useEffect } from 'react';
import VisitForm from './components/VisitForm.jsx';
import './css/style.css';
import Footer from './components/Footer.jsx'
import Links from './components/Links.jsx'
import About from './components/About.jsx';
import Info from './components/Info.jsx';

import { getVisits, createVisit, deleteVisit } from './api.js';




function App() {
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {


    async function load() {
      try {
        const data = await getVisits();
        setVisits(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();


  }, []);


  

  async function handleAdd(visit) {
    try{
      const created = await createVisit({
        ...visit,
        catMass: Number(visit.catMass)
      });

      setVisits([...visits, created]);
      setError('');
    } catch(err){
      setError(err.message);
    }
  }


  async function handleDelete(id) {
    try{
      await deleteVisit(id);
      setVisits(visits.filter(visit => visit.id !== id));
      setError('');
    }catch(err){
      setError(err.message);
    }
  }

  


  return (
    <>
    <Header />
    
    <main className="container main">
      <About />
      <Info />
      {loading && <p>Завантаження…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && visits.length === 0 && (
        <h2 className="section section-title empty-table">Записів немає</h2>
      )}
      {!loading && visits.length > 0 && (
        <VisitTable visits={visits} onDelete={handleDelete} />
      )}

      <VisitForm onAdd={handleAdd} visits={visits}/>
      <Links />  
    </main>

    <Footer />

    </>
  );
}

export default App;
