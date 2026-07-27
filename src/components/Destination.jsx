import Mountain1 from "../assets/1.jpg"
import Mountain2 from "../assets/2.jpg"
import Mountain3 from "../assets/3.jpg"
import Mountain4 from "../assets/4.jpg"
import DestinationData from "./DestinationData"
import "./DestinationStyles.css"
const Destination = () => {
    return (
        <div className="destination">
            <h1>Popular Destination</h1>
            <p>Tours give you the opportunity to see a lot,
                within a time frame.</p>

            <DestinationData
                className="first-des"
                heading="Taal Volcano"
                text="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aspernatur nam, inventore natus modi quam illo placeat repellat magni vero, ex corporis explicabo nemo neque omnis soluta ratione. Laudantium, et adipisci?"
                img1={Mountain1}
                img2={Mountain2}
            />

            <DestinationData
                className="first-des-reverse"
                heading="Mt.DagulDul, Batangas"
                text="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aspernatur nam, inventore natus modi quam illo placeat repellat magni vero, ex corporis explicabo nemo neque omnis soluta ratione. Laudantium, et adipisci?"
                img1={Mountain3}
                img2={Mountain4}
            />

        </div>
    )
}

export default Destination