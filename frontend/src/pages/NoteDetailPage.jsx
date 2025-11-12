import React, { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import { LoaderIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router";
import { PlusIcon, ArrowLeftIcon } from "lucide-react";
import api from "../lib/axios"

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const { id } = useParams();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put(`/notes/${id}`, {
        title: note.title,
        content: note.content,
      });
      toast.success("Note updated successfully");
      navigate("/");
    } catch (error) {
      console.log("Error updating note:", error);
      toast.error("Failed to update note");
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.log("Error fetching note:", error);
        toast.error("Failed to load the note");
        // navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  // console.log({ note });

  const handleDelete = async (e) => {
    e.preventDefault();
    // console.log("Deleting note:", note._id)
    try {
        await api.delete(`/notes/${note._id}`)
        navigate("/")
        toast.success("Note deleted successfully")
        
    } catch (error) {
        toast.error("Failed to delete note")
        console.log("Error deleting note:", error)
    }

  }

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 ">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className='flex items-center justify-between mb-6'>
            <Link to={"/"} className='btn btn-ghost rounded-full'>
              <ArrowLeftIcon className='size-5 mr-2' />
              Back to Notes
            </Link>

            <button onClick={handleDelete} className='btn btn-neutral rounded-full'>
                <Trash2Icon className="size-5"/>
                <span>Delete</span>
            </button>
          </div>
        </div>
        <div className="card bg-base-100">
            <div className="card-body">
              <h2 className='card-title text-2xl mb-4'>Create a Note</h2>
              <form onSubmit={handleSubmit}>
                <div className='form-control mb-4'>
                  <label className='label'>
                    <span className='label-text'>Title</span>
                  </label>
                  <input type="text" placeholder='Note title' className='input input-bordered rounded-full' value={note.title} onChange={(e) => setNote({ ...note, title: e.target.value })} />
                </div>

                <div className='form-control mb-4'>
                  <label className='label'>
                    <span className='label-text'>Title</span>
                  </label>
                  <textarea type="text" placeholder='Note title' className='input input-bordered h-32' value={note.content} onChange={(e) => setNote({ ...note, content: e.target.value })} />
                </div>

                <div className="card-actions justify-end">
                  <button type='submit' className='btn btn-neutral rounded-full' disabled={loading}>
                    {loading ? "Updating..." : "Update Note" }
                  </button>
                </div>
              </form>
            </div>
          </div>
      </div>
    </div>
  );
};

export default NoteDetailPage;
