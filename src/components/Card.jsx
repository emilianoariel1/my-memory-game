import './Card.css'

export default function Card({ card, handleChoice, flipped, disabled }) {

    const handleClick = () => {
        if (!disabled) {
            handleChoice(card)
        }
    }

  return (
    <div className="card" >
        <div className={flipped ? "flipped" : ""}>
            <img src={card.src} className="front" alt="card front" />
            <img src="/img/card-cover.jpg" className="back" alt="card back" onClick={handleClick} />
        </div>
    </div>
  )
}


