import "./Tripstyles.css"
import TripData from "./TripData"
import Trip1 from "../assets/5.jpg"
import Trip2 from "../assets/8.jpg"
import Trip3 from "../assets/6.jpg"


function Trip() {
    return (
        <div className="trip">
            <h1>Recent Trips</h1>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
            <div className="tripcard">
                <TripData
                    image={Trip1}
                    heading="Trip in Indonesia"
                    text="Lorem ipsum dolor sit amet consectetur, adipisicing elit.Lorem ipsum dolor sit amet consectetur, adipisicing elit.Lorem ipsum dolor sit amet consectetur, adipisicing elit."
                />
                <TripData
                    image={Trip2}
                    heading="Trip in Indonesia"
                    text="Lorem ipsum dolor sit amet consectetur, adipisicing elit.Lorem ipsum dolor sit amet consectetur, adipisicing elit.Lorem ipsum dolor sit amet consectetur, adipisicing elit."
                />
                <TripData
                    image={Trip3}
                    heading="Trip in Indonesia"
                    text="Lorem ipsum dolor sit amet consectetur, adipisicing elit.Lorem ipsum dolor sit amet consectetur, adipisicing elit.Lorem ipsum dolor sit amet consectetur, adipisicing elit."
                />
            </div>
        </div>
    )
}
export default Trip
