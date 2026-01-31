import EventCards from '@/components/EventCards'
import ExplorrBtn from '@/components/ExplorrBtn'
import React from 'react'
import { events } from '@/lib/constants'

const page = () => {
  return (
   <section>
    <h1 className='text-center'>The Hub  for Every Dev <br/>Event You Can't Miss</h1>
    <p className='text-center mt-5'>Hackathons, Meetups, and Conferences, All in One  pLace</p>

   <ExplorrBtn/>
   <div className='mt-20 space-y-7'>
    {/* Event Cards */}
        <h3>Featured Events</h3>
        <ol className='events'>
             {events.map((event)=>(
                <li key={
                event.title}>
                  <EventCards {...event}/> 
                  </li>
             ))}
        </ol>
   </div>
   </section>

  
  )
}

export default page
