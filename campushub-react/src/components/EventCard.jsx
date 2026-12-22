function EventCard({name, date, description}) {
    return (
        <div className="event-card">
            <h3>{name}</h3>
            <p>{date}</p>
            <p>{description}</p>
        </div>
    )
}

export default EventCard;