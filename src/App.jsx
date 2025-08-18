import { useEffect, useState } from 'react'
import './App.css'
import Card from './components/Card'
import './i18n'
import { useTranslation } from 'react-i18next';
import LangSwitch from './components/LangSwitch';

const cardList = [
  { "src": "/img/geto.png", matched: false },
  { "src": "/img/gojo.png", matched: false },
  { "src": "/img/itadori.png", matched: false },
  { "src": "/img/megumi.png", matched: false },
  { "src": "/img/nanami.png", matched: false },
  { "src": "/img/nobara.png", matched: false }
]

function App() {
  const [cards, setCards] = useState([])
  const [turns, setTurns] = useState(0)
  const [choiceOne, setChoiceOne] = useState(null)
  const [choiceTwo, setChoiceTwo] = useState(null)
  const [disabled, setDisabled] = useState(false)

  const { t } = useTranslation();

  // shuffle
  const shuffleCards = () => {
    const shuffledCards = [...cardList, ...cardList]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }))
    
    setChoiceOne(null)
    setChoiceTwo(null)
    setCards(shuffledCards)
    setTurns(0)
  }

  const flip = new Audio('sound/card-flip.wav');

  // handle a choice
  const handleChoice = (card) => {
    // Stop the user from being able to click the first card twice
    if (card.id === choiceOne?.id) return;

    flip.play()
    
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card)
  }

  // compare cards
  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true)
      if (choiceOne.src === choiceTwo.src) {
        setCards(prevCards => {
          return prevCards.map(card => {
            if (card.src === choiceOne.src) {
              return {...card, matched: true}
            } else {
              return card
            }
          })
        })
        resetTurn()
      } else {
        setTimeout(() => resetTurn(), 1000)
      }
    }
  }, [choiceOne, choiceTwo])

  console.log(cards)

  const resetTurn = () => {
    setChoiceOne(null)
    setChoiceTwo(null)
    setTurns(prevTurns => prevTurns + 1)
    setDisabled(false)
  }

  // start new game
  useEffect(() => {
    shuffleCards()
  }, [])
  
  return (
    <>
      <div className="App">
        <h1>{t('title')}</h1>
        
        <div className="buttons">
        <button onClick={shuffleCards}>{t('playButton')}</button>
        <LangSwitch src={t('flag')} />
        </div>

        <div className="card-grid">
          {cards.map(card => (
            <Card 
            key={card.id} 
            card={card} 
            handleChoice={handleChoice}
            flipped={card === choiceOne || card === choiceTwo || card.matched}
            disabled={disabled} 
            />
          ))}
        </div>
        <p>{t('turns')} : {turns}</p>
        
      </div>
    </>
  )
}

export default App
