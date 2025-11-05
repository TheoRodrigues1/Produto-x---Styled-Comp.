import styled from 'styled-components';

// Styled Components - Card Container
const Card = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 300px;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
`;

// Styled Components - Nome do Produto
const NomeProduto = styled.h3`
  margin: 0;
  font-size: 1.5rem;
  color: #333;
  font-weight: 600;
`;

// Styled Components - Preço
const Preco = styled.p`
  margin: 0;
  font-size: 1.75rem;
  color: #2ecc71;
  font-weight: 700;
`;

// Styled Components - Botão Adicionar
const BotaoAdicionar = styled.button`
  background: ${props => props.$adicionado ? '#198754' : '#6c757d'};
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease, transform 0.2s;

  &:hover {
    background: ${props => props.$adicionado ? '#146c43' : '#5a6268'};
  }

  &:active {
    transform: scale(0.98);
  }
`;

// Componente CardProduto
const CardProduto = ({ nome, preco, adicionado = false, onAdicionar }) => {
  return (
    <Card>
      <NomeProduto>{nome}</NomeProduto>
      <Preco>R$ {preco.toFixed(2)}</Preco>
      <BotaoAdicionar $adicionado={adicionado} onClick={onAdicionar}>
        {adicionado ? 'Adicionado ✓' : 'Adicionar ao carrinho'}
      </BotaoAdicionar>
    </Card>
  );
};

export default CardProduto;
