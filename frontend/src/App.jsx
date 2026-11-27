import { useState, useRef } from 'react';
import Totem from './components/Totem';
import Guiche from './components/Guiche';
import Painel from './components/Painel';

export default function App() {
  const [fila, setFila] = useState([]);
  const [painel, setPainel] = useState([]);

  // Contador síncrono: incrementa imediatamente no momento do clique
  const contadores = useRef({ SP: 0, SE: 0, SG: 0 });

  const gerarSenha = (tipo) => {
    contadores.current[tipo] += 1;
    const numeroAtual = contadores.current[tipo];

    const data = new Date();
    const yy = String(data.getFullYear()).slice(-2);
    const mm = String(data.getMonth() + 1).padStart(2, '0');
    const dd = String(data.getDate()).padStart(2, '0');
    const sq = String(numeroAtual).padStart(3, '0');

    const novaSenha = {
      id: `${yy}${mm}${dd}-${tipo}${sq}`,
      tipo,
      estado: 'EMITIDA',
    };

    setFila((prevFila) => [...prevFila, novaSenha]);
  };

  const chamarProxima = () => {
    if (fila.length === 0) {
      alert('A fila está vazia.');
      return;
    }

    // Regra de prioridade: SP -> SE -> SG
    let proximaIndex = fila.findIndex((s) => s.tipo === 'SP');
    if (proximaIndex === -1) proximaIndex = fila.findIndex((s) => s.tipo === 'SE');
    if (proximaIndex === -1) proximaIndex = fila.findIndex((s) => s.tipo === 'SG');

    if (proximaIndex !== -1) {
      const proxima = { ...fila[proximaIndex], estado: 'CHAMADA' };

      setFila((prevFila) => prevFila.filter((_, index) => index !== proximaIndex));
      setPainel((prevPainel) => [proxima, ...prevPainel].slice(0, 5));
    }
  };

  // Função que limpa a fila, o painel e reinicia a contagem diária
  const resetarSistema = () => {
    setFila([]);
    setPainel([]);
    contadores.current = { SP: 0, SE: 0, SG: 0 };
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>nassauTickets - Laboratório</h1>

      <Painel ultimasChamadas={painel} />

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginTop: '30px' }}>
        <div style={{ flex: 1 }}>
          <Totem onGerarSenha={gerarSenha} />
        </div>

        <div style={{ flex: 1 }}>
          <Guiche 
            onChamarProxima={chamarProxima} 
            onResetar={resetarSistema} 
            senhasAguardando={fila.length} 
          />
        </div>
      </div>
    </div>
  );
}