import { PenSquareIcon, Trash2Icon } from 'lucide-react'
import React from 'react'
import { Link, useNavigate } from 'react-router'
import { formatDate } from '../lib/utils'
import toast from 'react-hot-toast'
import api from '../lib/axios'

const NoteCard = ({note, setNotes}) => {
    const navigate = useNavigate();

    const handleDelete = async (e) => {
        e.preventDefault()
        console.log("Deleting note:", note._id)
        try {
            await api.delete(`/notes/${note._id}`)
            setNotes(prevNotes => prevNotes.filter(n => n._id !== note._id))
            toast.success("Note deleted successfully")
            
        } catch (error) {
            toast.error("Failed to delete note")
            console.log("Error deleting note:", error)
        }
    }

  return (
    <Link to={`/note/${note._id}`}
        className='card bg-base-200 hover:shadow-lg transition-all durations-200 border-t-4 border-solid border-neutral'
    >
        <div className='card-body '>
            <h3 className='card-title text-base-content'>{note.title}</h3>
            <p className='text-base-content/70 line-clamp-3'>{note.content}</p>
            <div className="card-actions justify-between items-center mt-4">
                <span className='text-sm text-base-content/60'>{formatDate(new Date(note.createdAt))}</span>
                <div className="flex items-center gap-1">
                    {/* <Link to={`/note/${note._id}`} className='btn btn-ghost btn-sm'> */}
                        <PenSquareIcon className='size-4'  />
                    {/* </Link> */}
                    <button className='btn btn-ghost btn-sm text-error' onClick={handleDelete}>
                        <Trash2Icon className='size-4' />
                    </button>
                </div>
            </div>
        </div>
    </Link>
  )
}

export default NoteCard