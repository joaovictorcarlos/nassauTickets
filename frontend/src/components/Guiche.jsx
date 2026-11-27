export default function Guiche({ onChamarProxima, onResetar, senhasAguardando }) {
  return (
    <div style={{ border: '1px solid #0056b3', padding: '20px', borderRadius: '8px', backgroundColor: '#e6f2ff' }}>
      <h2>Guichê (Atendente)</h2>
      <p>Pessoas aguardando na fila: <strong>{senhasAguardando}</strong></p>
      
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button 
          type="button" 
          onClick={onChamarProxima} 
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          Chamar Próxima Senha
        </button>

        <button 
          type="button" 
          onClick={onResetar} 
          style={{ 
            padding: '10px 15px', 
            fontSize: '14px', 
            backgroundColor: '#dc3545', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '4px', 
            cursor: 'pointer' 
          }}
        >
          Resetar Senhas
        </button>
      </div>
    </div>
  );
}