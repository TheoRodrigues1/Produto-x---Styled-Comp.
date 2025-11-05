import { useState } from 'react'
import CardProduto from './components/CardProduto'
import './App.css'

function App() {
  const [produtosAdicionados, setProdutosAdicionados] = useState({
    notebook: false,
    mouse: false,
    teclado: false
  })

  const handleAdicionar = (produto) => {
    setProdutosAdicionados(prev => ({
      ...prev,
      [produto]: !prev[produto]
    }))
  }

  return (
    <div style={{ 
      display: 'flex', 
      flexWrap: 'wrap', 
      gap: '24px', 
      padding: '40px',
      justifyContent: 'center',
      backgroundColor: '#f5f5f5',
      minHeight: '100vh'
    }}>
      <h1 style={{ width: '100%', textAlign: 'center', color: '#333' }}>
        Nossos Produtos
      </h1>
      
      <CardProduto 
        nome="Notebook Dell"
        preco={3499.99}
        adicionado={produtosAdicionados.notebook}
        onAdicionar={() => handleAdicionar('notebook')}
      />
      
      <CardProduto 
        nome="Mouse Logitech"
        preco={89.90}
        adicionado={produtosAdicionados.mouse}
        onAdicionar={() => handleAdicionar('mouse')}
      />
      
      <CardProduto 
        nome="Teclado Mecânico"
        preco={299.90}
        adicionado={produtosAdicionados.teclado}
        onAdicionar={() => handleAdicionar('teclado')}
      />
    </div>
  )
}

export default App
