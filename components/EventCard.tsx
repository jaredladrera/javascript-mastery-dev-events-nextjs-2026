import Link from "next/link";
import Image from "next/image";

interface Props {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string
}

const EventCard = (data: Props) => {
  return (
    <Link href={`/events${data.slug}`} id="event-card">
        <Image src={data.image} alt={data.title} width={410} height={300} className="poster"/>

        <div className="flex flex-row gap-2">
            <Image src="/icons/pin.svg" alt="location" width={14} height={14}></Image>
            <p>{data.location}</p>
        </div>
        <p className="title">{data.title}</p>

        <div className="datetime">
            <div>
                <Image src="/icons/calendar.svg" alt="date" width={14} height={14}></Image>
                <p>{data.date}</p>
            </div>
            <div>
                <Image src="/icons/clock.svg" alt="time" width={14} height={14}></Image>
                <p>{data.time}</p>
            </div>
        </div>
    </Link>
  )
}

export default EventCard