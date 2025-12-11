import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Carousel from 'react-bootstrap/Carousel';
import img1 from '../assets/img1.avif';
import img2 from '../assets/img2.avif';
import img3 from '../assets/img3.avif';
import top3Data from "../datasets/ies_paraiba_top3.json";
import './Main.css';
const imagens = [
  'https://lh5.googleusercontent.com/p/AF1QipMnFjm-0s8HV3rTOivPDJjqbExn1JqTLWDMNAc0=w1080-k-no',

  'https://www.bertioga.sp.gov.br/wp/wp-content/uploads/2024/05/WhatsApp-Image-2024-04-23-at-08.00.19.jpeg',

  'https://tse2.mm.bing.net/th/id/OIP.NPRViv16R55BGvvNQcpP3AHaE8?rs=1&pid=ImgDetMain&o=7&rm=3'
]

function Main() {
  const [incremento, setIncremento] = useState(0);
  const [cardsDinamicos, setCardsDinamicos] = useState([]);

  const incrementarHandleClick = () => {
    setIncremento(incremento + 1);
    console.log('clicou no botão! ' + (incremento + 1));
    };

    const adicionarCard=() =>{
      const novoCard ={
        id : cardsDinamicos.length + 1,
        img : imagens[cardsDinamicos.length % imagens.length]
      };
      setCardsDinamicos([...cardsDinamicos, novoCard]);
      
    }
  return (
    <div className="page-container">
      <Carousel data-bs-theme="white" className="carousel">
        <Carousel.Item>
          <img className="d-block w-100" src={img1} alt="Primeiro slide" />
          <Carousel.Caption>
            <h5>Primeiro slide</h5>
            <p>Descrição da primeira imagem.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100" src={img2} alt="Segundo slide" />
          <Carousel.Caption>
            <h5>Segundo slide</h5>
            <p>Descrição da segunda imagem.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100" src={img3} alt="Terceiro slide" />
          <Carousel.Caption>
            <h5>Terceiro slide</h5>
            <p>Descrição da terceira imagem.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

       {/* Cards */}
      <div className="cards-container">
        {top3Data.map((ie, index) => (
          <Card style={{ width: '18rem' }} key={index}>
            <Card.Img variant="top" src={ie.img_url} />
            <Card.Body>
              <Card.Title>{ie.NO_ENTIDADE}</Card.Title>
              <Card.Text>
                Município: {ie.NO_MUNICIPIO} <br />
                Total de Matrículas: {ie.TOTAL_MATRICULAS}
              </Card.Text>
              <div className="d-flex justify-content-center">
                <Button variant="primary">Saiba Mais</Button>
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>

       {/*  CARDS DINÂMICOS */}
      <div className="cards-container mt-4">
        {cardsDinamicos.map((card) => (
          <Card style={{ width: '18rem' }} key={card.id}>
            <Card.Img variant="top" src={card.img} />
          </Card>
        ))}
      </div>

       {/* Botões */}
      <div className="d-flex flex-column align-items-center mt-4">
        <p>incremento: {incremento}</p>

        <Button className="my-button" onClick={incrementarHandleClick}>
          Adicionar
        </Button>

        <Button className="my-button mt-3" onClick={adicionarCard}>
          Adicionar Card Dinâmico
        </Button>
      </div>

    </div>
  
  );
}

export default Main;
