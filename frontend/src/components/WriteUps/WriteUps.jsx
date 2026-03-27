// frontend/src/components/WriteUps/WriteUps.jsx
import React, { useState, useEffect } from 'react';
import './WriteUps.css';

const WriteUps = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredMachines, setFilteredMachines] = useState([]);
  const [totalResults, setTotalResults] = useState(0);

  const machines = [
    {
      id: 1,
      name: 'ARCODE',
      image: '/arcode.png',
      writeups: [
        { name: 'Hector Camacho', count: 1, link: 'https://www.linkedin.com/posts/maocamacho_machine-arcode-mirasoyroot-activity-7349300351872774144-qzKy/' }
      ]
    },
    {
      id: 2,
      name: 'MIRASOYROOT',
      image: '/mirasoyroot.png',
      writeups: [
        { name: 'Gustaafvito', count: 1, link: 'https://github.com/Gustaafvito/mis-writeup/blob/main/mirasoyroot/mirasoyroot%20CTF%20writeup.pdf' },
        { name: 'Hector Camacho', count: 1, link: 'https://www.linkedin.com/posts/maocamacho_machine-mirasoyroot-activity-7342633410990927873-0EH5' },
        { name: 'Elmili72', count: 1, link: 'https://mili72.github.io/2025-06-25-Mirasoyroot/' }
      ]
    },
    {
      id: 3,
      name: 'ANONYMOUS',
      image: '/anonymous.png',
      writeups: [
        { name: 'y3rm4n', count: 1, link: 'https://www.instagram.com/reels/DIZWbyoq90o/' },
        { name: 'Hector Camacho', count: 1, link: 'https://www.linkedin.com/posts/maocamacho_anonymous-activity-7342899249669439488-0ndq/' }
      ]
    },
    {
      id: 4,
      name: 'FUZZER',
      image: '/fuzzer.png',
      writeups: [
        { name: 'Hector Camacho', count: 1, link: 'https://www.linkedin.com/posts/maocamacho_fuzzer-activity-7343261620288077826-xYi1/' }
      ]
    },
    {
      id: 5,
      name: 'TIMETRAVERSAL',
      image: '/timetraversal.png',
      writeups: [
        { name: 'Hector Camacho', count: 1, link: 'https://www.linkedin.com/posts/maocamacho_time-traversal-activity-7343624012847079425-T8_w/' },
        { name: 'ElMili72', count: 1, link: 'https://mili72.github.io/2025-07-11-Fuzzer/' }
      ]
    }
  ];

  // Función de búsqueda
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredMachines(machines);
      setTotalResults(machines.reduce((acc, machine) => acc + machine.writeups.length, 0));
    } else {
      const searchLower = searchTerm.toLowerCase();
      
      const filtered = machines.filter(machine => {
        // Buscar en el nombre de la máquina
        const machineMatch = machine.name.toLowerCase().includes(searchLower);
        
        // Buscar en los nombres de los autores
        const authorMatch = machine.writeups.some(writeup => 
          writeup.name.toLowerCase().includes(searchLower)
        );
        
        return machineMatch || authorMatch;
      });
      
      setFilteredMachines(filtered);
      
      // Calcular total de resultados (writeups en máquinas filtradas)
      const total = filtered.reduce((acc, machine) => acc + machine.writeups.length, 0);
      setTotalResults(total);
    }
  }, [searchTerm]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="writeups-page">
      <section className="writeups-hero">
        <div className="writeups-hero-content">
          <h1 className="writeups-title">
            Write<span className="red-text">ups</span>
          </h1>
          <p className="writeups-subtitle">
            Soluciones de máquinas CTF
          </p>
          
          {/* Barra de búsqueda */}
          <div className="search-container">
            <div className="search-input-wrapper">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Buscar por máquina o autor..."
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          {/* Información de resultados */}
          {searchTerm && (
            <div className="search-results-info">
              {filteredMachines.length > 0 ? (
                <p>
                  Se encontraron <span>{totalResults}</span> writeups en <span>{filteredMachines.length}</span> máquinas
                </p>
              ) : (
                <p>
                  No se encontraron resultados para "<span>{searchTerm}</span>"
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="writeups-grid">
        <div className="writeups-container">
          {filteredMachines.length > 0 ? (
            filteredMachines.map(machine => (
              <div key={machine.id} className="writeup-card">
                <div className="machine-side">
                  <div className="machine-image-container">
                    <img 
                      src={machine.image} 
                      alt=""
                      className="machine-img"
                    />
                  </div>
                </div>

                <div className="writeups-side">
                  <h3 className="machine-title">{machine.name}</h3>
                  <span className="machine-count">
                    {machine.writeups.length} writeup{machine.writeups.length !== 1 ? 's' : ''}
                  </span>
                  
                  <div className="writeups-buttons">
                    {machine.writeups.map((writeup, index) => (
                      <a 
                        key={index}
                        href={writeup.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="writeup-button"
                      >
                        <span className="writeup-author">@{writeup.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>😕 No hay writeups que coincidan con tu búsqueda</p>
              <p className="no-results-suggestion">Prueba con otro término o limpia la búsqueda</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default WriteUps;