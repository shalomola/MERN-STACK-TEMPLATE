import React from 'react'
import Navbar from '../components/Navbar'
import NoteCard from '../components/NoteCard'
import RateLimitedUi from '../components/RateLimitedUi'
import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import api from '../lib/axios'
import NotesNotFound from '../components/NoNoteFound'

const HomePage = () => {
  const [rateLimited, setrateLimited] = useState(false)
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNotes = async () => {
        try {
            const res = await api.get('/notes')

            setNotes(res.data)
            setrateLimited(false)
            setLoading(false)
        } catch (error) {
            console.log("Error fetching your notes")
            console.log(error)
            if(error.response?.status === 429) {
                setrateLimited(true)
            } else {
                toast.error("Failed to load your notes")
            }
        } finally {
            setLoading(false)
        }
    }

    fetchNotes();
  }, [])
  

  return (
    <div className='min-h-screen'>
        <Navbar />

        {rateLimited && <RateLimitedUi />}
        <div className='max-w-7xl mx-auto p-4 mt-6'>
            {loading && <div className='text-center text-primary py-10'>Loading your notes...</div>}

            {!loading && notes.length === 0 && !rateLimited && (
                <NotesNotFound />
            )}

            {notes.length > 0 && !rateLimited && (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {console.log(notes)}
                    {notes.map(note => (
                        <NoteCard key={note._id} note={note} setNotes={setNotes}/>
                    ))}
                </div>
            )}
        </div>
    </div>
  )
}

export default HomePage